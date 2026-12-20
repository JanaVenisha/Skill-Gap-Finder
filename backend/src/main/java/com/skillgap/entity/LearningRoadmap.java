package com.skillgap.entity;

import jakarta.persistence.*;

@Entity @Table(name = "learning_roadmaps", uniqueConstraints = @UniqueConstraint(columnNames = {"career_role_id", "skill_id"}))
public class LearningRoadmap {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "career_role_id") private CareerRole careerRole;
    @ManyToOne(optional = false) @JoinColumn(name = "skill_id") private Skill skill;
    @Column(length = 2000) private String steps;
    public LearningRoadmap() {}
    public LearningRoadmap(CareerRole role, Skill skill, String steps) { this.careerRole = role; this.skill = skill; this.steps = steps; }
    public Long getId() { return id; }
    public CareerRole getCareerRole() { return careerRole; }
    public Skill getSkill() { return skill; }
    public String getSteps() { return steps; }
}