import { Router } from 'express';
import { getUser, getUserById } from '../controller/user.controller.js';

const router = Router();

router.get('/users', getUser);
router.get('/users/:id', getUserById);

export default router;