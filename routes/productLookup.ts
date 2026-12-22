import express, { type Request, type Response, type NextFunction } from 'express'
import * as models from '../models/index'

const router = express.Router()

router.get('/rest/products/lookup', (req: Request, res: Response, next: NextFunction) => {
  models.sequelize.query(`SELECT * FROM Products WHERE name = '${req.query.name}'`)
    .then(([rows]: any) => res.json(rows))
    .catch(next)
})

export default router
