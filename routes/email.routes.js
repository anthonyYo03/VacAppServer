import express from 'express'
import PostEmail from '../controllers/emails.controllers.js'
const router=express.Router();

router.post('/form',PostEmail);

export default router;