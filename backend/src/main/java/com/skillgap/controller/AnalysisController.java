package com.skillgap.controller;

import com.skillgap.dto.ApiDtos.ReportDto;
import com.skillgap.service.CareerService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/analysis")
public class AnalysisController {
    private final CareerService service;
    public AnalysisController(CareerService service) { this.service = service; }
    @PostMapping public ReportDto analyze(Authentication auth) { return service.analyze(auth); }
    @GetMapping("/latest") public ReportDto latest(Authentication auth) { return service.latest(auth); }
    @GetMapping("/reports") public List<ReportDto> reports(Authentication auth) { return service.listReports(auth); }
}