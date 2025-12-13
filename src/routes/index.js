import { Router } from 'express';
import usersRoute from './user.route.js';
import authRoute from './auth.route.js';
import postsRoute from './post.route.js';
import commentRoute from './comment.route.js';

const router = Router();
router.use('/users', usersRoute);
router.use('/auth/login', authRoute);
router.use('/posts', postsRoute);
router.use('/comments', commentRoute);

export default router;
