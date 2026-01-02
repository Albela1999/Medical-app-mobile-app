// package com.medmeeasy.clinic.emr.service;

// import com.medmeeasy.clinic.emr.dto.EmrRequest;
// import com.medmeeasy.clinic.emr.dto.EmrResponse;

// import java.util.List;
// import java.util.UUID;

// public interface EmrService {

//     EmrResponse create(EmrRequest req);

//     List<EmrResponse> getAll();

//     EmrResponse getById(UUID id);

//     EmrResponse update(UUID id, EmrRequest req);

//     void delete(UUID id);
// }


package com.medmeeasy.clinic.emr.service;

import com.medmeeasy.clinic.emr.dto.EmrRequest;
import com.medmeeasy.clinic.emr.dto.EmrResponse;

import java.util.List;
import java.util.UUID;

public interface EmrService {

    EmrResponse create(EmrRequest req);

    List<EmrResponse> getAll();

    EmrResponse getById(UUID id);

    EmrResponse update(UUID id, EmrRequest req);

    void delete(UUID id);
}
