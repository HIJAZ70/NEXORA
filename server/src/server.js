const express = require ('express');
const cors = require ('cors');
const connectDB = require('./config/db');
const seedAdmin = require('./seed/seedAdmin')
require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URI || 'http://localhost:5173' }));
app.use(express.json());
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.get('/api/health',(req,res)=>{
    res.json({status:'ok',project:'Nexora'})
});
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
    await connectDB();
    await seedAdmin();
    app.listen(PORT, () => {
        console.log(`Nexora server running on port ${PORT}`);
    });
};

startServer();