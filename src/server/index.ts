import express from 'express';
import cors from 'cors';
import { INITIAL_PROPERTIES, INITIAL_USERS, INITIAL_INQUIRIES } from '../mock/seedData';
import { Property, User, Inquiry } from '../types';

const app = express();
app.use(cors());
app.use(express.json());

let users: User[] = [...INITIAL_USERS];
let properties: Property[] = [...INITIAL_PROPERTIES];
let inquiries: Inquiry[] = [...INITIAL_INQUIRIES];

// 1. POST /api/auth/register
app.post('/api/auth/register', (req, res) => {
  const { email, password, fullName, role } = req.body;
  if (!email || !password || !fullName) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const existing = users.find((u) => u.email === email);
  if (existing) {
    return res.status(400).json({ error: 'User already exists' });
  }

  const newUser: User = {
    id: `user-${Date.now()}`,
    email,
    fullName,
    role: role || 'BUYER',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  return res.json({ user: newUser, token: `mock-jwt-token-${newUser.id}` });
});

// 2. POST /api/auth/login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  return res.json({ user, token: `mock-jwt-token-${user.id}` });
});

// 3. GET /api/properties (Filterable search, location, price)
app.get('/api/properties', (req, res) => {
  const { q, location, minPrice, maxPrice, bedrooms } = req.query;

  let filtered = [...properties];
  if (q) {
    const queryStr = String(q).toLowerCase();
    filtered = filtered.filter(
      (p) => p.title.toLowerCase().includes(queryStr) || p.description.toLowerCase().includes(queryStr)
    );
  }
  if (location) {
    filtered = filtered.filter((p) => p.location.toLowerCase().includes(String(location).toLowerCase()));
  }
  if (minPrice) {
    filtered = filtered.filter((p) => p.price >= Number(minPrice));
  }
  if (maxPrice) {
    filtered = filtered.filter((p) => p.price <= Number(maxPrice));
  }
  if (bedrooms) {
    filtered = filtered.filter((p) => p.bedrooms >= Number(bedrooms));
  }

  return res.json({ properties: filtered });
});

// 4. POST /api/properties (Create new listing)
app.post('/api/properties', (req, res) => {
  const newProp: Property = {
    id: `prop-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  properties.unshift(newProp);
  return res.status(201).json({ property: newProp });
});

// 5. PUT /api/properties/:id (Update listing)
app.put('/api/properties/:id', (req, res) => {
  const { id } = req.params;
  const index = properties.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Property not found' });
  }
  properties[index] = { ...properties[index], ...req.body, updatedAt: new Date().toISOString() };
  return res.json({ property: properties[index] });
});

// 6. DELETE /api/properties/:id
app.delete('/api/properties/:id', (req, res) => {
  const { id } = req.params;
  properties = properties.filter((p) => p.id !== id);
  return res.json({ message: 'Property deleted successfully' });
});

// 7. POST /api/inquiries (Send buyer lead)
app.post('/api/inquiries', (req, res) => {
  const newInquiry: Inquiry = {
    id: `inq-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString(),
  };
  inquiries.unshift(newInquiry);
  return res.status(201).json({ inquiry: newInquiry });
});

// 8. GET /api/seller/inquiries (Seller inbox)
app.get('/api/seller/inquiries', (req, res) => {
  const { sellerId } = req.query;
  if (!sellerId) {
    return res.status(400).json({ error: 'sellerId query parameter is required' });
  }
  const sellerInqs = inquiries.filter(
    (inq) => inq.property?.sellerId === sellerId || properties.some((p) => p.id === inq.propertyId && p.sellerId === sellerId)
  );
  return res.json({ inquiries: sellerInqs });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`[AETHERIA API Server] Running on http://localhost:${PORT}`);
});
