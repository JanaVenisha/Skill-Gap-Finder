package com.skillgap.controller;

import com.skillgap.dto.ApiDtos.ReportDto;
import com.skillgap.dto.ApiDtos.TitleRequest;
import com.skillgap.service.CareerService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/reports")
public class ReportController {
    private final CareerService service;
    public ReportController(CareerService service) { this.service = service; }
    @GetMapping public java.util.List<ReportDto> list(Authentication auth) { return service.listReports(auth); }
    @PutMapping("/{id}") public ReportDto rename(Authentication auth, @PathVariable Long id, @Valid @RequestBody TitleRequest request) { return service.renameReport(auth, id, request.title()); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(Authentication auth, @PathVariable Long id) { service.deleteReport(auth, id); }
}