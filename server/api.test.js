import assert from "node:assert/strict";
import test from "node:test";
import { createApiServer } from "./api-server.js";

async function startServer() {
    const server = createApiServer();
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    return {
        server,
        baseUrl: `http://127.0.0.1:${address.port}`,
    };
}

async function stopServer(server) {
    await new Promise((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
    });
}

test("patients and doctors API routes", async (context) => {
    const { server, baseUrl } = await startServer();
    context.after(() => stopServer(server));

    const patientsResponse = await fetch(`${baseUrl}/api/patients`);
    assert.equal(patientsResponse.status, 200);
    const patients = await patientsResponse.json();
    assert.equal(patients.length, 4);

    const patientResponse = await fetch(`${baseUrl}/api/patients/1`);
    assert.equal(patientResponse.status, 200);
    const patient = await patientResponse.json();
    assert.equal(patient.name, "John Smith");

    const doctorsResponse = await fetch(`${baseUrl}/api/doctors`);
    assert.equal(doctorsResponse.status, 200);
    const doctors = await doctorsResponse.json();
    assert.equal(doctors.length, 2);

    const createResponse = await fetch(`${baseUrl}/api/patients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: "Test Patient",
            age: 30,
            department: "Cardiology",
            status: "Pending",
        }),
    });
    assert.equal(createResponse.status, 201);
    const createdPatient = await createResponse.json();
    assert.equal(createdPatient.name, "Test Patient");

    const updateResponse = await fetch(`${baseUrl}/api/patients/${createdPatient.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Updated Patient" }),
    });
    assert.equal(updateResponse.status, 200);
    const updatedPatient = await updateResponse.json();
    assert.equal(updatedPatient.name, "Updated Patient");

    const deleteResponse = await fetch(`${baseUrl}/api/patients/${createdPatient.id}`, {
        method: "DELETE",
    });
    assert.equal(deleteResponse.status, 204);

    const missingDoctorResponse = await fetch(`${baseUrl}/api/doctors/999`);
    assert.equal(missingDoctorResponse.status, 404);
});
