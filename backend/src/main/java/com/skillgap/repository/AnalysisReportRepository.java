package com.skillgap.repository;
import com.skillgap.entity.AnalysisReport;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
public interface AnalysisReportRepository extends JpaRepository<AnalysisReport, Long> {
    List<AnalysisReport> findByUserIdOrderByCreatedAtDesc(Long userId);
    Optional<AnalysisReport> findByIdAndUserId(Long id, Long userId);
}