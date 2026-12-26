package com.iifccms.portal.controller.admin;

import com.iifccms.portal.dto.dashboard.DashboardStatsDto;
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
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AdminPortalController {

    private final DashboardService dashboardService;
    private final ApplicationService applicationService;
    private final CourseService courseService;
    private final NoticeService noticeService;
    private final FacultyService facultyService;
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

    // --- 1. Dashboard Overview Metrics ---
    @GetMapping("/dashboard/stats")
    public ResponseEntity<DashboardStatsDto> getDashboardStats() {
        return ResponseEntity.ok(dashboardService.getDashboardStats());
    }

    // --- 2. Admissions Desk ---
    @GetMapping("/admissions")
    public ResponseEntity<Page<Application>> getAdmissions(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) Long courseId,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "submittedAt"));
        return ResponseEntity.ok(applicationService.getAllApplications(status, courseId, search, pageable));
    }

    @GetMapping("/admissions/{id}")
    public ResponseEntity<Application> getAdmissionById(@PathVariable Long id) {
        return ResponseEntity.ok(applicationService.getApplicationById(id));
    }

    @PatchMapping("/admissions/{id}/status")
    public ResponseEntity<Application> updateAdmissionStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> payload) {
        String status = payload.get("status");
        String notes = payload.get("counselorNotes");
        return ResponseEntity.ok(applicationService.updateStatus(id, status, notes));
    }

    @DeleteMapping("/admissions/{id}")
    public ResponseEntity<Void> deleteAdmission(@PathVariable Long id) {
        applicationService.deleteApplication(id);
        return ResponseEntity.noContent().build();
    }

    // --- 3. Academic Courses ---
    @GetMapping("/courses")
    public ResponseEntity<List<Course>> getAllCourses() {
        return ResponseEntity.ok(courseService.getAllCourses());
    }

    @PostMapping("/courses")
    public ResponseEntity<Course> createCourse(@RequestBody Course course) {
        return ResponseEntity.status(HttpStatus.CREATED).body(courseService.createCourse(course));
    }

    @PutMapping("/courses/{id}")
    public ResponseEntity<Course> updateCourse(@PathVariable Long id, @RequestBody Course course) {
        return ResponseEntity.ok(courseService.updateCourse(id, course));
    }

    @PatchMapping("/courses/{id}/toggle-admissions")
    public ResponseEntity<Course> toggleCourseAdmissions(@PathVariable Long id) {
        return ResponseEntity.ok(courseService.toggleAdmissions(id));
    }

    @DeleteMapping("/courses/{id}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
        courseService.deleteCourse(id);
        return ResponseEntity.noContent().build();
    }

    // --- 4. Notices & Circulars ---
    @GetMapping("/notice-categories")
    public ResponseEntity<List<NoticeCategory>> getNoticeCategories() {
        return ResponseEntity.ok(noticeService.getNoticeCategories());
    }

    @GetMapping("/notices")
    public ResponseEntity<List<Notice>> getAllNotices(@RequestParam(required = false) String category) {
        if (category != null && !category.isBlank()) {
            return ResponseEntity.ok(noticeService.getAdminNoticesByCategory(category));
        }
        return ResponseEntity.ok(noticeService.getAllAdminNotices());
    }

    @PostMapping("/notices")
    public ResponseEntity<Notice> createNotice(
            @RequestBody Notice notice,
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(required = false) String category) {
        return ResponseEntity.status(HttpStatus.CREATED).body(noticeService.createNotice(notice, categoryId, category));
    }

    @PutMapping("/notices/{id}")
    public ResponseEntity<Notice> updateNotice(
            @PathVariable Long id,
            @RequestBody Notice notice,
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(required = false) String category) {
        return ResponseEntity.ok(noticeService.updateNotice(id, notice, categoryId, category));
    }

    @DeleteMapping("/notices/{id}")
    public ResponseEntity<Void> deleteNotice(@PathVariable Long id) {
        noticeService.deleteNotice(id);
        return ResponseEntity.noContent().build();
    }

    // --- 5. Faculty Directory ---
    @GetMapping("/faculty")
    public ResponseEntity<List<Faculty>> getAllFaculty() {
        return ResponseEntity.ok(facultyService.getAllActiveFaculty());
    }

    @PostMapping("/faculty")
    public ResponseEntity<Faculty> createFaculty(
            @RequestBody Faculty faculty,
            @RequestParam(required = false) Integer departmentId) {
        return ResponseEntity.status(HttpStatus.CREATED).body(facultyService.createFaculty(faculty, departmentId));
    }

    @PutMapping("/faculty/{id}")
    public ResponseEntity<Faculty> updateFaculty(
            @PathVariable Long id,
            @RequestBody Faculty faculty,
            @RequestParam(required = false) Integer departmentId) {
        return ResponseEntity.ok(facultyService.updateFaculty(id, faculty, departmentId));
    }

    @DeleteMapping("/faculty/{id}")
    public ResponseEntity<Void> deleteFaculty(@PathVariable Long id) {
        facultyService.deleteFaculty(id);
        return ResponseEntity.noContent().build();
    }

    // --- 6. Governance Members (Board of Governors, Managing Committee, Advisory Council) ---
    @GetMapping("/governance")
    public ResponseEntity<List<GovernanceMember>> getAllGovernanceMembers() {
        return ResponseEntity.ok(governanceService.getAllMembers());
    }

    @PostMapping("/governance")
    public ResponseEntity<GovernanceMember> createGovernanceMember(@RequestBody GovernanceMember member) {
        return ResponseEntity.status(HttpStatus.CREATED).body(governanceService.createMember(member));
    }

    @PutMapping("/governance/{id}")
    public ResponseEntity<GovernanceMember> updateGovernanceMember(
            @PathVariable Long id,
            @RequestBody GovernanceMember member) {
        return ResponseEntity.ok(governanceService.updateMember(id, member));
    }

    @DeleteMapping("/governance/{id}")
    public ResponseEntity<Void> deleteGovernanceMember(@PathVariable Long id) {
        governanceService.deleteMember(id);
        return ResponseEntity.noContent().build();
    }

    // --- 7. Media Gallery & Hero Slides (same records feed Highlights + Gallery) ---
    @GetMapping("/gallery")
    public ResponseEntity<List<MediaGallery>> getAllGallery(@RequestParam(required = false) String category) {
        return ResponseEntity.ok(mediaService.getAllGalleryPhotos(category));
    }

    @GetMapping("/gallery/categories")
    public ResponseEntity<List<String>> getGalleryCategories() {
        return ResponseEntity.ok(mediaService.getGalleryCategories(false));
    }

    @PostMapping("/gallery")
    public ResponseEntity<MediaGallery> createGalleryItem(@RequestBody MediaGallery item) {
        return ResponseEntity.status(HttpStatus.CREATED).body(mediaService.createGalleryItem(item));
    }

    @PutMapping("/gallery/{id}")
    public ResponseEntity<MediaGallery> updateGalleryItem(@PathVariable Long id, @RequestBody MediaGallery item) {
        return ResponseEntity.ok(mediaService.updateGalleryItem(id, item));
    }

    @DeleteMapping("/gallery/{id}")
    public ResponseEntity<Void> deleteGalleryItem(@PathVariable Long id) {
        mediaService.deleteGalleryItem(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/hero-slides")
    public ResponseEntity<List<HeroSlide>> getAllHeroSlides() {
        return ResponseEntity.ok(mediaService.getActiveHeroSlides());
    }

    @PostMapping("/hero-slides")
    public ResponseEntity<HeroSlide> createHeroSlide(@RequestBody HeroSlide slide) {
        return ResponseEntity.status(HttpStatus.CREATED).body(mediaService.createHeroSlide(slide));
    }

    @PutMapping("/hero-slides/{id}")
    public ResponseEntity<HeroSlide> updateHeroSlide(@PathVariable Long id, @RequestBody HeroSlide slide) {
        return ResponseEntity.ok(mediaService.updateHeroSlide(id, slide));
    }

    @DeleteMapping("/hero-slides/{id}")
    public ResponseEntity<Void> deleteHeroSlide(@PathVariable Long id) {
        mediaService.deleteHeroSlide(id);
        return ResponseEntity.noContent().build();
    }

    // --- 8. Testimonials ---
    @GetMapping("/testimonials")
    public ResponseEntity<List<Testimonial>> getAllTestimonials() {
        return ResponseEntity.ok(mediaService.getAllTestimonials());
    }

    @PostMapping("/testimonials")
    public ResponseEntity<Testimonial> createTestimonial(@RequestBody Testimonial testimonial) {
        return ResponseEntity.status(HttpStatus.CREATED).body(mediaService.createTestimonial(testimonial));
    }

    @PutMapping("/testimonials/{id}")
    public ResponseEntity<Testimonial> updateTestimonial(@PathVariable Long id, @RequestBody Testimonial testimonial) {
        return ResponseEntity.ok(mediaService.updateTestimonial(id, testimonial));
    }

    @DeleteMapping("/testimonials/{id}")
    public ResponseEntity<Void> deleteTestimonial(@PathVariable Long id) {
        mediaService.deleteTestimonial(id);
        return ResponseEntity.noContent().build();
    }

    // --- 9. Inquiries Desk ---
    @GetMapping("/inquiries")
    public ResponseEntity<Page<Inquiry>> getInquiries(
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        return ResponseEntity.ok(inquiryService.getAllInquiries(status, pageable));
    }

    @PatchMapping("/inquiries/{id}/status")
    public ResponseEntity<Inquiry> updateInquiryStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> payload) {
        String status = payload.get("status");
        return ResponseEntity.ok(inquiryService.updateInquiryStatus(id, status));
    }

    // --- 10. Site Configurations & Ticker ---
    @GetMapping("/configurations")
    public ResponseEntity<List<SiteConfiguration>> getAllConfigurations() {
        return ResponseEntity.ok(configurationService.getAllConfigurations());
    }

    @PostMapping("/configurations")
    public ResponseEntity<SiteConfiguration> saveConfiguration(@RequestBody Map<String, String> payload) {
        String key = payload.get("configKey");
        String value = payload.get("configValue");
        String desc = payload.get("description");
        return ResponseEntity.ok(configurationService.saveConfiguration(key, value, desc));
    }

    // --- 11. Principal's Desk ---
    @GetMapping("/principal-desk")
    public ResponseEntity<List<PrincipalDesk>> getAllPrincipalDesk() {
        return ResponseEntity.ok(principalDeskService.getAll());
    }

    @PostMapping("/principal-desk")
    public ResponseEntity<PrincipalDesk> createPrincipalDesk(@RequestBody PrincipalDesk entry) {
        return ResponseEntity.status(HttpStatus.CREATED).body(principalDeskService.create(entry));
    }

    @PutMapping("/principal-desk/{id}")
    public ResponseEntity<PrincipalDesk> updatePrincipalDesk(@PathVariable Long id, @RequestBody PrincipalDesk entry) {
        return ResponseEntity.ok(principalDeskService.update(id, entry));
    }

    @DeleteMapping("/principal-desk/{id}")
    public ResponseEntity<Void> deletePrincipalDesk(@PathVariable Long id) {
        principalDeskService.delete(id);
        return ResponseEntity.noContent().build();
    }

    // --- 12. Approvals & Affiliations + Public Disclosure ---
    @GetMapping("/regulatory-docs")
    public ResponseEntity<List<RegulatoryDocument>> getAllRegulatoryDocs(@RequestParam(required = false) String docType) {
        return ResponseEntity.ok(complianceSocialService.getAllDocs(docType));
    }

    @PostMapping("/regulatory-docs")
    public ResponseEntity<RegulatoryDocument> createRegulatoryDoc(@RequestBody RegulatoryDocument doc) {
        return ResponseEntity.status(HttpStatus.CREATED).body(complianceSocialService.createDoc(doc));
    }

    @PutMapping("/regulatory-docs/{id}")
    public ResponseEntity<RegulatoryDocument> updateRegulatoryDoc(@PathVariable Long id, @RequestBody RegulatoryDocument doc) {
        return ResponseEntity.ok(complianceSocialService.updateDoc(id, doc));
    }

    @DeleteMapping("/regulatory-docs/{id}")
    public ResponseEntity<Void> deleteRegulatoryDoc(@PathVariable Long id) {
        complianceSocialService.deleteDoc(id);
        return ResponseEntity.noContent().build();
    }

    // --- 13. Social Initiatives ---
    @GetMapping("/social-initiatives")
    public ResponseEntity<List<SocialInitiative>> getAllSocialInitiatives() {
        return ResponseEntity.ok(complianceSocialService.getAllSocialInitiatives());
    }

    @PostMapping("/social-initiatives")
    public ResponseEntity<SocialInitiative> createSocialInitiative(@RequestBody SocialInitiative si) {
        return ResponseEntity.status(HttpStatus.CREATED).body(complianceSocialService.createSocialInitiative(si));
    }

    @PutMapping("/social-initiatives/{id}")
    public ResponseEntity<SocialInitiative> updateSocialInitiative(@PathVariable Long id, @RequestBody SocialInitiative si) {
        return ResponseEntity.ok(complianceSocialService.updateSocialInitiative(id, si));
    }

    @DeleteMapping("/social-initiatives/{id}")
    public ResponseEntity<Void> deleteSocialInitiative(@PathVariable Long id) {
        complianceSocialService.deleteSocialInitiative(id);
        return ResponseEntity.noContent().build();
    }

    // --- 14. Scholarships & Fee Particulars ---
    @GetMapping("/scholarships")
    public ResponseEntity<List<ScholarshipScheme>> getAllScholarships() {
        return ResponseEntity.ok(scholarshipFeeService.getAllScholarships());
    }

    @PostMapping("/scholarships")
    public ResponseEntity<ScholarshipScheme> createScholarship(@RequestBody ScholarshipScheme scheme) {
        return ResponseEntity.status(HttpStatus.CREATED).body(scholarshipFeeService.createScholarship(scheme));
    }

    @PutMapping("/scholarships/{id}")
    public ResponseEntity<ScholarshipScheme> updateScholarship(@PathVariable Long id, @RequestBody ScholarshipScheme scheme) {
        return ResponseEntity.ok(scholarshipFeeService.updateScholarship(id, scheme));
    }

    @DeleteMapping("/scholarships/{id}")
    public ResponseEntity<Void> deleteScholarship(@PathVariable Long id) {
        scholarshipFeeService.deleteScholarship(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/fee-particulars")
    public ResponseEntity<List<FeeParticular>> getAllFeeParticulars() {
        return ResponseEntity.ok(scholarshipFeeService.getAllFeeParticulars());
    }

    @PostMapping("/fee-particulars")
    public ResponseEntity<FeeParticular> createFeeParticular(@RequestBody FeeParticular fee) {
        return ResponseEntity.status(HttpStatus.CREATED).body(scholarshipFeeService.createFeeParticular(fee));
    }

    @PutMapping("/fee-particulars/{id}")
    public ResponseEntity<FeeParticular> updateFeeParticular(@PathVariable Long id, @RequestBody FeeParticular fee) {
        return ResponseEntity.ok(scholarshipFeeService.updateFeeParticular(id, fee));
    }

    @DeleteMapping("/fee-particulars/{id}")
    public ResponseEntity<Void> deleteFeeParticular(@PathVariable Long id) {
        scholarshipFeeService.deleteFeeParticular(id);
        return ResponseEntity.noContent().build();
    }

    // --- 15. Facilities (Smart Classrooms, Central Library & Archives, Computer Centre) ---
    @GetMapping("/facilities")
    public ResponseEntity<List<FacilityItem>> getAllFacilities(@RequestParam(required = false) String sectionType) {
        return ResponseEntity.ok(facilityService.getAll(sectionType));
    }

    @PostMapping("/facilities")
    public ResponseEntity<FacilityItem> createFacility(@RequestBody FacilityItem item) {
        return ResponseEntity.status(HttpStatus.CREATED).body(facilityService.create(item));
    }

    @PutMapping("/facilities/{id}")
    public ResponseEntity<FacilityItem> updateFacility(@PathVariable Long id, @RequestBody FacilityItem item) {
        return ResponseEntity.ok(facilityService.update(id, item));
    }

    @DeleteMapping("/facilities/{id}")
    public ResponseEntity<Void> deleteFacility(@PathVariable Long id) {
        facilityService.delete(id);
        return ResponseEntity.noContent().build();
    }

    // --- 16. Campus Updates (International Conference, Student Activities, Media Presence) ---
    @GetMapping("/campus-updates")
    public ResponseEntity<List<CampusUpdateItem>> getAllCampusUpdates(@RequestParam(required = false) String updateType) {
        return ResponseEntity.ok(campusUpdateService.getAll(updateType));
    }

    @PostMapping("/campus-updates")
    public ResponseEntity<CampusUpdateItem> createCampusUpdate(@RequestBody CampusUpdateItem item) {
        return ResponseEntity.status(HttpStatus.CREATED).body(campusUpdateService.create(item));
    }

    @PutMapping("/campus-updates/{id}")
    public ResponseEntity<CampusUpdateItem> updateCampusUpdate(@PathVariable Long id, @RequestBody CampusUpdateItem item) {
        return ResponseEntity.ok(campusUpdateService.update(id, item));
    }

    @DeleteMapping("/campus-updates/{id}")
    public ResponseEntity<Void> deleteCampusUpdate(@PathVariable Long id) {
        campusUpdateService.delete(id);
        return ResponseEntity.noContent().build();
    }

    // --- 17. CCS University Weblinks ---
    @GetMapping("/weblinks")
    public ResponseEntity<List<UniversityWeblink>> getAllWeblinks() {
        return ResponseEntity.ok(universityWeblinkService.getAll());
    }

    @PostMapping("/weblinks")
    public ResponseEntity<UniversityWeblink> createWeblink(@RequestBody UniversityWeblink link) {
        return ResponseEntity.status(HttpStatus.CREATED).body(universityWeblinkService.create(link));
    }

    @PutMapping("/weblinks/{id}")
    public ResponseEntity<UniversityWeblink> updateWeblink(@PathVariable Long id, @RequestBody UniversityWeblink link) {
        return ResponseEntity.ok(universityWeblinkService.update(id, link));
    }

    @DeleteMapping("/weblinks/{id}")
    public ResponseEntity<Void> deleteWeblink(@PathVariable Long id) {
        universityWeblinkService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
