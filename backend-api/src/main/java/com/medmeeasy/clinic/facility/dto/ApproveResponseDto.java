package com.medmeeasy.clinic.facility.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApproveResponseDto {

    private Integer id;
    private String facilityName;

    private Boolean verified;
    private Boolean active;
}
