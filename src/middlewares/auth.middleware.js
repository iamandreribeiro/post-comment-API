import jsonwebtoken from 'jsonwebtoken';

export default function validateToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: 'Token is required.' });
    }

    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({ message: 'Malformed token.' });
    }

    const { SECRET } = process.env;
    const payload = jsonwebtoken.verify(token, SECRET);

    req.userId = payload.id;

    return next();
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
}
