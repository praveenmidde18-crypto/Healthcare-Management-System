const api = '/api';
const message = document.getElementById('message');
function showMessage(text, isError=false) { message.textContent=text; message.style.color=isError?'#b91c1c':'#0e7490'; }
async function send(url, method, body) {
  const response = await fetch(url, {method, headers:{'Content-Type':'application/json'}, body:body?JSON.stringify(body):undefined});
  const data = response.status===204 ? null : await response.json().catch(()=>null);
  if(!response.ok) throw new Error(data?.error || 'Request failed');
  return data;
}
document.getElementById('patientForm').addEventListener('submit', async e=>{
  e.preventDefault();
  try {
    const p={fullName:patientName.value.trim(),email:patientEmail.value.trim(),phone:patientPhone.value.trim(),age:patientAge.value?Number(patientAge.value):null};
    const saved=await send(api+'/patients','POST',p);
    showMessage(`Patient saved. Patient ID: ${saved.id}`);
    e.target.reset();
  } catch(err){showMessage(err.message,true);}
});
document.getElementById('doctorForm').addEventListener('submit', async e=>{
  e.preventDefault();
  try {
    const d={fullName:doctorName.value.trim(),specialization:doctorSpecialization.value.trim(),email:doctorEmail.value.trim()};
    const saved=await send(api+'/doctors','POST',d);
    showMessage(`Doctor saved. Doctor ID: ${saved.id}`);
    e.target.reset();
  } catch(err){showMessage(err.message,true);}
});
document.getElementById('appointmentForm').addEventListener('submit', async e=>{
  e.preventDefault();
  try {
    const a={patientId:Number(bookingPatientId.value),doctorId:Number(bookingDoctorId.value),
      appointmentDateTime:appointmentDate.value,reason:reason.value.trim()};
    const saved=await send(api+'/appointments','POST',a);
    showMessage(`Appointment booked successfully. Appointment ID: ${saved.id}`);
    e.target.reset(); await loadAppointments();
  } catch(err){showMessage(err.message,true);}
});
async function loadAppointments(){
  try{
    const list=await fetch(api+'/appointments').then(async r=>{const d=await r.json();if(!r.ok)throw new Error(d.error||'Could not load appointments');return d;});
    const tbody=document.getElementById('appointmentRows'); tbody.replaceChildren();
    list.forEach(a=>{
      const tr=document.createElement('tr');
      [a.id,a.patient?.fullName,a.doctor?.fullName,a.appointmentDateTime?.replace('T',' '),a.reason,a.status]
        .forEach(value=>{const td=document.createElement('td');td.textContent=value??'';tr.appendChild(td);});
      tbody.appendChild(tr);
    });
  }catch(err){showMessage(err.message,true);}
}
document.getElementById('refresh').addEventListener('click',loadAppointments);
loadAppointments();
