package com.iifccms.portal.repository.compliance;

import com.iifccms.portal.entity.compliance.RegulatoryDocument;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RegulatoryDocumentRepository extends JpaRepository<RegulatoryDocument, Long> {
    List<RegulatoryDocument> findByDocTypeAndActiveTrueOrderByDisplayOrderAsc(String docType);
    List<RegulatoryDocument> findByDocTypeOrderByDisplayOrderAsc(String docType);
    List<RegulatoryDocument> findAllByOrderByDisplayOrderAsc();
}
