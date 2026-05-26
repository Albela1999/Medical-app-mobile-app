package com.medmeeasy.diagnostic.notification.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UpdateNotificationRequest {
    private String type;
    private String message;
    private String description;
    private String status;
    private String priority;
    private String recipient;
}
