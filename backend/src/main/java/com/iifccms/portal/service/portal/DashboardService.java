package com.iifccms.portal.service.portal;

import com.iifccms.portal.dto.dashboard.DashboardStatsDto;
import com.iifccms.portal.repository.auth.*;
import com.iifccms.portal.repository.faculty.*;
import com.iifccms.portal.repository.governance.*;
import com.iifccms.portal.repository.media.*;
import com.iifccms.portal.repository.weblinks.*;
import com.iifccms.portal.repository.updates.*;
import com.iifccms.portal.repository.admissions.*;
import com.iifccms.portal.repository.portal.*;
import com.iifccms.portal.repository.compliance.*;
import com.iifccms.portal.repository.courses.*;
import com.iifccms.portal.repository.facilities.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardService {

    private final ApplicationRepository applicationRepository;
    private final CourseRepository courseRepository;
    private final NoticeRepository noticeRepository;
    private final FacultyRepository facultyRepository;
    private final InquiryRepository inquiryRepository;

    public DashboardStatsDto getDashboardStats() {
        long totalApps = applicationRepository.count();
        long pendingApps = applicationRepository.countByStatus("SUBMITTED");
        long approvedApps = applicationRepository.countByStatus("APPROVED");
        long rejectedApps = applicationRepository.countByStatus("REJECTED");
        long activeCourses = courseRepository.findByAdmissionsOpenTrueOrderByDisplayOrderAsc().size();
        long totalNotices = noticeRepository.count();
        long totalFaculty = facultyRepository.count();
        long newInquiries = inquiryRepository.countByStatus("NEW");

        Map<String, Long> appsByCourse = new HashMap<>();
        courseRepository.findAll().forEach(course -> {
            appsByCourse.put(course.getCourseCode(), 0L);
        });

        return DashboardStatsDto.builder()
                .totalApplications(totalApps)
                .pendingApplications(pendingApps)
                .approvedApplications(approvedApps)
                .rejectedApplications(rejectedApps)
                .activeCourses(activeCourses)
                .totalNotices(totalNotices)
                .totalFaculty(totalFaculty)
                .newInquiries(newInquiries)
                .applicationsByCourse(appsByCourse)
                .build();
    }
}
