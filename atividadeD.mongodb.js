// selecionando o banco de dados
use('BD3-NoSQL-AtlasMongoDB');

// trocando nome do aluno usando cpf como critério
db['bd3-nosql-atv1'].updateOne(
    {cpf: '34567890123'},
    {$set: {nome: 'João Carlos Henrique Pedro'}}
);
