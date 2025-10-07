const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb+srv://murali958502_db_user:iulndKjSd6FpK51b@cluster0.fiw0twf.mongodb.net/")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Create User schema + model
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

const User = mongoose.model('User', userSchema);

// Create new user
app.post('/users', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required' });
  }

  const newUser = new User({ name, email, password });
  await newUser.save();
  res.status(201).json(newUser);
});

// Get all users
app.get('/users', async (req, res) => {  
  const users = await User.find();
  res.json(users);
});


// Get one user by ID
app.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: 'Invalid ID' });
  }
});


app.put('/users/:id', async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // return updated user
    );
    if (!updated) return res.status(404).json({ message: 'User not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Invalid ID' });
  }
});

// Delete user
app.delete('/users/:id', async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted', user: deleted });
  } catch (err) {
    res.status(400).json({ message: 'Invalid ID' });
  }
}); 


app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
