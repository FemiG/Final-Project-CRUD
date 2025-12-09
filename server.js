require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();



const session = require('express-session');
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('views'));

async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB!');
}
connectDB();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const Tour = require('./models/tour.js');
const User = require('./models/user.js');
const Booking = require('./models/booking.js');
const isLoggedIn = require('./middleware/auth');
const isAdmin = require('./middleware/isAdmin');

app.get('/', (req, res) => {
  res.redirect('/login.html');
});

app.get('/home', isLoggedIn, async (req, res) => {
  const user = await User.findById(req.session.userId).select('-password');
  res.render('home', { user });
});


app.post('/tours', isLoggedIn, async (req, res) => {
  const newTour = await Tour.create(req.body);
  res.json(newTour);
});


app.get('/tours', isLoggedIn, async (req, res) => {
  const tours = await Tour.find({});
  res.json(tours);
});


app.get('/api/profile', isLoggedIn, async (req, res) => {
  try {
    const user = await User.findById(req.session.userId).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/tours/:id', isLoggedIn, async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    if (!tour) {
      return res.status(404).json({ error: 'Tour not found' });
    }
    res.json(tour);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/bookings', isLoggedIn, async (req, res) => {
  try {
    const bookingData = {
      userId: req.session.userId,
      tourId: req.body.tourId,
      tourAvailableId: req.body.tourAvailableId || req.body.tourId,
      partySize: req.body.partySize || 1,
      note: req.body.note || '',
      status: 'confirmed'
    };

    const newBooking = await Booking.create(bookingData);
    const populatedBooking = await Booking.findById(newBooking._id)
      .populate('tourId')
      .populate('userId', '-password');

    res.json(populatedBooking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/bookings', isLoggedIn, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.session.userId })
      .populate('tourId')
      .sort({ _id: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/bookings/:id', isLoggedIn, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('tourId')
      .populate('userId', '-password');

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    if (booking.userId._id.toString() !== req.session.userId) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/users', isAdmin, async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/bookings', isAdmin, async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate('tourId')
      .populate('userId', '-password')
      .sort({ _id: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/tours/:id', isAdmin, async (req, res) => {
  try {
    const tour = await Tour.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!tour) {
      return res.status(404).json({ error: 'Tour not found' });
    }
    res.json(tour);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/tours/:id', isAdmin, async (req, res) => {
  try {
    const tour = await Tour.findByIdAndDelete(req.params.id);
    if (!tour) {
      return res.status(404).json({ error: 'Tour not found' });
    }
    res.json({ message: 'Tour deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/users/:id', isAdmin, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role: req.body.role },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);

const listener = app.listen(3000, function() {
  console.log('Your app is listening on port ' + listener.address().port);
});