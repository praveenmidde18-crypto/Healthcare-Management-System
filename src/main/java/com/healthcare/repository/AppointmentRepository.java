package com.healthcare.repository;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.healthcare.entity.Appointment;
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByDoctorIdAndAppointmentDateTimeBetweenAndStatusNot(
        Long doctorId, LocalDateTime start, LocalDateTime end, String status);
        boolean existsByPatientId(Long patientId);
}
