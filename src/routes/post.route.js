import { Router } from 'express';
import validateToken from '../middlewares/auth.middleware.js';
import postController from '../controllers/post.controller.js';

const router = Router();
router.post('/', validateToken, postController.createPost);
router.get('/', validateToken, postController.getAllPosts);
router.get('/:userId', validateToken, postController.getUserPosts);
router.patch('/:id', validateToken, postController.updatePost);
router.delete('/:id', validateToken, postController.deletePost);

export default router;
