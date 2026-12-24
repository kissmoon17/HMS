import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import PatientTable from "../components/PatientTable";
import DoctorCard from "../components/DoctorCard";
import { dashboardStats } from "../data/dashboardData";
import { patientsApi } from "../data/patientsApi";
import PatientCounter from "../components/PatientCounter.jsx";

function Dashboard({ onNavigate }){
    const [patients, setPatients] = useState([]);
    const [apiMessage, setApiMessage] = useState("Loading patients...");

    useEffect(() => {
        patientsApi.getAll()
            .then((items) => {
                setPatients(items);
                setApiMessage(`GET patients: ${items.length} loaded`);
            })
            .catch((error) => setApiMessage(error.message));
    }, []);

    async function addPatient(patient) {
        try {
            const created = await patientsApi.add(patient);
            setPatients(await patientsApi.getAll());
            setApiMessage(`POST: added patient #${created.id}`);
        } catch (error) {
            setApiMessage(error.message);
        }
    }

    async function updatePatient(id, changes) {
        try {
            await patientsApi.update(id, changes);
            setPatients(await patientsApi.getAll());
            setApiMessage(`PUT: updated patient #${id}`);
        } catch (error) {
            setApiMessage(error.message);
        }
    }

    async function deletePatient(id) {
        try {
            await patientsApi.delete(id);
            setPatients(await patientsApi.getAll());
            setApiMessage(`DELETE: removed patient #${id}`);
        } catch (error) {
            setApiMessage(error.message);
        }
    }

    return(
         <div className="app-layout">

            <Sidebar currentPage="Dashboard" onNavigate={onNavigate} />

            <div className="main-content">

                <Navbar />

                <main className="dashboard-content">
                    
                    <div className="page-heading">

                        <h1>Dashboard</h1>

                        <p>
                            Welcome back, Administrator.
                            Here's your hospital overview.
                        </p>

                    </div>


                    <div className="stats-grid">

                        {dashboardStats.map((stat) => (

                            <StatCard
                                key={stat.id}
                                title={stat.title}
                                value={stat.value}
                                description={stat.description}
                            />

                        ))}

                    </div>
                    <section className="counter-section">
    <div className="counter-info">
        <h2>Patient Registration</h2>
        <p>Keep track of newly registered patients.</p>
    </div>

    <PatientCounter />
</section>


                    <PatientTable
                        patients={patients}
                        onAdd={addPatient}
                        onUpdate={updatePatient}
                        onDelete={deletePatient}
                        apiMessage={apiMessage}
                    />
                    <section className="doctors-section">
    <h2>Our Doctors</h2>

    <div className="doctor-list">
        <DoctorCard
            name="Dr. John"
            specialization="Cardiologist"
            experience={8}
        />

        <DoctorCard
            name="Dr. Sarah"
            specialization="Neurologist"
            experience={5}
        />
    </div>
</section>

                </main>

            </div>

        </div>

    );

}
 
export default Dashboard;
import { useEffect, useState } from "react";
