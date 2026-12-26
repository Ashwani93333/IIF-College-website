package com.iifccms.portal.service.faculty;

import com.iifccms.portal.entity.faculty.Department;
import com.iifccms.portal.entity.faculty.Faculty;
import com.iifccms.portal.repository.faculty.DepartmentRepository;
import com.iifccms.portal.repository.faculty.FacultyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class FacultyService {

    private final FacultyRepository facultyRepository;
    private final DepartmentRepository departmentRepository;

    @Transactional(readOnly = true)
    public List<Faculty> getAllActiveFaculty() {
        return facultyRepository.findByActiveTrueOrderByDisplayPriorityAsc();
    }

    @Transactional(readOnly = true)
    public List<Faculty> getFacultyByDepartment(Integer departmentId) {
        return facultyRepository.findByDepartmentIdAndActiveTrueOrderByDisplayPriorityAsc(departmentId);
    }

    @Transactional(readOnly = true)
    public Faculty getFacultyById(Long id) {
        return facultyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Faculty not found with id: " + id));
    }

    public Faculty createFaculty(Faculty faculty, Integer departmentId) {
        if (departmentId != null) {
            Department dept = departmentRepository.findById(departmentId)
                    .orElseThrow(() -> new RuntimeException("Department not found: " + departmentId));
            faculty.setDepartment(dept);
        }
        return facultyRepository.save(faculty);
    }

    public Faculty updateFaculty(Long id, Faculty updated, Integer departmentId) {
        Faculty existing = getFacultyById(id);
        existing.setFullName(updated.getFullName());
        existing.setDesignation(updated.getDesignation());
        existing.setQualifications(updated.getQualifications());
        existing.setSpecialization(updated.getSpecialization());
        existing.setExperience(updated.getExperience());
        existing.setPhone(updated.getPhone());
        existing.setEmail(updated.getEmail());
        existing.setBio(updated.getBio());
        existing.setPhotoUrl(updated.getPhotoUrl());
        existing.setDisplayPriority(updated.getDisplayPriority());
        existing.setActive(updated.getActive());

        if (departmentId != null) {
            Department dept = departmentRepository.findById(departmentId)
                    .orElseThrow(() -> new RuntimeException("Department not found: " + departmentId));
            existing.setDepartment(dept);
        }

        return facultyRepository.save(existing);
    }

    public void deleteFaculty(Long id) {
        facultyRepository.deleteById(id);
    }
}
