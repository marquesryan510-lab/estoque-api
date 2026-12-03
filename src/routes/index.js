import {Router} from 'express';
const router = Router()
import produtosRoutes from './produtosroutes.js'

router.use('/produtos', produtosRoutes)

export default  router  