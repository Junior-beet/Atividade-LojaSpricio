const alunoModel = require('../models/clientModel');



const clienteController = {

    buscarTodosClientes: async (req, res) => {
        try {
            const resultado = await alunoModel.selecionaTodosAlunos();
            res.status(200).json({ message: 'Rota funcionando corretamente', dados: resultado });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Ocorreu um erro no servidor',
                errorMessagem: error.message
            });
        }
    },

    buscarTodosAlunoPorId: async (req, res) => {
        try {
            const id = Number(req.params.id);
            if (id || !Number.isInteger(id)) {
                return res.status(400).json({
                    message: 'Forneça um ID válido'
                })
            }
            const resultado = await alunoModel.selecionaTodosAlunoPorId(id);
            res.status(200).json({ message: 'Rota funcionando corretamente', dados: resultado });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Ocorreu um erro no servidor',
                errorMessagem: error.message
            });
        }
    },

    criarNovoRegistro: async (req, res) => {
        try {
            const { nome, matricula } = req.body;

            
            if (!String(nome) || !String(matricula) || nome.length < 3 || matricula.length !== 5)
                res.status(400).json({ message: 'Verifique os dados e tente novamente' });

            const resultado = await alunoModel.inserirAluno(nome, matricula);
            res.status(201).json({ message: 'Registro incluído com sucesso', result: resultado });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: ' Ocorreu um erro  o servidor',
                errorMessagem: error.message
            })

        }
    }

}

module.exports = {clienteController}