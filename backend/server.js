const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Database Connection inline
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:2017/taskdb')
    .then(() => console.log('MongoDB Connected Successfully!'))
    .catch(err => console.error('DB Connection Error:', err));

// Task Schema and Model inline
const TaskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' }
}, { timestamps: true });

const Task = mongoose.model('Task', TaskSchema);

// REST APIs
app.get('/api/tasks', async (req, res) => {
    try { const tasks = await Task.find().sort({ createdAt: -1 }); res.json(tasks); } 
    catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/api/tasks', async (req, res) => {
    try { const newTask = new Task(req.body); await newTask.save(); res.status(201).json(newTask); } 
    catch (err) { res.status(400).json({ message: err.message }); }
});

app.put('/api/tasks/:id', async (req, res) => {
    try { const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(updatedTask); } 
    catch (err) { res.status(400).json({ message: err.message }); }
});

app.delete('/api/tasks/:id', async (req, res) => {
    try { await Task.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); } 
    catch (err) { res.status(500).json({ message: err.message }); }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
