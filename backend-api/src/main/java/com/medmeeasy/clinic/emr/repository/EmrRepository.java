// package com.medmeeasy.clinic.emr.repository;

// import com.medmeeasy.clinic.emr.entity.EmrRecord;
// import org.springframework.data.jpa.repository.JpaRepository;

// import java.util.UUID;

// public interface EmrRepository extends JpaRepository<EmrRecord, UUID> {
// }


package com.medmeeasy.clinic.emr.repository;

import com.medmeeasy.clinic.emr.entity.EmrRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface EmrRepository extends JpaRepository<EmrRecord, UUID> {
}
