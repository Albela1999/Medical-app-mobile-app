package com.medmeeasy.clinic.doctor.service.impl;

import com.medmeeasy.clinic.doctor.dto.ClinicDoctorRequest;
import com.medmeeasy.clinic.doctor.dto.ClinicDoctorResponse;
import com.medmeeasy.clinic.doctor.entity.ClinicDoctor;
import com.medmeeasy.clinic.doctor.repository.ClinicDoctorRepository;
import com.medmeeasy.clinic.doctor.service.ClinicDoctorService;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ClinicDoctorServiceImpl
        implements ClinicDoctorService {

    private final ClinicDoctorRepository repo;

    // ------------------------------
    // NORMALIZE WEEKLY SCHEDULE
    // ------------------------------
    private Map<String, List<String>>
    normalizeSchedule(
            Map<String, List<String>> input
    ) {

        if (input == null)
            return null;

        Map<String, List<String>>
                normalized =
                new LinkedHashMap<>();

        input.forEach((day, slots) -> {

            if (day == null)
                return;

            String fixed =
                    day.substring(0, 1)
                            .toUpperCase()
                            +
                            day.substring(1)
                                    .toLowerCase();

            normalized.put(
                    fixed,
                    slots == null
                            ? new ArrayList<>()
                            : slots
            );
        });

        return normalized;
    }

    // ------------------------------
    // CREATE
    // ------------------------------
    @Override
    public ClinicDoctorResponse create(
            ClinicDoctorRequest req
    ) {

        ClinicDoctor d =
                new ClinicDoctor();

        d.setDoctorUuid(
                UUID.randomUUID()
        );

        d.setFirstName(
                req.getFirstName()
        );

        d.setLastName(
                req.getLastName()
        );

        d.setDepartment(
                req.getDepartment()
        );

        d.setTitle(
                req.getTitle()
        );

        d.setSpecialty(
                req.getSpecialty()
        );

        d.setQualification(
                req.getQualification()
        );

        d.setExperienceYears(
                req.getExperienceYears()
        );

        d.setConsultationFee(
                req.getConsultationFee()
        );

        d.setContactNumber(
                req.getContactNumber()
        );

        d.setEmail(
                req.getEmail()
        );

        d.setRating(
                req.getRating()
        );

        d.setExperience(
                req.getExperience()
        );

        // ✅ FACILITY INFO
        d.setFacilityId(
                req.getFacilityId()
        );

        d.setFacilityName(
                req.getFacilityName()
        );

        d.setCity(
                req.getCity()
        );

        d.setLatitude(
                req.getLatitude()
        );

        d.setLongitude(
                req.getLongitude()
        );

        d.setWeeklySchedule(
                normalizeSchedule(
                        req.getWeeklySchedule()
                )
        );

        d.setIsActive(true);

        d.setAvailableSlots(
                d.getAvailableSlots() == null
                        ? 6
                        : d.getAvailableSlots()
        );

        d.setCreatedAt(
                LocalDateTime.now()
        );

        d.setUpdatedAt(
                LocalDateTime.now()
        );

        return map(
                repo.save(d)
        );
    }

    // ------------------------------
    // UPDATE
    // ------------------------------
    @Override
    @Transactional
    public ClinicDoctorResponse update(
            UUID uuid,
            ClinicDoctorRequest req
    ) {

        ClinicDoctor existing =
                repo.findById(uuid)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Doctor not found"
                                )
                        );

        if (StringUtils.hasText(
                req.getFirstName()
        )) {
            existing.setFirstName(
                    req.getFirstName()
            );
        }

        if (StringUtils.hasText(
                req.getLastName()
        )) {
            existing.setLastName(
                    req.getLastName()
            );
        }

        if (req.getDepartment() != null)
            existing.setDepartment(
                    req.getDepartment()
            );

        if (req.getTitle() != null)
            existing.setTitle(
                    req.getTitle()
            );

        if (req.getSpecialty() != null)
            existing.setSpecialty(
                    req.getSpecialty()
            );

        if (req.getQualification() != null)
            existing.setQualification(
                    req.getQualification()
            );

        if (req.getExperienceYears() != null)
            existing.setExperienceYears(
                    req.getExperienceYears()
            );

        if (req.getConsultationFee() != null)
            existing.setConsultationFee(
                    req.getConsultationFee()
            );

        if (req.getRating() != null)
            existing.setRating(
                    req.getRating()
            );

        if (req.getContactNumber() != null)
            existing.setContactNumber(
                    req.getContactNumber()
            );

        if (req.getEmail() != null)
            existing.setEmail(
                    req.getEmail()
            );

        if (req.getExperience() != null)
            existing.setExperience(
                    req.getExperience()
            );

        // ✅ FACILITY INFO
        if (req.getFacilityId() != null)
            existing.setFacilityId(
                    req.getFacilityId()
            );

        if (req.getFacilityName() != null)
            existing.setFacilityName(
                    req.getFacilityName()
            );

        if (req.getCity() != null)
            existing.setCity(
                    req.getCity()
            );

        if (req.getLatitude() != null)
            existing.setLatitude(
                    req.getLatitude()
            );

        if (req.getLongitude() != null)
            existing.setLongitude(
                    req.getLongitude()
            );

        if (req.getWeeklySchedule() != null) {

            existing.setWeeklySchedule(
                    normalizeSchedule(
                            req.getWeeklySchedule()
                    )
            );
        }

        existing.setUpdatedAt(
                LocalDateTime.now()
        );

        return map(
                repo.save(existing)
        );
    }

    // ------------------------------
    // GET ONE
    // ------------------------------
    @Override
    public ClinicDoctorResponse get(
            UUID uuid
    ) {

        return repo.findById(uuid)
                .map(this::map)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Doctor not found"
                        )
                );
    }

    // ------------------------------
    // LIST ALL
    // ------------------------------
    @Override
    public List<ClinicDoctorResponse>
    listAll() {

        return repo.findByIsActiveTrue()
                .stream()
                .map(this::map)
                .collect(Collectors.toList());
    }

    // ------------------------------
    // DELETE
    // ------------------------------
    @Override
    public void delete(UUID uuid) {

        ClinicDoctor doctor =
                repo.findById(uuid)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Doctor not found"
                                )
                        );

        doctor.setIsActive(false);

        repo.save(doctor);
    }

    // ------------------------------
    // MAP ENTITY → RESPONSE
    // ------------------------------
    // ------------------------------
// MAP ENTITY → RESPONSE
// ------------------------------
// ------------------------------
// MAP ENTITY → RESPONSE
// ------------------------------
private ClinicDoctorResponse map(
        ClinicDoctor d
) {

    return ClinicDoctorResponse.builder()

            .doctorUuid(
                    d.getDoctorUuid()
            )

            .firstName(
                    d.getFirstName()
            )

            .lastName(
                    d.getLastName()
            )

            .department(
                    d.getDepartment()
            )

            .title(
                    d.getTitle()
            )

            .specialty(
                    d.getSpecialty()
            )

            .qualification(
                    d.getQualification()
            )

            .experienceYears(
                    d.getExperienceYears()
            )

            .consultationFee(
                    d.getConsultationFee()
            )

            .contactNumber(
                    d.getContactNumber()
            )

            .email(
                    d.getEmail()
            )

            .rating(
                    d.getRating()
            )

            .experience(
                    d.getExperience()
            )

            .availableSlots(
                    d.getAvailableSlots()
            )

            // ✅ FACILITY INFO
            .facilityId(
                    d.getFacilityId() != null
                            ? d.getFacilityId().toString()
                            : null
            )

            .facilityName(
                    d.getFacilityName()
            )

            .city(
                    d.getCity()
            )

            .latitude(
                    d.getLatitude()
            )

            .longitude(
                    d.getLongitude()
            )

            .weeklySchedule(
                    d.getWeeklySchedule()
            )

            .createdAt(
                    d.getCreatedAt()
            )

            .updatedAt(
                    d.getUpdatedAt()
            )

            .build();
}
}