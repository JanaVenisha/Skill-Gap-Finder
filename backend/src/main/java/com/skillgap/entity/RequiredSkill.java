package com.skillgap.entity;

import jakarta.persistence.*;

@Entity @Table(name = "required_skills", uniqueConstraints = @UniqueConstraint(columnNames = {"career_role_id", "skill_id"}))
public class RequiredSkill {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(optional = false) @JoinColumn(name = "career_role_id") private CareerRole careerRole;
    @ManyToOne(optional = false) @JoinColumn(name = "skill_id") private Skill skill;
    public RequiredSkill() {}
    public RequiredSkill(CareerRole careerRole, Skill skill) { this.careerRole = careerRole; this.skill = skill; }
    public Long getId() { return id; }
    public CareerRole getCareerRole() { return careerRole; }
    public Skill getSkill() { return skill; }
}