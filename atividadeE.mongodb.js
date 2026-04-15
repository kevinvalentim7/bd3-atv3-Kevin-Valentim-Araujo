// selecionando o banco de dados
use('BD3-NoSQL-AtlasMongoDB');

// alterando telefone do aluno pelo rg
db['bd3-nosql-atv1'].updateOne(
    {rg: '901234567'},
    {$set: {telefone_aluno: '123456789'}}
);

