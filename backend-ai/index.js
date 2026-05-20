const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
const port = 4000;

const path = require('path');

require('./conn');
app.use(express.json());

app.use(cors({
    credential: true,
    origin: 'http://localhost:5173'
}));
const UserRoutes = require('./Routes/user');
const ResumeRoutes = require('./Routes/resume');

app.use('/api/user',UserRoutes);
app.use('/api/resume',ResumeRoutes);

app.use(express.static(path.join(__dirname, 'dist')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});