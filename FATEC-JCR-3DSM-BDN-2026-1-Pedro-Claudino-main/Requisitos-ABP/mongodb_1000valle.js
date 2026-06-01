// ============================================================
// SISTEMA DE GESTÃO DE LEADS – 1000 Valle Multimarcas
// Banco de Dados Não Relacional – MongoDB
// ============================================================

// Selecionar o banco de dados
use("valle_multimarcas");

// ============================================================
// LIMPEZA DAS COLEÇÕES (para re-execução segura)
// ============================================================
db.lojas.drop();
db.usuarios.drop();
db.clientes.drop();
db.leads.drop();
db.negociacoes.drop();
db.logs.drop();

// ============================================================
// 1. COLEÇÃO: lojas
// Modelagem: documento independente (referenciado por leads e usuários)
// ============================================================
db.lojas.insertMany([
  {
    _id: ObjectId("aaa000000000000000000001"),
    nome: "1000 Valle – Unidade Centro",
    cidade: "São José dos Campos",
    estado: "SP",
    telefone: "(12) 3900-1001",
    endereco: "Av. Nove de Julho, 1000 – Centro",
    ativa: true,
    criadoEm: new Date("2022-01-10")
  },
  {
    _id: ObjectId("aaa000000000000000000002"),
    nome: "1000 Valle – Unidade Norte",
    cidade: "Jacareí",
    estado: "SP",
    telefone: "(12) 3900-1002",
    endereco: "Rua das Indústrias, 500 – Parque Industrial",
    ativa: true,
    criadoEm: new Date("2022-03-15")
  },
  {
    _id: ObjectId("aaa000000000000000000003"),
    nome: "1000 Valle – Unidade Sul",
    cidade: "Taubaté",
    estado: "SP",
    telefone: "(12) 3900-1003",
    endereco: "Av. Charles Schneider, 2000 – Jardim das Nações",
    ativa: true,
    criadoEm: new Date("2023-06-01")
  }
]);

// ============================================================
// 2. COLEÇÃO: usuarios
// Modelagem: referência à loja (referencing)
// ============================================================
db.usuarios.insertMany([
  {
    _id: ObjectId("bbb000000000000000000001"),
    nome: "Gabrielly Souza",
    email: "gabi@vallemultimarcas.com.br",
    senha: "$2b$10$hashAqui1",
    role: "ADMIN",
    equipe: "Equipe Norte",
    lojaId: ObjectId("aaa000000000000000000001"),
    ativo: true,
    criadoEm: new Date("2022-01-10")
  },
  {
    _id: ObjectId("bbb000000000000000000002"),
    nome: "João Pedro Alves",
    email: "joao@vallemultimarcas.com.br",
    senha: "$2b$10$hashAqui2",
    role: "ATENDENTE",
    equipe: "Equipe Norte",
    lojaId: ObjectId("aaa000000000000000000001"),
    ativo: true,
    criadoEm: new Date("2022-02-01")
  },
  {
    _id: ObjectId("bbb000000000000000000003"),
    nome: "Maria Clara Ferreira",
    email: "maria@vallemultimarcas.com.br",
    senha: "$2b$10$hashAqui3",
    role: "GERENTE",
    equipe: "Equipe Norte",
    lojaId: ObjectId("aaa000000000000000000001"),
    ativo: true,
    criadoEm: new Date("2022-02-15")
  },
  {
    _id: ObjectId("bbb000000000000000000004"),
    nome: "Carlos Eduardo Lima",
    email: "carlos@vallemultimarcas.com.br",
    senha: "$2b$10$hashAqui4",
    role: "ATENDENTE",
    equipe: "Equipe Sul",
    lojaId: ObjectId("aaa000000000000000000002"),
    ativo: true,
    criadoEm: new Date("2022-03-20")
  },
  {
    _id: ObjectId("bbb000000000000000000005"),
    nome: "Fernanda Rocha",
    email: "fernanda@vallemultimarcas.com.br",
    senha: "$2b$10$hashAqui5",
    role: "ATENDENTE",
    equipe: "Equipe Sul",
    lojaId: ObjectId("aaa000000000000000000003"),
    ativo: true,
    criadoEm: new Date("2023-07-01")
  }
]);

// ============================================================
// 3. COLEÇÃO: clientes
// Modelagem: documento independente (referenciado pelos leads)
// ============================================================
db.clientes.insertMany([
  {
    _id: ObjectId("ccc000000000000000000001"),
    nome: "Ana Souza",
    cpf: "111.111.111-11",
    email: "ana@email.com",
    telefone: "11999999999",
    criadoEm: new Date("2024-01-15")
  },
  {
    _id: ObjectId("ccc000000000000000000002"),
    nome: "Bruno Lima",
    cpf: "222.222.222-22",
    email: "bruno@email.com",
    telefone: "11988888888",
    criadoEm: new Date("2024-02-10")
  },
  {
    _id: ObjectId("ccc000000000000000000003"),
    nome: "Carla Mendes",
    cpf: "333.333.333-33",
    email: "carla@email.com",
    telefone: "11977777777",
    criadoEm: new Date("2024-03-05")
  },
  {
    _id: ObjectId("ccc000000000000000000004"),
    nome: "Diego Martins",
    cpf: "444.444.444-44",
    email: "diego@email.com",
    telefone: "11966666666",
    criadoEm: new Date("2024-04-20")
  },
  {
    _id: ObjectId("ccc000000000000000000005"),
    nome: "Elaine Costa",
    cpf: "555.555.555-55",
    email: "elaine@email.com",
    telefone: "11955555555",
    criadoEm: new Date("2024-05-01")
  }
]);

// ============================================================
// 4. COLEÇÃO: negociacoes
// Modelagem HÍBRIDA:
//   - Referencing: leadId aponta para coleção leads
//   - Embedding: histórico embutido no documento (array historico[])
//     Justificativa: histórico só faz sentido dentro da negociação,
//     nunca é consultado isoladamente, e o volume por documento é limitado.
// ============================================================
db.negociacoes.insertMany([
  {
    _id: ObjectId("ddd000000000000000000001"),
    leadId: ObjectId("eee000000000000000000001"),
    status: "aberta",
    estagio: "inicial",
    importancia: "morno",
    ativa: true,
    criadoEm: new Date("2024-06-01"),
    historico: []  // sem mudanças ainda
  },
  {
    _id: ObjectId("ddd000000000000000000002"),
    leadId: ObjectId("eee000000000000000000002"),
    status: "em_andamento",
    estagio: "proposta",
    importancia: "quente",
    ativa: true,
    criadoEm: new Date("2024-06-03"),
    historico: [
      {
        statusAnterior: "aberta",
        statusNovo: "em_andamento",
        estagioAnterior: "inicial",
        estagioNovo: "proposta",
        alteradoEm: new Date("2024-06-05")
      }
    ]
  },
  {
    _id: ObjectId("ddd000000000000000000003"),
    leadId: ObjectId("eee000000000000000000003"),
    status: "fechada",
    estagio: "final",
    importancia: "quente",
    ativa: false,
    criadoEm: new Date("2024-06-07"),
    historico: [
      {
        statusAnterior: "aberta",
        statusNovo: "em_andamento",
        estagioAnterior: "inicial",
        estagioNovo: "proposta",
        alteradoEm: new Date("2024-06-08")
      },
      {
        statusAnterior: "em_andamento",
        statusNovo: "fechada",
        estagioAnterior: "proposta",
        estagioNovo: "final",
        alteradoEm: new Date("2024-06-12")
      }
    ]
  },
  {
    _id: ObjectId("ddd000000000000000000004"),
    leadId: ObjectId("eee000000000000000000004"),
    status: "aberta",
    estagio: "inicial",
    importancia: "frio",
    ativa: true,
    criadoEm: new Date("2024-06-10"),
    historico: []
  },
  {
    _id: ObjectId("ddd000000000000000000005"),
    leadId: ObjectId("eee000000000000000000005"),
    status: "em_andamento",
    estagio: "negociacao",
    importancia: "quente",
    ativa: true,
    criadoEm: new Date("2024-06-12"),
    historico: [
      {
        statusAnterior: "aberta",
        statusNovo: "em_andamento",
        estagioAnterior: "inicial",
        estagioNovo: "negociacao",
        alteradoEm: new Date("2024-06-14")
      }
    ]
  },
  {
    _id: ObjectId("ddd000000000000000000006"),
    leadId: ObjectId("eee000000000000000000006"),
    status: "perdida",
    estagio: "final",
    importancia: "frio",
    ativa: false,
    criadoEm: new Date("2024-06-15"),
    historico: [
      {
        statusAnterior: "aberta",
        statusNovo: "perdida",
        estagioAnterior: "inicial",
        estagioNovo: "final",
        alteradoEm: new Date("2024-06-20")
      }
    ]
  },
  {
    _id: ObjectId("ddd000000000000000000007"),
    leadId: ObjectId("eee000000000000000000007"),
    status: "aberta",
    estagio: "inicial",
    importancia: "morno",
    ativa: true,
    criadoEm: new Date("2024-07-01"),
    historico: []
  },
  {
    _id: ObjectId("ddd000000000000000000008"),
    leadId: ObjectId("eee000000000000000000008"),
    status: "fechada",
    estagio: "final",
    importancia: "quente",
    ativa: false,
    criadoEm: new Date("2024-07-03"),
    historico: [
      {
        statusAnterior: "aberta",
        statusNovo: "em_andamento",
        estagioAnterior: "inicial",
        estagioNovo: "proposta",
        alteradoEm: new Date("2024-07-05")
      },
      {
        statusAnterior: "em_andamento",
        statusNovo: "fechada",
        estagioAnterior: "proposta",
        estagioNovo: "final",
        alteradoEm: new Date("2024-07-10")
      }
    ]
  },
  {
    _id: ObjectId("ddd000000000000000000009"),
    leadId: ObjectId("eee000000000000000000009"),
    status: "em_andamento",
    estagio: "proposta",
    importancia: "morno",
    ativa: true,
    criadoEm: new Date("2024-07-08"),
    historico: [
      {
        statusAnterior: "aberta",
        statusNovo: "em_andamento",
        estagioAnterior: "inicial",
        estagioNovo: "proposta",
        alteradoEm: new Date("2024-07-10")
      }
    ]
  },
  {
    _id: ObjectId("ddd000000000000000000010"),
    leadId: ObjectId("eee000000000000000000010"),
    status: "aberta",
    estagio: "inicial",
    importancia: "quente",
    ativa: true,
    criadoEm: new Date("2024-07-15"),
    historico: []
  }
]);

// ============================================================
// 5. COLEÇÃO: leads
// Modelagem HÍBRIDA:
//   - Referencing: clienteId, lojaId, atendendeId (coleções separadas)
//     Justificativa: cliente, loja e usuário são entidades independentes,
//     reutilizadas em múltiplos leads – evita duplicação de dados.
//   - Embedding: dados do veículo de interesse (objeto veiculo{})
//     Justificativa: o veículo de interesse é específico deste lead,
//     não é uma entidade compartilhada entre leads; embutir simplifica
//     a leitura e evita joins desnecessários.
// ============================================================
db.leads.insertMany([
  {
    _id: ObjectId("eee000000000000000000001"),
    nome: "Lead Ana",
    telefone: "11911111111",
    status: "novo",
    origem: "WhatsApp",
    motivoFechamento: null,
    clienteId: ObjectId("ccc000000000000000000001"),
    atendenteId: ObjectId("bbb000000000000000000002"),
    lojaId: ObjectId("aaa000000000000000000001"),
    equipe: "Equipe Norte",
    veiculo: {
      marca: "Toyota",
      modelo: "Corolla",
      ano: 2022,
      preco: 95000,
      cor: "Preto",
      placa: "ABC1234"
    },
    criadoEm: new Date("2024-06-01")
  },
  {
    _id: ObjectId("eee000000000000000000002"),
    nome: "Lead Bruno",
    telefone: "11922222222",
    status: "em_atendimento",
    origem: "Instagram",
    motivoFechamento: null,
    clienteId: ObjectId("ccc000000000000000000002"),
    atendenteId: ObjectId("bbb000000000000000000002"),
    lojaId: ObjectId("aaa000000000000000000001"),
    equipe: "Equipe Norte",
    veiculo: {
      marca: "Honda",
      modelo: "Civic",
      ano: 2021,
      preco: 90000,
      cor: "Branco",
      placa: "DEF5678"
    },
    criadoEm: new Date("2024-06-03")
  },
  {
    _id: ObjectId("eee000000000000000000003"),
    nome: "Lead Carla",
    telefone: "11933333333",
    status: "finalizado",
    origem: "Telefone",
    motivoFechamento: "Venda realizada",
    clienteId: ObjectId("ccc000000000000000000003"),
    atendenteId: ObjectId("bbb000000000000000000004"),
    lojaId: ObjectId("aaa000000000000000000002"),
    equipe: "Equipe Sul",
    veiculo: {
      marca: "Ford",
      modelo: "Focus",
      ano: 2020,
      preco: 70000,
      cor: "Prata",
      placa: "GHI9012"
    },
    criadoEm: new Date("2024-06-07")
  },
  {
    _id: ObjectId("eee000000000000000000004"),
    nome: "Lead Diego",
    telefone: "11944444444",
    status: "novo",
    origem: "Loja Física",
    motivoFechamento: null,
    clienteId: ObjectId("ccc000000000000000000004"),
    atendenteId: ObjectId("bbb000000000000000000003"),
    lojaId: ObjectId("aaa000000000000000000001"),
    equipe: "Equipe Norte",
    veiculo: {
      marca: "Chevrolet",
      modelo: "Onix",
      ano: 2023,
      preco: 78000,
      cor: "Vermelho",
      placa: null
    },
    criadoEm: new Date("2024-06-10")
  },
  {
    _id: ObjectId("eee000000000000000000005"),
    nome: "Lead Elaine",
    telefone: "11955555555",
    status: "em_atendimento",
    origem: "WhatsApp",
    motivoFechamento: null,
    clienteId: ObjectId("ccc000000000000000000005"),
    atendenteId: ObjectId("bbb000000000000000000005"),
    lojaId: ObjectId("aaa000000000000000000003"),
    equipe: "Equipe Sul",
    veiculo: {
      marca: "Volkswagen",
      modelo: "T-Cross",
      ano: 2022,
      preco: 115000,
      cor: "Azul",
      placa: null
    },
    criadoEm: new Date("2024-06-12")
  },
  {
    _id: ObjectId("eee000000000000000000006"),
    nome: "Lead Felipe",
    telefone: "11966666666",
    status: "finalizado",
    origem: "Instagram",
    motivoFechamento: "Cliente sem interesse",
    clienteId: ObjectId("ccc000000000000000000001"),
    atendenteId: ObjectId("bbb000000000000000000004"),
    lojaId: ObjectId("aaa000000000000000000002"),
    equipe: "Equipe Sul",
    veiculo: {
      marca: "Jeep",
      modelo: "Compass",
      ano: 2023,
      preco: 165000,
      cor: "Branco",
      placa: null
    },
    criadoEm: new Date("2024-06-15")
  },
  {
    _id: ObjectId("eee000000000000000000007"),
    nome: "Lead Giovana",
    telefone: "11977777777",
    status: "novo",
    origem: "Formulário Digital",
    motivoFechamento: null,
    clienteId: ObjectId("ccc000000000000000000002"),
    atendenteId: ObjectId("bbb000000000000000000002"),
    lojaId: ObjectId("aaa000000000000000000001"),
    equipe: "Equipe Norte",
    veiculo: {
      marca: "Hyundai",
      modelo: "HB20",
      ano: 2023,
      preco: 72000,
      cor: "Prata",
      placa: null
    },
    criadoEm: new Date("2024-07-01")
  },
  {
    _id: ObjectId("eee000000000000000000008"),
    nome: "Lead Henrique",
    telefone: "11988888888",
    status: "finalizado",
    origem: "WhatsApp",
    motivoFechamento: "Venda realizada",
    clienteId: ObjectId("ccc000000000000000000003"),
    atendenteId: ObjectId("bbb000000000000000000005"),
    lojaId: ObjectId("aaa000000000000000000003"),
    equipe: "Equipe Sul",
    veiculo: {
      marca: "Toyota",
      modelo: "Hilux",
      ano: 2022,
      preco: 295000,
      cor: "Prata",
      placa: "JKL3456"
    },
    criadoEm: new Date("2024-07-03")
  },
  {
    _id: ObjectId("eee000000000000000000009"),
    nome: "Lead Isabela",
    telefone: "11999999999",
    status: "em_atendimento",
    origem: "Telefone",
    motivoFechamento: null,
    clienteId: ObjectId("ccc000000000000000000004"),
    atendenteId: ObjectId("bbb000000000000000000004"),
    lojaId: ObjectId("aaa000000000000000000002"),
    equipe: "Equipe Sul",
    veiculo: {
      marca: "Renault",
      modelo: "Kwid",
      ano: 2023,
      preco: 62000,
      cor: "Laranja",
      placa: null
    },
    criadoEm: new Date("2024-07-08")
  },
  {
    _id: ObjectId("eee000000000000000000010"),
    nome: "Lead Jonas",
    telefone: "11900000000",
    status: "novo",
    origem: "Loja Física",
    motivoFechamento: null,
    clienteId: ObjectId("ccc000000000000000000005"),
    atendenteId: ObjectId("bbb000000000000000000002"),
    lojaId: ObjectId("aaa000000000000000000001"),
    equipe: "Equipe Norte",
    veiculo: {
      marca: "Fiat",
      modelo: "Pulse",
      ano: 2023,
      preco: 98000,
      cor: "Vermelho",
      placa: null
    },
    criadoEm: new Date("2024-07-15")
  }
]);

// ============================================================
// 6. COLEÇÃO: logs
// Modelagem: referencing (userId)
// Justificativa: log aponta para o usuário que executou a ação,
// mas o usuário existe independentemente e não deve ser duplicado.
// ============================================================
db.logs.insertMany([
  {
    _id: ObjectId("fff000000000000000000001"),
    usuarioId: ObjectId("bbb000000000000000000002"),
    acao: "CREATE",
    entidade: "lead",
    entidadeId: "eee000000000000000000001",
    detalhes: "Lead Ana criado via WhatsApp",
    criadoEm: new Date("2024-06-01T09:00:00")
  },
  {
    _id: ObjectId("fff000000000000000000002"),
    usuarioId: ObjectId("bbb000000000000000000002"),
    acao: "CREATE",
    entidade: "lead",
    entidadeId: "eee000000000000000000002",
    detalhes: "Lead Bruno criado via Instagram",
    criadoEm: new Date("2024-06-03T10:30:00")
  },
  {
    _id: ObjectId("fff000000000000000000003"),
    usuarioId: ObjectId("bbb000000000000000000004"),
    acao: "CREATE",
    entidade: "lead",
    entidadeId: "eee000000000000000000003",
    detalhes: "Lead Carla criado via Telefone",
    criadoEm: new Date("2024-06-07T14:00:00")
  },
  {
    _id: ObjectId("fff000000000000000000004"),
    usuarioId: ObjectId("bbb000000000000000000002"),
    acao: "UPDATE",
    entidade: "negociacao",
    entidadeId: "ddd000000000000000000002",
    detalhes: "Status atualizado: aberta → em_andamento",
    criadoEm: new Date("2024-06-05T11:00:00")
  },
  {
    _id: ObjectId("fff000000000000000000005"),
    usuarioId: ObjectId("bbb000000000000000000004"),
    acao: "UPDATE",
    entidade: "negociacao",
    entidadeId: "ddd000000000000000000003",
    detalhes: "Negociação fechada – venda confirmada",
    criadoEm: new Date("2024-06-12T16:00:00")
  },
  {
    _id: ObjectId("fff000000000000000000006"),
    usuarioId: ObjectId("bbb000000000000000000001"),
    acao: "CREATE",
    entidade: "usuario",
    entidadeId: "bbb000000000000000000005",
    detalhes: "Novo atendente Fernanda cadastrado",
    criadoEm: new Date("2023-07-01T08:00:00")
  },
  {
    _id: ObjectId("fff000000000000000000007"),
    usuarioId: ObjectId("bbb000000000000000000005"),
    acao: "UPDATE",
    entidade: "negociacao",
    entidadeId: "ddd000000000000000000008",
    detalhes: "Negociação Henrique fechada – venda realizada",
    criadoEm: new Date("2024-07-10T15:30:00")
  },
  {
    _id: ObjectId("fff000000000000000000008"),
    usuarioId: ObjectId("bbb000000000000000000004"),
    acao: "UPDATE",
    entidade: "lead",
    entidadeId: "eee000000000000000000006",
    detalhes: "Lead Felipe encerrado: cliente sem interesse",
    criadoEm: new Date("2024-06-20T17:00:00")
  },
  {
    _id: ObjectId("fff000000000000000000009"),
    usuarioId: ObjectId("bbb000000000000000000003"),
    acao: "READ",
    entidade: "lead",
    entidadeId: "eee000000000000000000004",
    detalhes: "Relatório de leads consultado pelo gerente",
    criadoEm: new Date("2024-06-11T09:00:00")
  },
  {
    _id: ObjectId("fff000000000000000000010"),
    usuarioId: ObjectId("bbb000000000000000000002"),
    acao: "CREATE",
    entidade: "lead",
    entidadeId: "eee000000000000000000010",
    detalhes: "Lead Jonas criado presencialmente na loja",
    criadoEm: new Date("2024-07-15T10:00:00")
  }
]);

// ============================================================
//  CRIAÇÃO DE ÍNDICES
// ============================================================
db.leads.createIndex({ clienteId: 1 });
db.leads.createIndex({ atendenteId: 1 });
db.leads.createIndex({ lojaId: 1 });
db.leads.createIndex({ status: 1 });
db.leads.createIndex({ origem: 1 });
db.leads.createIndex({ criadoEm: -1 });
db.negociacoes.createIndex({ leadId: 1 }, { unique: true });
db.negociacoes.createIndex({ status: 1 });
db.negociacoes.createIndex({ importancia: 1 });
db.logs.createIndex({ usuarioId: 1 });
db.logs.createIndex({ criadoEm: -1 });
db.clientes.createIndex({ cpf: 1 }, { unique: true });
db.usuarios.createIndex({ email: 1 }, { unique: true });

// ============================================================
// ============================================================
//  CONSULTAS OBRIGATÓRIAS
// ============================================================
// ============================================================

// ----------------------------------------------------------
// CONSULTA 1 – $and: Leads novos do WhatsApp
// ----------------------------------------------------------
print("\n===== CONSULTA 1: Leads novos vindos do WhatsApp =====");
db.leads.find(
  { $and: [{ status: "novo" }, { origem: "WhatsApp" }] },
  { nome: 1, status: 1, origem: 1, criadoEm: 1, _id: 0 }
);

// ----------------------------------------------------------
// CONSULTA 2 – $or: Leads novos OU em_atendimento
// ----------------------------------------------------------
print("\n===== CONSULTA 2: Leads novos ou em atendimento =====");
db.leads.find(
  { $or: [{ status: "novo" }, { status: "em_atendimento" }] },
  { nome: 1, status: 1, origem: 1 }
).sort({ criadoEm: -1 });

// ----------------------------------------------------------
// CONSULTA 3 – $gt / $lt: Veículos entre R$70k e R$100k
// ----------------------------------------------------------
print("\n===== CONSULTA 3: Leads com veículos entre R$70.000 e R$100.000 =====");
db.leads.find(
  { "veiculo.preco": { $gt: 70000, $lt: 100000 } },
  { nome: 1, "veiculo.modelo": 1, "veiculo.preco": 1, _id: 0 }
).sort({ "veiculo.preco": 1 });

// ----------------------------------------------------------
// CONSULTA 4 – $exists: Leads COM placa informada
// ----------------------------------------------------------
print("\n===== CONSULTA 4: Leads com placa do veículo informada =====");
db.leads.find(
  { "veiculo.placa": { $exists: true, $ne: null } },
  { nome: 1, "veiculo.modelo": 1, "veiculo.placa": 1, _id: 0 }
);

// ----------------------------------------------------------
// CONSULTA 5 – $exists: Leads SEM motivo de fechamento
// ----------------------------------------------------------
print("\n===== CONSULTA 5: Leads sem motivo de fechamento (ativos) =====");
db.leads.find(
  { motivoFechamento: { $exists: true, $eq: null } },
  { nome: 1, status: 1, motivoFechamento: 1, _id: 0 }
);

// ----------------------------------------------------------
// CONSULTA 6 – Projeção + Ordenação + Paginação
// Página 1 (primeiros 5 leads, mais recentes primeiro)
// ----------------------------------------------------------
print("\n===== CONSULTA 6: Listagem de leads – pág. 1 (5 por pág.) =====");
db.leads.find(
  {},
  { nome: 1, status: 1, origem: 1, criadoEm: 1, _id: 0 }
).sort({ criadoEm: -1 }).skip(0).limit(5);

// ----------------------------------------------------------
// CONSULTA 7 – Paginação: Página 2
// ----------------------------------------------------------
print("\n===== CONSULTA 7: Listagem de leads – pág. 2 =====");
db.leads.find(
  {},
  { nome: 1, status: 1, origem: 1, criadoEm: 1, _id: 0 }
).sort({ criadoEm: -1 }).skip(5).limit(5);

// ----------------------------------------------------------
// CONSULTA 8 – Negociações quentes e ativas
// ----------------------------------------------------------
print("\n===== CONSULTA 8: Negociações quentes e ativas =====");
db.negociacoes.find(
  { $and: [{ importancia: "quente" }, { ativa: true }] },
  { leadId: 1, status: 1, estagio: 1, importancia: 1, _id: 0 }
);

// ----------------------------------------------------------
// CONSULTA 9 – Negociações com histórico de mudanças
// ----------------------------------------------------------
print("\n===== CONSULTA 9: Negociações que já tiveram mudanças =====");
db.negociacoes.find(
  { historico: { $exists: true }, $expr: { $gt: [{ $size: "$historico" }, 0] } },
  { leadId: 1, status: 1, estagio: 1, _id: 0 }
);

// ----------------------------------------------------------
// CONSULTA 10 – Logs de ações de UPDATE
// ----------------------------------------------------------
print("\n===== CONSULTA 10: Logs de atualizações com ordenação =====");
db.logs.find(
  { acao: "UPDATE" },
  { usuarioId: 1, entidade: 1, detalhes: 1, criadoEm: 1, _id: 0 }
).sort({ criadoEm: -1 });

// ============================================================
// ============================================================
//  AGGREGATIONS – DASHBOARD GERENCIAL
// ============================================================
// ============================================================

// ----------------------------------------------------------
// AGG 1 – Leads por Origem
// ----------------------------------------------------------
print("\n===== AGGREGATION 1: Leads por Origem =====");
db.leads.aggregate([
  { $group: { _id: "$origem", total: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $project: { origem: "$_id", total: 1, _id: 0 } }
]);

// ----------------------------------------------------------
// AGG 2 – Leads por Status
// ----------------------------------------------------------
print("\n===== AGGREGATION 2: Leads por Status =====");
db.leads.aggregate([
  { $group: { _id: "$status", total: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $project: { status: "$_id", total: 1, _id: 0 } }
]);

// ----------------------------------------------------------
// AGG 3 – Taxa de Conversão (finalizados / total)
// ----------------------------------------------------------
print("\n===== AGGREGATION 3: Taxa de Conversão =====");
db.leads.aggregate([
  {
    $group: {
      _id: null,
      total: { $sum: 1 },
      convertidos: {
        $sum: {
          $cond: [{ $eq: ["$status", "finalizado"] }, 1, 0]
        }
      }
    }
  },
  {
    $project: {
      _id: 0,
      total: 1,
      convertidos: 1,
      taxaConversaoPercent: {
        $round: [{ $multiply: [{ $divide: ["$convertidos", "$total"] }, 100] }, 1]
      }
    }
  }
]);

// ----------------------------------------------------------
// AGG 4 – Leads por Atendente
// ----------------------------------------------------------
print("\n===== AGGREGATION 4: Leads por Atendente =====");
db.leads.aggregate([
  {
    $lookup: {
      from: "usuarios",
      localField: "atendenteId",
      foreignField: "_id",
      as: "atendente"
    }
  },
  { $unwind: "$atendente" },
  {
    $group: {
      _id: "$atendenteId",
      nomeAtendente: { $first: "$atendente.nome" },
      totalLeads: { $sum: 1 }
    }
  },
  { $sort: { totalLeads: -1 } },
  { $project: { _id: 0, nomeAtendente: 1, totalLeads: 1 } }
]);

// ----------------------------------------------------------
// AGG 5 – Leads por Importância (via negociações)
// ----------------------------------------------------------
print("\n===== AGGREGATION 5: Leads por Importância =====");
db.negociacoes.aggregate([
  { $match: { ativa: true } },
  { $group: { _id: "$importancia", total: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $project: { importancia: "$_id", total: 1, _id: 0 } }
]);

// ----------------------------------------------------------
// AGG 6 – Negociações por Status com filtro de ativas
// ----------------------------------------------------------
print("\n===== AGGREGATION 6: Negociações ativas por Status =====");
db.negociacoes.aggregate([
  { $match: { ativa: true } },
  { $group: { _id: "$status", total: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $project: { status: "$_id", total: 1, _id: 0 } }
]);

// ----------------------------------------------------------
// AGG 7 – Leads por Loja (com nome da loja)
// ----------------------------------------------------------
print("\n===== AGGREGATION 7: Leads por Loja =====");
db.leads.aggregate([
  {
    $lookup: {
      from: "lojas",
      localField: "lojaId",
      foreignField: "_id",
      as: "loja"
    }
  },
  { $unwind: "$loja" },
  {
    $group: {
      _id: "$lojaId",
      nomeLoja: { $first: "$loja.nome" },
      totalLeads: { $sum: 1 }
    }
  },
  { $sort: { totalLeads: -1 } },
  { $project: { _id: 0, nomeLoja: 1, totalLeads: 1 } }
]);

// ----------------------------------------------------------
// AGG 8 – Ticket Médio por Origem (preço médio do veículo)
// ----------------------------------------------------------
print("\n===== AGGREGATION 8: Ticket Médio do Veículo por Origem =====");
db.leads.aggregate([
  { $match: { "veiculo.preco": { $exists: true, $ne: null } } },
  {
    $group: {
      _id: "$origem",
      ticketMedio: { $avg: "$veiculo.preco" },
      totalLeads: { $sum: 1 }
    }
  },
  { $sort: { ticketMedio: -1 } },
  {
    $project: {
      _id: 0,
      origem: "$_id",
      ticketMedio: { $round: ["$ticketMedio", 2] },
      totalLeads: 1
    }
  }
]);
