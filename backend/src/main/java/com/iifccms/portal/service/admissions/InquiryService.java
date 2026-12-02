package com.iifccms.portal.service.admissions;

import com.iifccms.portal.entity.admissions.Inquiry;
import com.iifccms.portal.repository.admissions.InquiryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class InquiryService {

    private final InquiryRepository inquiryRepository;

    public Inquiry submitInquiry(Inquiry inquiry) {
        return inquiryRepository.save(inquiry);
    }

    @Transactional(readOnly = true)
    public Page<Inquiry> getAllInquiries(String status, Pageable pageable) {
        if (status != null && !status.isBlank()) {
            return inquiryRepository.findByStatus(status, pageable);
        }
        return inquiryRepository.findAll(pageable);
    }

    public Inquiry updateInquiryStatus(Long id, String status) {
        Inquiry inq = inquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inquiry not found: " + id));
        inq.setStatus(status);
        return inquiryRepository.save(inq);
    }
}
