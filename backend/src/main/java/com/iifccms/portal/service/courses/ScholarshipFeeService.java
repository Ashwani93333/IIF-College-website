package com.iifccms.portal.service.courses;

import com.iifccms.portal.entity.courses.FeeParticular;
import com.iifccms.portal.entity.courses.ScholarshipScheme;
import com.iifccms.portal.repository.courses.FeeParticularRepository;
import com.iifccms.portal.repository.courses.ScholarshipSchemeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ScholarshipFeeService {

    private final ScholarshipSchemeRepository scholarshipRepository;
    private final FeeParticularRepository feeParticularRepository;

    // --- Scholarship Schemes ---
    @Transactional(readOnly = true)
    public List<ScholarshipScheme> getAllScholarships() {
        return scholarshipRepository.findAllByOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<ScholarshipScheme> getActiveScholarships() {
        return scholarshipRepository.findByActiveTrueOrderByDisplayOrderAsc();
    }

    public ScholarshipScheme createScholarship(ScholarshipScheme scheme) {
        return scholarshipRepository.save(scheme);
    }

    public ScholarshipScheme updateScholarship(Long id, ScholarshipScheme updated) {
        ScholarshipScheme existing = scholarshipRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Scholarship scheme not found: " + id));
        existing.setSchemeName(updated.getSchemeName());
        existing.setCategory(updated.getCategory());
        existing.setPercentage(updated.getPercentage());
        existing.setMaxBenefit(updated.getMaxBenefit());
        existing.setEligibility(updated.getEligibility());
        existing.setRequiredDocs(updated.getRequiredDocs());
        existing.setDescription(updated.getDescription());
        if (updated.getDisplayOrder() != null) existing.setDisplayOrder(updated.getDisplayOrder());
        if (updated.getActive() != null) existing.setActive(updated.getActive());
        return scholarshipRepository.save(existing);
    }

    public void deleteScholarship(Long id) {
        scholarshipRepository.deleteById(id);
    }

    // --- Fee Particulars ---
    @Transactional(readOnly = true)
    public List<FeeParticular> getAllFeeParticulars() {
        return feeParticularRepository.findAllByOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<FeeParticular> getActiveFeeParticulars() {
        return feeParticularRepository.findByActiveTrueOrderByDisplayOrderAsc();
    }

    public FeeParticular createFeeParticular(FeeParticular fee) {
        return feeParticularRepository.save(fee);
    }

    public FeeParticular updateFeeParticular(Long id, FeeParticular updated) {
        FeeParticular existing = feeParticularRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Fee particular not found: " + id));
        existing.setItemNo(updated.getItemNo());
        existing.setParticularName(updated.getParticularName());
        existing.setAmount(updated.getAmount());
        existing.setCategoryLabel(updated.getCategoryLabel());
        if (updated.getDisplayOrder() != null) existing.setDisplayOrder(updated.getDisplayOrder());
        if (updated.getActive() != null) existing.setActive(updated.getActive());
        return feeParticularRepository.save(existing);
    }

    public void deleteFeeParticular(Long id) {
        feeParticularRepository.deleteById(id);
    }
}
