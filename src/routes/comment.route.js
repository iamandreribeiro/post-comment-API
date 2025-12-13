import { Router } from 'express';
import commentController from '../controllers/comment.controller.js';
import validateToken from '../middlewares/auth.middleware.js';

const router = Router();
router.post('/', validateToken, commentController.createComment);
router.delete('/:id', validateToken, commentController.deleteComment);

export default router;
