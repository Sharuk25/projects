
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { GoogleGenAI, Type } = require("@google/genai");

// Initial Data
const USERS = [
    { id: 1, type: 'admin', name: 'Admin', username: 'admin', password: 'admin' },
    { id: 2, type: 'user', name: 'Demo User', username: 'user', password: 'user' },
    { id: 3, type: 'user', name: 'Google User', username: 'google', password: 'password' },
    { id: 4, type: 'user', name: 'Jane Doe', username: 'jane', password: 'password' },
    { id: 5, type: 'user', name: 'John Smith', username: 'john', password: 'password' },
];

const PROPERTIES = [
  {
    id: 1,
    address: '123 Ocean View Drive',
    city: 'Malibu',
    price: 3500000,
    bedrooms: 4,
    bathrooms: 5,
    sqft: 4500,
    description: 'A stunning modern villa with panoramic ocean views, an infinity pool, and state-of-the-art amenities. Perfect for luxury living and entertaining.',
    imageUrls: [
      'https://picsum.photos/seed/house1a/800/600',
      'https://picsum.photos/seed/house1b/800/600',
      'https://picsum.photos/seed/house1c/800/600',
      'https://picsum.photos/seed/house1d/800/600'
    ],
    imageUrl360: 'https://picsum.photos/seed/360house1/2048/1024',
    type: 'Villa',
    listingType: 'sale',
    status: 'approved',
    bookedByUserId: null,
  },
  {
    id: 2,
    address: '456 Mountain Retreat',
    city: 'Aspen',
    price: 2800000,
    bedrooms: 5,
    bathrooms: 6,
    sqft: 6000,
    description: 'Cozy yet spacious mountain lodge with ski-in/ski-out access. Features a grand stone fireplace, a private hot tub, and breathtaking alpine scenery.',
    imageUrls: [
      'https://picsum.photos/seed/house2a/800/600',
      'https://picsum.photos/seed/house2b/800/600',
      'https://picsum.photos/seed/house2c/800/600'
    ],
    type: 'Lodge',
    listingType: 'sale',
    status: 'approved',
    bookedByUserId: null,
  },
  {
    id: 3,
    address: '789 Urban Penthouse',
    city: 'New York',
    price: 0,
    rentPrice: 9500,
    bedrooms: 3,
    bathrooms: 4,
    sqft: 3200,
    description: 'Sophisticated penthouse for rent in the heart of the city. Floor-to-ceiling windows offer incredible skyline views, complemented by a gourmet kitchen and a rooftop terrace.',
    imageUrls: [
      'https://picsum.photos/seed/house3a/800/600',
      'https://picsum.photos/seed/house3b/800/600'
    ],
    type: 'Penthouse',
    listingType: 'rent',
    status: 'approved',
    bookedByUserId: null,
  },
  {
    id: 4,
    address: '101 Countryside Manor',
    city: 'Napa Valley',
    price: 2100000,
    bedrooms: 6,
    bathrooms: 5,
    sqft: 5500,
    description: 'Elegant manor set on a sprawling vineyard. This property boasts classic architecture, a wine cellar, beautiful gardens, and a tranquil atmosphere.',
    imageUrls: [
      'https://picsum.photos/seed/house4a/800/600',
      'https://picsum.photos/seed/house4b/800/600',
      'https://picsum.photos/seed/house4c/800/600'
    ],
    type: 'Manor',
    listingType: 'sale',
    status: 'approved',
    bookedByUserId: null,
  },
  {
    id: 5,
    address: '210 Desert Oasis',
    city: 'Scottsdale',
    price: 1750000,
    bedrooms: 4,
    bathrooms: 4,
    sqft: 4100,
    description: 'A beautiful Southwestern-style home with a central courtyard, cactus garden, and a resort-style pool. Designed for seamless indoor-outdoor living.',
    imageUrls: [
      'https://picsum.photos/seed/house5a/800/600'
    ],
    type: 'Oasis',
    listingType: 'sale',
    status: 'pending',
    bookedByUserId: null,
  },
  {
    id: 6,
    address: '333 Lakefront Cottage',
    city: 'Lake Tahoe',
    price: 0,
    rentPrice: 4200,
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2800,
    description: 'Charming lakefront cottage for rent with a private dock. Enjoy serene water views from every room, a large deck for summer barbecues, and a rustic, inviting interior.',
    imageUrls: [
      'https://picsum.photos/seed/house6a/800/600',
      'https://picsum.photos/seed/house6b/800/600'
    ],
    type: 'Cottage',
    listingType: 'rent',
    status: 'approved',
    bookedByUserId: null,
  },
];

const app = express();
const PORT = 4000;

// --- Middleware ---
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Increase limit for image data URLs

// --- Gemini AI Setup ---
const ai = new GoogleGenAI({apiKey: process.env.API_KEY});

// --- MongoDB Connection ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

// --- Mongoose Schemas ---
const UserSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  type: { type: String, enum: ['admin', 'user'], required: true },
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const PropertySchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  address: String,
  city: String,
  price: Number,
  rentPrice: Number,
  bedrooms: Number,
  bathrooms: Number,
  sqft: Number,
  description: String,
  imageUrls: [String],
  imageUrl360: String,
  type: String,
  listingType: { type: String, enum: ['sale', 'rent'], required: true },
  status: { type: String, enum: ['approved', 'pending', 'booked'], default: 'pending' },
  bookedByUserId: { type: Number, default: null },
});

const FeedbackSchema = new mongoose.Schema({
  message: { type: String, required: true },
  userId: Number,
  userName: String,
}, { timestamps: true }); // timestamps adds createdAt and updatedAt


const User = mongoose.model('User', UserSchema);
const Property = mongoose.model('Property', PropertySchema);
const Feedback = mongoose.model('Feedback', FeedbackSchema);

// --- Database Seeding (for first-time run) ---
const seedDatabase = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('Seeding users...');
      await User.insertMany(USERS);
    }

    const propertyCount = await Property.countDocuments();
    if (propertyCount === 0) {
      console.log('Seeding properties...');
      await Property.insertMany(PROPERTIES);
    }
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

// --- Helper to get next ID ---
const getNextId = async (model) => {
    const lastDoc = await model.findOne().sort({ id: -1 });
    return (lastDoc ? lastDoc.id : 0) + 1;
};

// --- API Routes ---

// AUTH
app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username, password });
  if (user) {
    res.json(user);
  } else {
    res.status(401).json({ message: 'Invalid username or password.' });
  }
});

app.post('/api/auth/login-google', async (req, res) => {
  const user = await User.findOne({ username: 'google' });
  if (user) res.json(user);
  else res.status(404).json({ message: 'Google demo user not found.' });
});

app.post('/api/auth/register', async (req, res) => {
    const { name, username, password } = req.body;
    const existingUser = await User.findOne({ username });
    if (existingUser) {
        return res.status(409).json({ message: 'Username already exists.' });
    }
    const newUser = new User({
        id: await getNextId(User),
        name,
        username,
        password,
        type: 'user', // Default new users to 'user' type
    });
    await newUser.save();
    res.status(201).json(newUser);
});

// USERS
app.get('/api/users', async (req, res) => {
    res.json(await User.find().sort({id: 1}));
});

app.patch('/api/users/:id', async (req, res) => {
    const admins = await User.find({ type: 'admin' });
    const userToUpdate = await User.findOne({ id: req.params.id });

    if (userToUpdate.type === 'admin' && admins.length <= 1) {
       return res.status(400).json({ message: "Cannot remove the last admin." });
    }
    
    const updatedUser = await User.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
    res.json(updatedUser);
});

app.delete('/api/users/:id', async (req, res) => {
    const userToDelete = await User.findOne({ id: req.params.id });
     if (!userToDelete) return res.status(404).json({ message: 'User not found.' });

    if (userToDelete.type === 'admin') {
        const admins = await User.countDocuments({ type: 'admin' });
        if (admins <= 1) {
            return res.status(400).json({ message: "Cannot delete the last admin." });
        }
    }
    await User.deleteOne({ id: req.params.id });
    res.json({ success: true });
});

// PROPERTIES
app.get('/api/properties', async (req, res) => {
    const { status } = req.query;
    const filter = status ? { status } : {};
    res.json(await Property.find(filter).sort({ id: -1 }));
});

app.post('/api/properties', async (req, res) => {
    const newProperty = new Property({
        ...req.body,
        id: await getNextId(Property),
    });
    await newProperty.save();
    res.status(201).json(newProperty);
});

app.get('/api/users/:userId/properties', async(req, res) => {
    const properties = await Property.find({ bookedByUserId: req.params.userId });
    res.json(properties);
});


app.patch('/api/properties/:id', async (req, res) => {
    const updatedProperty = await Property.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
    res.json(updatedProperty);
});

app.delete('/api/properties/:id', async (req, res) => {
    await Property.deleteOne({ id: req.params.id });
    res.json({ success: true });
});

// STATS
app.get('/api/stats/admin', async (req, res) => {
    const approvedProperties = await Property.find({ status: 'approved', listingType: 'sale' });
    const totalValue = approvedProperties.reduce((sum, prop) => sum + prop.price, 0);
    const approvedCount = await Property.countDocuments({ status: 'approved' });
    const pendingCount = await Property.countDocuments({ status: 'pending' });
    const userCount = await User.countDocuments();
    res.json({ totalValue, approvedCount, pendingCount, userCount });
});


// AI (GEMINI) - SECURE BACKEND PROXY
app.post('/api/ai/translate', async (req, res) => {
    const { text, targetLanguage } = req.body;
    try {
        const prompt = `Translate the following text to ${targetLanguage}: "${text}"`;
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt
        });
        res.json({ translation: response.text });
    } catch (error) {
        console.error('Gemini Translation Error:', error);
        res.status(500).json({ message: 'Failed to translate text.' });
    }
});

const chatHistories = new Map(); // In-memory chat store for demo purposes

app.post('/api/ai/chat/start', async (req, res) => {
    const sessionId = Date.now().toString();
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: "You are NestHelper, a friendly and helpful real estate assistant for the Property Pulse website. You can answer questions about buying, selling, and renting properties, real estate terms, and general advice. You cannot see the specific listings on the site. Keep your answers concise and friendly."
        }
    });
    chatHistories.set(sessionId, chat);
    
    const response = await chat.sendMessage({ message: "Hello" });

    res.json({ 
        sessionId,
        initialMessage: {
            id: 'init-bot',
            sender: 'bot',
            text: response.text,
        }
    });
});

app.post('/api/ai/chat/send', async (req, res) => {
    const { sessionId, message } = req.body;
    const chat = chatHistories.get(sessionId);
    if (!chat) {
        return res.status(404).json({ message: 'Chat session not found.' });
    }

    try {
        const stream = await chat.sendMessageStream({ message });
        res.setHeader('Content-Type', 'text/plain');
        for await (const chunk of stream) {
            res.write(chunk.text);
        }
        res.end();
    } catch (error) {
        console.error('Chat Stream Error:', error);
        res.status(500).end('Error processing chat message.');
    }
});

// FEEDBACK
app.get('/api/feedback', async (req, res) => {
    // In a real app, you'd check for admin role here
    const feedback = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedback);
});

app.post('/api/feedback', async (req, res) => {
    const { message, user } = req.body;
    if (!message) {
        return res.status(400).json({ message: 'Feedback message cannot be empty.' });
    }
    const newFeedback = new Feedback({
        message,
        userId: user?.id,
        userName: user?.name,
    });
    await newFeedback.save();
    res.status(201).json(newFeedback);
});

app.delete('/api/feedback/:id', async (req, res) => {
    // In a real app, you'd check for admin role here
    const { id } = req.params;
    try {
        const result = await Feedback.findByIdAndDelete(id);
        if (!result) {
            return res.status(404).json({ message: 'Feedback not found.' });
        }
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting feedback.' });
    }
});


// --- Start Server ---
app.listen(PORT, async () => {
  console.log(`Server listening on port ${PORT}`);
  await seedDatabase();
});
