package com.skillgap.controller;

import com.skillgap.dto.ApiDtos.*;
import com.skillgap.entity.AppUser;
import com.skillgap.repository.AppUserRepository;
import com.skillgap.service.CareerService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController @RequestMapping("/api/auth")
public class AuthController {
    private final AppUserRepository users;
    private final PasswordEncoder encoder;
    private final AuthenticationManager authenticationManager;
    private final CareerService careerService;
    private final HttpSessionSecurityContextRepository contexts = new HttpSessionSecurityContextRepository();
    public AuthController(AppUserRepository users, PasswordEncoder encoder, AuthenticationManager authenticationManager, CareerService careerService) {
        this.users = users; this.encoder = encoder; this.authenticationManager = authenticationManager; this.careerService = careerService;
    }
    @PostMapping("/register")
    public ResponseEntity<UserDto> register(@Valid @RequestBody RegisterRequest request) {
        String email = request.email().trim().toLowerCase();
        if (users.findByEmailIgnoreCase(email).isPresent()) return ResponseEntity.status(HttpStatus.CONFLICT).build();
        AppUser saved = users.save(new AppUser(request.name().trim(), email, encoder.encode(request.password())));
        return ResponseEntity.status(HttpStatus.CREATED).body(new UserDto(saved.getId(), saved.getName(), saved.getEmail(), saved.getBio()));
    }
    @PostMapping("/login")
    public UserDto login(@Valid @RequestBody LoginRequest request, HttpServletRequest servletRequest, HttpServletResponse response) {
        Authentication authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.email().trim().toLowerCase(), request.password()));
        SecurityContext context = SecurityContextHolder.createEmptyContext(); context.setAuthentication(authentication); SecurityContextHolder.setContext(context);
        contexts.saveContext(context, servletRequest, response);
        return careerService.profile(authentication);
    }
    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout(HttpServletRequest request, HttpServletResponse response, Authentication authentication) {
        new SecurityContextLogoutHandler().logout(request, response, authentication);
        return ResponseEntity.ok(Map.of("message", "Signed out"));
    }
    @GetMapping("/me")
    public ResponseEntity<UserDto> me(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new org.springframework.security.authentication.BadCredentialsException("Please sign in");
        }
        return ResponseEntity.ok(careerService.profile(authentication));
    }
    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, String>> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        users.findByEmailIgnoreCase(request.email().trim().toLowerCase())
            .orElseThrow(() -> new org.springframework.security.authentication.BadCredentialsException("No account found for this email"));
        return ResponseEntity.ok(Map.of("message", "Password reset is ready. Enter and confirm your new password."));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Map<String, String>> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        AppUser user = users.findByEmailIgnoreCase(request.email().trim().toLowerCase())
            .orElseThrow(() -> new org.springframework.security.authentication.BadCredentialsException("No account found for this email"));
        user.setPassword(encoder.encode(request.newPassword()));
        users.save(user);
        return ResponseEntity.ok(Map.of("message", "Password updated successfully. You can sign in now."));
    }
}