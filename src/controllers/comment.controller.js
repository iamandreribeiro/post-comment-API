import * as z from 'zod';
import { Comment } from '../models/index.js';
import { commentSchema } from '../validators/schema.js';

async function createComment(req, res) {
  try {
    const validation = commentSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(401).json({ errors: z.treeifyError(validation.error) });
    }

    const { postId, body } = req.body;
    const { userId } = req;

    if (!body || !postId) {
      return res.status(400).json({ message: `${!body ? 'Body' : 'Post ID'} is required.` });
    }

    const newComment = await Comment.create({ body, post_id: postId, user_id: userId });

    return res.status(201).json(newComment.toJSON());
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function deleteComment(req, res) {
  try {
    const { id } = req.params;
    const { userId } = req;
    const comment = await Comment.findOne({ where: { user_id: userId, id } });

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found.' });
    }

    await comment.destroy();
    return res.status(200).json({ message: 'Comment deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export default {
  createComment,
  deleteComment,
};
