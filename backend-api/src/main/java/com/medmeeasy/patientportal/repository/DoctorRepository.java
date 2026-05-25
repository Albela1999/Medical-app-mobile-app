package com.medmeeasy.patientportal.repository;

import com.medmeeasy.clinic.doctor.entity.ClinicDoctor;
import com.medmeeasy.patientportal.model.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

/**
 * Doctor Repository - Data Access Layer for Doctor entity
 */
@Repository
public interface DoctorRepository extends JpaRepository<Doctor, UUID> {

    // Find by specialization
    List<Doctor> findBySpecializationAndIsActiveTrueAndIsVerifiedTrue(String specialization);


    // Find by facility
    List<Doctor> findByFacility_FacilityIdAndIsActiveTrue(UUID facilityId);

    // Find by license number
    Doctor findByLicenseNumber(String licenseNumber);

    // Find by HPR ID (ABDM)
    Doctor findByHprId(String hprId);

    List<ClinicDoctor> findByIsActiveTrue();

    // Search by name
    @Query("SELECT d FROM Doctor d WHERE " +
           "(LOWER(d.firstName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(d.lastName) LIKE LOWER(CONCAT('%', :searchTerm, '%'))) " +
           "AND d.isActive = true AND d.isVerified = true")
    List<Doctor> searchByName(@Param("searchTerm") String searchTerm);

    // Find available doctors
    @Query("SELECT d FROM Doctor d WHERE d.isAvailable = true AND d.isActive = true " +
           "AND d.acceptsOnlineBooking = true AND d.isVerified = true")
    List<Doctor> findAllAvailableDoctors();

    // Find doctors by specialization and facility
    @Query("SELECT d FROM Doctor d WHERE d.specialization = :specialization " +
           "AND d.facility.facilityId = :facilityId " +
           "AND d.isActive = true AND d.isVerified = true")
    List<Doctor> findBySpecializationAndFacility(@Param("specialization") String specialization,
                                                  @Param("facilityId") UUID facilityId);

    // Find top-rated doctors
    @Query("SELECT d FROM Doctor d WHERE d.averageRating >= :minRating " +
           "AND d.isActive = true AND d.isVerified = true " +
           "ORDER BY d.averageRating DESC, d.totalReviews DESC")
    List<Doctor> findTopRatedDoctors(@Param("minRating") BigDecimal minRating);

    // Find doctors by experience
    @Query("SELECT d FROM Doctor d WHERE d.experienceYears >= :minExperience " +
           "AND d.isActive = true AND d.isVerified = true " +
           "ORDER BY d.experienceYears DESC")
    List<Doctor> findByMinimumExperience(@Param("minExperience") Integer minExperience);

    // Find doctors accepting online booking
    List<Doctor> findByAcceptsOnlineBookingTrueAndIsActiveTrueAndIsVerifiedTrue();

    // Get all specializations
    @Query("SELECT DISTINCT d.specialization FROM Doctor d WHERE d.isActive = true ORDER BY d.specialization")
    List<String> findAllSpecializations();

    // Count doctors by specialization
    @Query("SELECT COUNT(d) FROM Doctor d WHERE d.specialization = :specialization " +
           "AND d.isActive = true AND d.isVerified = true")
    long countBySpecialization(@Param("specialization") String specialization);

    // Find doctors by city
    @Query("SELECT d FROM Doctor d WHERE d.facility.city = :city " +
           "AND d.isActive = true AND d.isVerified = true")
    List<Doctor> findByCity(@Param("city") String city);

    // Advanced search
    @Query("SELECT d FROM Doctor d WHERE " +
           "(:specialization IS NULL OR d.specialization = :specialization) " +
           "AND (:facilityId IS NULL OR d.facility.facilityId = :facilityId) " +
           "AND (:minRating IS NULL OR d.averageRating >= :minRating) " +
           "AND (:minExperience IS NULL OR d.experienceYears >= :minExperience) " +
           "AND d.isActive = true AND d.isVerified = true " +
           "ORDER BY d.averageRating DESC, d.totalReviews DESC")
    List<Doctor> advancedSearch(@Param("specialization") String specialization,
                               @Param("facilityId") UUID facilityId,
                               @Param("minRating") BigDecimal minRating,
                               @Param("minExperience") Integer minExperience);

    // Count active doctors
    long countByIsActiveTrueAndIsVerifiedTrue();
    
    // Additional methods for service layer
    boolean existsByEmail(String email);
    boolean existsByPhone(String phone);
    boolean existsByLicenseNumber(String licenseNumber);
    java.util.Optional<Doctor> findByEmail(String email);
    
    // Find by active status with pagination
    org.springframework.data.domain.Page<Doctor> findByIsActive(Boolean isActive, org.springframework.data.domain.Pageable pageable);
    
    // Find by specialization and active status
    List<Doctor> findBySpecializationContainingAndIsActive(String specialization, Boolean isActive);
    
    // Search by first or last name
    List<Doctor> findByFirstNameContainingOrLastNameContaining(String firstName, String lastName);
    
    // Find active doctors accepting new patients
    List<Doctor> findByIsActiveTrueAndAcceptsOnlineBookingTrue();
    
    // Find by rating and active status
    List<Doctor> findByAverageRatingGreaterThanEqualAndIsActive(BigDecimal minRating, Boolean isActive);
    
    // Find by experience range and active status
    List<Doctor> findByExperienceYearsBetweenAndIsActive(Integer minYears, Integer maxYears, Boolean isActive);
    
    // Count by active status
    long countByIsActive(Boolean isActive);
    
    // Count by specialization and active status
    long countBySpecializationAndIsActive(String specialization, Boolean isActive);
}
