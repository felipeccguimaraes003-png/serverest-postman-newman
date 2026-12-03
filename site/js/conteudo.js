// Todo o texto deste projeto num lugar só, escrito em primeira pessoa.
// Sobre mim, só o geral: nome, áreas de interesse e links. Nada de cargo ou currículo.

const USUARIO = 'felipeccguimaraes003-png';
const REPO = 'serverest-postman-newman';

export const PERFIL = {
  nome: 'Felipe Guimarães',
  palavras: ['Python', 'pytest', 'APIs REST', 'Postman', 'SQL', 'Automação de testes'],
  links: {
    github: `https://github.com/${USUARIO}`,
    linkedin: 'https://www.linkedin.com/in/felipecguimar%C3%A3es/',
  },
};

export const PROJETO = {
  id: 'postman',
  titulo: 'Jornada de compra da ServeRest com Postman e Newman',
  apelido: 'Passa no caixa?',
  etiqueta: 'POSTMAN + NEWMAN',
  temExecucao: true,
  // Troque para true quando o repositório estiver no GitHub.
  publicado: true,
  repoUrl: `https://github.com/${USUARIO}/${REPO}`,
  resultadoUrl: new URL('../resultado.json', import.meta.url).href,
  fundoTitulo: ['cenario-estrada.webp', 'cenario-estrada-parado.webp'],

  // Tela inicial
  pitch: [
    'Uma coleção do Postman que faz uma compra inteira na ServeRest: abre a loja, atende o cliente, passa no caixa, se arrepende e ainda faz a faxina.',
    '26 requisições em fila, cada uma passando token, ID e estoque pra próxima. Aperta o START: eu reproduzo a última rodada do Newman, checagem por checagem.',
  ],

  // Replay
  replay: {
    ferramenta: 'newman',
    comando: 'newman run postman/serverest.postman_collection.json -e postman/local.postman_environment.json',
    coletados: '{n} requisições em {f} pastas, em ordem: cada uma passa variáveis pra próxima. os tempos em ms são os reais.',
  },
  abertura: {
    cenario: 'cenario-quarto-mtv.webp',
    fala: 'No Postman, teste é uma fila: se o login falha, o carrinho nem tem token. Por isso a ordem importa e cada passo confere o anterior. Bora?',
  },
  fases: [
    {
      prefixo: 'PN-LOJA',
      titulo: 'ABRINDO A LOJA',
      personagens: ['bmo'],
      cenario: 'cenario-casa-arvore.webp',
      fala: 'BMO abre a loja: cria o admin, faz login, põe um teclado na prateleira e confere se gravou certo. Tudo que nasce aqui vira variável.',
    },
    {
      prefixo: 'PN-CLI',
      titulo: 'CHEGA O CLIENTE',
      personagens: ['naruto'],
      cenario: 'cenario-madrugada-3am.webp',
      fala: 'Cliente novo na área. Antes de deixar comprar, testo as portas: senha errada, produto pirata, carrinho sem token.',
    },
    {
      prefixo: 'PN-COMP',
      titulo: 'CARRINHO E CAIXA',
      personagens: ['jake'],
      cenario: 'cenario-campo-musica.webp',
      fala: 'A compra de verdade. Anoto o estoque, encho o carrinho, confiro a conta e passo no caixa. Estoque lido antes e depois de tudo.',
    },
    {
      prefixo: 'PN-VOLTA',
      titulo: 'ARREPENDIMENTO',
      personagens: ['kakashi'],
      cenario: 'cenario-chuva-roxa.webp',
      fala: 'Agora o cliente desiste. Cancelar tem que devolver o estoque inteiro, não "mais ou menos".',
    },
    {
      prefixo: 'PN-FIM',
      titulo: 'CONTRATO E FAXINA',
      personagens: ['link'],
      cenario: 'cenario-quarto-console.webp',
      fala: 'Confiro o formato da resposta com JSON Schema e apago tudo o que criei. A próxima rodada começa com a loja limpa.',
    },
  ],
  final: {
    sucesso: 'Passou no caixa! 26 requisições, todas as checagens verdes e nenhuma sujeira no banco. Postman feliz, estoque feliz, eu feliz.',
    falha: 'Travou! Requisições com falha: {n}. Numa fila, um passo quebrado derruba os seguintes: comece pelo primeiro ID vermelho.',
  },

  // Abas (liberadas depois do replay)
  porque: [
    'Testar endpoint solto é fácil. O difícil é a jornada: o token do login tem que servir no carrinho, o ID do produto tem que chegar no caixa e o estoque tem que bater no final.',
    'Então a coleção foi montada como uma compra de verdade, em ordem. Cada requisição guarda em variável o que a próxima precisa, e cada uma tem as suas checagens com pm.test.',
    'O Newman roda a mesma coleção no terminal e no GitHub Actions. Sem clicar em nada: se a jornada quebrar, o CI fica vermelho e esta página mostra onde.',
  ],
  competencias: ['Postman', 'Newman', 'pm.test / Chai', 'variáveis de coleção', 'JSON Schema', 'Docker', 'GitHub Actions'],
  fluxo: [
    'Subo a ServeRest limpinha num container Docker.',
    'O Newman roda a coleção em ordem, pasta por pasta: loja, cliente, caixa, arrependimento e faxina.',
    'Cada requisição salva o que importa (token, IDs, estoque) em variáveis de coleção, e a seguinte usa.',
    'Um script no nível da coleção confere em toda requisição se a resposta veio abaixo do limite de tempo do ambiente.',
    'Um script em Python deste projeto transforma o relatório JSON do Newman no resultado.json que alimenta este replay.',
  ],
  ferramentas: [
    ['Postman', 'Onde a coleção mora e onde dá pra rodar clicando. O ateliê.'],
    ['Newman', 'Roda a coleção pela linha de comando. O Postman sem a parte de clicar.'],
    ['pm.test + Chai', 'As checagens de cada resposta: status, mensagem, conta do carrinho. O fiscal.'],
    ['Variáveis de coleção', 'Levam token, ID e estoque de uma requisição pra outra. O mensageiro.'],
    ['JSON Schema', 'Confere campos e tipos da lista de produtos. O advogado do contrato.'],
    ['htmlextra', 'Relatório HTML do Newman, com cada requisição aberta. O cronista.'],
    ['Docker', 'Sobe a ServeRest limpa em localhost:3000. O palco.'],
    ['GitHub Actions', 'Roda tudo a cada push e publica esta página. O estagiário que nunca dorme.'],
  ],
  decisoes: [
    'Uma requisição é um caso de teste, com ID no nome (PN-COMP-003...). Fica fácil achar no Postman, no relatório e aqui.',
    'E-mails e nome do produto ganham o horário da rodada no final: nenhuma execução tropeça no lixo da anterior.',
    'A faxina também é teste: se a exclusão falhar, a rodada fica vermelha em vez de deixar sujeira escondida.',
    'Os números desta página vêm só da execução. Se a API cair, aparece "API indisponível", não um selo verde mentiroso.',
  ],
  cobertura: [
    ['Abrindo a loja', 'Cadastro e login do admin; produto cadastrado e conferido pelo ID.', 'Alta'],
    ['Chega o cliente', 'Cadastro e login; senha errada; cliente sem permissão de admin; carrinho sem token.', 'Alta'],
    ['Carrinho e caixa', 'Estoque antes e depois; conta do carrinho; um carrinho por vez; concluir mantém a baixa.', 'Crítica'],
    ['Arrependimento', 'Cancelar devolve o estoque inteiro; pedido acima do estoque é recusado.', 'Crítica'],
    ['Contrato e faxina', 'JSON Schema da lista de produtos; exclusões; nada sobra no banco.', 'Média'],
    ['Todas', 'Tempo de resposta abaixo do limite do ambiente (1 s), conferido em cada requisição.', 'Média'],
  ],
  limites: [
    'Não testa carga nem desempenho de verdade: o limite de 1 s é um alarme, não um benchmark.',
    'A coleção roda em ordem e de uma vez. Rodar uma requisição solta no meio da fila vai faltar variável, e isso é de propósito.',
  ],
  reproduzir: {
    intro: 'Dá pra rodar de dois jeitos: importando no Postman e clicando em Run, ou no terminal com o Newman (sem instalar Node: vai pelo Docker).',
    requisitos: ['Docker Desktop aberto', 'Git', 'Postman (opcional)'],
    comandos: [
      ['1. Subir a ServeRest', 'docker run -d --name serverest -p 3000:3000 paulogoncalvesbh/serverest:3.5.0'],
      ['2. Baixar o projeto', `git clone https://github.com/${USUARIO}/${REPO}.git; cd ${REPO}`],
      ['3. Rodar a coleção com o Newman', 'docker run --rm -v "${PWD}:/etc/newman" dannydainton/htmlextra run postman/serverest.postman_collection.json -e postman/local.postman_environment.json --env-var baseUrl=http://host.docker.internal:3000 -r cli,htmlextra --reporter-htmlextra-export saida/relatorio.html'],
      ['4. Ou no Postman', 'Import → postman/serverest.postman_collection.json e postman/local.postman_environment.json → Run collection'],
    ],
  },
};
