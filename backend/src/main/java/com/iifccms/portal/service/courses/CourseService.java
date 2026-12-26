package com.iifccms.portal.service.courses;

import com.iifccms.portal.entity.courses.Course;
import com.iifccms.portal.repository.courses.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CourseService {

    private final CourseRepository courseRepository;

    @Transactional(readOnly = true)
    public List<Course> getAllCourses() {
        return courseRepository.findAllByOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<Course> getPublicActiveCourses() {
        return courseRepository.findByAdmissionsOpenTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public Course getCourseByCode(String code) {
        return courseRepository.findByCourseCode(code)
                .orElseThrow(() -> new RuntimeException("Course not found with code: " + code));
    }

    @Transactional(readOnly = true)
    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found with id: " + id));
    }

    public Course createCourse(Course course) {
        // Apply safe defaults for the non-null columns so that a course created
        // from the admin panel never fails when an optional field is left blank.
        if (course.getDurationYears() == null) course.setDurationYears(3);
        if (course.getTotalSemesters() == null) course.setTotalSemesters(6);
        if (course.getSeatIntake() == null) course.setSeatIntake(0);
        if (course.getAnnualTuitionFee() == null) course.setAnnualTuitionFee(java.math.BigDecimal.ZERO);
        if (course.getOtherCharges() == null) course.setOtherCharges(java.math.BigDecimal.ZERO);
        if (course.getTourFee() == null) course.setTourFee(java.math.BigDecimal.ZERO);
        if (course.getAdmissionsOpen() == null) course.setAdmissionsOpen(true);
        if (course.getDisplayOrder() == null) course.setDisplayOrder(0);
        if (course.getEligibilityCriteria() == null || course.getEligibilityCriteria().isBlank()) {
            course.setEligibilityCriteria("As per CCS University Meerut norms.");
        }
        if (course.getFullDescription() == null || course.getFullDescription().isBlank()) {
            course.setFullDescription(course.getShortDescription() != null ? course.getShortDescription() : "");
        }
        if (course.getSubjects() != null) {
            course.getSubjects().forEach(subject -> subject.setCourse(course));
        }
        return courseRepository.save(course);
    }

    public Course updateCourse(Long id, Course updated) {
        Course existing = getCourseById(id);
        existing.setTitle(updated.getTitle());
        existing.setCourseCode(updated.getCourseCode());
        existing.setShortDescription(updated.getShortDescription());
        existing.setFullDescription(updated.getFullDescription());
        existing.setDurationYears(updated.getDurationYears());
        existing.setTotalSemesters(updated.getTotalSemesters());
        existing.setEligibilityCriteria(updated.getEligibilityCriteria());
        existing.setSeatIntake(updated.getSeatIntake());
        existing.setAnnualTuitionFee(updated.getAnnualTuitionFee());
        existing.setOtherCharges(updated.getOtherCharges());
        existing.setSyllabusPdfUrl(updated.getSyllabusPdfUrl());
        existing.setDept(updated.getDept());
        existing.setCollegeCode(updated.getCollegeCode());
        existing.setPerSemesterFee(updated.getPerSemesterFee());
        existing.setTourFee(updated.getTourFee());
        existing.setTourNote(updated.getTourNote());
        existing.setTagline(updated.getTagline());
        existing.setPostcardImageUrl(updated.getPostcardImageUrl());
        existing.setCareerScopeJson(updated.getCareerScopeJson());
        existing.setHighlightsJson(updated.getHighlightsJson());
        existing.setAdmissionsOpen(updated.getAdmissionsOpen());
        existing.setDisplayOrder(updated.getDisplayOrder());
        // Replace the curriculum when the admin saves a semester subject list.
        if (updated.getSubjects() != null && !updated.getSubjects().isEmpty()) {
            existing.getSubjects().clear();
            updated.getSubjects().forEach(subject -> {
                subject.setId(null);
                subject.setCourse(existing);
                existing.getSubjects().add(subject);
            });
        }
        return courseRepository.save(existing);
    }

    public Course toggleAdmissions(Long id) {
        Course existing = getCourseById(id);
        existing.setAdmissionsOpen(!Boolean.TRUE.equals(existing.getAdmissionsOpen()));
        return courseRepository.save(existing);
    }

    public void deleteCourse(Long id) {
        courseRepository.deleteById(id);
    }
}
