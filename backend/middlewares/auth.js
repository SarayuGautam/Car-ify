import { verifyToken } from '../utils/auth.js'

export function authenticationMiddleware(req, res, next) {
  const header = req.headers.authorization

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'You are not authenticated' })
  }

  try {
    const token = header.split(' ')[1]
    const decoded = verifyToken(token)
    req.user = decoded
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid token' })
  }
}
