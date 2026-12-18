
document.addEventListener('DOMContentLoaded', loadAnimal);

async function loadAnimal() {
    // Get the animal ID from the URL
    const params = new URLSearchParams(window.location.search);
    const animalId = params.get('id');

    if (!animalId) {
        console.error('No animal ID was provided.');
        return;
    }

    try {
        // Request the selected animal from the backend
        const result = await getAnimal(animalId);
        const animal = result.animal;

        // Display the selected animal's information
        const name = document.getElementById('animal-name');
        const subtitle = document.getElementById('animal-subtitle');
        const description = document.getElementById('animal-description');
        const species = document.getElementById('animal-species');
        const age = document.getElementById('animal-age');
        const medical = document.getElementById('animal-medical');
        const status = document.getElementById('animal-status-badge');

        if (name) name.textContent = animal.name;
        if (subtitle) subtitle.textContent =
            `${animal.breed || animal.species} · ${animal.age}`;
        if (description) description.textContent = animal.description;
        if (species) species.textContent = animal.species;
        if (age) age.textContent = animal.age;
        if (medical) medical.textContent = animal.medicalNeeds || 'None';
        if (status) status.textContent = animal.status;

        // Display the correct animal photo
        const image = document.getElementById('animal-image');

        if (image && animal.image) {
            image.src = 'images/' + animal.image
                .split('/')
                .map(part => encodeURIComponent(part))
                .join('/');

            image.alt = animal.name;

            image.onerror = function () {
                console.error('Image not found:', image.src);
            };
        }

        // Set the hidden animal ID input
        const animalIdInput = document.getElementById('animal-id');

        if (animalIdInput) {
            animalIdInput.value = animal.id;
        }

        // Handle application form submission
        const form = document.getElementById('application-form');
        const feedback = document.getElementById('form-feedback');

        if (form && !form.dataset.bound) {
            form.dataset.bound = 'true';

            form.addEventListener('submit', async (event) => {
                event.preventDefault();

                if (feedback) {
                    feedback.hidden = true;
                }

                const payload = {
                    animalId: animalIdInput.value,
                    applicantName: document.getElementById('applicant-name').value.trim(),
                    email: document.getElementById('applicant-email').value.trim(),
                    phone: document.getElementById('applicant-phone').value.trim(),
                    homeType: document.getElementById('home-type').value,
                    applicationType: document.getElementById('request-type').value,
                    experience: document.getElementById('experience').value.trim()
                };

                try {
                    await submitApplication(payload);

                    if (feedback) {
                        feedback.className = 'notice notice-success';
                        feedback.textContent =
                            'Application submitted successfully! Our coordinator will contact you.';
                        feedback.hidden = false;
                    }

                    form.reset();
                    if (animalIdInput) {
                        animalIdInput.value = animal.id;
                    }

                } catch (err) {
                    if (feedback) {
                        feedback.className = 'notice notice-error';
                        feedback.textContent = err.errors?.length
                            ? err.errors.join(' ')
                            : err.message;

                        feedback.hidden = false;
                    }
                }
            });
        }

        // Hide application form if animal is adopted
        if (animal.status === 'Adopted') {
            const form = document.getElementById('application-form');
            const notice = document.getElementById('adopted-notice');

            if (form) form.hidden = true;
            if (notice) notice.hidden = false;
        }

    } catch (error) {
        console.error('Unable to load animal:', error);
    }
}
