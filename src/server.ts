import express from 'express';
import userRoutes from './routes/user.routes.js';

const app = express();
const PORT = 3000;

app.use(express.json());
app.get('/', (req, res) => {
    res.send('Hello, World!');
    console.log('Hello, World!');
});

app.get('/api', (req, res) => {
    res.send('User API is running');
    console.log('User API is running');
});

app.use('/api', userRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});