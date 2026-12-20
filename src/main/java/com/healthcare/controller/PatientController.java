
package com.healthcare.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.healthcare.entity.Patient;
import com.healthcare.repository.AppointmentRepository;
import com.healthcare.repository.PatientRepository;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    private final PatientRepository repository;
    private final AppointmentRepository appointmentRepository;

    public PatientController(
            PatientRepository repository,
            AppointmentRepository appointmentRepository) {

        this.repository = repository;
        this.appointmentRepository = appointmentRepository;
    }

    @GetMapping
    public List<Patient> all() {
        return repository.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Patient create(@Valid @RequestBody Patient patient) {
        patient.setId(null);
        return repository.save(patient);
    }

    @GetMapping("/{id}")
    public Patient get(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Patient not found"));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {

        if (!repository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Patient not found");
        }

        if (appointmentRepository.existsByPatientId(id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Cannot delete patient because appointment records exist");
        }

        repository.deleteById(id);
    }

    @PutMapping("/{id}")
    public Patient update(
            @PathVariable Long id,
            @Valid @RequestBody Patient patient) {

        Patient existing = repository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Patient not found"));

        existing.setFullName(patient.getFullName());
        existing.setEmail(patient.getEmail());
        existing.setPhone(patient.getPhone());
        existing.setAge(patient.getAge());

        return repository.save(existing);
    }
}
