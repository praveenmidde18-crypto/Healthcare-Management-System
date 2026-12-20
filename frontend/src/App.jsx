
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  // DATA
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [appointments, setAppointments] = useState([])

  // FORM VISIBILITY
  const [showPatientForm, setShowPatientForm] = useState(false)
  const [showDoctorForm, setShowDoctorForm] = useState(false)
  const [showAppointmentForm, setShowAppointmentForm] = useState(false)

  // EDITING IDS
  const [patientEditingId, setPatientEditingId] = useState(null)
  const [doctorEditingId, setDoctorEditingId] = useState(null)

  // MESSAGES
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // PATIENT FORM
  const [patientForm, setPatientForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: ''
  })

  // DOCTOR FORM
  const [doctorForm, setDoctorForm] = useState({
    fullName: '',
    specialization: '',
    email: ''
  })

  // APPOINTMENT FORM
  const [appointmentForm, setAppointmentForm] = useState({
    patientId: '',
    doctorId: '',
    appointmentDateTime: '',
    reason: ''
  })

  // LOAD ALL INFORMATION WHEN PAGE OPENS
  useEffect(() => {
    loadDashboard()
  }, [])

  async function loadDashboard() {
    setLoading(true)
    setError('')

    try {
      const [patientRes, doctorRes, appointmentRes] = await Promise.all([
        fetch('/api/patients'),
        fetch('/api/doctors'),
        fetch('/api/appointments')
      ])

      if (!patientRes.ok || !doctorRes.ok || !appointmentRes.ok) {
        throw new Error('Unable to load dashboard information')
      }

      const patientData = await patientRes.json()
      const doctorData = await doctorRes.json()
      const appointmentData = await appointmentRes.json()

      setPatients(patientData)
      setDoctors(doctorData)
      setAppointments(appointmentData)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // COMMON API ERROR HANDLER
  async function checkResponse(response, defaultMessage) {
    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(errorText || defaultMessage)
    }
  }

  // ================= PATIENT FUNCTIONS =================

  function resetPatientForm() {
    setPatientForm({
      fullName: '',
      email: '',
      phone: '',
      age: ''
    })
    setPatientEditingId(null)
    setShowPatientForm(false)
  }

  function editPatient(patient) {
    setPatientForm({
      fullName: patient.fullName,
      email: patient.email,
      phone: patient.phone,
      age: patient.age
    })
    setPatientEditingId(patient.id)
    setShowPatientForm(true)
  }

  async function savePatient(e) {
    e.preventDefault()
    setMessage('')
    setError('')

    try {
      const editing = patientEditingId !== null

      const response = await fetch(
        editing ? `/api/patients/${patientEditingId}` : '/api/patients',
        {
          method: editing ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...patientForm,
            age: Number(patientForm.age)
          })
        }
      )

      await checkResponse(response, 'Unable to save patient')

      setMessage(editing
        ? 'Patient updated successfully!'
        : 'Patient added successfully!')

      resetPatientForm()
      await loadDashboard()
    } catch (err) {
      setError(err.message)
    }
  }

  async function deletePatient(id) {
    if (!window.confirm('Are you sure you want to delete this patient?')) return

    setMessage('')
    setError('')

    try {
      const response = await fetch(`/api/patients/${id}`, {
        method: 'DELETE'
      })

      await checkResponse(response, 'Unable to delete patient')

      setMessage('Patient deleted successfully!')
      await loadDashboard()
    } catch (err) {
      setError(err.message)
    }
  }

  // ================= DOCTOR FUNCTIONS =================

  function resetDoctorForm() {
    setDoctorForm({
      fullName: '',
      specialization: '',
      email: ''
    })
    setDoctorEditingId(null)
    setShowDoctorForm(false)
  }

  function editDoctor(doctor) {
    setDoctorForm({
      fullName: doctor.fullName,
      specialization: doctor.specialization,
      email: doctor.email
    })
    setDoctorEditingId(doctor.id)
    setShowDoctorForm(true)
  }

  async function saveDoctor(e) {
    e.preventDefault()
    setMessage('')
    setError('')

    try {
      const editing = doctorEditingId !== null

      const response = await fetch(
        editing ? `/api/doctors/${doctorEditingId}` : '/api/doctors',
        {
          method: editing ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(doctorForm)
        }
      )

      await checkResponse(response, 'Unable to save doctor')

      setMessage(editing
        ? 'Doctor updated successfully!'
        : 'Doctor added successfully!')

      resetDoctorForm()
      await loadDashboard()
    } catch (err) {
      setError(err.message)
    }
  }

  async function deleteDoctor(id) {
    if (!window.confirm('Are you sure you want to delete this doctor?')) return

    setMessage('')
    setError('')

    try {
      const response = await fetch(`/api/doctors/${id}`, {
        method: 'DELETE'
      })

      await checkResponse(response, 'Unable to delete doctor')

      setMessage('Doctor deleted successfully!')
      await loadDashboard()
    } catch (err) {
      setError(err.message)
    }
  }

  // ================= APPOINTMENT FUNCTIONS =================

  function resetAppointmentForm() {
    setAppointmentForm({
      patientId: '',
      doctorId: '',
      appointmentDateTime: '',
      reason: ''
    })
    setShowAppointmentForm(false)
  }

  async function saveAppointment(e) {
    e.preventDefault()
    setMessage('')
    setError('')

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patient: { id: Number(appointmentForm.patientId) },
          doctor: { id: Number(appointmentForm.doctorId) },
          appointmentDateTime: appointmentForm.appointmentDateTime,
          reason: appointmentForm.reason,
          status: 'BOOKED'
        })
      })

      await checkResponse(response, 'Unable to book appointment')

      setMessage('Appointment booked successfully!')
      resetAppointmentForm()
      await loadDashboard()
    } catch (err) {
      setError(err.message)
    }
  }

  async function updateAppointmentStatus(id, status) {
    setMessage('')
    setError('')

    try {
      const response = await fetch(`/api/appointments/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })

      await checkResponse(response, 'Unable to update appointment status')

      setMessage('Appointment status updated successfully!')
      await loadDashboard()
    } catch (err) {
      setError(err.message)
    }
  }

  // FORMAT DATE AND TIME
  function formatDate(date) {
    if (!date) return 'Not available'
    return new Date(date).toLocaleString()
  }

  // ================= PAGE DESIGN =================

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">
        <div>
          <h1>Healthcare Management System</h1>
          <p>Manage patients, doctors and appointments in one place</p>
        </div>

        <button className="refresh-btn" onClick={loadDashboard}>
          ↻ Refresh
        </button>
      </header>

      {/* MESSAGES */}
      {loading && <div className="notice">Loading dashboard...</div>}
      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}

      {/* SUMMARY CARDS */}
      <section className="summary-grid">

        <div className="summary-card">
          <div className="summary-icon">👥</div>
          <div>
            <p>Total Patients</p>
            <h2>{patients.length}</h2>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">🩺</div>
          <div>
            <p>Total Doctors</p>
            <h2>{doctors.length}</h2>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon">📅</div>
          <div>
            <p>Total Appointments</p>
            <h2>{appointments.length}</h2>
          </div>
        </div>

      </section>

      {/* PATIENT SECTION */}
      <section className="section-card">

        <div className="section-header">
          <div>
            <h2>Patient Management</h2>
            <p>View and manage patient information</p>
          </div>

          <button onClick={() => {
            resetPatientForm()
            setShowPatientForm(true)
          }}>
            + Add Patient
          </button>
        </div>

        {showPatientForm && (
          <form className="form-panel" onSubmit={savePatient}>
            <h3>{patientEditingId ? 'Edit Patient' : 'Add New Patient'}</h3>

            <div className="form-grid">
              <input
                type="text"
                placeholder="Full Name"
                value={patientForm.fullName}
                onChange={e => setPatientForm({
                  ...patientForm,
                  fullName: e.target.value
                })}
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={patientForm.email}
                onChange={e => setPatientForm({
                  ...patientForm,
                  email: e.target.value
                })}
                required
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={patientForm.phone}
                onChange={e => setPatientForm({
                  ...patientForm,
                  phone: e.target.value
                })}
                required
              />

              <input
                type="number"
                placeholder="Age"
                min="1"
                max="120"
                value={patientForm.age}
                onChange={e => setPatientForm({
                  ...patientForm,
                  age: e.target.value
                })}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit">
                {patientEditingId ? 'Update Patient' : 'Save Patient'}
              </button>
              <button type="button" className="cancel-btn" onClick={resetPatientForm}>
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Age</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {patients.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-row">No patients found</td>
                </tr>
              ) : patients.map(patient => (
                <tr key={patient.id}>
                  <td>{patient.id}</td>
                  <td>{patient.fullName}</td>
                  <td>{patient.email}</td>
                  <td>{patient.phone}</td>
                  <td>{patient.age}</td>
                  <td>
                    <button className="edit-btn" onClick={() => editPatient(patient)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => deletePatient(patient.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* DOCTOR SECTION */}
      <section className="section-card">

        <div className="section-header">
          <div>
            <h2>Doctor Management</h2>
            <p>View and manage doctor information</p>
          </div>

          <button onClick={() => {
            resetDoctorForm()
            setShowDoctorForm(true)
          }}>
            + Add Doctor
          </button>
        </div>

        {showDoctorForm && (
          <form className="form-panel" onSubmit={saveDoctor}>
            <h3>{doctorEditingId ? 'Edit Doctor' : 'Add New Doctor'}</h3>

            <div className="form-grid">
              <input
                type="text"
                placeholder="Doctor Name"
                value={doctorForm.fullName}
                onChange={e => setDoctorForm({
                  ...doctorForm,
                  fullName: e.target.value
                })}
                required
              />

              <input
                type="text"
                placeholder="Specialization"
                value={doctorForm.specialization}
                onChange={e => setDoctorForm({
                  ...doctorForm,
                  specialization: e.target.value
                })}
                required
              />

              <input
                type="email"
                placeholder="Doctor Email"
                value={doctorForm.email}
                onChange={e => setDoctorForm({
                  ...doctorForm,
                  email: e.target.value
                })}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit">
                {doctorEditingId ? 'Update Doctor' : 'Save Doctor'}
              </button>
              <button type="button" className="cancel-btn" onClick={resetDoctorForm}>
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Doctor Name</th>
                <th>Specialization</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {doctors.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-row">No doctors found</td>
                </tr>
              ) : doctors.map(doctor => (
                <tr key={doctor.id}>
                  <td>{doctor.id}</td>
                  <td>{doctor.fullName}</td>
                  <td>{doctor.specialization}</td>
                  <td>{doctor.email}</td>
                  <td>
                    <button className="edit-btn" onClick={() => editDoctor(doctor)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => deleteDoctor(doctor.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* APPOINTMENT SECTION */}
      <section className="section-card">

        <div className="section-header">
          <div>
            <h2>Appointment Management</h2>
            <p>View bookings and manage appointment status</p>
          </div>

          <button onClick={() => setShowAppointmentForm(true)}>
            + Book Appointment
          </button>
        </div>

        {showAppointmentForm && (
          <form className="form-panel" onSubmit={saveAppointment}>
            <h3>Book New Appointment</h3>

            <div className="form-grid">

              <select
                value={appointmentForm.patientId}
                onChange={e => setAppointmentForm({
                  ...appointmentForm,
                  patientId: e.target.value
                })}
                required
              >
                <option value="">Select Patient</option>
                {patients.map(patient => (
                  <option key={patient.id} value={patient.id}>
                    {patient.fullName}
                  </option>
                ))}
              </select>

              <select
                value={appointmentForm.doctorId}
                onChange={e => setAppointmentForm({
                  ...appointmentForm,
                  doctorId: e.target.value
                })}
                required
              >
                <option value="">Select Doctor</option>
                {doctors.map(doctor => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.fullName} - {doctor.specialization}
                  </option>
                ))}
              </select>

              <input
                type="datetime-local"
                value={appointmentForm.appointmentDateTime}
                min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
                  .toISOString().slice(0, 16)}
                onChange={e => setAppointmentForm({
                  ...appointmentForm,
                  appointmentDateTime: e.target.value
                })}
                required
              />

              <input
                type="text"
                placeholder="Reason for Appointment"
                value={appointmentForm.reason}
                onChange={e => setAppointmentForm({
                  ...appointmentForm,
                  reason: e.target.value
                })}
                required
              />

            </div>

            <div className="form-actions">
              <button type="submit">Book Appointment</button>
              <button
                type="button"
                className="cancel-btn"
                onClick={resetAppointmentForm}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date & Time</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-row">
                    No appointments found
                  </td>
                </tr>
              ) : appointments.map(appointment => (
                <tr key={appointment.id}>
                  <td>{appointment.id}</td>
                  <td>
                    {appointment.patient?.fullName ||
                      `Patient ${appointment.patient?.id ?? ''}`}
                  </td>
                  <td>
                    {appointment.doctor?.fullName ||
                      `Doctor ${appointment.doctor?.id ?? ''}`}
                  </td>
                  <td>{formatDate(appointment.appointmentDateTime)}</td>
                  <td>{appointment.reason}</td>
                  <td>
                    <select
                      className="status-select"
                      value={appointment.status}
                      onChange={e => updateAppointmentStatus(
                        appointment.id,
                        e.target.value
                      )}
                    >
                      <option value="BOOKED">BOOKED</option>
                      <option value="CONFIRMED">CONFIRMED</option>
                      <option value="COMPLETED">COMPLETED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <footer>
        <p>Healthcare Management System | Project Dashboard</p>
      </footer>

    </div>
  )
}

export default App
