import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import PatientTable from "../components/PatientTable";
import { patientsApi } from "../data/patientsApi";
import { useNavigate } from "react-router-dom";

function Patients({ onNavigate }) {
    const navigate = useNavigate();
    const [patients, setPatients] = useState([]);
    const [message, setMessage] = useState("Loading patients...");

    async function refresh() {
        const items = await patientsApi.getAll();
        setPatients(items);
        setMessage(`GET /api/patients: ${items.length} loaded`);
    }

    useEffect(() => {
        patientsApi.getAll()
            .then((items) => {
                setPatients(items);
                setMessage(`GET /api/patients: ${items.length} loaded`);
            })
            .catch((error) => {
                setMessage(`GET /api/patients failed: ${error.message}`);
            });
    }, []);

    async function addPatient(patient) {
        const added = await patientsApi.add(patient);
        await refresh();
        setMessage(`POST: added patient #${added.id}`);
    }

    async function updatePatient(id, changes) {
        await patientsApi.update(id, changes);
        await refresh();
        setMessage(`PUT: updated patient #${id}`);
    }

    async function deletePatient(id) {
        await patientsApi.delete(id);
        await refresh();
        setMessage(`DELETE: removed patient #${id}`);
    }

    return <div className="app-layout">
        <Sidebar currentPage="Patients" onNavigate={onNavigate} />
        <div className="main-content">
            <Navbar />
            <main className="dashboard-content">
                <div className="page-heading">
                    <h1>Patients</h1>
                    <p>View and manage registered patients.</p>
                </div>
                <PatientTable patients={patients} onAdd={addPatient} onUpdate={updatePatient}
                    onDelete={deletePatient} onView={(id) => navigate(`/patients/${id}`)}
                    apiMessage={message} />
            </main>
        </div>
    </div>;
}

export default Patients;
