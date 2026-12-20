package com.skillgap.controller;

import com.skillgap.dto.ApiDtos.RoleDto;
import com.skillgap.dto.ApiDtos.UserDto;
import com.skillgap.service.CareerService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController @RequestMapping("/api/careers")
public class CareerController {
    private final CareerService service;
    public CareerController(CareerService service) { this.service = service; }
    @GetMapping public List<RoleDto> list() { return service.listRoles(); }
    @PostMapping("/select/{roleId}") public UserDto select(Authentication auth, @PathVariable Long roleId) { return service.selectRole(auth, roleId); }
    @GetMapping("/selected") public Map<String, Object> selected(Authentication auth) {
        UserDto user = service.profile(auth); return Map.of("role", service.dashboard(auth).getOrDefault("role", ""));
    }
}