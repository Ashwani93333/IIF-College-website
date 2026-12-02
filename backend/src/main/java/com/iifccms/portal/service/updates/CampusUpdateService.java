package com.iifccms.portal.service.updates;

import com.iifccms.portal.entity.updates.CampusUpdateItem;
import com.iifccms.portal.repository.updates.CampusUpdateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CampusUpdateService {

    private final CampusUpdateRepository repository;

    @Transactional(readOnly = true)
    public List<CampusUpdateItem> getAll(String updateType) {
        if (updateType != null && !updateType.isBlank()) {
            return repository.findByUpdateTypeOrderByDisplayOrderAsc(updateType);
        }
        return repository.findAllByOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<CampusUpdateItem> getActiveByType(String updateType) {
        return repository.findByUpdateTypeAndActiveTrueOrderByDisplayOrderAsc(updateType);
    }

    public CampusUpdateItem create(CampusUpdateItem item) {
        return repository.save(item);
    }

    public CampusUpdateItem update(Long id, CampusUpdateItem updated) {
        CampusUpdateItem existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Campus update item not found: " + id));
        existing.setUpdateType(updated.getUpdateType());
        existing.setTitle(updated.getTitle());
        existing.setCategory(updated.getCategory());
        existing.setSubtitle(updated.getSubtitle());
        existing.setDescription(updated.getDescription());
        existing.setEventDate(updated.getEventDate());
        existing.setPhotoUrl(updated.getPhotoUrl());
        existing.setHighlightsJson(updated.getHighlightsJson());
        if (updated.getDisplayOrder() != null) existing.setDisplayOrder(updated.getDisplayOrder());
        if (updated.getActive() != null) existing.setActive(updated.getActive());
        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
