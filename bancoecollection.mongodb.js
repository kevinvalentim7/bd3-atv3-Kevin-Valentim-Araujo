// criação do banco de dados
const dataBase = 'BD3-NoSQL-AtlasMongoDB';

//criação da constante que armazena a collection
const collection = 'bd3-nosql-atv1';

// usando o banco de dados criado
use(dataBase);

db.createCollection(collection);

