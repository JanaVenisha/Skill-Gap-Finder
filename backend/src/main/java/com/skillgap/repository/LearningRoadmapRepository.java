package com.skillgap.repository;
import com.skillgap.entity.LearningRoadmap;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface LearningRoadmapRepository extends JpaRepository<LearningRoadmap, Long> { Optional<LearningRoadmap> findByCareerRoleIdAndSkillId(Long roleId, Long skillId); }