package com.skillgap.controller;

import com.skillgap.dto.ApiDtos.*;
import com.skillgap.service.CareerService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
public class LearningController {
    private final CareerService service;
    public LearningController(CareerService service) { this.service = service; }
    @GetMapping("/api/roadmap") public List<RoadmapDto> roadmap(Authentication auth) { return service.roadmap(auth); }
    @PatchMapping("/api/learning/{id}") public ProgressDto update(Authentication auth, @PathVariable Long id, @Valid @RequestBody StatusRequest request) { return service.updateProgress(auth, id, request.status()); }
    @GetMapping("/api/progress") public Map<String, Object> progress(Authentication auth) { return service.progressSummary(auth); }
    @GetMapping("/api/recommendations") public Map<String, Object> recommendations(Authentication auth) { return service.recommendations(auth); }
}