package com.skillgap.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity @Table(name = "analysis_reports")
public class AnalysisReport {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "user_id") private AppUser user;
    @ManyToOne(optional = false) @JoinColumn(name = "career_role_id") private CareerRole careerRole;
    @Column(nullable = false) private int matchedCount;
    @Column(nullable = false) private int requiredCount;
    @Column(nullable = false) private double matchPercentage;
    @Column(nullable = false) private Instant createdAt = Instant.now();
    @Column(length = 120) private String title = "Skill gap analysis";
    @Column(length = 4000) private String matchedSkills = "";
    @Column(length = 4000) private String missingSkills = "";
    public AnalysisReport() {}
    public AnalysisReport(AppUser user, CareerRole role, int matched, int required, double percentage, String matchedSkills, String missingSkills) {
        this.user = user; this.careerRole = role; this.matchedCount = matched; this.requiredCount = required;
        this.matchPercentage = percentage; this.matchedSkills = matchedSkills; this.missingSkills = missingSkills;
    }
    public Long getId() { return id; }
    public AppUser getUser() { return user; }
    public CareerRole getCareerRole() { return careerRole; }
    public int getMatchedCount() { return matchedCount; }
    public int getRequiredCount() { return requiredCount; }
    public double getMatchPercentage() { return matchPercentage; }
    public Instant getCreatedAt() { return createdAt; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getMatchedSkills() { return matchedSkills; }
    public String getMissingSkills() { return missingSkills; }
}