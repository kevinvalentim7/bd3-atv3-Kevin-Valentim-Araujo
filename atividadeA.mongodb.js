// selecionando o banco de dados
use('BD3-NoSQL-AtlasMongoDB');

//selecionando a collection e inserindo dados usando many
db['bd3-nosql-atv1'].insertMany(
[
  {
    "cod_aluno": 1,
    "cod_turma": 101,
    "nome": "João Silva",
    "cpf": "12345678901",
    "rg": "123456789",
    "telefone_aluno": "11987654321",
    "telefone_responsavel": "11991234567",
    "email": "joao.silva@email.com",
    "data_nascimento": "2005-03-15T00:00:00Z"
  },
  {
    "cod_aluno": 2,
    "cod_turma": 102,
    "nome": "Maria Oliveira",
    "cpf": "23456789012",
    "rg": "234567890",
    "telefone_aluno": "11987654322",
    "telefone_responsavel": "11991234568",
    "email": "maria.oliveira@email.com",
    "data_nascimento": "2004-07-22T00:00:00Z"
  },
  {
    "cod_aluno": 3,
    "cod_turma": 101,
    "nome": "Pedro Santos",
    "cpf": "34567890123",
    "rg": "345678901",
    "telefone_aluno": "11987654323",
    "telefone_responsavel": "11991234569",
    "email": "pedro.santos@email.com",
    "data_nascimento": "2005-11-05T00:00:00Z"
  },
  {
    "cod_aluno": 4,
    "cod_turma": 103,
    "nome": "Ana Costa",
    "cpf": "45678901234",
    "rg": "456789012",
    "telefone_aluno": "11987654324",
    "telefone_responsavel": "11991234570",
    "email": "ana.costa@email.com",
    "data_nascimento": "2003-01-18T00:00:00Z"
  },
  {
    "cod_aluno": 5,
    "cod_turma": 102,
    "nome": "Lucas Pereira",
    "cpf": "56789012345",
    "rg": "567890123",
    "telefone_aluno": "11987654325",
    "telefone_responsavel": "11991234571",
    "email": "lucas.pereira@email.com",
    "data_nascimento": "2004-09-30T00:00:00Z"
  },
  {
    "cod_aluno": 6,
    "cod_turma": 101,
    "nome": "Juliana Souza",
    "cpf": "67890123456",
    "rg": "678901234",
    "telefone_aluno": "11987654326",
    "telefone_responsavel": "11991234572",
    "email": "juliana.souza@email.com",
    "data_nascimento": "2005-06-12T00:00:00Z"
  },
  {
    "cod_aluno": 7,
    "cod_turma": 103,
    "nome": "Rafael Lima",
    "cpf": "78901234567",
    "rg": "789012345",
    "telefone_aluno": "11987654327",
    "telefone_responsavel": "11991234573",
    "email": "rafael.lima@email.com",
    "data_nascimento": "2003-12-03T00:00:00Z"
  },
  {
    "cod_aluno": 8,
    "cod_turma": 102,
    "nome": "Fernanda Rocha",
    "cpf": "89012345678",
    "rg": "890123456",
    "telefone_aluno": "11987654328",
    "telefone_responsavel": "11991234574",
    "email": "fernanda.rocha@email.com",
    "data_nascimento": "2004-04-27T00:00:00Z"
  },
  {
    "cod_aluno": 9,
    "cod_turma": 101,
    "nome": "Bruno Alves",
    "cpf": "90123456789",
    "rg": "901234567",
    "telefone_aluno": "11987654329",
    "telefone_responsavel": "11991234575",
    "email": "bruno.alves@email.com",
    "data_nascimento": "2005-08-19T00:00:00Z"
  },
  {
    "cod_aluno": 10,
    "cod_turma": 103,
    "nome": "Carla Mendes",
    "cpf": "01234567890",
    "rg": "012345678",
    "telefone_aluno": "11987654330",
    "telefone_responsavel": "11991234576",
    "email": "carla.mendes@email.com",
    "data_nascimento": "2003-02-10T00:00:00Z"
  }
]

)