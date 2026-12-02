package com.iifccms.portal.service.compliance;

import com.iifccms.portal.entity.compliance.RegulatoryDocument;
import com.iifccms.portal.entity.compliance.SocialInitiative;
import com.iifccms.portal.repository.compliance.RegulatoryDocumentRepository;
import com.iifccms.portal.repository.compliance.SocialInitiativeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ComplianceSocialService {

    private final RegulatoryDocumentRepository docRepository;
    private final SocialInitiativeRepository socialRepository;

    // --- Regulatory Documents (Approvals & Affiliations + Public Disclosure) ---
    @Transactional(readOnly = true)
    public List<RegulatoryDocument> getAllDocs(String docType) {
        if (docType != null && !docType.isBlank()) {
            return docRepository.findByDocTypeOrderByDisplayOrderAsc(docType);
        }
        return docRepository.findAllByOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<RegulatoryDocument> getActiveDocs(String docType) {
        return docRepository.findByDocTypeAndActiveTrueOrderByDisplayOrderAsc(docType);
    }

    public RegulatoryDocument createDoc(RegulatoryDocument doc) {
        return docRepository.save(doc);
    }

    public RegulatoryDocument updateDoc(Long id, RegulatoryDocument updated) {
        RegulatoryDocument existing = docRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Document not found: " + id));
        existing.setDocType(updated.getDocType());
        existing.setTitle(updated.getTitle());
        existing.setCategory(updated.getCategory());
        existing.setRefCode(updated.getRefCode());
        existing.setIssueDate(updated.getIssueDate());
        existing.setFileUrl(updated.getFileUrl());
        if (updated.getDisplayOrder() != null) existing.setDisplayOrder(updated.getDisplayOrder());
        if (updated.getActive() != null) existing.setActive(updated.getActive());
        return docRepository.save(existing);
    }

    public void deleteDoc(Long id) {
        docRepository.deleteById(id);
    }

    // --- Social Initiatives ---
    @Transactional(readOnly = true)
    public List<SocialInitiative> getAllSocialInitiatives() {
        return socialRepository.findAllByOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<SocialInitiative> getActiveSocialInitiatives() {
        return socialRepository.findByActiveTrueOrderByDisplayOrderAsc();
    }

    public SocialInitiative createSocialInitiative(SocialInitiative si) {
        return socialRepository.save(si);
    }

    public SocialInitiative updateSocialInitiative(Long id, SocialInitiative updated) {
        SocialInitiative existing = socialRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Social initiative not found: " + id));
        existing.setTitle(updated.getTitle());
        existing.setEventDate(updated.getEventDate());
        existing.setPhotoUrl(updated.getPhotoUrl());
        existing.setDescription(updated.getDescription());
        if (updated.getDisplayOrder() != null) existing.setDisplayOrder(updated.getDisplayOrder());
        if (updated.getActive() != null) existing.setActive(updated.getActive());
        return socialRepository.save(existing);
    }

    public void deleteSocialInitiative(Long id) {
        socialRepository.deleteById(id);
    }
}
