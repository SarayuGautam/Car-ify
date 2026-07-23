import { Router } from 'express'
import * as CarController from '../controllers/carController.js'
import { authenticationMiddleware } from '../middlewares/auth.js'
import { carAddRule, handleCarAddError } from '../validators/carValidator.js'

const carRouter = Router()

carRouter.get('/', CarController.getCars)
carRouter.post(
  '/',
  authenticationMiddleware,
  carAddRule,
  handleCarAddError,
  CarController.addCar,
)
carRouter.put('/:id', authenticationMiddleware, CarController.updateCar)
carRouter.delete('/:id', authenticationMiddleware, CarController.deleteCar)

export default carRouter
