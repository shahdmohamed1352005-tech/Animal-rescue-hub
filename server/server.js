
const express = require('express');
const path = require('path');
const crypto = require('crypto');

const {
    initializeDatabase,
    readDatabase,
    writeDatabase
} = require('./db/database');

const {
    validateApplication,
    validateAnimal,
    validateApplicationStatus
} = require('./validation');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Serve frontend files from public/
app.use(express.static(path.join(__dirname, '..', 'public')));

// Initialize database
initializeDatabase();

// Simple in-memory coordinator sessions
const sessions = new Set();

// Demo coordinator credentials.
// Set COORDINATOR_PASSWORD in the environment before deployment.
const COORDINATOR_USERNAME = process.env.COORDINATOR_USERNAME || 'coordinator';
const COORDINATOR_PASSWORD = process.env.COORDINATOR_PASSWORD || 'RescueDemo2026!';

// Helper: send consistent JSON errors
function sendError(res, status, message) {
    return res.status(status).json({
        success: false,
        message
    });
}

// Helper: check coordinator authentication
function authenticateCoordinator(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return sendError(res, 401, 'Coordinator login required.');
    }

    const token = authHeader.split(' ')[1];

    if (!sessions.has(token)) {
        return sendError(res, 401, 'Invalid or expired session.');
    }

    next();
}

// Helper: create unique IDs
function createId() {
    return crypto.randomUUID();
}

// -----------------------------
// PUBLIC ROUTES
// -----------------------------

// GET all animals
app.get('/api/animals', (req, res) => {
    const data = readDatabase();

    res.status(200).json({
        success: true,
        animals: data.animals
    });
});

// GET one animal
app.get('/api/animals/:id', (req, res) => {
    const data = readDatabase();

    const animal = data.animals.find(
        item => String(item.id) === req.params.id
    );

    if (!animal) {
        return sendError(res, 404, 'Animal not found.');
    }

    res.status(200).json({
        success: true,
        animal
    });
});

// POST new application
app.post('/api/applications', (req, res) => {
    const data = readDatabase();

    const animal = data.animals.find(
        item => String(item.id) === String(req.body.animalId)
    );

    if (!animal) {
        return sendError(res, 404, 'Animal not found.');
    }

    // Business rule: no applications for adopted animals
    if (animal.status === 'Adopted') {
        return sendError(
            res,
            409,
            'Applications are not accepted for adopted animals.'
        );
    }

    const errors = validateApplication(req.body, data.animals);

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Please correct the application information.',
            errors
        });
    }

    const application = {
        id: createId(),
        animalId: String(req.body.animalId),
        applicantName: req.body.applicantName.trim(),
        email: req.body.email.trim(),
        phone: req.body.phone.trim(),
        applicationType: req.body.applicationType,
        homeType: req.body.homeType,
        experience: req.body.experience.trim(),
        status: 'Pending',
        createdAt: new Date().toISOString()
    };

    data.applications.push(application);
    writeDatabase(data);

    res.status(201).json({
        success: true,
        message: 'Application submitted successfully.',
        application
    });
});

// -----------------------------
// AUTHENTICATION ROUTES
// -----------------------------

// Coordinator login
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    if (
        typeof username !== 'string' ||
        typeof password !== 'string' ||
        !username.trim() ||
        !password
    ) {
        return sendError(res, 400, 'Username and password are required.');
    }

    if (
        username !== COORDINATOR_USERNAME ||
        password !== COORDINATOR_PASSWORD
    ) {
        return sendError(res, 401, 'Incorrect username or password.');
    }

    const token = crypto.randomBytes(32).toString('hex');
    sessions.add(token);

    res.status(200).json({
        success: true,
        message: 'Login successful.',
        token,
        user: {
            username: COORDINATOR_USERNAME,
            role: 'coordinator'
        }
    });
});

// Coordinator logout
app.post('/api/logout', authenticateCoordinator, (req, res) => {
    const token = req.headers.authorization.split(' ')[1];

    sessions.delete(token);

    res.status(200).json({
        success: true,
        message: 'Logout successful.'
    });
});

// -----------------------------
// PROTECTED COORDINATOR ROUTES
// -----------------------------

// GET all applications
app.get('/api/applications', authenticateCoordinator, (req, res) => {
    const data = readDatabase();

    res.status(200).json({
        success: true,
        applications: data.applications
    });
});

// POST new animal
app.post('/api/animals', authenticateCoordinator, (req, res) => {
    const errors = validateAnimal(req.body);

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid animal information.',
            errors
        });
    }

    const data = readDatabase();

    const animal = {
        id: createId(),
        name: req.body.name.trim(),
        species: req.body.species,
        breed: req.body.breed.trim(),
        age: req.body.age.trim(),
        gender: req.body.gender,
        status: req.body.status,
        medicalNeeds: req.body.medicalNeeds || 'None',
        description: req.body.description.trim(),
        image: req.body.image || ''
    };

    data.animals.push(animal);
    writeDatabase(data);

    res.status(201).json({
        success: true,
        message: 'Animal added successfully.',
        animal
    });
});

// PATCH update animal
app.patch('/api/animals/:id', authenticateCoordinator, (req, res) => {
    const data = readDatabase();

    const index = data.animals.findIndex(
        item => String(item.id) === req.params.id
    );

    if (index === -1) {
        return sendError(res, 404, 'Animal not found.');
    }

    const updatedAnimal = {
        ...data.animals[index],
        ...req.body,
        id: data.animals[index].id
    };

    const errors = validateAnimal(updatedAnimal);

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid animal information.',
            errors
        });
    }

    // Prevent applying to animals after they become adopted
    data.animals[index] = updatedAnimal;
    writeDatabase(data);

    res.status(200).json({
        success: true,
        message: 'Animal updated successfully.',
        animal: updatedAnimal
    });
});

// DELETE animal
app.delete('/api/animals/:id', authenticateCoordinator, (req, res) => {
    const data = readDatabase();

    const index = data.animals.findIndex(
        item => String(item.id) === req.params.id
    );

    if (index === -1) {
        return sendError(res, 404, 'Animal not found.');
    }

    data.animals.splice(index, 1);
    writeDatabase(data);

    res.status(200).json({
        success: true,
        message: 'Animal deleted successfully.'
    });
});

// PATCH update application status
app.patch('/api/applications/:id', authenticateCoordinator, (req, res) => {
    const data = readDatabase();

    const application = data.applications.find(
        item => String(item.id) === req.params.id
    );

    if (!application) {
        return sendError(res, 404, 'Application not found.');
    }

    const { status } = req.body;

    if (!validateApplicationStatus(status)) {
        return sendError(res, 400, 'Invalid application status.');
    }

    application.status = status;
    writeDatabase(data);

    res.status(200).json({
        success: true,
        message: 'Application status updated successfully.',
        application
    });
});

// Handle invalid JSON and unexpected errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return sendError(res, 400, 'Invalid JSON request body.');
    }

    console.error(err);
    return sendError(res, 500, 'Internal server error.');
});

// Start server
app.listen(PORT, () => {
    console.log(`Animal Rescue Hub running at http://localhost:${PORT}`);
});
