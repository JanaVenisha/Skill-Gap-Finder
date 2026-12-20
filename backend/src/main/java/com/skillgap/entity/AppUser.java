package com.skillgap.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "users")
public class AppUser {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 80) private String name;
    @Column(nullable = false, unique = true, length = 160) private String email;
    @Column(nullable = false) private String password;
    @Column(length = 500) private String bio;
    @ManyToOne @JoinColumn(name = "selected_career_role_id") private CareerRole selectedCareerRole;
    @Column(nullable = false) private Instant createdAt = Instant.now();
    public AppUser() {}
    public AppUser(String name, String email, String password) { this.name = name; this.email = email; this.password = password; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
    public CareerRole getSelectedCareerRole() { return selectedCareerRole; }
    public void setSelectedCareerRole(CareerRole selectedCareerRole) { this.selectedCareerRole = selectedCareerRole; }
    public Instant getCreatedAt() { return createdAt; }
}