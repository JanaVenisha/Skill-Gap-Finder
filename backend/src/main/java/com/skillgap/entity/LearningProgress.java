package com.skillgap.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity @Table(name = "learning_progress", uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "skill_id"}))
public class LearningProgress {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "user_id") private AppUser user;
    @ManyToOne(optional = false) @JoinColumn(name = "skill_id") private Skill skill;
    @Column(nullable = false, length = 20) private String status = "NOT_STARTED";
    @Column(nullable = false) private Instant updatedAt = Instant.now();
    public LearningProgress() {}
    public LearningProgress(AppUser user, Skill skill) { this.user = user; this.skill = skill; }
    public Long getId() { return id; }
    public AppUser getUser() { return user; }
    public Skill getSkill() { return skill; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; this.updatedAt = Instant.now(); }
    public Instant getUpdatedAt() { return updatedAt; }
}