import bcrypt from 'bcrypt';
import jsonwebtoken from 'jsonwebtoken';
import { User } from '../models/index.js';

async function signIn(req, res) {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ attributes: ['id', 'name', 'username', 'password'], where: { username } });

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(401).json({ message: 'Invalid password.' });
    }

    const { SECRET } = process.env;
    const token = jsonwebtoken.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '1h' });

    return res.status(200).json({
      token,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

export default { signIn };
