package com.iifccms.portal.controller;

import com.iifccms.portal.entity.*;
import com.iifccms.portal.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/public")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class PublicPortalController {

    private final CourseService courseService;
    private final NoticeService noticeService;
    private final FacultyService facultyService;
    private final ApplicationService applicationService;
    private final GovernanceService governanceService;
    private final MediaService mediaService;
    private final InquiryService inquiryService;
    private final SiteConfigurationService configurationService;

    // --- Courses ---
    @GetMapping("/courses")
    public ResponseEntity<List<Course>> getPublicCourses() {
        return ResponseEntity.ok(courseService.getPublicActiveCourses());
    }

    @GetMapping("/courses/{code}")
    public ResponseEntity<Course> getCourseByCode(@PathVariable String code) {
        return ResponseEntity.ok(courseService.getCourseByCode(code));
    }

    // --- Notices & Circulars ---
    @GetMapping("/notices")
    public ResponseEntity<List<Notice>> getActiveNotices() {
        return ResponseEntity.ok(noticeService.getAllActiveNotices());
    }

    @GetMapping("/notices/pinned")
    public ResponseEntity<List<Notice>> getPinnedNotices() {
        return ResponseEntity.ok(noticeService.getPinnedNotices());
    }

    @GetMapping("/notices/{slug}")
    public ResponseEntity<Notice> getNoticeBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(noticeService.getNoticeBySlug(slug));
    }

    // --- Faculty Directory ---
    @GetMapping("/faculty")
    public ResponseEntity<List<Faculty>> getFaculty(@RequestParam(required = false) Integer departmentId) {
        if (departmentId != null) {
            return ResponseEntity.ok(facultyService.getFacultyByDepartment(departmentId));
        }
        return ResponseEntity.ok(facultyService.getAllActiveFaculty());
    }

    // --- Governance Members (Board of Governors, Managing Committee, Advisory Council) ---
    @GetMapping("/governance")
    public ResponseEntity<List<GovernanceMember>> getGovernanceMembers(@RequestParam(required = false) String committeeType) {
        if (committeeType != null && !committeeType.isBlank()) {
            return ResponseEntity.ok(governanceService.getMembersByCommittee(committeeType));
        }
        return ResponseEntity.ok(governanceService.getAllMembers());
    }

    // --- Testimonials ---
    @GetMapping("/testimonials")
    public ResponseEntity<List<Testimonial>> getTestimonials() {
        return ResponseEntity.ok(mediaService.getActiveTestimonials());
    }

    // --- Gallery & Hero Slides ---
    @GetMapping("/gallery")
    public ResponseEntity<List<MediaGallery>> getGallery(@RequestParam(required = false) String category) {
        return ResponseEntity.ok(mediaService.getGalleryPhotos(category));
    }

    @GetMapping("/hero-slides")
    public ResponseEntity<List<HeroSlide>> getHeroSlides() {
        return ResponseEntity.ok(mediaService.getActiveHeroSlides());
    }

    // --- Global Site Configurations & Marquee ---
    @GetMapping("/configurations")
    public ResponseEntity<Map<String, String>> getConfigurations() {
        return ResponseEntity.ok(configurationService.getPublicConfigurations());
    }

    // --- Admissions Application Desk ---
    @PostMapping("/admissions/apply")
    public ResponseEntity<Application> submitAdmissionApplication(
            @RequestBody Application application,
            @RequestParam Long courseId) {
        Application saved = applicationService.submitApplication(application, courseId);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping("/admissions/status/{appId}")
    public ResponseEntity<Application> getApplicationStatus(@PathVariable String appId) {
        return ResponseEntity.ok(applicationService.getApplicationByPublicId(appId));
    }

    // --- Inquiries Desk ---
    @PostMapping("/inquiries")
    public ResponseEntity<Inquiry> submitInquiry(@RequestBody Inquiry inquiry) {
        Inquiry saved = inquiryService.submitInquiry(inquiry);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
