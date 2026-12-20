package com.skillgap.controller;

import com.skillgap.dto.ApiDtos.ProfileRequest;
import com.skillgap.dto.ApiDtos.UserDto;
import com.skillgap.service.CareerService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController @RequestMapping("/api")
public class DashboardController {
    private final CareerService service;
    public DashboardController(CareerService service) { this.service = service; }
    @GetMapping("/dashboard") public Map<String, Object> dashboard(Authentication auth) { return service.dashboard(auth); }
    @GetMapping("/profile") public UserDto profile(Authentication auth) { return service.profile(auth); }
    @PutMapping("/profile") public UserDto updateProfile(Authentication auth, @Valid @RequestBody ProfileRequest request) { return service.updateProfile(auth, request); }
}