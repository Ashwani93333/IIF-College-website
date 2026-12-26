package com.iifccms.portal.controller.publicportal;

import com.iifccms.portal.entity.faculty.*;
import com.iifccms.portal.entity.media.*;
import com.iifccms.portal.entity.portal.*;
import com.iifccms.portal.entity.courses.*;
import com.iifccms.portal.entity.facilities.*;
import com.iifccms.portal.entity.compliance.*;
import com.iifccms.portal.entity.updates.*;
import com.iifccms.portal.entity.admissions.*;
import com.iifccms.portal.entity.auth.*;
import com.iifccms.portal.entity.weblinks.*;
import com.iifccms.portal.entity.governance.*;
import com.iifccms.portal.service.portal.*;
import com.iifccms.portal.service.compliance.*;
import com.iifccms.portal.service.governance.*;
import com.iifccms.portal.service.courses.*;
import com.iifccms.portal.service.faculty.*;
import com.iifccms.portal.service.media.*;
import com.iifccms.portal.service.facilities.*;
import com.iifccms.portal.service.updates.*;
import com.iifccms.portal.service.admissions.*;
import com.iifccms.portal.service.auth.*;
import com.iifccms.portal.service.weblinks.*;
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
    private final PrincipalDeskService principalDeskService;
    private final ComplianceSocialService complianceSocialService;
    private final ScholarshipFeeService scholarshipFeeService;
    private final FacilityService facilityService;
    private final CampusUpdateService campusUpdateService;
    private final UniversityWeblinkService universityWeblinkService;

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
    @GetMapping("/notice-categories")
    public ResponseEntity<List<NoticeCategory>> getNoticeCategories() {
        return ResponseEntity.ok(noticeService.getNoticeCategories());
    }

    @GetMapping("/notices")
    public ResponseEntity<List<Notice>> getActiveNotices(@RequestParam(required = false) String category) {
        if (category != null && !category.isBlank()) {
            return ResponseEntity.ok(noticeService.getActiveNoticesByCategory(category));
        }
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

    // --- Gallery & Hero Slides (gallery powers both Campus Highlights and Photo Gallery) ---
    @GetMapping("/gallery")
    public ResponseEntity<List<MediaGallery>> getGallery(@RequestParam(required = false) String category) {
        return ResponseEntity.ok(mediaService.getPublicGalleryPhotos(category));
    }

    @GetMapping("/gallery/categories")
    public ResponseEntity<List<String>> getGalleryCategories() {
        return ResponseEntity.ok(mediaService.getGalleryCategories(true));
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
            @RequestParam(required = false) Long courseId) {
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

    // --- Principal's Desk ---
    @GetMapping("/principal-desk")
    public ResponseEntity<List<PrincipalDesk>> getPrincipalDesk() {
        return ResponseEntity.ok(principalDeskService.getActive());
    }

    // --- Approvals & Affiliations + Public Disclosure ---
    @GetMapping("/regulatory-docs")
    public ResponseEntity<List<RegulatoryDocument>> getRegulatoryDocs(@RequestParam String docType) {
        return ResponseEntity.ok(complianceSocialService.getActiveDocs(docType));
    }

    // --- Social Initiatives ---
    @GetMapping("/social-initiatives")
    public ResponseEntity<List<SocialInitiative>> getSocialInitiatives() {
        return ResponseEntity.ok(complianceSocialService.getActiveSocialInitiatives());
    }

    // --- Scholarships & Fee Particulars ---
    @GetMapping("/scholarships")
    public ResponseEntity<List<ScholarshipScheme>> getScholarships() {
        return ResponseEntity.ok(scholarshipFeeService.getActiveScholarships());
    }

    @GetMapping("/fee-particulars")
    public ResponseEntity<List<FeeParticular>> getFeeParticulars() {
        return ResponseEntity.ok(scholarshipFeeService.getActiveFeeParticulars());
    }

    // --- Facilities (Smart Classrooms, Central Library & Archives, Computer Centre) ---
    @GetMapping("/facilities")
    public ResponseEntity<List<FacilityItem>> getFacilities(@RequestParam(required = false) String sectionType) {
        if (sectionType != null && !sectionType.isBlank()) {
            return ResponseEntity.ok(facilityService.getActiveBySection(sectionType));
        }
        return ResponseEntity.ok(facilityService.getAll(null));
    }

    // --- Campus Updates (International Conference, Student Activities, Media Presence) ---
    @GetMapping("/campus-updates")
    public ResponseEntity<List<CampusUpdateItem>> getCampusUpdates(@RequestParam(required = false) String updateType) {
        if (updateType != null && !updateType.isBlank()) {
            return ResponseEntity.ok(campusUpdateService.getActiveByType(updateType));
        }
        return ResponseEntity.ok(campusUpdateService.getAll(null));
    }

    // --- CCS University Weblinks ---
    @GetMapping("/weblinks")
    public ResponseEntity<List<UniversityWeblink>> getWeblinks() {
        return ResponseEntity.ok(universityWeblinkService.getActive());
    }
}
