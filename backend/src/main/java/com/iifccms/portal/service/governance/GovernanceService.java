package com.iifccms.portal.service.governance;

import com.iifccms.portal.entity.governance.GovernanceMember;
import com.iifccms.portal.repository.governance.GovernanceMemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class GovernanceService {

    private final GovernanceMemberRepository memberRepository;

    @Transactional(readOnly = true)
    public List<GovernanceMember> getMembersByCommittee(String committeeType) {
        return memberRepository.findByCommitteeTypeAndActiveTrueOrderByDisplayOrderAsc(committeeType);
    }

    @Transactional(readOnly = true)
    public List<GovernanceMember> getAllMembers() {
        return memberRepository.findAllByOrderByCommitteeTypeAscDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public GovernanceMember getMemberById(Long id) {
        return memberRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Governance member not found with id: " + id));
    }

    public GovernanceMember createMember(GovernanceMember member) {
        return memberRepository.save(member);
    }

    public GovernanceMember updateMember(Long id, GovernanceMember updated) {
        GovernanceMember existing = getMemberById(id);
        existing.setFullName(updated.getFullName());
        existing.setRoleBadge(updated.getRoleBadge());
        existing.setSubtitle(updated.getSubtitle());
        existing.setDescription(updated.getDescription());
        existing.setPhotoUrl(updated.getPhotoUrl());
        existing.setCommitteeType(updated.getCommitteeType());
        existing.setDisplayOrder(updated.getDisplayOrder());
        existing.setLead(updated.getLead());
        existing.setActive(updated.getActive());
        return memberRepository.save(existing);
    }

    public void deleteMember(Long id) {
        memberRepository.deleteById(id);
    }
}
