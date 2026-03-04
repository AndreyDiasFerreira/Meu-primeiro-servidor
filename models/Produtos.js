const db = require("./db");

const Produto = db.sequelize.define("produtos",{
    nome: {
        type: db.Sequelize.STRING,
        allowNull: false
    },
    preco:{
        type: db.Sequelize.DOUBLE,
        allowNULL: false
    },
    descricao: {
        type: db.Sequelize.TEXT,
        allowNULL: false
    }
});

Produto.sync({force: false});

module.exports = Produto;