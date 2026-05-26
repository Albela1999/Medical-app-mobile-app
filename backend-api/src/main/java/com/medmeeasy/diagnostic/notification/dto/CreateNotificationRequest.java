package com.medmeeasy.diagnostic.notification.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CreateNotificationRequest {
    private String type; // alert, reminder, info, success
    private String message;
    private String description;
    private String status; // unread, read, urgent
    private String priority; // low, medium, high
    private String recipient; // email or user ID
}
