import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { patientsApi } from "../data/patientsApi";

function PatientDetails({ onNavigate }) {
    const { id } = useParams();
    const [patient, setPatient] = useState(null);
    const [message, setMessage] = useState("Loading patient...");

    useEffect(() => {
        patientsApi.getById(id)
            .then((item) => {
                setPatient(item);
                setMessage("");
            })
            .catch((error) => {
                setMessage(error.message);
            });
    }, [id]);

    return <div className="app-layout">
        <Sidebar currentPage="Patients" onNavigate={onNavigate} />
        <div className="main-content">
            <Navbar />
            <main className="dashboard-content">
                <div className="page-heading">
                    <h1>Patient details</h1>
                    <p>Details for patient #{id}.</p>
                </div>

                {message && <p className="api-message" role="status">{message}</p>}

                {patient && (
                    <section className="patient-container">
                        <h2>{patient.name}</h2>
                        <dl className="patient-details">
                            <dt>Patient ID</dt>
                            <dd>#{patient.id}</dd>
                            <dt>Age</dt>
                            <dd>{patient.age}</dd>
                            <dt>Department</dt>
                            <dd>{patient.department}</dd>
                            <dt>Status</dt>
                            <dd>{patient.status}</dd>
                        </dl>
                        <Link to="/patients">Back to patients</Link>
                    </section>
                )}
            </main>
        </div>
    </div>;
}

export default PatientDetails;
