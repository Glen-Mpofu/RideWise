const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const { execFile } = require('child_process');
const path = require('path');
const User = require('./models/User');

dotenv.config();
const app = express();
const port = process.env.PORT || 5000;

app.use(cors()); // CROSS ORIGIN RESOURCE SHARING
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

  // Register Route
app.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const newUser = new User({ username, email, password });
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login Route
app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: 'User not found' });
    if (user.password !== password) return res.status(401).json({ message: 'Incorrect password' });

    res.status(200).json({ message: 'Login successful' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

//getting price estimates for rides
const rideScript = path.join(__dirname, 'functions_for_rates', 'estimate_fares.py');

app.post('/compare-rides', (req, res) => {
  const { pickup, destination } = req.body;

  execFile('python', [rideScript, pickup, destination], (err, stdout) => {
    if (err) {
      console.error('Ride estimate error:', err);
      return res.status(500).json({ message: 'Ride estimate failed' });
    }

    try {
      const data = JSON.parse(stdout.trim());
      let cheapest = {
        provider: data.cheapest,
        quote: data[`${data.cheapest.toLowerCase()}_fare`]
      };

      res.status(200).json({
        distance_km: data.distance_km,
        duration_min: data.duration_min,
        uber: data.uber_fare,
        bolt: data.bolt_fare,
        lyft: data.lyft_fare,
        cheapest
      });
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      res.status(500).json({ message: 'Invalid response format from Python script' });
    }
  });
});
  
//deliveries post function
app.post('/get-quote', (req, res) => {
  const { sendingFrom, sendingTo, postcode, weight, length, height, width } = req.body;
  const weightFloat = parseFloat(weight);
  const lengthFloat = parseFloat(length);
  const heightFloat = parseFloat(height);
  const widthFloat = parseFloat(width);

  const fastwayScript = path.join(__dirname, 'scraping', 'fastway_scraping.py');
  const postnetScript = path.join(__dirname, 'functions_for_rates', 'post_net_rates.py');
  const takealotScript = path.join(__dirname, 'functions_for_rates', 'takelot_rates.py');

  execFile('python', [
    fastwayScript, sendingFrom, sendingTo, postcode, weight, length, height, width
  ], (err1, stdout1) => {
    if (err1) {
      console.error('Fastway error:', err1);
      return res.status(500).json({ message: 'Fastway quote failed' });
    }

    const fastwayQuoteStr = stdout1.trim();
    const fastwayAmount = parseFloat(fastwayQuoteStr.replace(/[^\d.]/g, ''));

    const fastwayFinal = `R${fastwayAmount}`;

    execFile('python', [postnetScript, weightFloat], (err2, stdout2) => {
      if (err2) {
        console.error('PostNet error:', err2);
        return res.status(500).json({ message: 'PostNet quote failed' });
      }

      const postnetQuoteStr = stdout2.trim();
      const postnetAmount = parseFloat(postnetQuoteStr.replace(/[^\d.]/g, ''));

      execFile('python', [
        takealotScript,
        weightFloat,
        lengthFloat,
        widthFloat,
        heightFloat
      ], (err3, stdout3) => {
        if (err3) {
          console.error('Takealot error:', err3);
          return res.status(500).json({ message: 'Takealot quote failed' });
        }

        const takealotQuoteStr = stdout3.trim();
        const takealotAmount = parseFloat(takealotQuoteStr.replace(/[^\d.]/g, ''));

        // Find the cheapest
        let cheapest = null;
        const quotes = [
          { provider: 'Fastway', amount: fastwayAmount, available: true },
          { provider: 'PostNet', amount: postnetAmount, available: true },
          { provider: 'Takealot', amount: takealotAmount, available: true }
        ];

        const availableQuotes = quotes.filter(q => q.available);
        if (availableQuotes.length > 0) {
          const cheapestQuote = availableQuotes.reduce((min, q) => q.amount < min.amount ? q : min);
          cheapest = { provider: cheapestQuote.provider, quote: `R${cheapestQuote.amount}` };
        }

        res.status(200).json({
          fastway: fastwayFinal,
          postnet: `R${postnetAmount}`,
          takealot: `R${takealotAmount}`,
          cheapest: cheapest || { provider: 'None', quote: 'No available options' }
        });
      });
    });
  });
});
app.listen(port, () => console.log(`Server running on port ${port}`));
