
package com.healthcare.service;

import com.healthcare.entity.Patient;
import com.healthcare.repository.PatientRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PatientService {

    private final PatientRepository repository;

    public PatientService(PatientRepository repository) {
        this.repository = repository;
    }

    // Get all patients
    public List<Patient> getAllPatients() {
        return repository.findAll();
    }

    // Add a new patient
    public Patient addPatient(Patient patient) {
        patient.setId(null);
        return repository.save(patient);
    }

    // Get patient by ID
    public Patient getPatientById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
    }

    // Delete patient
    public void deletePatient(Long id) {
        repository.deleteById(id);
    }
}
