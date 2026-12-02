package com.iifccms.portal.repository.governance;

import com.iifccms.portal.entity.governance.GovernanceMember;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GovernanceMemberRepository extends JpaRepository<GovernanceMember, Long> {
    List<GovernanceMember> findByCommitteeTypeAndActiveTrueOrderByDisplayOrderAsc(String committeeType);
    List<GovernanceMember> findAllByOrderByCommitteeTypeAscDisplayOrderAsc();
}
