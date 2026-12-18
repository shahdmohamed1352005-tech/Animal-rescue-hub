
const API_BASE = '/api';

// Reusable function for all API requests
async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem('coordinatorToken');

    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers
        });

        const result = await response.json();

        if (!response.ok) {
            const error = new Error(
                result.message || 'Something went wrong.'
            );

            error.status = response.status;
            error.errors = result.errors || [];
            throw error;
        }

        return result;

    } catch (error) {
        if (error.status) {
            throw error;
        }

        throw new Error('Unable to connect to the server.');
    }
}

// Get all animals
async function getAnimals() {
    return apiRequest('/animals');
}

// Get one animal
async function getAnimal(id) {
    return apiRequest(`/animals/${id}`);
}

// Submit application
async function submitApplication(application) {
    return apiRequest('/applications', {
        method: 'POST',
        body: JSON.stringify(application)
    });
}

// Coordinator login
async function loginCoordinator(username, password) {
    return apiRequest('/login', {
        method: 'POST',
        body: JSON.stringify({ username, password })
    });
}

// Coordinator logout
async function logoutCoordinator() {
    return apiRequest('/logout', {
        method: 'POST'
    });
}

// Get applications
async function getApplications() {
    return apiRequest('/applications');
}

// Add animal
async function addAnimal(animal) {
    return apiRequest('/animals', {
        method: 'POST',
        body: JSON.stringify(animal)
    });
}

// Update animal
async function updateAnimal(id, animal) {
    return apiRequest(`/animals/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(animal)
    });
}

// Delete animal
async function deleteAnimal(id) {
    return apiRequest(`/animals/${id}`, {
        method: 'DELETE'
    });
}

// Update application status
async function updateApplication(id, status) {
    return apiRequest(`/applications/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
    });
}
