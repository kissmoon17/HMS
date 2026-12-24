export async function apiRequest(path, options = {}) {
    const response = await fetch(path, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    if (!response.ok) {
        const body = await response.json().catch(() => ({ error: "API request failed" }));
        throw new Error(body.error || `API request failed with status ${response.status}`);
    }

    if (response.status === 204) {
        return undefined;
    }

    return response.json();
}
