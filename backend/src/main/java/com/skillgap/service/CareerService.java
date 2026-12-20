package com.skillgap.service;

import com.skillgap.dto.ApiDtos.*;
import com.skillgap.entity.*;
import com.skillgap.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class CareerService {
    private final CurrentUserService currentUser;
    private final SkillRepository skills;
    private final UserSkillRepository userSkills;
    private final CareerRoleRepository roles;
    private final RequiredSkillRepository requiredSkills;
    private final AnalysisReportRepository reports;
    private final LearningProgressRepository progress;
    private final LearningRoadmapRepository roadmaps;

    public CareerService(CurrentUserService currentUser, SkillRepository skills, UserSkillRepository userSkills,
                         CareerRoleRepository roles, RequiredSkillRepository requiredSkills, AnalysisReportRepository reports,
                         LearningProgressRepository progress, LearningRoadmapRepository roadmaps) {
        this.currentUser = currentUser; this.skills = skills; this.userSkills = userSkills; this.roles = roles;
        this.requiredSkills = requiredSkills; this.reports = reports; this.progress = progress; this.roadmaps = roadmaps;
    }
    private AppUser user(org.springframework.security.core.Authentication auth) { return currentUser.get(auth); }
    private static String normalize(String value) { return value.trim().replaceAll("\\s+", " "); }
    private Skill skill(String name) { return skills.findByNameIgnoreCase(normalize(name)).orElseGet(() -> skills.save(new Skill(normalize(name)))); }
    private CareerRole role(AppUser user) { return Optional.ofNullable(user.getSelectedCareerRole()).orElseThrow(() -> new IllegalArgumentException("Choose a career role first")); }
    public UserDto profile(org.springframework.security.core.Authentication auth) { AppUser u = user(auth); return new UserDto(u.getId(), u.getName(), u.getEmail(), u.getBio()); }
    @Transactional public UserDto updateProfile(org.springframework.security.core.Authentication auth, ProfileRequest request) {
        AppUser u = user(auth); u.setName(normalize(request.name())); u.setBio(request.bio() == null ? "" : request.bio().trim());
        return new UserDto(u.getId(), u.getName(), u.getEmail(), u.getBio());
    }
    public List<SkillDto> listSkills(org.springframework.security.core.Authentication auth) {
        return userSkills.findByUserIdOrderBySkillName(user(auth).getId()).stream().map(us -> new SkillDto(us.getSkill().getId(), us.getSkill().getName(), null)).toList();
    }
    @Transactional public List<SkillDto> addSkills(org.springframework.security.core.Authentication auth, List<String> names) {
        AppUser owner = user(auth);
        for (String name : new LinkedHashSet<>(names.stream().map(CareerService::normalize).filter(s -> !s.isBlank()).toList())) {
            Skill skill = skill(name);
            if (!userSkills.existsByUserIdAndSkillId(owner.getId(), skill.getId())) userSkills.save(new UserSkill(owner, skill));
        }
        return listSkills(auth);
    }
    @Transactional public SkillDto updateSkill(org.springframework.security.core.Authentication auth, Long id, String name) {
        AppUser owner = user(auth);
        UserSkill item = userSkills.findByIdAndUserId(id, owner.getId()).orElseThrow(() -> new NoSuchElementException("Skill not found"));
        Skill target = skill(name);
        if (!target.getId().equals(item.getSkill().getId()) && userSkills.existsByUserIdAndSkillId(owner.getId(), target.getId())) throw new IllegalArgumentException("You already added that skill");
        userSkills.delete(item); UserSkill saved = userSkills.save(new UserSkill(owner, target));
        return new SkillDto(saved.getSkill().getId(), saved.getSkill().getName(), null);
    }
    public void deleteSkill(org.springframework.security.core.Authentication auth, Long id) {
        UserSkill item = userSkills.findByIdAndUserId(id, user(auth).getId()).orElseThrow(() -> new NoSuchElementException("Skill not found"));
        progress.findByUserIdAndSkillId(item.getUser().getId(), item.getSkill().getId()).ifPresent(progress::delete); userSkills.delete(item);
    }
    public List<RoleDto> listRoles() {
        return roles.findAll().stream().map(r -> new RoleDto(r.getId(), r.getName(), r.getDescription(), requiredSkills.findByCareerRoleId(r.getId()).stream().map(rs -> rs.getSkill().getName()).toList())).toList();
    }
    @Transactional public UserDto selectRole(org.springframework.security.core.Authentication auth, Long roleId) {
        AppUser owner = user(auth); owner.setSelectedCareerRole(roles.findById(roleId).orElseThrow(() -> new NoSuchElementException("Career role not found")));
        return new UserDto(owner.getId(), owner.getName(), owner.getEmail(), owner.getBio());
    }
    @Transactional public ReportDto analyze(org.springframework.security.core.Authentication auth) {
        AppUser owner = user(auth); CareerRole selected = role(owner);
        Set<String> owned = userSkills.findByUserIdOrderBySkillName(owner.getId()).stream().map(us -> us.getSkill().getName().toLowerCase(Locale.ROOT)).collect(Collectors.toSet());
        List<String> required = requiredSkills.findByCareerRoleId(selected.getId()).stream().map(rs -> rs.getSkill().getName()).distinct().toList();
        List<String> matched = required.stream().filter(s -> owned.contains(s.toLowerCase(Locale.ROOT))).toList();
        List<String> missing = required.stream().filter(s -> !owned.contains(s.toLowerCase(Locale.ROOT))).toList();
        double pct = required.isEmpty() ? 0 : Math.round(matched.size() * 1000.0 / required.size()) / 10.0;
        AnalysisReport report = reports.save(new AnalysisReport(owner, selected, matched.size(), required.size(), pct, String.join("\n", matched), String.join("\n", missing)));
        for (String name : missing) {
            Skill item = skill(name);
            progress.findByUserIdAndSkillId(owner.getId(), item.getId()).orElseGet(() -> progress.save(new LearningProgress(owner, item)));
        }
        return toReport(report);
    }
    public ReportDto latest(org.springframework.security.core.Authentication auth) {
        return reports.findByUserIdOrderByCreatedAtDesc(user(auth).getId()).stream().findFirst().map(this::toReport).orElseThrow(() -> new NoSuchElementException("No analysis yet"));
    }
    public List<ReportDto> listReports(org.springframework.security.core.Authentication auth) { return reports.findByUserIdOrderByCreatedAtDesc(user(auth).getId()).stream().map(this::toReport).toList(); }
    @Transactional public ReportDto renameReport(org.springframework.security.core.Authentication auth, Long id, String title) {
        AnalysisReport report = reports.findByIdAndUserId(id, user(auth).getId()).orElseThrow(() -> new NoSuchElementException("Report not found"));
        report.setTitle(normalize(title)); return toReport(report);
    }
    public void deleteReport(org.springframework.security.core.Authentication auth, Long id) {
        reports.delete(reports.findByIdAndUserId(id, user(auth).getId()).orElseThrow(() -> new NoSuchElementException("Report not found")));
    }
    private ReportDto toReport(AnalysisReport r) {
        return new ReportDto(r.getId(), r.getTitle(), r.getCareerRole().getId(), r.getCareerRole().getName(), r.getRequiredCount(), r.getMatchedCount(), r.getMatchPercentage(), lines(r.getMatchedSkills()), lines(r.getMissingSkills()), r.getCreatedAt());
    }
    private List<String> lines(String value) { return value == null || value.isBlank() ? List.of() : Arrays.asList(value.split("\\n")); }
    public List<ProgressDto> getProgress(org.springframework.security.core.Authentication auth) {
        AppUser owner = user(auth);
        return progress.findByUserId(owner.getId()).stream().map(p -> new ProgressDto(p.getId(), p.getSkill().getName(), p.getStatus(), p.getUpdatedAt())).toList();
    }
    @Transactional public ProgressDto updateProgress(org.springframework.security.core.Authentication auth, Long id, String status) {
        LearningProgress item = progress.findByIdAndUserId(id, user(auth).getId()).orElseThrow(() -> new NoSuchElementException("Learning item not found"));
        item.setStatus(status); return new ProgressDto(item.getId(), item.getSkill().getName(), item.getStatus(), item.getUpdatedAt());
    }
    public List<RoadmapDto> roadmap(org.springframework.security.core.Authentication auth) {
        AppUser owner = user(auth); CareerRole selected = role(owner);
        ReportDto latest = latest(auth); Set<String> missing = new HashSet<>(latest.missingSkills());
        return requiredSkills.findByCareerRoleId(selected.getId()).stream().map(RequiredSkill::getSkill).filter(s -> missing.contains(s.getName())).map(s -> {
            LearningProgress p = progress.findByUserIdAndSkillId(owner.getId(), s.getId()).orElseGet(() -> progress.save(new LearningProgress(owner, s)));
            LearningRoadmap roadmap = roadmaps.findByCareerRoleIdAndSkillId(selected.getId(), s.getId()).orElse(null);
            return new RoadmapDto(p.getId(), s.getId(), s.getName(), p.getStatus(), roadmap == null ? defaultSteps(s.getName()) : lines(roadmap.getSteps()));
        }).toList();
    }
    private List<String> defaultSteps(String skill) {
        Map<String, List<String>> guides = Map.of(
                "spring boot", List.of("Learn Spring Boot fundamentals", "Understand dependency injection", "Build REST APIs", "Connect an application to MySQL", "Ship a small portfolio project"),
                "hibernate", List.of("Learn ORM concepts", "Map entities and relationships", "Practice CRUD operations", "Explore transactions", "Build a database-backed feature"),
                "react", List.of("Learn components and JSX", "Practice props and state", "Build forms and routing", "Connect to a REST API", "Deploy a small application"),
                "sql", List.of("Practice SELECT and filtering", "Learn joins and aggregation", "Design normalized tables", "Add indexes and constraints", "Analyze a sample dataset"));
        return guides.getOrDefault(skill.toLowerCase(Locale.ROOT), List.of("Learn the fundamentals of " + skill, "Practice core concepts", "Follow a guided exercise", "Build a small practical project", "Review and document what you learned"));
    }
    public Map<String, Object> dashboard(org.springframework.security.core.Authentication auth) {
        AppUser owner = user(auth); List<SkillDto> ownSkills = listSkills(auth); List<ReportDto> ownReports = listReports(auth);
        Map<String, Object> result = new LinkedHashMap<>(); result.put("name", owner.getName()); result.put("skillCount", ownSkills.size());
        result.put("role", owner.getSelectedCareerRole() == null ? null : owner.getSelectedCareerRole().getName());
        result.put("matchPercentage", ownReports.isEmpty() ? 0 : ownReports.get(0).matchPercentage());
        result.put("matchedCount", ownReports.isEmpty() ? 0 : ownReports.get(0).matchedCount());
        result.put("missingCount", ownReports.isEmpty() ? 0 : ownReports.get(0).missingSkills().size());
        result.put("recentAnalysis", ownReports.isEmpty() ? null : ownReports.get(0));
        result.put("completedLearning", progress.findByUserId(owner.getId()).stream().filter(p -> "COMPLETED".equals(p.getStatus())).count());
        result.put("learningItems", progress.findByUserId(owner.getId()).size());
        result.put("recommendedSkills", ownReports.isEmpty() ? List.of() : ownReports.get(0).missingSkills().stream().limit(4).toList());
        result.put("reports", ownReports.stream().limit(8).toList()); return result;
    }
    public Map<String, Object> recommendations(org.springframework.security.core.Authentication auth) {
        ReportDto report = latest(auth); List<Map<String, String>> suggestions = new ArrayList<>();
        for (int i = 0; i < report.missingSkills().size(); i++) {
            String s = report.missingSkills().get(i);
            suggestions.add(Map.of("skill", s, "order", String.valueOf(i + 1), "project", "Build a small " + s + " portfolio feature", "resource", "Official " + s + " documentation", "tip", "Add one demonstrable " + s + " example to your portfolio."));
        }
        return Map.of("role", report.roleName(), "suggestions", suggestions);
    }
    public Map<String, Object> progressSummary(org.springframework.security.core.Authentication auth) {
        List<ReportDto> all = listReports(auth); List<ProgressDto> learning = getProgress(auth);
        return Map.of("reports", all.stream().map(r -> Map.of("date", r.createdAt().toString(), "matchPercentage", r.matchPercentage(), "role", r.roleName())).toList(),
                "completed", learning.stream().filter(p -> "COMPLETED".equals(p.status())).count(), "inProgress", learning.stream().filter(p -> "IN_PROGRESS".equals(p.status())).count(),
                "remaining", learning.stream().filter(p -> !"COMPLETED".equals(p.status())).count());
    }
}