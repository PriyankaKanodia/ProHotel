const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.static('public'));

let rooms = [
    { id: 1, type: 'Royal Imperial Suite', category: 'Suite', price: 450, rating: 5.0, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800' },
    { id: 2, type: 'Executive Skyline Room', category: 'Executive', price: 280, rating: 4.8, image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800' },
    { id: 3, type: 'Ocean View Luxury', category: 'Luxury', price: 350, rating: 4.9, image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800' },
    { id: 4, type: 'Presidential Penthouse', category: 'Suite', price: 850, rating: 5.0, image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800' }
];

app.get('/api/rooms', (req, res) => res.json(rooms));

// Professional Billing Logic
app.post('/api/calculate-bill', (req, res) => {
    const { roomId, nights } = req.body;
    const room = rooms.find(r => r.id === roomId);
    
    const subtotal = room.price * nights;
    const tax = Math.round(subtotal * 0.18); // 18% GST
    const serviceFee = 25; // Flat service charge
    const total = subtotal + tax + serviceFee;

    res.json({ subtotal, tax, serviceFee, total, roomType: room.type });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Luxury Server: http://localhost:${PORT}`));