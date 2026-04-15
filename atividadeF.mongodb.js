// selecionando o banco de dados
use('BD3-NoSQL-AtlasMongoDB');

// deletando aluno pelo RG  
db['bd3-nosql-atv1'].deleteOne(
    {rg: '456789012'}
);
