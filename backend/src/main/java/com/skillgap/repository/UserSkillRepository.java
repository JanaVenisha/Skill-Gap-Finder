package com.skillgap.repository;
import com.skillgap.entity.UserSkill;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
public interface UserSkillRepository extends JpaRepository<UserSkill, Long> {
    List<UserSkill> findByUserIdOrderBySkillName(Long userId);
    Optional<UserSkill> findByIdAndUserId(Long id, Long userId);
    boolean existsByUserIdAndSkillId(Long userId, Long skillId);
}