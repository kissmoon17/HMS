import { useState } from "react";

function PatientTable({ patients, onAdd, onUpdate, onDelete, onView, apiMessage }) {
    const [form, setForm] = useState({ name: "", age: "", department: "", status: "Pending" });

    function submit(event) {
        event.preventDefault();
        onAdd(form);
        setForm({ name: "", age: "", department: "", status: "Pending" });
    }

    return (

        <div className="patient-container">

            <div className="patient-heading">
                <h2>Patients API</h2>
                <span className="api-message" role="status">{apiMessage}</span>
            </div>

            <form className="patient-form" onSubmit={submit}>
                <input aria-label="Patient name" placeholder="Patient name" value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })} required />
                <input aria-label="Age" placeholder="Age" type="number" min="0" max="120" value={form.age}
                    onChange={(event) => setForm({ ...form, age: event.target.value })} required />
                <input aria-label="Department" placeholder="Department" value={form.department}
                    onChange={(event) => setForm({ ...form, department: event.target.value })} required />
                <select aria-label="Status" value={form.status}
                    onChange={(event) => setForm({ ...form, status: event.target.value })}>
                    <option>Pending</option><option>Admitted</option><option>Discharged</option>
                </select>
                <button type="submit">POST Add patient</button>
            </form>

            <table>

                <thead>
                    <tr>
                        <th>Patient ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Department</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {patients.map((patient) => (

                        <tr key={patient.id}>

                            <td>#{patient.id}</td>

                            <td>{patient.name}</td>

                            <td>{patient.age}</td>

                            <td>{patient.department}</td>

                            <td>
                                <span className={`status ${patient.status.toLowerCase()}`}>
                                    {patient.status}
                                </span>
                            </td>
                            <td className="patient-actions">
                                <button type="button" onClick={() => onView(patient.id)}>
                                    View details
                                </button>
                                <button type="button" onClick={() => {
                                    const name = window.prompt("Patient name", patient.name);
                                    if (name?.trim()) onUpdate(patient.id, { name });
                                }}>PUT Edit</button>
                                <button type="button" className="delete-button" onClick={() => onDelete(patient.id)}>
                                    DELETE
                                </button>
                            </td>

                        </tr>

                    ))}
                    {patients.length === 0 && <tr><td colSpan="6">No patients found.</td></tr>}

                </tbody>

            </table>

        </div>

    );
}

export default PatientTable;
