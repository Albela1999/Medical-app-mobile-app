// package com.medmeeasy.fhir.repository;

// import com.medmeeasy.fhir.entity.PatientEntity;
// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.data.jpa.repository.Query;
// import org.springframework.data.repository.query.Param;
// import org.springframework.stereotype.Repository;

// import java.time.LocalDate;
// import java.util.List;
// import java.util.Optional;

// /**
//  * Spring Data JPA Repository for Patient Entity
//  * 
//  * Provides database operations for FHIR Patient resource.
//  */
// @Repository
// public interface PatientRepository extends JpaRepository<PatientEntity, Long> {
    
//     /**
//      * Find patient by FHIR ID
//      */
//     Optional<PatientEntity> findByFhirId(String fhirId);
    
//     /**
//      * Find patient by Medical Record Number
//      */
//     Optional<PatientEntity> findByMedicalRecordNumber(String mrn);
    
//     /**
//      * Search patients by name (case-insensitive, partial match)
//      */
//     @Query("SELECT p FROM PatientEntity p WHERE " +
//            "LOWER(p.givenName) LIKE LOWER(CONCAT('%', :name, '%')) OR " +
//            "LOWER(p.familyName) LIKE LOWER(CONCAT('%', :name, '%'))")
//     List<PatientEntity> searchByName(@Param("name") String name);
    
//     /**
//      * Search by family name
//      */
//     List<PatientEntity> findByFamilyNameContainingIgnoreCase(String familyName);
    
//     /**
//      * Search by given name
//      */
//     List<PatientEntity> findByGivenNameContainingIgnoreCase(String givenName);
    
//     /**
//      * Find by birth date
//      */
//     List<PatientEntity> findByBirthDate(LocalDate birthDate);
    
//     /**
//      * Find by gender
//      */
//     List<PatientEntity> findByGender(PatientEntity.Gender gender);
    
//     /**
//      * Find by phone number
//      */
//     Optional<PatientEntity> findByPhoneNumber(String phoneNumber);
    
//     Optional<PatientEntity> findByMobileNumber(String mobileNumber);
    
//     /**
//      * Find by email
//      */
//     Optional<PatientEntity> findByEmail(String email);
    
//     /**
//      * Find active patients
//      */
//     List<PatientEntity> findByActiveTrue();
    
//     /**
//      * Complex search query
//      */
//     @Query("SELECT p FROM PatientEntity p WHERE " +
//            "(:name IS NULL OR LOWER(p.givenName) LIKE LOWER(CONCAT('%', :name, '%')) OR LOWER(p.familyName) LIKE LOWER(CONCAT('%', :name, '%'))) AND " +
//            "(:birthDate IS NULL OR p.birthDate = :birthDate) AND " +
//            "(:gender IS NULL OR p.gender = :gender) AND " +
//            "(:active IS NULL OR p.active = :active)")
//     List<PatientEntity> searchPatients(
//         @Param("name") String name,
//         @Param("birthDate") LocalDate birthDate,
//         @Param("gender") PatientEntity.Gender gender,
//         @Param("active") Boolean active
//     );
    
//     /**
//      * Check if patient exists by identifier
//      */
//     boolean existsByFhirId(String fhirId);
    
//     boolean existsByMedicalRecordNumber(String mrn);
    
//     boolean existsByEmail(String email);
// }



package com.medmeeasy.fhir.repository;

import com.medmeeasy.fhir.entity.PatientEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository("fhirPatientRepository")   // ✅ UNIQUE BEAN NAME
public interface PatientRepository extends JpaRepository<PatientEntity, Long> {

    Optional<PatientEntity> findByFhirId(String fhirId);

    Optional<PatientEntity> findByMedicalRecordNumber(String mrn);

    @Query("""
        SELECT p FROM PatientEntity p
        WHERE LOWER(p.givenName) LIKE LOWER(CONCAT('%', :name, '%'))
           OR LOWER(p.familyName) LIKE LOWER(CONCAT('%', :name, '%'))
    """)
    List<PatientEntity> searchByName(@Param("name") String name);

    List<PatientEntity> findByFamilyNameContainingIgnoreCase(String familyName);

    List<PatientEntity> findByGivenNameContainingIgnoreCase(String givenName);

    List<PatientEntity> findByBirthDate(LocalDate birthDate);

    List<PatientEntity> findByGender(PatientEntity.Gender gender);

    Optional<PatientEntity> findByPhoneNumber(String phoneNumber);

    Optional<PatientEntity> findByMobileNumber(String mobileNumber);

    Optional<PatientEntity> findByEmail(String email);

    List<PatientEntity> findByActiveTrue();

    @Query("""
        SELECT p FROM PatientEntity p
        WHERE (:name IS NULL OR LOWER(p.givenName) LIKE LOWER(CONCAT('%', :name, '%'))
               OR LOWER(p.familyName) LIKE LOWER(CONCAT('%', :name, '%')))
          AND (:birthDate IS NULL OR p.birthDate = :birthDate)
          AND (:gender IS NULL OR p.gender = :gender)
          AND (:active IS NULL OR p.active = :active)
    """)
    List<PatientEntity> searchPatients(
            @Param("name") String name,
            @Param("birthDate") LocalDate birthDate,
            @Param("gender") PatientEntity.Gender gender,
            @Param("active") Boolean active
    );

    boolean existsByFhirId(String fhirId);

    boolean existsByMedicalRecordNumber(String mrn);

    boolean existsByEmail(String email);
}
