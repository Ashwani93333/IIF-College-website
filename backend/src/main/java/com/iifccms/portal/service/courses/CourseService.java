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
        existing.setAdmissionsOpen(updated.getAdmissionsOpen());
        existing.setDisplayOrder(updated.getDisplayOrder());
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
