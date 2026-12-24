import { apiRequest } from "./apiClient";

export const doctorsApi = {
    getAll: () => apiRequest("/api/doctors"),
    getById: (id) => apiRequest(`/api/doctors/${id}`),
};
