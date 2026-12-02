package com.iifccms.portal.service.facilities;

import com.iifccms.portal.entity.facilities.FacilityItem;
import com.iifccms.portal.repository.facilities.FacilityItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class FacilityService {

    private final FacilityItemRepository repository;

    @Transactional(readOnly = true)
    public List<FacilityItem> getAll(String sectionType) {
        if (sectionType != null && !sectionType.isBlank()) {
            return repository.findBySectionTypeOrderByDisplayOrderAsc(sectionType);
        }
        return repository.findAllByOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<FacilityItem> getActiveBySection(String sectionType) {
        return repository.findBySectionTypeAndActiveTrueOrderByDisplayOrderAsc(sectionType);
    }

    public FacilityItem create(FacilityItem item) {
        return repository.save(item);
    }

    public FacilityItem update(Long id, FacilityItem updated) {
        FacilityItem existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Facility item not found: " + id));
        existing.setSectionType(updated.getSectionType());
        existing.setTitle(updated.getTitle());
        existing.setBadge(updated.getBadge());
        existing.setDescription(updated.getDescription());
        existing.setStatValue(updated.getStatValue());
        existing.setStatLabel(updated.getStatLabel());
        existing.setPhotoUrl(updated.getPhotoUrl());
        if (updated.getDisplayOrder() != null) existing.setDisplayOrder(updated.getDisplayOrder());
        if (updated.getActive() != null) existing.setActive(updated.getActive());
        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
