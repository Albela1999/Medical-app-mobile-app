package com.medmeeasy.fhir.repository;

import com.medmeeasy.fhir.entity.PractitionerEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Spring Data JPA Repository for Practitioner Entity
 */
@Repository
public interface PractitionerRepository extends JpaRepository<PractitionerEntity, Long> {
    
    Optional<PractitionerEntity> findByFhirId(String fhirId);
    
    Optional<PractitionerEntity> findByEmployeeId(String employeeId);
    
    Optional<PractitionerEntity> findByLicenseNumber(String licenseNumber);
    
    @Query("SELECT p FROM PractitionerEntity p WHERE " +
           "LOWER(p.givenName) LIKE LOWER(CONCAT('%', :name, '%')) OR " +
           "LOWER(p.familyName) LIKE LOWER(CONCAT('%', :name, '%'))")
    List<PractitionerEntity> searchByName(@Param("name") String name);
    
    List<PractitionerEntity> findByFamilyNameContainingIgnoreCase(String familyName);
    
    List<PractitionerEntity> findByActiveTrue();
    
    @Query("SELECT p FROM PractitionerEntity p JOIN p.specialties s WHERE LOWER(s) LIKE LOWER(CONCAT('%', :specialty, '%'))")
    List<PractitionerEntity> findBySpecialty(@Param("specialty") String specialty);
    
    List<PractitionerEntity> findByDepartment(String department);
    
    @Query("SELECT p FROM PractitionerEntity p WHERE " +
           "(:name IS NULL OR LOWER(p.givenName) LIKE LOWER(CONCAT('%', :name, '%')) OR LOWER(p.familyName) LIKE LOWER(CONCAT('%', :name, '%'))) AND " +
           "(:active IS NULL OR p.active = :active)")
    List<PractitionerEntity> searchPractitioners(
        @Param("name") String name,
        @Param("active") Boolean active
    );
    
    boolean existsByFhirId(String fhirId);
    
    boolean existsByLicenseNumber(String licenseNumber);
}
