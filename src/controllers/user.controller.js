import bcrypt from 'bcrypt';
import { User } from '../models/index.js';

async function createUser(req, res) {
  try {
    const { name, username, password } = req.body;
    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, username, password: hashPassword });
    const newUserResponse = newUser.toJSON();
    delete newUserResponse.password;

    return res.status(201).json(newUserResponse);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

export default { createUser };
