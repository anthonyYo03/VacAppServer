import express from 'express'
import GetPlanes from '../controllers/planes.controllers.js'
 const router=express.Router();

 router.get('/planes',GetPlanes);

 export default router;