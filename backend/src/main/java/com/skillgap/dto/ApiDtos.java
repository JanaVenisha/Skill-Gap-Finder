package com.skillgap.dto;

import jakarta.validation.constraints.*;
import java.time.Instant;
import java.util.List;

public final class ApiDtos {
    private ApiDtos() {}
    public record RegisterRequest(@NotBlank @Size(max = 80) String name, @NotBlank @Email String email,
                                  @NotBlank @Size(min = 8, max = 72) String password) {}
    public record LoginRequest(@NotBlank @Email String email, @NotBlank String password) {}
    public record ProfileRequest(@NotBlank @Size(max = 80) String name, @Size(max = 500) String bio) {}
    public record SkillRequest(@NotBlank @Size(max = 100) String name) {}
    public record BulkSkillsRequest(@NotEmpty List<@NotBlank @Size(max = 100) String> skills) {}
    public record StatusRequest(@Pattern(regexp = "NOT_STARTED|IN_PROGRESS|COMPLETED") String status) {}
    public record TitleRequest(@NotBlank @Size(max = 120) String title) {}
    public record UserDto(Long id, String name, String email, String bio) {}
    public record SkillDto(Long id, String name, Instant addedAt) {}
    public record RoleDto(Long id, String name, String description, List<String> requiredSkills) {}
    public record ReportDto(Long id, String title, Long roleId, String roleName, int requiredCount, int matchedCount,
                            double matchPercentage, List<String> matchedSkills, List<String> missingSkills, Instant createdAt) {}
    public record ProgressDto(Long id, String skill, String status, Instant updatedAt) {}
    public record RoadmapDto(Long id, Long skillId, String skill, String status, List<String> steps) {}
    public record ForgotPasswordRequest(@NotBlank @Email String email) {}
    public record ResetPasswordRequest(@NotBlank @Email String email, @NotBlank @Size(min = 8, max = 72) String newPassword) {}
}