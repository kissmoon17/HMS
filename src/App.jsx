import { Route, Routes, useNavigate } from "react-router-dom";
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';
import PatientDetails from './pages/PatientDetails';

function App() {
  const navigate = useNavigate();

  function navigateTo(page) {
    const routes = {
      Dashboard: "/",
      Patients: "/patients",
      Doctors: "/doctors",
    };

    navigate(routes[page] ?? "/");
  }

  return (
    <Routes>
      <Route path="/" element={<Dashboard onNavigate={navigateTo} />} />
      <Route path="/patients" element={<Patients onNavigate={navigateTo} />} />
      <Route path="/patients/:id" element={<PatientDetails onNavigate={navigateTo} />} />
      <Route path="/doctors" element={<Doctors onNavigate={navigateTo} />} />
      <Route path="*" element={<Dashboard onNavigate={navigateTo} />} />
    </Routes>
  );
}

export default App;
