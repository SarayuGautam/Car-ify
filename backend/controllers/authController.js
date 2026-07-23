import { login, register } from '../models/authModel.js'
import { generateToken } from '../utils/auth.js'

export const registerUser = async (req, res) => {
  try {
    const registeredUser = await register(req.body)
    const token = generateToken(registeredUser)

    return res.status(201).json({
      data: {
        _id: registeredUser._id,
        email: registeredUser.email,
        name: registeredUser.name,
        isAdmin: registeredUser.isAdmin,
        token,
      },
    })
  } catch (error) {
    return res.status(400).json({ error: error.message })
  }
}

export const loginUser = async (req, res) => {
  try {
    const loggedInUser = await login(req.body)
    const token = generateToken(loggedInUser)

    return res.status(200).json({
      data: {
        _id: loggedInUser._id,
        email: loggedInUser.email,
        name: loggedInUser.name,
        isAdmin: loggedInUser.isAdmin,
        token,
      },
    })
  } catch (error) {
    return res.status(400).json({ error: error.message })
  }
}
