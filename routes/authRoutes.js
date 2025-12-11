import express from 'express';
import { createInitialUser, loginUser} from '../controllers/authController.js'


const router = express.Router();

router.post('/register', createInitialUser);
router.get('/login', loginUser);

export default router;