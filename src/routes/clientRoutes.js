const express = require('express');
const clienteRoutes = express.Router();

//Referência do arquivo de rotas
const {clienteController} = require('../controllers/clienteController');

clienteRoutes.get('/clientes', clienteController.visualizaTodosClientes);
clienteRoutes.post('/clientes', clienteController.criarCliente);
clienteRoutes.put('/clientes/:idCliente', clienteController.atualizarCliente);
clienteRoutes.delete('/clientes/:idCliente', clienteController.deletarCliente);
clienteRoutes.get('/clientes/:idCliente', clienteController.selecionaPorId);

module.exports = {clienteRoutes};