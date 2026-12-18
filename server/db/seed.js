
const { initializeDatabase, readDatabase, writeDatabase } =
    require('./database');

function seedDatabase() {
    initializeDatabase();

    const data = readDatabase();

    // Don't overwrite existing records
    if (data.animals.length > 0) {
        console.log('Database already contains animals. Skipping seed.');
        return;
    }

    data.animals = [
        {
            id: '1',
            name: 'Milo',
            species: 'Dog',
            breed: 'Golden Retriever',
            age: '2 years',
            gender: 'Male',
            status: 'Available',
            medicalNeeds: 'None',
            description: 'Friendly and playful dog looking for a loving home.',
            image: 'milo the dog.jpg'
        },
        {
            id: '2',
            name: 'Clover',
            species: 'Rabbit',
            breed: 'Holland Lop',
            age: '1 year',
            gender: 'Female',
            status: 'Available',
            medicalNeeds: 'None',
            description: 'A gentle rabbit who enjoys a calm environment.',
            image: 'clover the rabbit.jpg'
        },
        {
            id: '3',
            name: 'Luna',
            species: 'Cat',
            breed: 'Persian',
            age: '3 years',
            gender: 'Female',
            status: 'Available',
            medicalNeeds: 'Regular grooming',
            description: 'A calm cat who loves attention.',
            image: 'cat.jpg'
        },
        {
            id: '4',
            name: 'Buddy',
            species: 'Dog',
            breed: 'Mixed Breed',
            age: '4 years',
            gender: 'Male',
            status: 'Fostered',
            medicalNeeds: 'None',
            description: 'A cheerful dog currently staying with a foster family.',
            image: ''
        },
        {
            id: '5',
            name: 'Oliver',
            species: 'Cat',
            breed: 'Domestic Shorthair',
            age: '2 years',
            gender: 'Male',
            status: 'Available',
            medicalNeeds: 'Special diet',
            description: 'An affectionate cat who needs a special diet.',
            image: ''
        },
        {
            id: '6',
            name: 'Daisy',
            species: 'Dog',
            breed: 'Beagle',
            age: '1 year',
            gender: 'Female',
            status: 'Adopted',
            medicalNeeds: 'None',
            description: 'A happy dog who has already found her forever home.',
            image: ''
        },
        {
            id: '7',
            name: 'Snowball',
            species: 'Rabbit',
            breed: 'Lionhead',
            age: '8 months',
            gender: 'Male',
            status: 'Available',
            medicalNeeds: 'None',
            description: 'A curious little rabbit looking for a family.',
            image: ''
        },
        {
            id: '8',
            name: 'Rocky',
            species: 'Dog',
            breed: 'German Shepherd',
            age: '3 years',
            gender: 'Male',
            status: 'Available',
            medicalNeeds: 'Joint supplements',
            description: 'A loyal dog who needs a caring and active home.',
            image: ''
        }
    ];

    data.applications = [
        {
            id: '1',
            animalId: '1',
            applicantName: 'Ahmed Hassan',
            email: 'ahmed@example.com',
            phone: '01012345678',
            applicationType: 'Foster',
            experience: 'I have cared for dogs before.',
            status: 'Pending',
            createdAt: new Date().toISOString()
        },
        {
            id: '2',
            animalId: '2',
            applicantName: 'Sara Ali',
            email: 'sara@example.com',
            phone: '01112345678',
            applicationType: 'Adoption',
            experience: 'I have experience caring for rabbits.',
            status: 'Approved',
            createdAt: new Date().toISOString()
        }
    ];

    writeDatabase(data);

    console.log('Database seeded successfully!');
    console.log(`${data.animals.length} animals added.`);
    console.log(`${data.applications.length} applications added.`);
}

module.exports = seedDatabase;

// Allow running this file directly
if (require.main === module) {
    seedDatabase();
}
