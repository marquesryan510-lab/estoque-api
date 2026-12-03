import {Router} from 'express'; 
const router = Router();

import produtosController from '../controllers/produtosCroller.js'

router.post('/', produtosController.criarProduto)

router.put ('/:id', produtosController.atualizarProduto)

router.delete('/:id', produtosController.deletarProduto)

router.get('/', produtosController.listarProdutos)
 export default router;