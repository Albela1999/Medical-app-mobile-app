package com.medmeeasy.patientportal.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {
    
    private final JavaMailSender mailSender;
    
    @Value("${spring.mail.username}")
    private String fromEmail;
    
    @Value("${app.frontend.url:http://localhost:3000}")
    private String frontendUrl;
    
    @Async
    public void sendVerificationEmail(String toEmail, String firstName, String verificationToken) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            
            helper.setFrom(fromEmail);
            helper.setTo(toEmail);
            helper.setSubject("Verify Your Email - MedMeeasy Patient Portal");
            
            String verificationLink = frontendUrl + "/verify-email?token=" + verificationToken;
            
            String htmlContent = buildVerificationEmailHtml(firstName, verificationLink);
            helper.setText(htmlContent, true);
            
            mailSender.send(message);
            log.info("Verification email sent successfully to: {}", toEmail);
            
        } catch (MessagingException e) {
            log.error("Failed to send verification email to: {}", toEmail, e);
            throw new RuntimeException("Failed to send verification email", e);
        }
    }
    
    private String buildVerificationEmailHtml(String firstName, String verificationLink) {
        return String.format(
            "<html><body style='font-family: Arial, sans-serif;'>" +
            "<h2>Welcome to MedMeeasy, %s!</h2>" +
            "<p>Thank you for registering with MedMeeasy Patient Portal.</p>" +
            "<p>Please verify your email by clicking the link below:</p>" +
            "<p><a href='%s' style='background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;'>Verify Email</a></p>" +
            "<p>Or copy this link: <a href='%s'>%s</a></p>" +
            "<p style='color: #856404;'>This link will expire in 24 hours.</p>" +
            "<p>If you didn't create this account, please ignore this email.</p>" +
            "<p style='color: #999; font-size: 12px;'>© 2025 MedMeeasy. All rights reserved.</p>" +
            "</body></html>",
            firstName, verificationLink, verificationLink, verificationLink
        );
    }
}
