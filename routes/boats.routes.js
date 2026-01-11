import GetBoats from "../controllers/boats.controllers.js";
import express from 'express'

const router=express.Router();

router.get('/boats',GetBoats);
export default router;