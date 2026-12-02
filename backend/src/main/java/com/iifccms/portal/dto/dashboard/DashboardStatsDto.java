package com.iifccms.portal.dto.dashboard;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDto {
    private long totalApplications;
    private long pendingApplications;
    private long approvedApplications;
    private long rejectedApplications;
    private long activeCourses;
    private long totalNotices;
    private long totalFaculty;
    private long newInquiries;
    private Map<String, Long> applicationsByCourse;
}
