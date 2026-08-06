import { Router } from 'express'
import * as CarController from '../controllers/carController.js'
import { authenticationMiddleware, isAdmin } from '../middlewares/auth.js'
import { carAddRule, handleCarAddError } from '../validators/carValidator.js'

const carRouter = Router()

carRouter.get('/', CarController.getCars)
carRouter.post(
  '/',
  authenticationMiddleware,
  isAdmin,
  carAddRule,
  handleCarAddError,
  CarController.addCar,
)
carRouter.put('/:id', authenticationMiddleware, isAdmin, CarController.updateCar)
carRouter.delete('/:id', authenticationMiddleware, isAdmin, CarController.deleteCar)

export default carRouter
