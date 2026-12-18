
document.addEventListener('DOMContentLoaded', initializeBrowse);

async function initializeBrowse() {
    const grid = document.getElementById('animal-grid');

    // Only run on the homepage
    if (!grid) return;

    try {
        const result = await getAnimals();

        setAnimals(result.animals);

        displayFilteredAnimals();

    } catch (error) {
        grid.textContent = 'Unable to load animals. Please try again.';
        console.error(error);
    }

    const search = document.getElementById('search-input');
    const species = document.getElementById('species-filter');
    const status = document.getElementById('status-filter');
    const medical = document.getElementById('medical-filter');
    const form = document.getElementById('filter-form');

    [search, species, status, medical].forEach(element => {
        element.addEventListener('input', () => {
            setFilter(
                element.name === 'q' ? 'search' :
                element.name,
                element.value
            );

            displayFilteredAnimals();
        });
    });

    form.addEventListener('reset', () => {
        setTimeout(() => {
            appState.activeFilters = {
                search: '',
                species: '',
                status: '',
                medical: ''
            };

            displayFilteredAnimals();
        }, 0);
    });
}

function displayFilteredAnimals() {
    const filters = appState.activeFilters;

    const filtered = appState.animals.filter(animal => {
        const searchText = filters.search.toLowerCase();

        const matchesSearch =
            animal.name.toLowerCase().includes(searchText) ||
            animal.species.toLowerCase().includes(searchText) ||
            animal.breed.toLowerCase().includes(searchText);

        const matchesSpecies =
            !filters.species ||
            animal.species === filters.species;

        const matchesStatus =
            !filters.status ||
            animal.status === filters.status;

        const matchesMedical =
            !filters.medical ||
            (filters.medical === 'None'
                ? !animal.medicalNeeds ||
                  animal.medicalNeeds === 'None'
                : animal.medicalNeeds &&
                  animal.medicalNeeds !== 'None');

        return matchesSearch &&
               matchesSpecies &&
               matchesStatus &&
               matchesMedical;
    });

    renderAnimalCards(filtered);
}
