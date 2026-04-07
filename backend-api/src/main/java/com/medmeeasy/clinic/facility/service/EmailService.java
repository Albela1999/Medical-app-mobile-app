package com.medmeeasy.clinic.facility.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.stereotype.Service;

@Service("facilityEmailService")
public class EmailService {

    @Autowired(required = false)
    private JavaMailSender mailSender;

    // ===============================================================
    //     SEND APPROVAL EMAIL
    // ===============================================================
    public void sendApprovalEmail(String to, String facilityName) {

        if (mailSender == null) {
            System.out.println("Mail not configured. Skipping approval email.");
            return;
        }

        String subject = "Facility Registration Approved";
        String text = """
                      Hello,

                      Your facility '%s' has been successfully approved.
                      You can now log in and start using MedMeeasy services.

                      Regards,
                      MedMeeasy Team
                      """.formatted(facilityName);

        sendSimpleEmail(to, subject, text);
    }


    // ===============================================================
    //     SEND REJECTION EMAIL
    // ===============================================================
    public void sendRejectionEmail(String to, String facilityName, String reason) {

        if (mailSender == null) {
            System.out.println("Mail not configured. Skipping rejection email.");
            return;
        }

        String subject = "Facility Registration Rejected";
        String text = """
                      Hello,

                      Your facility '%s' registration was rejected.
                      Reason: %s

                      Please update your details and reapply.

                      Regards,
                      MedMeeasy Team
                      """.formatted(facilityName, reason);

        sendSimpleEmail(to, subject, text);
    }


    // ===============================================================
    //     CORE EMAIL SENDER
    // ===============================================================
    private void sendSimpleEmail(String to, String subject, String text) {

        if (mailSender == null) {
            return;
        }

        try {
            SimpleMailMessage msg = new SimpleMailMessage();
            msg.setTo(to);
            msg.setSubject(subject);
            msg.setText(text);

            mailSender.send(msg);

        } catch (MailException e) {
            System.err.println("Email sending failed: " + e.getMessage());
        }
    }
}