package com.skillgap.repository;
import com.skillgap.entity.RequiredSkill;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface RequiredSkillRepository extends JpaRepository<RequiredSkill, Long> { List<RequiredSkill> findByCareerRoleId(Long roleId); }