import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import ConnectDB from './utils/db.js';

import routerBoats from './routes/boats.routes.js';
import routerCars from './routes/cars.routes.js';
import routerPlanes from './routes/planes.routes.js';
import routerEmail from './routes/email.routes.js';

dotenv.config();

const app = express();

app.use(express.json());

app.use(cors({
  origin: process.env.FRONT_END_URL, // Your Angular app URL
  credentials: true
}));
// Routes
app.use('/vehicles', routerBoats);   
app.use('/vehicles', routerCars);   
app.use('/vehicles', routerPlanes);  
app.use('/', routerEmail);            


ConnectDB();


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on Port ${PORT}`);
});
