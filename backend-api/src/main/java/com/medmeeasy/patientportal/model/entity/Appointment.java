package com.medmeeasy.patientportal.model.entity;

import com.medmeeasy.patientportal.model.enums.AppointmentStatus;
import com.medmeeasy.patientportal.model.enums.AppointmentType;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.UUID;

/**
 * Appointment Entity - Maps to appointments.appointments table
 */
@Entity
@Table(name = "appointments", schema = "appointments")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Appointment {

    @Id
    @GeneratedValue(generator = "UUID")
    @Column(name = "appointment_id", updatable = false, nullable = false)
    private UUID appointmentId;

    // Patient Reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    // Doctor Reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "doctor_id", nullable = false)
    private Doctor doctor;

    // Facility Reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "facility_id", nullable = false)
    private Facility facility;

    // Appointment Details
    @Column(name = "appointment_date", nullable = false)
    private LocalDate appointmentDate;

    @Column(name = "appointment_time", nullable = false)
    private LocalTime appointmentTime;

    @Column(name = "estimated_duration_minutes")
    @Builder.Default
    private Integer estimatedDurationMinutes = 30;

    @Enumerated(EnumType.STRING)
    @Column(name = "appointment_type", nullable = false, length = 50)
    @Builder.Default
    private AppointmentType appointmentType = AppointmentType.SCHEDULED;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 50)
    @Builder.Default
    private AppointmentStatus status = AppointmentStatus.SCHEDULED;

    // Chief Complaint
    @Column(name = "reason_for_visit", columnDefinition = "TEXT")
    private String reasonForVisit;

    @Column(name = "symptoms", columnDefinition = "TEXT")
    private String symptoms;

    // Queue Management
    @Column(name = "token_number")
    private Integer tokenNumber;

    @Column(name = "queue_position")
    private Integer queuePosition;

    @Column(name = "estimated_wait_time_minutes")
    private Integer estimatedWaitTimeMinutes;

    // Timing Details
    @Column(name = "check_in_time")
    private LocalDateTime checkInTime;

    @Column(name = "actual_start_time")
    private LocalDateTime actualStartTime;

    @Column(name = "actual_end_time")
    private LocalDateTime actualEndTime;

    // Consultation Details
    @Column(name = "diagnosis", columnDefinition = "TEXT")
    private String diagnosis;

    @Column(name = "treatment_plan", columnDefinition = "TEXT")
    private String treatmentPlan;

    @Column(name = "prescription", columnDefinition = "TEXT")
    private String prescription;

    @Column(name = "follow_up_required", nullable = false)
    @Builder.Default
    private Boolean followUpRequired = false;

    @Column(name = "follow_up_date")
    private LocalDate followUpDate;

    // Previous Appointment Reference (for follow-ups)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "previous_appointment_id")
    private Appointment previousAppointment;

    // Notes
    @Column(name = "patient_notes", columnDefinition = "TEXT")
    private String patientNotes;

    @Column(name = "doctor_notes", columnDefinition = "TEXT")
    private String doctorNotes;

    @Column(name = "admin_notes", columnDefinition = "TEXT")
    private String adminNotes;

    // Cancellation
    @Column(name = "cancelled_at")
    private LocalDateTime cancelledAt;

    @Column(name = "cancelled_by")
    private String cancelledBy;

    @Column(name = "cancellation_reason", columnDefinition = "TEXT")
    private String cancellationReason;

    // Rescheduling
    @Column(name = "rescheduled_at")
    private LocalDateTime rescheduledAt;

    @Column(name = "rescheduled_by")
    private String rescheduledBy;

    @Column(name = "reschedule_reason", columnDefinition = "TEXT")
    private String rescheduleReason;

    // Review
    @Column(name = "rating")
    private Integer rating; // 1-5

    @Column(name = "review", columnDefinition = "TEXT")
    private String review;

    @Column(name = "reviewed_at")
    private LocalDateTime reviewedAt;

    // Notifications
    @Column(name = "reminder_sent", nullable = false)
    @Builder.Default
    private Boolean reminderSent = false;

    @Column(name = "confirmation_sent", nullable = false)
    @Builder.Default
    private Boolean confirmationSent = false;

    // Video Consultation
    @Column(name = "video_link", length = 500)
    private String videoLink;

    @Column(name = "video_room_id", length = 100)
    private String videoRoomId;

    // Audit Fields
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @Version
    @Column(name = "version", nullable = false)
    @Builder.Default
    private Integer version = 1;

    // Business Methods
    public LocalDateTime getAppointmentDateTime() {
        return LocalDateTime.of(appointmentDate, appointmentTime);
    }

    public boolean isPast() {
        return getAppointmentDateTime().isBefore(LocalDateTime.now());
    }

    public boolean isToday() {
        return appointmentDate.equals(LocalDate.now());
    }

    public boolean isUpcoming() {
        return getAppointmentDateTime().isAfter(LocalDateTime.now());
    }

    public boolean canCancel() {
        return status != null && status.canCancel() && isUpcoming();
    }

    public boolean canReschedule() {
        return status != null && status.canReschedule() && isUpcoming();
    }

    public boolean canCheckIn() {
        return status == AppointmentStatus.CONFIRMED && isToday();
    }

    public boolean isActive() {
        return status != null && status.isActive();
    }

    public boolean requiresReminder() {
        return !reminderSent && isUpcoming() && 
               status != AppointmentStatus.CANCELLED;
    }

    public int getActualDurationMinutes() {
        if (actualStartTime != null && actualEndTime != null) {
            return (int) java.time.Duration.between(actualStartTime, actualEndTime).toMinutes();
        }
        return 0;
    }

    public int getWaitTimeMinutes() {
        if (checkInTime != null && actualStartTime != null) {
            return (int) java.time.Duration.between(checkInTime, actualStartTime).toMinutes();
        }
        return 0;
    }

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (updatedAt == null) {
            updatedAt = LocalDateTime.now();
        }
        if (status == null) {
            status = AppointmentStatus.SCHEDULED;
        }
        if (appointmentType == null) {
            appointmentType = AppointmentType.SCHEDULED;
        }
        if (estimatedDurationMinutes == null) {
            estimatedDurationMinutes = 30;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
