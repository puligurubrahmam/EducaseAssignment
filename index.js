const sqlite3 = require('sqlite3');
const {open} = require('sqlite')
const path = require('path');
const cors = require('cors');
const express = require('express');

const app = express();
app.use(cors());
app.use(express.json());
let db = null;

const initializeDB = async () =>
{
    try {
        db = await open({
            filename: path.join(__dirname, 'schooldatabase.db'),
            driver: sqlite3.Database
        });
        app.listen(3000, () => {
            console.log('Server is running on port 3000');
        });
    } catch (error) {
        console.error('Error initializing database:', error);
        process.exit(1);
    }
}

initializeDB();

// Adding school

app.post('/addSchool', async (req, res) => {
    const { name, address, latitude, longitude } = req.body;
    try {
        await db.run('INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)', [name, address, latitude, longitude]);
        res.status(201).json({ message: 'School added successfully' });
    } catch (error) {
        console.error('Error adding school:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

//Getting all schools list

app.get('/listSchools', async (req, res) => {
    try {
        const schools = await db.all('SELECT * FROM schools');
        res.status(200).json(schools);
    } catch (error) {
        console.error('Error fetching schools:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
