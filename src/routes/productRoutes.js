// Importa o Express para criar as rotas
const express = require('express');
const router = express.Router();

// Importa o middleware que verifica se o usuário está logado
const protect = require('../middlewares/authMiddleware');

// Importa todas as funções do controller de produtos
const {
  createProduct,  // criar produto
  getProducts,    // listar todos
  getProductById, // buscar um por ID
  updateProduct,  // atualizar
  deleteProduct   // deletar
} = require('../controllers/productController');

// Todas as rotas abaixo exigem que o usuário esteja logado
router.use(protect);

// Rotas para /api/products
router.route('/')
  .get(getProducts)    // listar todos
  .post(createProduct); // criar novo

// Rotas para /api/products/:id
router.route('/:id')
  .get(getProductById)  // buscar um
  .put(updateProduct)   // atualizar
  .delete(deleteProduct); // deletar

module.exports = router;