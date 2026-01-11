import express from 'express'
import GetCars from '../controllers/cars.controllers.js'
const router=express.Router();

router.get('/cars',GetCars);
export default router;