/**
 * Configurações centralizadas da página Confraternização na Mansão.
 * Altere datas, textos, links do Drive, cardápio ou letra apenas aqui.
 */
const CONFIG_MANSAO = {
  tituloPagina: 'Confraternização na Mansão',
  eyebrow: 'Família Reunida',
  titulo: 'Confraternização na Mansão',
  subtitulo: '25/12/2026 • 00:00 (horário de Brasília)',

  // Virada de 24/12 às 24:00:00 = 25/12/2026 às 00:00:00 (UTC-3)
  dataAlvoIso: '2026-12-25T00:00:00-03:00',

  // Textos da etiqueta do contador antes e depois da virada
  textoContagemRegressiva: 'Contagem regressiva',
  textoAcrescimo: '+ Acréscimos desde 25/12 às 00:00:00',

  mensagemFinal: 'Chegou a hora! Que seja uma incrível confraternização na Mansão!',

  // IDs dos arquivos públicos no Google Drive
  drive: {
    capaId: '13YjjdQzCMEkL5UvHr5w2uj1kmzuS7bON',
    audioId: '1kRP9fbhu9XgkA33UvyGOj3AMzZAaL4eo'
  },

  // Dados da faixa e letra exibida na tela
  musica: {
      album: 'Álbum: Na Mansão',
      faixa: 'StEli,.., SteEzer?',
      duracaoFallbackSeg: 215,
      introSegundos: 3,  // segundo em que a 1ª linha acende e começa a rolar
      outroSegundos: 6,  // margem final instrumental
          letra: [
      { type: 'line', t: 3.62, text: 'Atenção, pessoal da Mansão!' },
      { type: 'line', t: 7.76, text: 'O tio Samuel trouxe uma grande questão:' },
      { type: 'line', t: 9.05, text: 'Como é que a gente vai chamar esse casal?' },
      { type: 'section', text: 'Verso 1' },
      { type: 'line', t: 11.69, text: 'Na Mansão a festa inteira já começa a perguntar,' },
      { type: 'line', t: 16.08, text: 'Qual o nome mais bonito que nós vamos inventar?' },
      { type: 'line', t: 20.89, text: 'Olha só que dupla linda que acabou de aparecer:' },
      { type: 'line', t: 25.39, text: 'Tem a graça da Stefanie e o sorriso do Eliezer!' },
      { type: 'section', text: 'Refrão' },
      { type: 'line', t: 32.55, text: 'É StEli ou é StEzer?' },
      { type: 'line', t: 33.50, text: 'Na Mansão todo mundo quer saber!' },
      { type: 'line', t: 35.30, text: 'Elifanie ou Steliezer?' },
      { type: 'line', t: 37.57, text: 'Essa dúvida é gostosa de viver!' },
      { type: 'gap' },
      { type: 'line', t: 40.03, text: 'Faniezer ou TefEli?' },
      { type: 'line', t: 42.41, text: 'Tanto faz, a alegria mora aqui!' },
      { type: 'line', t: 44.66, text: 'Brilha o dia, dá gosto de ver:' },
      { type: 'line', t: 46.67, text: 'Que belo casal, Stefanie e Eliezer!' },
      { type: 'section', text: 'Verso 2' },
      { type: 'line', t: 49.35, text: 'Eu canto Elifanie, fica doce de escutar,' },
      { type: 'line', t: 53.56, text: 'Parece até cantiga leve pra embalar.' },
      { type: 'line', t: 57.95, text: 'Já Steliezer tem presença, chega firme no salão,' },
      { type: 'line', t: 62.72, text: 'É nome de quem segue unido em um só coração!' },
      { type: 'section', text: 'Refrão' },
      { type: 'line', t: 67.54, text: 'É StEli ou é StEzer?' },
      { type: 'line', t: 69.84, text: 'Na Mansão todo mundo quer saber!' },
      { type: 'line', t: 72.55, text: 'Elifanie ou Steliezer?' },
      { type: 'line', t: 74.45, text: 'Essa dúvida é gostosa de viver!' },
      { type: 'gap' },
      { type: 'line', t: 76.94, text: 'Faniezer ou TefEli?' },
      { type: 'line', t: 80.12, text: 'Tanto faz, a alegria mora aqui!' },
      { type: 'line', t: 81.49, text: 'Brilha o dia, dá gosto de ver:' },
      { type: 'line', t: 83.50, text: 'Que belo casal, Stefanie e Eliezer!' },
      { type: 'section', text: 'Verso 3' },
      { type: 'line', t: 86.71, text: 'E Faniezer, quem diria? Dá vontade de brincar,' },
      { type: 'line', t: 88.63, text: 'Faz a turma na Mansão bater palma e celebrar!' },
      { type: 'line', t: 91.30, text: 'E TefEli é curtinho, jeitinho de bem-querer,' },
      { type: 'line', t: 93.41, text: 'Apelido carinhoso, facinho de aprender!' },
      { type: 'section', text: 'Ponte' },
      { type: 'line', t: 95.39, text: 'Diz aí: StEli!' },
      { type: 'line', t: 97.21, text: 'Ou será StEzer?' },
      { type: 'line', t: 98.80, text: 'Elifanie, Steliezer!' },
      { type: 'line', t: 99.61, text: 'Faniezer, TefEli!' },
      { type: 'line', t: 102.59, text: 'Tio Samuel agora encerra a confusão:' },
      { type: 'line', t: 104.33, text: 'O nome mais bonito é amor em união!' },
      { type: 'section', text: 'Final' },
      { type: 'line', t: 117.92, text: 'Pouco importa a mistura que a gente escolher,' },
      { type: 'line', t: 122.27, text: 'Porque o mais importante nós queremos dizer:' },
      { type: 'line', t: 126.99, text: 'Que a vida de vocês tenha paz e luz também —' },
      { type: 'line', t: 131.94, text: 'Sejam um casal feliz, Stefanie e Eliezer,' },
      { type: 'gap' },
      { type: 'line', t: 136.07, text: 'Com a bênção do Todo Poderoso, amém!', blessing: true }
    ]
  },

  // Cardápio exibido no letreiro contínuo
  cardapioTitulo: 'Cardápio • Quem leva o quê',
  cardapio: [
    {
      nome: 'Luci e Edson',
      itens: ['1 salada de maionese', '2 banoffees', '2 sucos']
    },
    {
      nome: 'Vanusa e Elizer',
      itens: ['1 chester', '1 conchiglione recheado', '2 refrigerantes']
    },
    {
      nome: 'Natal, Nice e Natália',
      itens: ['2 frangos assados', '1 pudim', '2 refrigerantes']
    },
    {
      nome: 'Eliezer e Stefanie',
      itens: ['Escondidinho de frango', '1 escondidinho veggie', 'Arroz', '1 torta de limão', '1 refrigerante']
    },
    {
      nome: 'Roseli',
      itens: ['Vinagrete', 'Gelado de abacaxi', 'Patê de frango com barcas (a confirmar)']
    },
    {
      nome: 'Beatriz, Bruno e Samuel',
      itens: ['Frutas', 'Sucos']
    }
  ]
};
