// package com.medmeeasy.clinic.emr.controller;

// import com.medmeeasy.clinic.emr.dto.EmrRequest;
// import com.medmeeasy.clinic.emr.dto.EmrResponse;
// import com.medmeeasy.clinic.emr.service.EmrService;

// import lombok.RequiredArgsConstructor;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;
// import java.util.UUID;

// @RestController
// @RequestMapping("/api/clinic/emr")
// @RequiredArgsConstructor
// public class EmrController {

//     private final EmrService service;

//     @PostMapping
//     public EmrResponse create(@RequestBody EmrRequest req) {
//         return service.create(req);
//     }

//     @GetMapping
//     public List<EmrResponse> getAll() {
//         return service.getAll();
//     }

//     @GetMapping("/{id}")
//     public EmrResponse getOne(@PathVariable String id) {
//         return service.getById(UUID.fromString(id));
//     }

//     @PutMapping("/{id}")
//     public EmrResponse update(@PathVariable String id, @RequestBody EmrRequest req) {
//         return service.update(UUID.fromString(id), req);
//     }

//     @DeleteMapping("/{id}")
//     public void delete(@PathVariable String id) {
//         service.delete(UUID.fromString(id));
//     }
// }


package com.medmeeasy.clinic.emr.controller;

import com.medmeeasy.clinic.emr.dto.EmrRequest;
import com.medmeeasy.clinic.emr.dto.EmrResponse;
import com.medmeeasy.clinic.emr.service.EmrService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/clinic/emr")
@RequiredArgsConstructor
@CrossOrigin
public class EmrController {

    private final EmrService service;

    @PostMapping
    public EmrResponse create(@RequestBody EmrRequest req) {
        return service.create(req);
    }

    @GetMapping
    public List<EmrResponse> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public EmrResponse getOne(@PathVariable UUID id) {
        return service.getById(id);
    }

    @PutMapping("/{id}")
    public EmrResponse update(
            @PathVariable UUID id,
            @RequestBody EmrRequest req
    ) {
        return service.update(id, req);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id) {
        service.delete(id);
    }
}
