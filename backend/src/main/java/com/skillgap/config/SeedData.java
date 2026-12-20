package com.skillgap.config;

import com.skillgap.entity.*;
import com.skillgap.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Configuration
public class SeedData {
    private static final Map<String, List<String>> CAREERS = new LinkedHashMap<>();
    static {
        CAREERS.put("Java Developer", List.of("Java", "SQL", "JDBC", "Spring Boot", "Hibernate", "Git", "REST APIs"));
        CAREERS.put("Python Developer", List.of("Python", "SQL", "Git", "REST APIs", "Django", "Testing"));
        CAREERS.put("Full Stack Developer", List.of("HTML", "CSS", "JavaScript", "React", "Java", "Spring Boot", "SQL", "Git"));
        CAREERS.put("Frontend Developer", List.of("HTML", "CSS", "JavaScript", "React", "Accessibility", "Git"));
        CAREERS.put("Backend Developer", List.of("Java", "REST APIs", "SQL", "Spring Boot", "Docker", "Git", "Testing"));
        CAREERS.put("Software Tester", List.of("Testing", "Java", "SQL", "Selenium", "API Testing", "Git"));
        CAREERS.put("Data Analyst", List.of("Python", "SQL", "Excel", "Data Visualization", "Statistics", "Tableau"));
        CAREERS.put("UI/UX Designer", List.of("Figma", "User Research", "Wireframing", "Prototyping", "Accessibility", "Visual Design"));
    }
    @Bean CommandLineRunner seed(CareerRoleRepository roles, SkillRepository skills, RequiredSkillRepository required, LearningRoadmapRepository roadmaps) {
        return args -> seedRoles(roles, skills, required, roadmaps);
    }
    @Transactional void seedRoles(CareerRoleRepository roles, SkillRepository skills, RequiredSkillRepository required, LearningRoadmapRepository roadmaps) {
        CAREERS.forEach((name, skillNames) -> {
            CareerRole role = roles.findByName(name).orElseGet(() -> roles.save(new CareerRole(name, "Core skills for a " + name + " career.")));
            for (String skillName : skillNames) {
                Skill skill = skills.findByNameIgnoreCase(skillName).orElseGet(() -> skills.save(new Skill(skillName)));
                if (required.findByCareerRoleId(role.getId()).stream().noneMatch(rs -> rs.getSkill().getId().equals(skill.getId()))) required.save(new RequiredSkill(role, skill));
                roadmaps.findByCareerRoleIdAndSkillId(role.getId(), skill.getId()).orElseGet(() -> roadmaps.save(new LearningRoadmap(role, skill, String.join("\n", defaultRoadmap(skillName)))));
            }
        });
    }
    private List<String> defaultRoadmap(String skill) {
        return switch (skill) {
            case "Spring Boot" -> List.of("Learn Spring Boot basics", "Understand dependency injection", "Build REST APIs", "Connect Spring Boot with MySQL", "Develop a mini project");
            case "Hibernate" -> List.of("Learn ORM concepts", "Understand entity mapping", "Practice CRUD operations", "Explore JPA relationships", "Build database integration");
            case "React" -> List.of("Learn components and JSX", "Practice props and state", "Build forms and routing", "Connect to an API", "Create a portfolio project");
            default -> List.of("Learn the fundamentals of " + skill, "Practice core concepts", "Complete a guided exercise", "Build a practical mini project", "Review and document your work");
        };
    }
}