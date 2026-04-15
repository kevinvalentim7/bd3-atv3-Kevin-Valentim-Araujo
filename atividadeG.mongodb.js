// selecionando o banco de dados
use('BD3-NoSQL-AtlasMongoDB');

// deletando aluno pelo CPF 
db['bd3-nosql-atv1'].deleteOne(
    {cpf: '78901234567'}
);