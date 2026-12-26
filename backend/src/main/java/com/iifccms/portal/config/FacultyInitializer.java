package com.iifccms.portal.config;

import com.iifccms.portal.entity.faculty.Department;
import com.iifccms.portal.entity.faculty.Faculty;
import com.iifccms.portal.repository.faculty.DepartmentRepository;
import com.iifccms.portal.repository.faculty.FacultyRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Makes sure the department lookup rows exist (needed by the admin faculty API)
 * and seeds the institutional faculty directory on a fresh database so every
 * profile can then be managed from the admin panel instead of hardcoded UI lists.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class FacultyInitializer implements CommandLineRunner {

    private final FacultyRepository facultyRepository;
    private final DepartmentRepository departmentRepository;

    @Override
    public void run(String... args) {
        Department management = ensureDepartment("Management Studies");
        Department commerce = ensureDepartment("Commerce & Accounting");
        Department humanities = ensureDepartment("Humanities & Social Sciences");

        if (facultyRepository.count() > 0) {
            return;
        }

        List<Faculty> seed = List.of(
                faculty(management, "Dr. J. D. Agarwal", "Founder Chairman & Chief Mentor",
                        "Ph.D. Economics • Eminent Economist",
                        "Economics, Public Policy & Institutional Leadership", "40+ Years", 0,
                        "Founder Chairman and Chief Mentor of IIF, an eminent economist with decades of academic and institutional leadership."),
                faculty(management, "Prof. (Dr.) Saurabh Agarwal", "Principal & Professor of Management",
                        "Ph.D. (FMS, University of Delhi), M.Phil. (Delhi School of Economics), UGC (NET), AMT (AIMA), M.Com. (Delhi School of Economics), B.Com Honours (SRCC, University of Delhi)",
                        "Accounting, Financial Engineering & Strategic Corporate Management", "20+ Years", 1,
                        "Principal and Professor of Management at IIFCCMS. Alumnus of SRCC, Delhi School of Economics, and FMS Delhi University with over two decades of distinguished academic governance, research publications, and corporate leadership."),
                faculty(commerce, "Prof. (Dr.) Manju Agarwal", "Professor of Economics & Senior Academic Mentor",
                        "Ph.D. (Delhi School of Economics), MA Eco. (DSE), BA Eco. (DU), ITP (London Business School, UK)",
                        "International Economics, Development Economics & Public Policy", "25+ Years", 2,
                        "Distinguished economist and senior mentor with academic credentials from Delhi School of Economics and London Business School. Specializes in macroeconomic policy, international finance, and public economics."),
                faculty(commerce, "Prof. R.K. Agarwal", "Professor of Accounting & Corporate Taxation",
                        "M.Com. (Delhi University), CA (ICAI), Fellow Chartered Accountant (FCA), Fellow Company Secretary (FCS)",
                        "Corporate Financial Reporting, Direct Taxes & Statutory Auditing", "25+ Years", 3,
                        "Senior academician and Fellow Member of ICAI (FCA) & ICSI (FCS) with extensive expertise in corporate financial reporting, statutory audits, direct taxation, and corporate governance."),
                faculty(commerce, "Prof. Deepak Bansal", "Assistant Professor of Information Technology & Analytics",
                        "M.Sc. Computer Science (MDU), M.Com. (HPU), ADSM (NIIT), B.Com (Hons.) (Delhi University)",
                        "Business Analytics, Enterprise IT Systems & Database Architecture", "15+ Years", 4,
                        "Assistant Professor with dual expertise in commerce and computer science. Mentors students in management information systems (MIS), financial modeling, and modern business data analytics."),
                faculty(commerce, "Mr. Padma Kanta Mishra", "Faculty in Accounting & Financial Management",
                        "I.C.W.A (Inter), M.Phil. Commerce (Kurukshetra University), M.Com. (Utkal University), B.Com. (Hons.), UGC NET (Commerce)",
                        "Cost Accounting, Managerial Finance & Working Capital Strategy", "15+ Years", 5,
                        "Senior faculty member in Commerce & Accounting with deep domain expertise in cost accounting, working capital strategy, managerial finance, and professional exam preparation."),
                faculty(management, "Dr. Umang Gupta", "Faculty in General Management & Organizational Strategy",
                        "Ph.D. (Indian Institute of Technology, Roorkee), MBA (DEI Agra), BBA (DEI Agra), UGC NET JRF/SRF (Management)",
                        "Organizational Behavior, Strategic Management & Human Capital", "10+ Years", 6,
                        "Ph.D. from IIT Roorkee specializing in organizational behavior, strategic management, and decision sciences with active focus on real-world case study methodologies."),
                faculty(management, "Mr. Goutham Sandilya Avadanam", "Faculty in Finance & Corporate Strategy",
                        "Fellow in Business Administration (Scholar, IIT Roorkee), PGDM (IMT Hyderabad), B.Com (Osmania University)",
                        "Capital Markets, Corporate Valuation & Quantitative Finance", "10+ Years", 7,
                        "Doctoral scholar at IIT Roorkee with research focus on capital markets, corporate valuations, and quantitative financial planning, bridging industry practice with theory.")
        );

        facultyRepository.saveAll(seed);
        log.info("Seeded {} faculty profiles into the public faculty directory.", seed.size());
    }

    private Department ensureDepartment(String name) {
        return departmentRepository.findByName(name)
                .orElseGet(() -> departmentRepository.save(Department.builder().name(name).build()));
    }

    private Faculty faculty(Department department, String fullName, String designation,
                            String qualifications, String specialization, String experience,
                            int displayPriority, String bio) {
        return Faculty.builder()
                .department(department)
                .fullName(fullName)
                .designation(designation)
                .qualifications(qualifications)
                .specialization(specialization)
                .experience(experience)
                .bio(bio)
                .displayPriority(displayPriority)
                .active(true)
                .build();
    }
}
