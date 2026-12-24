import { useState } from "react";

function PatientCounter() {

    const [count, setCount] = useState(0);

    function addPatient() {
        setCount(count + 1);
    }

    return (
        <div className="patient-counter">

            <h3>{count}</h3>

            <button onClick={addPatient}>
                + Add Patient
            </button>

        </div>
    );
}

export default PatientCounter;