package com.medmeeasy.diagnostic.homecollection.dto;

import lombok.Data;

@Data
public class UpdateHomeCollectionStatusRequest {
    private String collectionStatus;
    private String phlebotomistName;
    private String phlebotomistPhone;
}
