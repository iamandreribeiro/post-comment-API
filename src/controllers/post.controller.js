import { Comment, Post } from '../models/index.js';

async function createPost(req, res) {
  try {
    const { body } = req.body;
    if (!body) {
      return res.status(400).json({ message: 'Body is required.' });
    }

    const newPost = await Post.create({ body, user_id: req.userId });

    return res.status(201).json(newPost.toJSON());
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function getAllPosts(req, res) {
  try {
    const allPosts = await Post.findAll({ include: [{ model: Comment }], order: [['created_at', 'DESC']] });

    return res.status(200).json(allPosts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function getUserPosts(req, res) {
  try {
    const { userId } = req.params;
    const userPosts = await Post.findAll({ include: [{ model: Comment }], where: { user_id: userId }, order: [['created_at', 'DESC']] });

    return res.status(200).json(userPosts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function getPostByOwner(id, userId) {
  const post = await Post.findOne({
    where: {
      id,
      user_id: userId,
    },
  });

  return post;
}

async function updatePost(req, res) {
  try {
    const { id } = req.params;
    const { body } = req.body;
    if (!body) {
      return res.status(400).json({ message: 'Body is required.' });
    }

    const post = await getPostByOwner(id, req.userId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    await post.update({ body });

    return res.status(200).json(post);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function deletePost(req, res) {
  try {
    const { id } = req.params;

    const post = await getPostByOwner(id, req.userId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    await post.destroy();

    return res.status(200).json({ message: 'Post deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export default {
  createPost,
  getAllPosts,
  getUserPosts,
  updatePost,
  deletePost,
};
