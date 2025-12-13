import { z } from 'zod';

export const userSchema = z.object({
  name: z.string().min(2, 'The name must be at least 2 characters long.'),
  username: z.string().min(3, 'The username must be at least 3 characters long.'),
  password: z.string().min(8, 'The password must be at least 8 characters long.').max(128, 'The password must be at most 128 characters long.'),
});

export const postSchema = z.object({
  body: z.string().min(1, 'Post content is required.'),
});

export const commentSchema = z.object({
  body: z.string().min(1, 'Comment content is required.'),
  postId: z.string().min(1, 'Post ID is required.'),
});
