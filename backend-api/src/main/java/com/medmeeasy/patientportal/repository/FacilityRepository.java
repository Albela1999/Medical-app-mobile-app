package com.medmeeasy.patientportal.repository;

import com.medmeeasy.patientportal.model.entity.Facility;
import com.medmeeasy.patientportal.model.enums.FacilityType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface FacilityRepository extends JpaRepository<Facility, UUID> {

    // 🔹 Find by facility type
    List<Facility> findByFacilityTypeAndIsActiveTrue(FacilityType facilityType);

    // 🔹 Find by facility type (string)
    @Query("SELECT f FROM Facility f WHERE UPPER(CAST(f.facilityType AS string)) = UPPER(:type) AND f.isActive = true")
    List<Facility> findByFacilityType(@Param("type") String type);

    // 🔹 Find by city
    List<Facility> findByCityAndIsActiveTrue(String city);

    // 🔹 Find by city (custom)
    @Query("SELECT f FROM Facility f WHERE f.city = :city AND f.isActive = true")
    List<Facility> findByCity(@Param("city") String city);

    // 🔹 Find by state
    List<Facility> findByStateAndIsActiveTrue(String state);

    // 🔹 Find by registration number
    Optional<Facility> findByRegistrationNumber(String registrationNumber);

    // 🔹 Find by HIP ID
    Optional<Facility> findByHipId(String hipId);

    // 🔹 Search by name
    @Query("SELECT f FROM Facility f WHERE LOWER(f.facilityName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) AND f.isActive = true")
    List<Facility> searchByName(@Param("searchTerm") String searchTerm);

    // 🔹 Emergency facilities
    List<Facility> findByEmergencyServicesTrueAndIsActiveTrue();

    // 🔹 Available beds
    @Query("SELECT f FROM Facility f WHERE f.availableBeds > 0 AND f.isActive = true ORDER BY f.availableBeds DESC")
    List<Facility> findFacilitiesWithAvailableBeds();

    // 🔹 ICU beds
    @Query("SELECT f FROM Facility f WHERE f.availableIcuBeds > 0 AND f.isActive = true ORDER BY f.availableIcuBeds DESC")
    List<Facility> findFacilitiesWithAvailableIcuBeds();

    // 🔹 Top rated
    @Query("SELECT f FROM Facility f WHERE f.averageRating >= :minRating AND f.isActive = true AND f.isVerified = true ORDER BY f.averageRating DESC, f.totalReviews DESC")
    List<Facility> findTopRatedFacilities(@Param("minRating") BigDecimal minRating);

    // 🔥🔥🔥 FIXED NEARBY QUERY (WORKING)
@Query(value = """
    SELECT *
    FROM facilities f
    WHERE f.is_active = true
    -- ✅ allow both verified + unverified
    AND (f.is_verified = true OR f.is_verified = false OR f.is_verified IS NULL)
    AND f.latitude IS NOT NULL
    AND f.longitude IS NOT NULL
    AND (
        6371000 * acos(
            cos(radians(:latitude)) *
            cos(radians(f.latitude)) *
            cos(radians(f.longitude) - radians(:longitude)) +
            sin(radians(:latitude)) *
            sin(radians(f.latitude))
        )
    ) <= :radiusMeters
    ORDER BY (
        6371000 * acos(
            cos(radians(:latitude)) *
            cos(radians(f.latitude)) *
            cos(radians(f.longitude) - radians(:longitude)) +
            sin(radians(:latitude)) *
            sin(radians(f.latitude))
        )
    )
""", nativeQuery = true)
List<Facility> findNearbyFacilities(
        @Param("latitude") BigDecimal latitude,
        @Param("longitude") BigDecimal longitude,
        @Param("radiusMeters") int radiusMeters
);

    // 🔹 Advanced search
    @Query("SELECT f FROM Facility f WHERE " +
           "(:facilityType IS NULL OR f.facilityType = :facilityType) " +
           "AND (:city IS NULL OR f.city = :city) " +
           "AND (:state IS NULL OR f.state = :state) " +
           "AND (:emergencyServices IS NULL OR f.emergencyServices = :emergencyServices) " +
           "AND (:minRating IS NULL OR f.averageRating >= :minRating) " +
           "AND f.isActive = true " +
           "ORDER BY f.averageRating DESC")
    List<Facility> advancedSearch(
            @Param("facilityType") FacilityType facilityType,
            @Param("city") String city,
            @Param("state") String state,
            @Param("emergencyServices") Boolean emergencyServices,
            @Param("minRating") BigDecimal minRating
    );

    // 🔹 Get all cities
    @Query("SELECT DISTINCT f.city FROM Facility f WHERE f.isActive = true ORDER BY f.city")
    List<String> findAllCities();

    // 🔹 Get all states
    @Query("SELECT DISTINCT f.state FROM Facility f WHERE f.isActive = true ORDER BY f.state")
    List<String> findAllStates();

    // 🔹 Count by type
    long countByFacilityTypeAndIsActiveTrue(FacilityType facilityType);

    // 🔹 Count active + verified
    long countByIsActiveTrueAndIsVerifiedTrue();

    // 🔹 Verified facilities
    List<Facility> findByIsVerifiedTrueAndIsActiveTrue();

    List<Facility> findByIsVerified(Boolean isVerified);


    // 🔹 Pending
    List<Facility> findByIsVerifiedFalseAndIsActiveTrue();

    // 🔹 Find by email (for login)
    Optional<Facility> findByEmail(String email);

    Optional<Facility> findByEmailAndIsActiveTrue(String email);
}