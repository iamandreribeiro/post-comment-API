import bcrypt from 'bcrypt';
import * as z from 'zod';
import { User } from '../models/index.js';
import { userSchema } from '../validators/schema.js';

async function createUser(req, res) {
  try {
    const validation = userSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ errors: z.treeifyError(validation.error) });
    }

    const { name, username, password } = req.body;
    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, username, password: hashPassword });
    const newUserResponse = newUser.toJSON();
    delete newUserResponse.password;

    return res.status(201).json(newUserResponse);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'This username is already taken.' });
    }

    return res.status(500).json({ error: error.message });
  }
}

export default { createUser };
