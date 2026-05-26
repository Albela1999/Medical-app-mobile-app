package com.medmeeasy.patientportal.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
@Slf4j
public class EmailService {

    @Autowired(required = false)
    private JavaMailSender mailSender;

    @Value("${spring.mail.username:}")
    private String fromEmail;

    @Value("${app.frontend.url:http://localhost:3000}")
    private String frontendUrl;

    @Async
    public void sendVerificationEmail(String toEmail, String firstName, String verificationToken) {

        // ✅ Prevent crash
        if (mailSender == null) {
            log.warn("Mail not configured. Skipping email for: {}", toEmail);
            return;
        }

        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail);
            helper.setTo(toEmail);
            helper.setSubject("Verify Your Email - MedMeeasy");

            String verificationLink = frontendUrl + "/verify-email?token=" + verificationToken;

            helper.setText(buildHtml(firstName, verificationLink), true);

            mailSender.send(message);
            log.info("Email sent to {}", toEmail);

        } catch (MessagingException e) {
            log.error("Email failed for {}", toEmail, e);
        }
    }

    @Async
    public void sendReportEmail(String toEmail, String patientName, String testName, String reportCode) {
        if (mailSender == null) {
            log.warn("Mail not configured. Skipping report email for: {}", toEmail);
            return;
        }

        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail);
            helper.setTo(toEmail);
            helper.setSubject("Your Diagnostic Report is Ready - " + reportCode);

            String text = """
                          <html><body>
                          <h2>Hello %s,</h2>
                          <p>Your diagnostic report for the test <strong>%s</strong> (Code: %s) is now ready.</p>
                          <p>You can view and download it from the patient portal.</p>
                          <br/>
                          <p>Regards,<br/>MedMeeasy Team</p>
                          </body></html>
                          """.formatted(patientName, testName, reportCode);

            helper.setText(text, true);

            mailSender.send(message);
            log.info("Report Email sent to {}", toEmail);

        } catch (MessagingException e) {
            log.error("Report Email failed for {}", toEmail, e);
        }
    }

    private String buildHtml(String name, String link) {
        return String.format(
                "<html><body>" +
                        "<h2>Welcome %s</h2>" +
                        "<p>Click below:</p>" +
                        "<a href='%s'>Verify Email</a>" +
                        "</body></html>",
                name, link
        );
    }
}