# Hospital dashboard API

The local API server is implemented in `server/api-server.js`. It runs on port 3000 and stores data in memory, so changes reset when the server restarts.

Start it with:

```powershell
npm run api
```

The Vite development server proxies `/api` requests to this server.

## Patients

The Patients page imports `patientsApi` from `src/data/patientsApi.js`. The module uses `fetch()` to call the routes below.

| Action | Method | Input | Result |
| --- | --- | --- | --- |
| Read all patients | `patientsApi.getAll()` | None | Patient array |
| Read one patient | `patientsApi.getById(id)` | Patient ID | Patient object |
| Add patient | `patientsApi.add(patient)` | Patient object | Added patient |
| Edit patient | `patientsApi.update(id, changes)` | Patient ID and changes | Updated patient |
| Remove patient | `patientsApi.delete(id)` | Patient ID | No result |

### Patient object

```json
{
  "name": "John Smith",
  "age": 25,
  "department": "Cardiology",
  "status": "Admitted"
}
```

The API adds an `id` to a newly created patient.

## Doctors

The Doctors page imports `doctorsApi` from `src/data/doctorsApi.js`. The module uses `fetch()` to call the routes below.

| Action | Method | Input | Result |
| --- | --- | --- | --- |
| Read all doctors | `doctorsApi.getAll()` | None | Doctor array |
| Read one doctor | `doctorsApi.getById(id)` | Doctor ID | Doctor object or `undefined` |

### Doctor object

```json
{
  "id": 1,
  "name": "Dr. John",
  "specialization": "Cardiologist",
  "experience": 8
}
```

## HTTP endpoints

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/api/patients` | GET | Read all patients |
| `/api/patients/:id` | GET | Read one patient |
| `/api/patients` | POST | Add a patient |
| `/api/patients/:id` | PUT | Update a patient |
| `/api/patients/:id` | DELETE | Delete a patient |
| `/api/doctors` | GET | Read all doctors |
| `/api/doctors/:id` | GET | Read one doctor |

### Status codes

| Route | Success | Error |
| --- | --- | --- |
| `GET /api/patients` | 200 | 500 |
| `GET /api/patients/:id` | 200 | 404 or 500 |
| `POST /api/patients` | 201 | 400 or 500 |
| `PUT /api/patients/:id` | 200 | 400, 404, or 500 |
| `DELETE /api/patients/:id` | 204 | 404 or 500 |
| `GET /api/doctors` | 200 | 500 |
| `GET /api/doctors/:id` | 200 | 404 or 500 |

Run the automated API tests with:

```powershell
npm run test:api
```
