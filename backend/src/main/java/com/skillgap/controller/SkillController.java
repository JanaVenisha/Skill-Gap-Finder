package com.skillgap.controller;

import com.skillgap.dto.ApiDtos.*;
import com.skillgap.service.CareerService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/skills")
public class SkillController {
    private final CareerService service;
    public SkillController(CareerService service) { this.service = service; }
    @GetMapping public List<SkillDto> list(Authentication auth) { return service.listSkills(auth); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public List<SkillDto> add(Authentication auth, @Valid @RequestBody SkillRequest request) { return service.addSkills(auth, List.of(request.name())); }
    @PostMapping("/bulk") public List<SkillDto> addBulk(Authentication auth, @Valid @RequestBody BulkSkillsRequest request) { return service.addSkills(auth, request.skills()); }
    @PutMapping("/{id}") public SkillDto update(Authentication auth, @PathVariable Long id, @Valid @RequestBody SkillRequest request) { return service.updateSkill(auth, id, request.name()); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(Authentication auth, @PathVariable Long id) { service.deleteSkill(auth, id); }
}