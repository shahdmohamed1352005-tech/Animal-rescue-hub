
const VALID_ANIMAL_STATUSES = [
    'Available',
    'Fostered',
    'Adopted'
];

const VALID_APPLICATION_STATUSES = [
    'Pending',
    'Approved',
    'Waitlisted',
    'Rejected'
];

const VALID_SPECIES = [
    'Dog',
    'Cat',
    'Rabbit',
    'Other'
];

const VALID_APPLICATION_TYPES = [
    'Foster',
    'Adoption'
];

// Check required fields
function validateRequiredFields(data, fields) {
    const errors = [];

    for (const field of fields) {
        if (
            data[field] === undefined ||
            data[field] === null ||
            String(data[field]).trim() === ''
        ) {
            errors.push(`${field} is required.`);
        }
    }

    return errors;
}

// Validate email
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Validate phone number
function isValidPhone(phone) {
    const cleaned = String(phone).replace(/[\s()-]/g, '');
    return /^\+?[0-9]{10,15}$/.test(cleaned);
}

// Validate a new foster/adoption application
function validateApplication(data, animals) {
    const errors = [];

    errors.push(
        ...validateRequiredFields(data, [
            'animalId',
            'applicantName',
            'email',
            'phone',
            'applicationType',
            'experience'
        ])
    );

    if (errors.length > 0) {
        return errors;
    }

    if (!isValidEmail(data.email)) {
        errors.push('Please enter a valid email address.');
    }

    if (!isValidPhone(data.phone)) {
        errors.push('Please enter a valid phone number.');
    }

    if (!VALID_APPLICATION_TYPES.includes(data.applicationType)) {
        errors.push('Application type must be Foster or Adoption.');
    }

    const animal = animals.find(
        item => String(item.id) === String(data.animalId)
    );

    if (!animal) {
        errors.push('Animal not found.');
    } else if (animal.status === 'Adopted') {
        errors.push('Applications are not accepted for adopted animals.');
    }

    return errors;
}

// Validate animal information
function validateAnimal(data) {
    const errors = [];

    errors.push(
        ...validateRequiredFields(data, [
            'name',
            'species',
            'breed',
            'age',
            'gender',
            'status',
            'description'
        ])
    );

    if (errors.length > 0) {
        return errors;
    }

    if (!VALID_SPECIES.includes(data.species)) {
        errors.push('Invalid animal species.');
    }

    if (!VALID_ANIMAL_STATUSES.includes(data.status)) {
        errors.push('Invalid animal status.');
    }

    if (!['Male', 'Female', 'Unknown'].includes(data.gender)) {
        errors.push('Invalid animal gender.');
    }

    return errors;
}

// Validate application status updates
function validateApplicationStatus(status) {
    return VALID_APPLICATION_STATUSES.includes(status);
}

// Export functions for the backend
module.exports = {
    VALID_ANIMAL_STATUSES,
    VALID_APPLICATION_STATUSES,
    validateRequiredFields,
    validateApplication,
    validateAnimal,
    validateApplicationStatus,
    isValidEmail,
    isValidPhone
};
