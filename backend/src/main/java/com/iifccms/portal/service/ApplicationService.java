package com.iifccms.portal.service;

import com.iifccms.portal.entity.Application;
import com.iifccms.portal.entity.Course;
import com.iifccms.portal.repository.ApplicationRepository;
import com.iifccms.portal.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Random;

@Service
@RequiredArgsConstructor
@Transactional
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final CourseRepository courseRepository;

    public Application submitApplication(Application application, Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Selected course not found: " + courseId));

        application.setCourse(course);
        application.setApplicationId(generateApplicationId());

        // Calculate scholarship discount percentage automatically based on 12th percentage
        BigDecimal percentage = application.getTwelfthPercentage();
        if (percentage != null) {
            if (percentage.compareTo(new BigDecimal("85.00")) >= 0) {
                application.setScholarshipApplied("Merit Waiver - Tier 1");
                application.setScholarshipPercentage(new BigDecimal("25.00"));
            } else if (percentage.compareTo(new BigDecimal("75.00")) >= 0) {
                application.setScholarshipApplied("Merit Waiver - Tier 2");
                application.setScholarshipPercentage(new BigDecimal("15.00"));
            } else if (percentage.compareTo(new BigDecimal("65.00")) >= 0) {
                application.setScholarshipApplied("Merit Waiver - Tier 3");
                application.setScholarshipPercentage(new BigDecimal("10.00"));
            } else {
                application.setScholarshipApplied("General Admission");
                application.setScholarshipPercentage(BigDecimal.ZERO);
            }
        }

        application.setStatus("SUBMITTED");
        return applicationRepository.save(application);
    }

    @Transactional(readOnly = true)
    public Page<Application> getAllApplications(String status, Long courseId, String search, Pageable pageable) {
        boolean hasStatus = status != null && !status.isBlank();
        boolean hasCourse = courseId != null;
        boolean hasSearch = search != null && !search.isBlank();

        if (!hasStatus && !hasCourse && !hasSearch) {
            return applicationRepository.findAll(pageable);
        }

        String searchPattern = hasSearch ? "%" + search.trim().toLowerCase() + "%" : null;
        String cleanStatus = hasStatus ? status.trim() : null;
        return applicationRepository.searchApplications(cleanStatus, courseId, searchPattern, pageable);
    }

    @Transactional(readOnly = true)
    public Application getApplicationById(Long id) {
        return applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public Application getApplicationByPublicId(String applicationId) {
        return applicationRepository.findByApplicationId(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found: " + applicationId));
    }

    public Application updateStatus(Long id, String status, String counselorNotes) {
        Application app = getApplicationById(id);
        app.setStatus(status);
        if (counselorNotes != null && !counselorNotes.isBlank()) {
            app.setCounselorNotes(counselorNotes);
        }
        return applicationRepository.save(app);
    }

    private String generateApplicationId() {
        int randomNum = 1000 + new Random().nextInt(9000);
        return "IIFCCMS-2026-" + randomNum;
    }
}
