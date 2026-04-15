// selecionando o banco de dados
use('BD3-NoSQL-AtlasMongoDB');

// listando apenas 1 aluno pelo CPF
db['bd3-nosql-atv1'].findOne(
    {cpf: '90123456789'}
);