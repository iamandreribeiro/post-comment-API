import { Router } from 'express';
import usersRoute from './user.route.js';
import authRoute from './auth.route.js';
import postsRoute from './post.route.js';

const router = Router();
router.use('/users', usersRoute);
router.use('/auth/login', authRoute);
router.use('/posts', postsRoute);

export default router;
