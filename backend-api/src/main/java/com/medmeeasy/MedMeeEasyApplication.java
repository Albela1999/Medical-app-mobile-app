package com.medmeeasy;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(
        scanBasePackages = {
                "com.medmeeasy.clinic",
                "com.medmeeasy.clinic.lab",
                "com.medmeeasy.clinicmanagement",
                "com.medmeeasy.patientportal",
                "com.medmeeasy.diagnostic",
                "com.medmeeasy.referral" // ✅ ADD THIS
               
        }
)
@EnableJpaRepositories(
        basePackages = {
                "com.medmeeasy.clinic",
                "com.medmeeasy.clinic.lab.repository",
                "com.medmeeasy.clinicmanagement.repository",
                "com.medmeeasy.patientportal.repository",

                "com.medmeeasy.diagnostic.sample.repository",
                "com.medmeeasy.diagnostic.reports.repository",
                "com.medmeeasy.diagnostic.testrequest.repository",
                "com.medmeeasy.diagnostic.homecollection.repository",
                "com.medmeeasy.diagnostic.equipment.repository",
                "com.medmeeasy.diagnostic.qualitycontrol.repository",
                "com.medmeeasy.diagnostic.patient.repository",
                "com.medmeeasy.diagnostic.billing.repository",
                "com.medmeeasy.diagnostic.dashboard.repository",

                "com.medmeeasy.referral.repository", // ✅ ADD THIS
                "com.medmeeasy.clinic.billing.repository"
        }
)
@EntityScan(
        basePackages = {
                "com.medmeeasy.clinic",
                "com.medmeeasy.clinic.lab.entity",
                "com.medmeeasy.clinicmanagement.entity",
                "com.medmeeasy.patientportal.model.entity",

                "com.medmeeasy.diagnostic.sample.entity",
                "com.medmeeasy.diagnostic.reports.entity",
                "com.medmeeasy.diagnostic.testrequest.entity",
                "com.medmeeasy.diagnostic.homecollection.entity",
                "com.medmeeasy.diagnostic.equipment.entity",
                "com.medmeeasy.diagnostic.qualitycontrol.entity",
                "com.medmeeasy.diagnostic.patient.entity",
                "com.medmeeasy.diagnostic.billing.entity",

                "com.medmeeasy.referral.entity", // ✅ ADD THIS
                "com.medmeeasy.clinic.billing.entity"
        }
)
public class MedMeeEasyApplication {

    public static void main(String[] args) {
        SpringApplication.run(MedMeeEasyApplication.class, args);
        System.out.println("🚀 MedMeeEasy Root Application Started Successfully");
    }
}
