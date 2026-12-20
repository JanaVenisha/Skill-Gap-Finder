package com.skillgap.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity @Table(name = "user_skills", uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "skill_id"}))
public class UserSkill {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "user_id") private AppUser user;
    @ManyToOne(optional = false) @JoinColumn(name = "skill_id") private Skill skill;
    @Column(nullable = false) private Instant addedAt = Instant.now();
    public UserSkill() {}
    public UserSkill(AppUser user, Skill skill) { this.user = user; this.skill = skill; }
    public Long getId() { return id; }
    public AppUser getUser() { return user; }
    public Skill getSkill() { return skill; }
}