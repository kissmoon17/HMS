import http from "node:http";
import { fileURLToPath } from "node:url";
import { patients as initialPatients } from "../src/data/dashboardData.js";

const allowedStatuses = new Set(["Pending", "Admitted", "Discharged"]);
const doctors = [
    { id: 1, name: "Dr. John", specialization: "Cardiologist", experience: 8 },
    { id: 2, name: "Dr. Sarah", specialization: "Neurologist", experience: 5 },
];

function sendJson(response, status, value) {
    response.writeHead(status, {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
    });
    response.end(JSON.stringify(value));
}

function sendNoContent(response) {
    response.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
    });
    response.end();
}

async function readJson(request) {
    let body = "";

    for await (const chunk of request) {
        body += chunk;
    }

    if (!body) {
        throw new SyntaxError("Request body is required");
    }

    return JSON.parse(body);
}

function validatePatient(patient) {
    if (typeof patient.name !== "string" || !patient.name.trim()) {
        return "name must be a non-empty string";
    }

    const age = Number(patient.age);
    if (!Number.isInteger(age) || age < 0 || age > 120) {
        return "age must be an integer from 0 to 120";
    }

    if (typeof patient.department !== "string" || !patient.department.trim()) {
        return "department must be a non-empty string";
    }

    if (!allowedStatuses.has(patient.status)) {
        return "status must be Pending, Admitted, or Discharged";
    }

    return null;
}

function parseId(value) {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}

export function createApiServer() {
    let patients = initialPatients.map((patient) => ({ ...patient }));

    return http.createServer(async (request, response) => {
        const url = new URL(request.url, "http://localhost");
        const pathParts = url.pathname.split("/").filter(Boolean);

        try {
            if (request.method === "GET" && url.pathname === "/api/patients") {
                sendJson(response, 200, patients);
                return;
            }

            if (request.method === "POST" && url.pathname === "/api/patients") {
                const body = await readJson(request);
                const error = validatePatient(body);

                if (error) {
                    sendJson(response, 400, { error });
                    return;
                }

                const patient = {
                    ...body,
                    id: patients.reduce((highest, item) => Math.max(highest, item.id), 0) + 1,
                    age: Number(body.age),
                };
                patients.push(patient);
                sendJson(response, 201, patient);
                return;
            }

            if (pathParts[0] === "api" && pathParts[1] === "patients" && pathParts.length === 3) {
                const id = parseId(pathParts[2]);
                const index = id === null
                    ? -1
                    : patients.findIndex((patient) => patient.id === id);

                if (index === -1) {
                    sendJson(response, 404, { error: "Patient not found" });
                    return;
                }

                if (request.method === "GET") {
                    sendJson(response, 200, patients[index]);
                    return;
                }

                if (request.method === "PUT") {
                    const changes = await readJson(request);
                    const updatedPatient = { ...patients[index], ...changes, id };
                    const error = validatePatient(updatedPatient);

                    if (error) {
                        sendJson(response, 400, { error });
                        return;
                    }

                    updatedPatient.age = Number(updatedPatient.age);
                    patients[index] = updatedPatient;
                    sendJson(response, 200, updatedPatient);
                    return;
                }

                if (request.method === "DELETE") {
                    patients = patients.filter((patient) => patient.id !== id);
                    sendNoContent(response);
                    return;
                }
            }

            if (request.method === "GET" && url.pathname === "/api/doctors") {
                sendJson(response, 200, doctors);
                return;
            }

            if (request.method === "GET" && pathParts[0] === "api"
                && pathParts[1] === "doctors" && pathParts.length === 3) {
                const id = parseId(pathParts[2]);
                const doctor = id === null
                    ? undefined
                    : doctors.find((item) => item.id === id);

                if (!doctor) {
                    sendJson(response, 404, { error: "Doctor not found" });
                    return;
                }

                sendJson(response, 200, doctor);
                return;
            }

            sendJson(response, 404, { error: "API route not found" });
        } catch (error) {
            if (error instanceof SyntaxError) {
                sendJson(response, 400, { error: "Request body must contain valid JSON" });
                return;
            }

            console.error(error);
            sendJson(response, 500, { error: "Internal server error" });
        }
    });
}

const isMainModule = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];

if (isMainModule) {
    const port = Number(process.env.PORT) || 3000;
    createApiServer().listen(port, () => {
        console.log(`API server running at http://localhost:${port}`);
    });
}
