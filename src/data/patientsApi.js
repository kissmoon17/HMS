import { apiRequest } from "./apiClient";

export const patientsApi = {
    getAll: () => apiRequest("/api/patients"),
    getById: (id) => apiRequest(`/api/patients/${id}`),
    add: (patient) => apiRequest("/api/patients", {
        method: "POST",
        body: JSON.stringify(patient),
    }),
    update: (id, changes) => apiRequest(`/api/patients/${id}`, {
        method: "PUT",
        body: JSON.stringify(changes),
    }),
    delete: (id) => apiRequest(`/api/patients/${id}`, {
        method: "DELETE",
    }),
};
