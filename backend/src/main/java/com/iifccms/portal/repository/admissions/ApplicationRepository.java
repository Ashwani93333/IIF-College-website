package com.iifccms.portal.repository.admissions;

import com.iifccms.portal.entity.admissions.Application;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import org.springframework.data.repository.query.Param;

import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    Optional<Application> findByApplicationId(String applicationId);

    Page<Application> findByStatus(String status, Pageable pageable);

    @Query("SELECT a FROM Application a WHERE " +
           "(:status IS NULL OR a.status = :status) AND " +
           "(:courseId IS NULL OR a.course.id = :courseId) AND " +
           "(:searchPattern IS NULL OR LOWER(a.fullName) LIKE :searchPattern OR " +
           " LOWER(a.applicationId) LIKE :searchPattern OR " +
           " LOWER(a.email) LIKE :searchPattern OR " +
           " a.phoneNumber LIKE :searchPattern)")
    Page<Application> searchApplications(@Param("status") String status,
                                        @Param("courseId") Long courseId,
                                        @Param("searchPattern") String searchPattern,
                                        Pageable pageable);

    long countByStatus(String status);
}
