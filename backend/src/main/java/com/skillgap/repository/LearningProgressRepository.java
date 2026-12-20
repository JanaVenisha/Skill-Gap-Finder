package com.skillgap.repository;
import com.skillgap.entity.LearningProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
public interface LearningProgressRepository extends JpaRepository<LearningProgress, Long> {
    List<LearningProgress> findByUserId(Long userId);
    Optional<LearningProgress> findByIdAndUserId(Long id, Long userId);
    Optional<LearningProgress> findByUserIdAndSkillId(Long userId, Long skillId);
}