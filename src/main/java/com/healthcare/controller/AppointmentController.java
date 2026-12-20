
package com.healthcare.controller;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.healthcare.entity.Appointment;
import com.healthcare.entity.Doctor;
import com.healthcare.entity.Patient;
import com.healthcare.repository.AppointmentRepository;
import com.healthcare.repository.DoctorRepository;
import com.healthcare.repository.PatientRepository;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentRepository appointments;
    private final PatientRepository patients;
    private final DoctorRepository doctors;

    public AppointmentController(
            AppointmentRepository appointments,
            PatientRepository patients,
            DoctorRepository doctors) {

        this.appointments = appointments;
        this.patients = patients;
        this.doctors = doctors;
    }

    public record BookingRequest(
            @NotNull Long patientId,
            @NotNull Long doctorId,
            @NotNull LocalDateTime appointmentDateTime,
            String reason) {
    }

    // Get all appointments
    @GetMapping
    public List<Appointment> all() {
        return appointments.findAll();
    }

    // Book an appointment
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Appointment book(
            @Valid @RequestBody BookingRequest request) {

        // Check appointment date
        if (request.appointmentDateTime().isBefore(LocalDateTime.now())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Appointment must be in the future");
        }

        // Find patient
        Patient patient = patients.findById(request.patientId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Patient not found"));

        // Find doctor
        Doctor doctor = doctors.findById(request.doctorId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Doctor not found"));

        // Check doctor availability
        LocalDateTime start =
                request.appointmentDateTime().minusMinutes(29);

        LocalDateTime end =
                request.appointmentDateTime().plusMinutes(29);

        boolean occupied = appointments
                .findByDoctorIdAndAppointmentDateTimeBetweenAndStatusNot(
                        doctor.getId(),
                        start,
                        end,
                        "CANCELLED")
                .stream()
                .anyMatch(existing -> Math.abs(
                        Duration.between(
                                existing.getAppointmentDateTime(),
                                request.appointmentDateTime())
                                .toMinutes()) < 30);

        if (occupied) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Doctor already has an appointment around this time");
        }

        // Create appointment
        Appointment appointment = new Appointment();

        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDateTime(
                request.appointmentDateTime());
        appointment.setReason(request.reason());
        appointment.setStatus("BOOKED");

        return appointments.save(appointment);
    }

    // Update appointment status
    @PatchMapping("/{id}/status")
    public Appointment updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        if (status == null || status.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Status cannot be empty");
        }

        String newStatus = status.toUpperCase();

        if (!List.of(
                "BOOKED",
                "CONFIRMED",
                "COMPLETED",
                "CANCELLED")
                .contains(newStatus)) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid status");
        }

        Appointment appointment = appointments.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Appointment not found"));

        appointment.setStatus(newStatus);

        return appointments.save(appointment);
    }
}
