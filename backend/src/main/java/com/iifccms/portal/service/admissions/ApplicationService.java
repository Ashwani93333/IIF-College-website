package com.iifccms.portal.service.admissions;

import com.iifccms.portal.entity.admissions.Application;
import com.iifccms.portal.entity.courses.Course;
import com.iifccms.portal.repository.admissions.ApplicationRepository;
import com.iifccms.portal.repository.courses.CourseRepository;
import com.iifccms.portal.service.notifications.ApplicationEmailService;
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
    private final ApplicationEmailService applicationEmailService;

    public Application submitApplication(Application application, Long courseId) {
        if (courseId != null) {
            Course course = courseRepository.findById(courseId)
                    .orElseThrow(() -> new RuntimeException("Selected course not found: " + courseId));
            application.setCourse(course);
            if (application.getProgramme() == null) {
                application.setProgramme(course.getCourseCode());
            }
        } else if (application.getProgramme() != null && !application.getProgramme().isBlank()) {
            courseRepository.findByCourseCodeIgnoreCase(application.getProgramme().trim())
                    .ifPresent(application::setCourse);
        }

        if (application.getParentName() == null && application.getFatherName() != null) {
            application.setParentName(application.getFatherName());
        }
        if (application.getParentPhone() == null && application.getAlternatePhone() != null) {
            application.setParentPhone(application.getAlternatePhone());
        }
        if (application.getAddressLine() == null && application.getMailingAddress() != null) {
            application.setAddressLine(application.getMailingAddress());
        }

        application.setApplicationId(generateApplicationId());

        // Calculate scholarship discount percentage automatically based on 12th percentage
        BigDecimal percentage = application.getTwelfthPercentage();
        if (percentage != null) {
            if (percentage.compareTo(new BigDecimal("80.00")) >= 0) {
                application.setScholarshipApplied("Topper / Distinction Concession (25% Waiver)");
                application.setScholarshipPercentage(new BigDecimal("25.00"));
            } else if (percentage.compareTo(new BigDecimal("70.00")) >= 0) {
                application.setScholarshipApplied("Academic Merit Concession (15% Waiver)");
                application.setScholarshipPercentage(new BigDecimal("15.00"));
            } else if (percentage.compareTo(new BigDecimal("60.00")) >= 0) {
                application.setScholarshipApplied("Merit / Means Concession (10% Waiver)");
                application.setScholarshipPercentage(new BigDecimal("10.00"));
            } else {
                application.setScholarshipApplied("Standard Tuition Fee (No Waiver)");
                application.setScholarshipPercentage(BigDecimal.ZERO);
            }
        }

        application.setStatus("SUBMITTED");
        Application saved = applicationRepository.save(application);

        // Dispatch candidate + administration notifications without blocking
        // the public submission. Failures are logged and never roll back.
        applicationEmailService.sendApplicationSubmittedEmails(saved);

        return saved;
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

    public void deleteApplication(Long id) {
        applicationRepository.deleteById(id);
    }

    private String generateApplicationId() {
        int randomNum = 1000 + new Random().nextInt(9000);
        return "IIFCCMS-2026-" + randomNum;
    }
}
