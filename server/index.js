
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 5000;

app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data.json');

// Helper function to read data
const readData = () => {
    if (!fs.existsSync(DATA_FILE)) {
        return { concerts: [], bookings: [] };
    }
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
};

// Helper function to write data
const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// Dummy Data
const dummyConcerts = [
    {
        id: 'c1',
        title: 'Rock Fest 2026',
        artist: 'Various Artists',
        date: '2026-07-15',
        venue: 'GBK Stadium',
        price: 750000,
        totalTickets: 10000,
        availableTickets: 10000,
        image: 'https://via.placeholder.com/300x200?text=Rock+Fest'
    },
    {
        id: 'c2',
        title: 'Pop Sensation Live',
        artist: 'Diva Star',
        date: '2026-08-01',
        venue: 'Istora Senayan',
        price: 500000,
        totalTickets: 5000,
        availableTickets: 5000,
        image: 'https://via.placeholder.com/300x200?text=Pop+Sensation'
    },
    {
        id: 'c3',
        title: 'Jazz Night Out',
        artist: 'Jazz Collective',
        date: '2026-09-10',
        venue: 'Balai Sarbini',
        price: 350000,
        totalTickets: 2000,
        availableTickets: 2000,
        image: 'https://via.placeholder.com/300x200?text=Jazz+Night'
    },
    {
        id: 'c4',
        title: 'Indie Wave Concert',
        artist: 'The Violets',
        date: '2026-10-05',
        venue: 'The Pallas',
        price: 250000,
        totalTickets: 1500,
        availableTickets: 1500,
        image: 'https://via.placeholder.com/300x200?text=Indie+Wave'
    },
    {
        id: 'c5',
        title: 'Classical Gala',
        artist: 'Symphony Orchestra',
        date: '2026-11-20',
        venue: 'Jakarta Concert Hall',
        price: 800000,
        totalTickets: 1000,
        availableTickets: 1000,
        image: 'https://via.placeholder.com/300x200?text=Classical+Gala'
    }
];

// Initialize data with dummy concerts if data.json is empty or doesn't exist
let initialData = readData();
if (initialData.concerts.length === 0) {
    initialData.concerts = dummyConcerts;
    writeData(initialData);
}

// Middleware to enable CORS
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    next();
});

// REST API for CRUD Konser

// Get all concerts
app.get('/api/concerts', (req, res) => {
    const { concerts } = readData();
    res.json(concerts);
});

// Get concert by ID
app.get('/api/concerts/:id', (req, res) => {
    const { concerts } = readData();
    const concert = concerts.find(c => c.id === req.params.id);
    if (concert) {
        res.json(concert);
    } else {
        res.status(404).json({ message: 'Concert not found' });
    }
});

// Create new concert
app.post('/api/concerts', (req, res) => {
    const data = readData();
    const newConcert = { id: Date.now().toString(), ...req.body };
    data.concerts.push(newConcert);
    writeData(data);
    res.status(201).json(newConcert);
});

// Update concert
app.put('/api/concerts/:id', (req, res) => {
    const data = readData();
    const index = data.concerts.findIndex(c => c.id === req.params.id);
    if (index !== -1) {
        data.concerts[index] = { ...data.concerts[index], ...req.body };
        writeData(data);
        res.json(data.concerts[index]);
    } else {
        res.status(404).json({ message: 'Concert not found' });
    }
});

// Delete concert
app.delete('/api/concerts/:id', (req, res) => {
    const data = readData();
    const initialLength = data.concerts.length;
    data.concerts = data.concerts.filter(c => c.id !== req.params.id);
    if (data.concerts.length < initialLength) {
        writeData(data);
        res.status(204).send();
    } else {
        res.status(404).json({ message: 'Concert not found' });
    }
});

// API Booking Tiket
app.post('/api/bookings', (req, res) => {
    const data = readData();
    const { concertId, name, email, phone, quantity } = req.body;

    const concertIndex = data.concerts.findIndex(c => c.id === concertId);

    if (concertIndex === -1) {
        return res.status(404).json({ message: 'Concert not found' });
    }

    if (data.concerts[concertIndex].availableTickets < quantity) {
        return res.status(400).json({ message: 'Not enough tickets available' });
    }

    const bookingCode = Math.random().toString(36).substring(2, 10).toUpperCase();
    const newBooking = {
        id: Date.now().toString(),
        concertId,
        name,
        email,
        phone,
        quantity,
        bookingCode,
        bookingDate: new Date().toISOString()
    };

    data.concerts[concertIndex].availableTickets -= quantity;
    data.bookings.push(newBooking);
    writeData(data);

    res.status(201).json(newBooking);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
