const express = require('express');
require('dotenv').config();

const app = express();
app.use(express.json());

let usersVault = []; 
let currentId = 1;

console.log('Digital Memory Bridge Initialized Successfully!');

// CREATE
app.post('/api/users', (req, res) => {
    const { name, email, age } = req.body;
    if (!name || !email || !age) {
        return res.status(400).json({ success: false, error: "Validation Failed: Name, email, and age are mandatory!" });
    }
    const emailExists = usersVault.find(user => user.email === email);
    if (emailExists) {
        return res.status(400).json({ success: false, error: "Integrity Violation: Email already exists in the vault!" });
    }
    if (age < 18) {
        return res.status(400).json({ success: false, error: "Check Constraint Failed: Age must be 18 or above!" });
    }
    const newUser = { id: currentId++, name, email, age, created_at: new Date() };
    usersVault.push(newUser);
    res.status(201).json({ success: true, message: "User securely added to vault!", data: newUser });
});

// READ ALL
app.get('/api/users', (req, res) => {
    res.status(200).json({ success: true, total_records: usersVault.length, data: usersVault });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is safely running on port ${PORT}`);
});