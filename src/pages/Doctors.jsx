import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DoctorCard from "../components/DoctorCard";
import { doctorsApi } from "../data/doctorsApi";

function Doctors({ onNavigate }) {
    const [doctors, setDoctors] = useState([]);
    const [message, setMessage] = useState("Loading doctors...");

    useEffect(() => {
        doctorsApi.getAll()
            .then((items) => {
                setDoctors(items);
                setMessage(`GET doctors: ${items.length} loaded`);
            })
            .catch((error) => {
                setMessage(`GET doctors failed: ${error.message}`);
            });
    }, []);

    return <div className="app-layout">
        <Sidebar currentPage="Doctors" onNavigate={onNavigate} />
        <div className="main-content">
            <Navbar />
            <main className="dashboard-content">
                <div className="page-heading">
                    <h1>Doctors</h1>
                    <p>Meet the doctors currently listed at the hospital.</p>
                </div>
                <p className="api-message" role="status">{message}</p>
                <section className="doctors-section">
                    <div className="doctor-list">
                        {doctors.map((doctor) => <DoctorCard key={doctor.id} {...doctor} />)}
                    </div>
                </section>
            </main>
        </div>
    </div>;
}

export default Doctors;
