class produtoController {


     static criarProduto(req, res) {
      let produto = req.body;

      res.status(201).json({
          "status": "Criado",
          "codigo": 201,
          "mensagem":`O produto ${id} foi criado! Nome: ${produto.nome}, valor: ${produto.preco}`
       }) 
     }

    static deletarProduto(req, res) {
     let id = req.params.id
     res.status(200).json({
        "status": "Deletado",
        "codigo": 200,
        "mensagem":`O produto ${id} foi removido`
    })
  }
}