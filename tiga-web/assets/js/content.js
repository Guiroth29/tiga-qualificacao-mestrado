/* =========================================================================
   TIGA: conteúdo bilíngue e definição da taxonomia
   Taxonomia de Integração da IA Generativa no Audiovisual Não Interativo
   Base empírica: MSL com 60 estudos primários (IEEE Xplore + ACM DL, janela de busca 2022 a 2025)
   ========================================================================= */

/* --- Textos de interface ------------------------------------------------ */
const UI = {
  brand:        { pt: 'TIGA',                                  en: 'TIGA' },
  brandFull:    { pt: 'Taxonomia de Integração da IA Generativa no Audiovisual',
                  en: 'Taxonomy for Integrating Generative AI in Audiovisual' },
  skip:         { pt: 'Ir para o conteúdo',                    en: 'Skip to content' },
  navHow:       { pt: 'Como funciona',                         en: 'How it works' },
  navGlossary:  { pt: 'Glossário',                             en: 'Glossary' },
  glossTerm:    { pt: 'Ver no glossário',                      en: 'See in the glossary' },
  navBuilt:     { pt: 'Como a TIGA foi construída?',           en: 'How was TIGA built?' },
  navAbout:     { pt: 'Sobre',                                 en: 'About' },
  paperLink:    { pt: 'Artigo publicado (DOI)',                en: 'Published paper (DOI)' },
  navContact:   { pt: 'Contato',                               en: 'Contact' },
  menuOpen:     { pt: 'Abrir menu', en: 'Open menu' },
  glossCardClose: { pt: 'Fechar explicação', en: 'Close explanation' },
  menuClose:    { pt: 'Fechar menu', en: 'Close menu' },
  navSections:  { pt: 'Seções',                                en: 'Sections' },
  langGroup:    { pt: 'Idioma',                                en: 'Language' },
  langPt:       { pt: 'Português (Brasil)',                    en: 'Portuguese (Brazil)' },
  langEn:       { pt: 'Inglês',                                en: 'English' },
  themeToggle:  { pt: 'Alternar modo claro e escuro',          en: 'Toggle light and dark mode' },
  themeDark:    { pt: 'Modo escuro',                           en: 'Dark mode' },
  themeLight:   { pt: 'Modo claro',                            en: 'Light mode' },
  expertOn:     { pt: 'Mostrar termos técnicos',               en: 'Show technical terms' },
  expertShort:  { pt: 'Técnico',                                en: 'Technical' },
  silenceLead:  { pt: 'Responda pelo que acontece hoje. “Ainda não discutimos” também é resposta: a ficha mostra o que falta conversar.', en: 'Answer for how things are today. “Not discussed yet” is also an answer: the sheet shows what is left to talk about.' },
  silenceLeadStudy: { pt: 'Responda só pelo que está escrito no artigo. “Não fala do assunto” também é resposta.', en: 'Answer only from what is written in the paper. “It does not address it” is also an answer.' },
  expertNudge:  { pt: 'Termos técnicos à mostra: cada pergunta traz o nome acadêmico, a regra de classificação e a pergunta da pesquisa (SQ) de onde ela veio. Nada disso é preciso para responder.', en: 'Technical terms shown: each question brings its academic name, the classification rule and the research question (SQ) it came from. None of it is needed to answer.' },
  expertHint:   { pt: 'Para quem é da pesquisa: mostra o nome acadêmico e a origem de cada pergunta. Não é preciso para responder.',
                  en: 'For researchers: shows the academic name and the source of each question. Not needed to answer.' },

  heroTitle:    { pt: 'Ficha técnica de uso de IA',            en: 'AI usage spec sheet' },
  heroLead:     { pt: 'Você usa IA que cria texto, imagem, som ou vídeo no seu filme, série, clipe ou peça publicitária? Responda a algumas perguntas e receba uma ficha com os pontos de atenção e o que fazer sobre cada um. Não é preciso entender de IA nem de cinema.', en: 'Do you use AI that creates text, image, sound or video in your film, series, music video or ad? Answer a few questions and get a sheet with the points that need attention and what to do about each one. You do not need to know about AI or filmmaking.' },
  heroPrivacy:  { pt: 'Não precisa de cadastro: sem conta, as respostas ficam só no seu navegador.', en: 'No sign-up needed: without an account, your answers stay in your browser only.' },
  heroPrivacyCloud: { pt: 'As fichas que você guardar ficam na sua conta.', en: 'The sheets you save are kept in your account.' },
  termHint:     { pt: 'Palavras com pontinhos embaixo, como prompt, têm explicação: clique ou toque nelas.', en: 'Words with dots underneath, like prompt, have an explanation: click or tap them.' },
  heroCta:      { pt: 'Classificar meu projeto',               en: 'Classify my project' },
  heroResume:   { pt: 'Continuar a que comecei',               en: 'Continue the one I started' },
  heroTime: { pt: 'Leva cerca de 4 minutos e serve para um projeto seu, uma ferramenta ou um artigo científico', en: 'Takes about 4 minutes and works for a project of yours, a tool or a scientific paper' },

  sampleLabel:  { pt: 'Exemplo com um estudo real', en: 'Example from a real study' },
  sampleNote:   { pt: 'De 0 a 100: quanto maior, mais cuidado o uso pede. Sua ficha terá este formato.', en: 'From 0 to 100: the higher, the more care the use calls for. Your sheet will look like this.' },
  sampleStage:  { pt: 'Etapa', en: 'Stage' },
  sampleRole:   { pt: 'Papel da IA', en: 'Role of the AI' },
  sampleOutput: { pt: 'Entrega', en: 'Delivers' },

  howTitle:     { pt: 'Como funciona',                         en: 'How it works' },
  howLead:      { pt: 'Quatro passos de perguntas de marcar e, no quinto, a ficha pronta.', en: 'Four steps of tick-box questions and, in the fifth, the finished sheet.' },
  whatIsTitle:  { pt: 'O que é uma taxonomia', en: 'What a taxonomy is' },
  whatIsBody: { pt: 'Um jeito padronizado de classificar. Como as perguntas e as opções são sempre as mesmas, dá para comparar dois projetos, dois estudos ou duas ferramentas lado a lado.', en: 'A standard way of classifying. Because the questions and the options are always the same, you can compare two projects, two studies or two tools side by side.' },

  stepOf:       { pt: 'Passo {n} de {total}',                  en: 'Step {n} of {total}' },
  back:         { pt: 'Voltar',                                en: 'Back' },
  next:         { pt: 'Continuar',                             en: 'Continue' },
  seeResult:    { pt: 'Ver resultado', en: 'See result' },
  restart:      { pt: 'Começar de novo',                       en: 'Start over' },
  edit:         { pt: 'Rever respostas',                       en: 'Review answers' },
  required:     { pt: 'Escolha uma opção para continuar.',     en: 'Pick one option to continue.' },
  optional:     { pt: 'opcional',                              en: 'optional' },
  multiHint:    { pt: 'Pode marcar mais de uma.',              en: 'You can pick more than one.' },
  sqLabel:      { pt: 'Origem',                                en: 'Source' },
  formalLabel:  { pt: 'Termo na taxonomia',                    en: 'Term in the taxonomy' },
  progress:     { pt: 'Progresso do formulário',               en: 'Form progress' },

  projectName:  { pt: 'Nome do projeto, do estudo ou da ferramenta', en: 'Project, study or tool name' },
  projectNameMine:  { pt: 'Nome do projeto ou da ferramenta',  en: 'Project or tool name' },
  projectNameStudy: { pt: 'Título do estudo',                  en: 'Study title' },
  projectPh:    { pt: 'Ex.: curta “Maré Alta”, campanha de verão',
                  en: 'e.g. “High Tide” short film, summer campaign' },
  projectPhStudy: { pt: 'Ex.: MagicVFX',                       en: 'e.g. MagicVFX' },
  otherPh:      { pt: 'Ex.: Adobe Firefly, ElevenLabs, Suno',  en: 'e.g. Adobe Firefly, ElevenLabs, Suno' },

  resultEyebrow:{ pt: 'Sua ficha',                   en: 'Your sheet' },
  resultEyebrowStudy: { pt: 'Ficha do estudo', en: 'Study sheet' },
  resultTitle:  { pt: 'Perfil do uso de IA', en: 'AI usage profile' },
  costOf:       { pt: 'de 100',                                en: 'out of 100' },
  scaleTitle:   { pt: 'Como ler os três números', en: 'How to read the three numbers' },
  scaleBody: { pt: 'Cada número vai de 0 a 100 e mede uma coisa: quanto a máquina decide, quanto a tecnologia dá trabalho e quanto o uso mexe com as pessoas. Número alto pede mais cuidado, mas não quer dizer trabalho ruim nem problema: os problemas estão na lista acima.', en: 'Each number goes from 0 to 100 and measures one thing: how much the machine decides, how much work the technology takes and how much the use affects people. A high number calls for more care, but it does not mean poor work or a problem: the problems are in the list above.' },
  scaleLow: { pt: '0 a 33: pouco', en: '0 to 33: little' },
  scaleMid: { pt: '34 a 66: médio', en: '34 to 66: medium' },
  scaleHigh: { pt: '67 a 100: muito', en: '67 to 100: a lot' },
  gaugeAutonomy:{ pt: 'Autonomia da máquina',                  en: 'Machine autonomy' },
  gaugeTech:    { pt: 'Complexidade da tecnologia',            en: 'Technology complexity' },
  gaugeTechFormal:   { pt: 'Exigência técnica', en: 'Technical demand' },
  gaugeSocial:  { pt: 'Impacto nas pessoas',                   en: 'Impact on people' },
  gaugeSocialFormal: { pt: 'Custo sociotécnico', en: 'Sociotechnical cost' },
  gaugeAutoHelp:{ pt: 'Quanto da decisão criativa ficou com a ferramenta. Vem de uma resposta: quem dá a palavra final.',
                  en: 'How much of the creative decision went to the tool. It comes from one answer: who has the final say.' },
  gaugeTechHelp:{ pt: 'Quanto a tecnologia dá trabalho. É a média de quatro respostas: tecnologia, o que ela entrega, quem faz o trabalho pesado e o maior problema.', en: 'How demanding the technology is. It is the average of four answers: technology, what it delivers, who does the heavy work and the biggest problem.' },
  gaugeSocHelp: { pt: 'Quanto o uso mexe com as pessoas. Não é dinheiro. É a média de cinco respostas: autoria, estereótipos, trabalho, repetir o resultado e aviso ao público.', en: 'How much the use affects people. It is not money. It is the average of five answers: authorship, stereotypes, work, repeating the result and telling the audience.' },
  autonomySay0: { pt: 'A máquina só ajuda', en: 'The machine only helps' },
  autonomySay1: { pt: 'A máquina cria junto', en: 'The machine creates alongside' },
  autonomySay2: { pt: 'A máquina decide quase tudo', en: 'The machine decides almost everything' },
  techSay0: { pt: 'Dá pouco trabalho', en: 'Takes little work' },
  techSay1: { pt: 'Dá algum trabalho', en: 'Takes some work' },
  techSay2: { pt: 'Dá muito trabalho', en: 'Takes a lot of work' },
  socialSay0: { pt: 'Afeta pouco as pessoas', en: 'Affects people a little' },
  socialSay1: { pt: 'Afeta as pessoas em alguns pontos', en: 'Affects people in some ways' },
  socialSay2: { pt: 'Afeta muito as pessoas', en: 'Affects people a lot' },

  verdictTitle: { pt: 'Explicação de cada tema', en: 'Each topic explained' },
  routeNow:     { pt: 'Faça agora',                            en: 'Do now' },
  routeNowStudy: { pt: 'Comece por aqui', en: 'Start here' },
  routeCheck:   { pt: 'Antes de entregar',                     en: 'Before delivering' },
  routeElse:    { pt: 'Se não resolver',                       en: 'If it does not work' },
  actionLabel:  { pt: 'O que fazer',                           en: 'What to do' },
  actionLabelStudy: { pt: 'Para quem for usar a ferramenta', en: 'If you use the tool' },
  actionAbove: { pt: 'Os passos para este tema estão no começo da ficha, em “O que fazer agora”.', en: 'The steps for this topic are at the start of the sheet, under “What to do now”.' },
  actionAboveStudy: { pt: 'Os passos para este tema estão no começo da ficha, em “Cuidados para usar a ferramenta do estudo”.', en: 'The steps for this topic are at the start of the sheet, under “Precautions for using the study’s tool”.' },
  recTitle:     { pt: 'Recomendações para o seu caso',        en: 'Recommendations for your case' },
  recTitleStudy: { pt: 'O que mais chama a atenção neste estudo', en: 'What else stands out in this study' },
  recEmpty:     { pt: 'Nada a acrescentar: siga o que está em cada tema acima.', en: 'Nothing to add: follow what is in each topic above.' },
  mapTitle:     { pt: 'Quem decide e quanto cuidado pede', en: 'Who decides and how much care it calls for' },
  mapCases:     { pt: 'Estudos de exemplo',                     en: 'Example studies' },
  mapYou:       { pt: 'Esta ficha', en: 'This sheet' },
  mapAxisX:     { pt: 'Autonomia da máquina',                  en: 'Machine autonomy' },
  mapAxisY:     { pt: 'Impacto nas pessoas',                   en: 'Impact on people' },
  mapLow:       { pt: 'baixo',                                 en: 'low' },
  mapHigh:      { pt: 'alto',                                  en: 'high' },
  mapLead:      { pt: 'Cada ponto é uma ficha. Mais à direita, a máquina decide mais. Mais acima, o uso pede mais cuidado.', en: 'Each dot is a sheet. Further right, the machine decides more. Higher up, the use calls for more care.' },
  barsLead:     { pt: 'De 0 a 100. Quanto mais alta a barra, mais cuidado ou trabalho.', en: 'From 0 to 100. The taller the bar, the more care or work.' },
  verdictLead: { pt: 'Do mais grave ao mais tranquilo. Crítico: resolva antes de entregar. Atenção: há algo a combinar ou anotar. Tranquilo: siga assim.', en: 'From the most serious to the clearest. Critical: settle it before delivering. Attention: there is something to agree or write down. Clear: carry on.' },
  verdictLeadStudy: { pt: 'Do mais grave ao mais tranquilo. Primeiro, o que o estudo diz. Depois, o que fazer se você for usar a ferramenta dele em uma produção.', en: 'From the most serious to the clearest. First, what the study says. Then, what to do if you use its tool in a production.' },
  actionsHelp:  { pt: '“Guardar” deixa a ficha em Minhas fichas, só neste navegador: sem conta, nada é enviado. CSV e Excel são tabelas; para mostrar a alguém, prefira o PDF.', en: '“Save” keeps the sheet under My sheets, only in this browser: without an account, nothing is sent. CSV and Excel are tables; to show it to someone, prefer the PDF.' },
  actionsHelpCloud: { pt: '“Guardar” deixa a ficha em Minhas fichas, na sua conta. CSV e Excel são tabelas; para mostrar a alguém, prefira o PDF.', en: '“Save” keeps the sheet under My sheets, in your account. CSV and Excel are tables; to show it to someone, prefer the PDF.' },
  compareTitle: { pt: 'Comparação com estudos reais',          en: 'Comparison with real studies' },
  compareLead: { pt: 'Estes estudos científicos passaram pelas mesmas perguntas. Use-os como régua para saber se os números desta ficha são altos ou baixos.', en: 'These scientific studies went through the same questions. Use them as a yardstick to see whether the numbers on this sheet are high or low.' },
  sheetTitle:   { pt: 'Ficha técnica completa',                en: 'Full spec sheet' },
  sheetLead: { pt: 'As respostas com o nome acadêmico de cada campo, para usar em um trabalho ou comparar com outras fichas. Em cinza, a opção marcada.', en: 'The answers with the academic name of each field, to use in a paper or compare with other sheets. In grey, the option ticked.' },
  copySheet:    { pt: 'Copiar como texto',                          en: 'Copy as text' },
  copied:       { pt: 'Ficha copiada',                         en: 'Sheet copied' },
  copyFail:     { pt: 'Não foi possível copiar. Selecione o texto da ficha e copie manualmente.',
                  en: 'Could not copy. Select the sheet text and copy it manually.' },
  printSheet:   { pt: 'Imprimir ou salvar em PDF',             en: 'Print or save as PDF' },
  notAnswered:  { pt: 'não respondido',                        en: 'not answered' },
  silenceTitle: { pt: 'Assuntos ainda não conversados',        en: 'Topics not discussed yet' },
  silenceTitleStudy: { pt: 'Assuntos que o estudo não trata', en: 'Topics the study does not address' },
  silenceTitleFormal: { pt: 'Índice de silêncio', en: 'Silence index' },
  todoTitle:    { pt: 'O que fazer agora',                     en: 'What to do now' },
  todoTitleStudy: { pt: 'Cuidados para usar a ferramenta do estudo', en: 'Precautions for using the study’s tool' },
  todoHint:     { pt: 'Marque o que já fez. A marca fica guardada neste navegador.', en: 'Tick what you have done. The mark is kept in this browser.' },
  todoHintStudy: { pt: 'Conselhos para quem quiser usar esta ferramenta em uma produção. Não são uma crítica ao estudo.', en: 'Advice for anyone who wants to use this tool in a production. It is not a criticism of the study.' },
  teamCopy:     { pt: 'Copiar para mandar à equipe', en: 'Copy to send to the team' },
  teamCopyStudy: { pt: 'Copiar este resumo', en: 'Copy this summary' },
  teamCopied:   { pt: 'Copiado. Agora é só colar.', en: 'Copied. Now just paste it.' },
  teamDone:     { pt: 'feito', en: 'done' },
  teamUnnamed:  { pt: 'meu projeto', en: 'my project' },
  teamUnnamedStudy: { pt: 'estudo sem título', en: 'untitled study' },
  sampleResult: { pt: 'Resultado', en: 'Result' },
  todoNone:     { pt: 'Nenhum ponto pede ação agora. Guarde a ficha e refaça se algo mudar no uso.', en: 'Nothing calls for action now. Keep the sheet and redo it if the use changes.' },
  todoNoneStudy: { pt: 'Nenhum ponto do estudo pede cuidado especial antes de usar a ferramenta.', en: 'Nothing in the study calls for special care before using the tool.' },
  todoMoreOne: { pt: 'Estes são os 3 pontos mais urgentes. Há mais 1 tema para resolver: {list}.', en: 'These are the 3 most urgent points. There is 1 more topic to settle: {list}.' },
  todoMoreMany: { pt: 'Estes são os 3 pontos mais urgentes. Há mais {n} temas para resolver: {list}.', en: 'These are the 3 most urgent points. There are {n} more topics to settle: {list}.' },
  todoMoreGo: { pt: 'Ver todos os problemas', en: 'See all the problems' },
  detailsOpen: { pt: 'Ver detalhes: todos os problemas, os três números e a ficha completa', en: 'See details: all the problems, the three numbers and the full sheet' },
  familyAuto:   { pt: 'Sugerimos esta resposta pela ferramenta que você marcou. Pode trocar.', en: 'We suggested this answer from the tool you ticked. You can change it.' },

  glossSearch:  { pt: 'Buscar um termo',                       en: 'Search for a term' },
  glossNone:    { pt: 'Nenhum termo encontrado.',              en: 'No term found.' },
  glossClose:   { pt: 'Fechar o glossário',                    en: 'Close the glossary' },
  builtNav:     { pt: 'Nesta página',                          en: 'On this page' },
  builtOf:      { pt: '{n} de {total} estudos',                en: '{n} of {total} studies' },
  aboutTitle:   { pt: 'Sobre esta ferramenta',                 en: 'About this tool' },
  levelOk:      { pt: 'Tranquilo',                             en: 'Clear' },
  levelWarn:    { pt: 'Atenção',                               en: 'Attention' },
  levelAlert:   { pt: 'Crítico',                               en: 'Critical' },
  badgeLow: { pt: 'Pede poucos cuidados', en: 'Calls for little care' },
  badgeMid: { pt: 'Pede alguns cuidados', en: 'Calls for some care' },
  badgeHigh: { pt: 'Pede muitos cuidados', en: 'Calls for a lot of care' },
  badgeLowFormal: { pt: 'Adoção de baixo custo', en: 'Low-cost adoption' },
  badgeMidFormal: { pt: 'Adoção com cuidados', en: 'Adoption with safeguards' },
  badgeHighFormal: { pt: 'Adoção sensível', en: 'Sensitive adoption' },
  badgeLowD: { pt: 'As pessoas seguem decidindo e há pouco a resolver.', en: 'People keep deciding and there is little to settle.' },
  badgeMidD:    { pt: 'Dá para usar, mas há pontos para anotar, combinar com a equipe ou avisar ao público antes de ampliar o uso.',
                  en: 'You can use it, but some points need to be written down, agreed with the team or told to the audience before expanding the use.' },
  badgeHighD: { pt: 'A máquina decide quase tudo ou há temas delicados sem solução. Comece pelo que está em “O que fazer agora”, antes de usar em um trabalho de verdade.', en: 'The machine decides almost everything or delicate topics are unsolved. Start with what is under “What to do now”, before using it on real work.' },
  badgeLowDStudy: { pt: 'Uma pessoa segue decidindo e há pouco a resolver antes de usar a ferramenta do estudo.', en: 'A person keeps deciding and there is little to settle before using the study’s tool.' },
  badgeMidDStudy: { pt: 'Dá para usar a ferramenta do estudo, mas há pontos a resolver antes de levá-la para uma produção.', en: 'The study’s tool can be used, but some points need settling before taking it into a production.' },
  badgeHighDStudy: { pt: 'A máquina decide quase tudo ou há temas delicados sem solução. Veja os cuidados abaixo antes de levar a ferramenta do estudo para uma produção.', en: 'The machine decides almost everything or delicate topics are unsolved. See the precautions below before taking the study’s tool into a production.' },

  badgeHow: { pt: 'O resultado no topo da ficha (pede poucos, alguns ou muitos cuidados) sai de dois destes números: autonomia da máquina e impacto nas pessoas.', en: 'The result at the top of the sheet (calls for little, some or a lot of care) comes from two of these numbers: machine autonomy and impact on people.' },

  dimOp:        { pt: 'Dimensão operacional',                  en: 'Operational dimension' },
  dimTe:        { pt: 'Dimensão técnica',                      en: 'Technical dimension' },
  dimRi:        { pt: 'Dimensão de risco e ética',             en: 'Risk and ethics dimension' },
  silenceHelp:  { pt: 'Isso não quer dizer risco baixo: quer dizer que ainda falta conversar.',
                  en: 'That does not mean low risk: it means there is still a conversation to have.' },
  silenceHelpStudy: { pt: 'Isso não quer dizer risco baixo: quer dizer que falta informação.', en: 'That does not mean low risk: it means information is missing.' },
  silenceNone:  { pt: 'Nenhum tema de risco ficou sem resposta: autoria, estereótipos, trabalho e aviso ao público.', en: 'No risk topic was left without an answer: authorship, stereotypes, work and telling the audience.' },
  silenceNoneStudy: { pt: 'O estudo trata dos quatro temas de risco: autoria, estereótipos, trabalho e aviso ao público.', en: 'The study addresses all four risk topics: authorship, stereotypes, work and telling the audience.' },
  silenceOf:    { pt: 'Temas de risco que ninguém tratou ({n} de {total}): {list}.', en: 'Risk topics nobody has addressed ({n} of {total}): {list}.' },
  silenceOfStudy: { pt: 'Temas de risco que ficaram de fora ({n} de {total}): {list}.', en: 'Risk topics left out ({n} of {total}): {list}.' },
  footerNote:   { pt: 'Versão preliminar, para uso em pesquisa e em produção.', en: 'Preliminary version, for research and production use.' },
  footerAuthor: { pt: 'Pesquisador: Guilherme de Queiroz Lima Roth', en: 'Researcher: Guilherme de Queiroz Lima Roth' },
  footerCredit: { pt: 'Pesquisa de mestrado · PPGInf / UFPR',  en: 'Master’s research · PPGInf / UFPR' },
  projectOptional:{ pt: 'opcional, aparece na ficha',          en: 'optional, shown on the sheet' },
  openCase:     { pt: 'Abrir esta ficha',                      en: 'Open this sheet' },
  formTitle:    { pt: 'Classificar projeto',                   en: 'Classify a project' },
  formTitleStudy: { pt: 'Classificar estudo',                  en: 'Classify a study' },
  otherLabel:   { pt: 'Outro modelo ou ferramenta que cria o material', en: 'Another model or tool that creates the material' },
  mainLabel: { pt: 'Problema principal: escolha um', en: 'Main problem: pick one' },
  secondLabel:  { pt: 'Problema secundário (opcional)',        en: 'Secondary problem (optional)' },
  noSecond:     { pt: 'Nenhum',                                en: 'None' },
  yes:          { pt: 'Sim',                                    en: 'Yes' },
  no:           { pt: 'Não',                                    en: 'No' },
  whoYou:          { pt: 'Responda sobre VOCÊ e sua equipe',       en: 'Answer about YOU and your team' },
  whoTool:         { pt: 'Responda sobre a FERRAMENTA de IA',      en: 'Answer about the AI TOOL' },
  whoStudy:        { pt: 'Responda só pelo que o ARTIGO diz',      en: 'Answer only from what the PAPER says' },
  subjectQ:        { pt: 'O que você está classificando?',         en: 'What are you classifying?' },
  subjectProject:  { pt: 'Um projeto meu',                         en: 'A project of mine' },
  subjectProjectD: { pt: 'Filme, série, clipe, publicidade ou animação, ou uma ferramenta de IA que você usa neles.', en: 'Film, series, music video, ad or animation, or an AI tool you use in them.' },
  subjectStudy:    { pt: 'Um estudo (artigo)',                     en: 'A study (paper)' },
  subjectStudyD:   { pt: 'Um texto científico sobre IA no audiovisual. Tenha o artigo à mão e responda só pelo que ele diz.', en: 'A scientific text about AI in audiovisual work. Keep the paper at hand and answer only from what it says.' },
  csvSheet:     { pt: 'Baixar em CSV',                         en: 'Download as CSV' },
  xlsxSheet:    { pt: 'Baixar em Excel',                       en: 'Download as Excel' },
  getOne:       { pt: 'Baixar',                                en: 'Download' },
  getAll:       { pt: 'Baixar todas',                          en: 'Download all' },
  colCreated:   { pt: 'Criada em',                             en: 'Created on' },
  colChanged:   { pt: 'Alterada em',                           en: 'Changed on' },
  componentsLabel: { pt: 'Outros componentes', en: 'Other components' },
  componentsField: { pt: 'Outros componentes: programas que ajudam, mas não criam o material', en: 'Other components: programs that help but do not create the material' },
  componentsPh: { pt: 'Ex.: Blender, ControlNet, CLIP',        en: 'e.g. Blender, ControlNet, CLIP' },
  restartConfirm:{ pt: 'Apagar as respostas e começar de novo?', en: 'Clear the answers and start over?' },
  newConfirm:   { pt: 'Você tem respostas que ainda não guardou. Começar uma nova classificação apaga essas respostas.', en: 'You have answers you have not saved yet. Starting a new classification deletes them.' },
  adoptConfirm: { pt: 'Isto substitui as respostas que você tinha em andamento. Continuar?', en: 'This replaces the answers you had in progress. Continue?' },
  histFail:     { pt: 'O navegador não permitiu guardar a ficha.', en: 'The browser did not allow saving the sheet.' },

  navHistory:   { pt: 'Minhas fichas',                         en: 'My sheets' },
  histTitle:    { pt: 'Minhas fichas', en: 'My sheets' },
  histLead:     { pt: 'Ficam guardadas só neste navegador. Se você limpar os dados do site ou trocar de computador, a lista não vai junto: baixe uma cópia para garantir. Os números vão de 0 a 100, e quanto maior, mais cuidado o uso pede.', en: 'They are kept only in this browser. If you clear the site’s data or change computers, the list does not come along, so download a copy to be safe. Numbers go from 0 to 100, and the higher, the more care the use calls for.' },
  histLeadCloud: { pt: 'Ficam guardadas na sua conta e aparecem em qualquer aparelho em que você entrar. Os números vão de 0 a 100, e quanto maior, mais cuidado o uso pede.', en: 'They are kept in your account and show up on any device you sign in to. Numbers go from 0 to 100, and the higher, the more care the use calls for.' },
  histEmpty:    { pt: 'Nenhuma ficha guardada ainda. No fim da classificação, use “Guardar neste navegador”.', en: 'No sheet saved yet. When you finish classifying, use “Save in this browser”.' },
  histSave:     { pt: 'Guardar neste navegador', en: 'Save in this browser' },
  histUpdate:   { pt: 'Salvar alterações',                     en: 'Save changes' },
  histSaveNew:  { pt: 'Salvar como nova',                      en: 'Save as new' },
  histReview:   { pt: 'Rever respostas',                       en: 'Review answers' },
  reviewTitle:  { pt: 'Respostas',                             en: 'Answers' },
  histEdit:     { pt: 'Editar respostas',                      en: 'Edit answers' },
  editing:      { pt: 'Você está editando uma ficha guardada. As mudanças só valem depois de salvar.', en: 'You are editing a saved sheet. Changes only count once you save them.' },
  histSaved:    { pt: 'Ficha guardada',                        en: 'Sheet saved' },
  histOpen:     { pt: 'Abrir',                                 en: 'Open' },
  histDelete:   { pt: 'Apagar',                                en: 'Delete' },
  histUntitled: { pt: 'Projeto sem nome',                      en: 'Untitled project' },
  histCreated:  { pt: 'Criada em {d}',                         en: 'Created on {d}' },
  histChanged:  { pt: 'alterada em {d}',                       en: 'changed on {d}' },
  histRename:   { pt: 'Renomear',                              en: 'Rename' },
  histName:     { pt: 'Nome da ficha',                         en: 'Sheet name' },
  save:         { pt: 'Salvar',                                en: 'Save' },
  sortBy:       { pt: 'Ordenar por',                           en: 'Sort by' },
  sortNewest:   { pt: 'Data de criação: mais recentes',        en: 'Creation date: newest first' },
  sortOldest:   { pt: 'Data de criação: mais antigas',         en: 'Creation date: oldest first' },
  sortAZ:       { pt: 'Nome: A a Z',                           en: 'Name: A to Z' },
  sortZA:       { pt: 'Nome: Z a A',                           en: 'Name: Z to A' },
  histDeleteQ:  { pt: 'Apagar a ficha “{name}”? Não dá para desfazer.', en: 'Delete the sheet “{name}”? This cannot be undone.' },
  cancel:       { pt: 'Cancelar',                              en: 'Cancel' },
  close:        { pt: 'Fechar',                                en: 'Close' },

  signInShort:  { pt: 'Entrar', en: 'Sign in' },
  signIn:       { pt: 'Entrar com o Google', en: 'Sign in with Google' },
  signInGo:     { pt: 'Continuar com o Google', en: 'Continue with Google' },
  signInNote:   { pt: 'Entrar é opcional e serve para guardar as fichas na sua conta. Guardamos seu e-mail, nome, perfil e fichas. Não é coleta de dados da pesquisa.', en: 'Signing in is optional and lets you keep your sheets in your account. We store your e-mail, name, profile and sheets. This is not research data collection.' },
  signInHint:   { pt: 'Quer ver estas fichas em outro aparelho? Entre com o Google e elas passam a ser guardadas na sua conta.', en: 'Want to see your sheets on another device? Sign in with Google and they are kept in your account.' },
  signInFail:   { pt: 'Não foi possível entrar. Confira a conexão e tente de novo.', en: 'Could not sign in. Check your connection and try again.' },
  account:      { pt: 'Minha conta', en: 'My account' },
  signOut:      { pt: 'Sair', en: 'Sign out' },
  signOutQ:     { pt: 'Sair da conta? As fichas dela continuam guardadas, e a lista volta a mostrar as deste navegador.', en: 'Sign out? Your account sheets stay saved, and the list goes back to the ones in this browser.' },
  signOutPending: { pt: 'Há {n} ficha(s) que ainda não chegou(aram) à conta. Se sair agora, ela(s) passa(m) para a lista deste navegador.', en: '{n} sheet(s) have not reached your account yet. If you sign out now, they move to the list in this browser.' },
  sessionEnded: { pt: 'Sua sessão terminou. Entre de novo para ver as fichas da conta. O que não tinha sido enviado está na lista deste navegador.', en: 'Your session ended. Sign in again to see your account sheets. Anything not yet sent is in the list in this browser.' },
  copyQ:        { pt: 'Há {n} ficha(s) guardada(s) neste navegador. Copiar para a sua conta? As daqui continuam onde estão.', en: 'There are {n} sheet(s) saved in this browser. Copy them to your account? The ones here stay where they are.' },
  copyYes:      { pt: 'Copiar para a conta', en: 'Copy to account' },
  copyNo:       { pt: 'Agora não', en: 'Not now' },
  copyDone:     { pt: 'Fichas copiadas para a sua conta.', en: 'Sheets copied to your account.' },
  copyError:    { pt: 'Não foi possível copiar agora. As fichas continuam neste navegador.', en: 'Could not copy right now. Your sheets are still in this browser.' },
  cloudPending: { pt: 'Sem contato com o servidor. A ficha ficou guardada neste aparelho e será enviada para a conta quando a conexão voltar.', en: 'Could not reach the server. The sheet is kept on this device and will be sent to your account when the connection returns.' },
  cloudWaiting: { pt: '{n} ficha(s) ainda não enviada(s) para a conta.', en: '{n} sheet(s) not yet sent to your account.' },
  cloudLoading: { pt: 'Carregando as fichas da conta…', en: 'Loading your account sheets…' },
  cloudLoadFail: { pt: 'Não foi possível carregar as fichas da conta. Confira a conexão: nada foi apagado.', en: 'Could not load your account sheets. Check your connection: nothing was deleted.' },
  retry:        { pt: 'Tentar de novo', en: 'Try again' },
  unsent:       { pt: 'Ainda não enviada', en: 'Not sent yet' },
  privacyLink:  { pt: 'Aviso de privacidade', en: 'Privacy notice' },
  histDeleteFail: { pt: 'O navegador não permitiu apagar a ficha.', en: 'The browser did not allow deleting the sheet.' },
  histDeleteFailCloud: { pt: 'Não foi possível apagar a ficha da conta. Confira a conexão e tente de novo.', en: 'Could not delete the sheet from your account. Check your connection and try again.' },
  histFailCloud: { pt: 'Não foi possível guardar a ficha. As respostas continuam na tela: baixe uma cópia ou tente de novo.', en: 'Could not save the sheet. Your answers are still on screen: download a copy or try again.' },
  histSaveCloud: { pt: 'Guardar na minha conta', en: 'Save to my account' },
  histEmptyCloud: { pt: 'Nenhuma ficha na conta ainda. No fim da classificação, use “Guardar na minha conta”.', en: 'No sheet in your account yet. When you finish classifying, use “Save to my account”.' },

  profLead:     { pt: 'Seu perfil e o que está guardado na conta. Nome, função e instituição são opcionais.', en: 'Your profile and what your account holds. Name, role and institution are optional.' },
  profEmail:    { pt: 'Conta Google', en: 'Google account' },
  profName:     { pt: 'Nome', en: 'Name' },
  profRole:     { pt: 'Função', en: 'Role' },
  profInstitution: { pt: 'Instituição ou empresa', en: 'Institution or company' },
  profLoading:  { pt: 'Carregando o perfil…', en: 'Loading your profile…' },
  profLoadFail: { pt: 'Não foi possível carregar o perfil. Confira a conexão.', en: 'Could not load your profile. Check your connection.' },
  profSaving:   { pt: 'Salvando…', en: 'Saving…' },
  profSaved:    { pt: 'Perfil salvo.', en: 'Profile saved.' },
  profFail:     { pt: 'Não foi possível salvar o perfil. O que você digitou continua na tela: tente de novo.', en: 'Could not save your profile. What you typed is still on screen: try again.' },
  copyLocal:    { pt: 'Copiar para a conta as fichas deste navegador ({n})', en: 'Copy this browser’s sheets to the account ({n})' },
  dangerTitle:  { pt: 'Apagar dados', en: 'Delete data' },
  dangerBody:   { pt: 'Não dá para desfazer. As fichas guardadas neste navegador, fora da conta, não são tocadas.', en: 'This cannot be undone. Sheets saved in this browser, outside the account, are not touched.' },
  delSheets:    { pt: 'Apagar todas as minhas fichas', en: 'Delete all my sheets' },
  delSheetsQ:   { pt: 'Apagar todas as fichas da sua conta? Não dá para desfazer.', en: 'Delete every sheet in your account? This cannot be undone.' },
  delSheetsDone: { pt: 'As fichas da conta foram apagadas.', en: 'Your account sheets were deleted.' },
  delAccount:   { pt: 'Apagar minha conta', en: 'Delete my account' },
  delAccountQ:  { pt: 'Apagar a conta, o perfil e todas as fichas dela? Não dá para desfazer.', en: 'Delete your account, profile and all its sheets? This cannot be undone.' },
  delAccountDone: { pt: 'Sua conta e os dados dela foram apagados.', en: 'Your account and its data were deleted.' },
  delFail:      { pt: 'Não foi possível apagar agora. Confira a conexão e tente de novo.', en: 'Could not delete right now. Check your connection and try again.' },

  topicsTitle:  { pt: 'Onde estão os problemas',                 en: 'Where the problems are' },
  topicsLead:   { pt: '“O que fazer agora” traz só os mais urgentes. Aqui estão todos, do mais grave ao mais tranquilo. A explicação de cada um vem mais abaixo.', en: '“What to do now” shows only the most urgent ones. Here are all of them, from the most serious to the clearest. Each one is explained further down.' },
  topicsLeadStudy: { pt: 'O que o estudo diz sobre cada tema, do mais grave ao mais tranquilo. No começo da ficha estão só os mais urgentes. A explicação de cada um vem mais abaixo.', en: 'What the study says about each topic, from the most serious to the clearest. The start of the sheet shows only the most urgent ones. Each one is explained further down.' },
  barsTitle:    { pt: 'Os três números, lado a lado', en: 'The three numbers, side by side' },
  pipeTitle:    { pt: 'Em que etapas a IA é usada',           en: 'In which stages AI is used' },
  pipeOn:       { pt: 'Usa IA',                                en: 'Uses AI' },
  pipeOff:      { pt: 'Não usa',                                  en: 'Does not' },
  calcTitle: { pt: 'Ver a conta: como as respostas viraram estes três números', en: 'See the sums: how the answers became these three numbers' },
  calcLead: { pt: 'Cada resposta vale pontos, de 0 a 100, e cada número é a média dos pontos das respostas dele. Quando há mais de uma opção marcada, vale a média delas. Isto é só a conta: os problemas estão na lista “Onde estão os problemas”.', en: 'Each answer is worth points, from 0 to 100, and each number is the average of its answers’ points. When more than one option is ticked, their average counts. This is only the arithmetic: the problems are in the list “Where the problems are”.' },
  calcAnswer: { pt: 'Resposta', en: 'Answer' },
  calcPoints:   { pt: 'Pontos',                                en: 'Points' },
  calcMean:     { pt: 'Média das {n} respostas',               en: 'Average of the {n} answers' },
  calcOne:      { pt: 'Resultado (uma resposta só)',           en: 'Result (a single answer)' },
};

/* --- Passos do protocolo (espelham a rubrica da taxonomia) ------------- */
const STEPS = [
  { n: 1, label: { pt: 'Momento',    en: 'Stage' } },
  { n: 2, label: { pt: 'Decisão',    en: 'Decision' } },
  { n: 3, label: { pt: 'Ferramenta', en: 'Tool' } },
  { n: 4, label: { pt: 'Efeitos',    en: 'Effects' } },
  { n: 5, label: { pt: 'Ficha',      en: 'Sheet' } }
];

const HOW_STEPS = [
  {
    n: '1', icon: 'clapper',
    title: { pt: 'Onde a IA entra', en: 'Where AI comes in' },
    body:  { pt: 'Você marca as etapas da produção em que a ferramenta é usada.',
             en: 'You tick the production stages where the tool is used.' }
  },
  {
    n: '2', icon: 'steering',
    title: { pt: 'Quem decide', en: 'Who decides' },
    body:  { pt: 'Você diz se a ferramenta só ajuda, cria junto ou decide sozinha. É o que mais muda o resultado.',
             en: 'You say whether the tool only helps, creates with you or decides alone. It changes the result the most.' }
  },
  {
    n: '3', icon: 'chip',
    title: { pt: 'O que a ferramenta exige', en: 'What the tool demands' },
    body:  { pt: 'Que tecnologia ela usa, o que ela entrega, quem faz o trabalho pesado e o que mais atrapalha.',
             en: 'Which technology it uses, what it delivers, who does the heavy work and what gets in the way the most.' }
  },
  {
    n: '4', icon: 'balance',
    title: { pt: 'Quem isso afeta', en: 'Who it affects' },
    body:  { pt: 'Autoria, estereótipos, trabalho da equipe, chance de repetir o processo e aviso ao público.',
             en: 'Authorship, stereotypes, the team’s work, the chance to repeat the process and telling the audience.' }
  },
  {
    n: '5', icon: 'doc',
    title: { pt: 'Ler a ficha', en: 'Read the sheet' },
    body:  { pt: 'Três números, os temas que pedem cuidado e o que fazer sobre cada um.',
             en: 'Three scores, the topics that call for care and what to do about each one.' }
  }
];

/* --- Aviso de privacidade (LGPD) --------------------------------------- */
const PRIVACY = {
  lead: {
    pt: 'A conta é opcional. Sem ela, nada do que você responde sai do seu navegador. Este aviso não trata de coleta de dados da pesquisa: entrar na ferramenta não faz de você participante do estudo, e as suas fichas não são usadas como dados dele.',
    en: 'The account is optional. Without it, nothing you answer leaves your browser. This notice is not about research data collection: signing in does not make you a study participant, and your sheets are not used as study data.'
  },
  blocks: [
    { title: { pt: 'O que guardamos', en: 'What we store' },
      body: { pt: 'Só quando você entra com o Google: seu e-mail, seu nome e o endereço da foto da conta Google (a foto é carregada do Google e aparece só para você, no botão da conta); o perfil que você preencher (nome, função e instituição); e as fichas que você guardar, com o que escreveu nelas. Não recebemos a sua senha. Evite escrever nas fichas dados pessoais de outras pessoas.',
              en: 'Only when you sign in with Google: your e-mail, your name and the address of your Google account photo (the photo is loaded from Google and shown only to you, on the account button); the profile you fill in (name, role and institution); and the sheets you save, with what you wrote in them. We never receive your password. Avoid writing other people’s personal data in your sheets.' } },
    { title: { pt: 'Para quê', en: 'What for' },
      body: { pt: 'Para identificar a sua conta e mostrar as suas fichas em qualquer aparelho. Não há publicidade, venda nem compartilhamento para outros fins.',
              en: 'To identify your account and show your sheets on any device. There is no advertising, sale or sharing for other purposes.' } },
    { title: { pt: 'Onde fica', en: 'Where it is kept' },
      body: { pt: 'Em um banco de dados do Supabase, na região de São Paulo. O login é feito pelo Google. A página é servida pelo GitHub Pages e as fontes vêm do Google Fonts, que registram dados técnicos do acesso, como o endereço IP. No seu navegador fica a sessão aberta, que some quando você sai. Sem conexão, uma ficha ainda não enviada também espera ali.',
              en: 'In a Supabase database, in the São Paulo region. Sign-in is handled by Google. The page is served by GitHub Pages and the fonts come from Google Fonts, which log technical access data such as your IP address. Your browser keeps the open session, removed when you sign out. When offline, a sheet not yet sent also waits there.' } },
    { title: { pt: 'Quem vê', en: 'Who can see it' },
      body: { pt: 'Na ferramenta, cada pessoa só vê os próprios dados. O pesquisador responsável administra o banco e tem acesso técnico a ele, para manter o serviço. O Supabase hospeda os dados em nosso nome.',
              en: 'Within the tool, each person only sees their own data. The researcher in charge administers the database and has technical access to it, to keep the service running. Supabase hosts the data on our behalf.' } },
    { title: { pt: 'Como apagar', en: 'How to delete' },
      body: { pt: 'Em “Minha conta” você apaga todas as fichas ou a conta inteira, na hora. Os dados ficam guardados até você apagar. Para pedir acesso, correção ou exclusão, ou tirar dúvidas, escreva para guilherme.roth@ufpr.br (Guilherme de Queiroz Lima Roth, PPGInf/UFPR).',
              en: 'Under “My account” you can delete all sheets or the whole account, immediately. Data is kept until you delete it. To request access, correction or deletion, or to ask a question, write to guilherme.roth@ufpr.br (Guilherme de Queiroz Lima Roth, PPGInf/UFPR).' } }
  ]
};

const DIMS = {
  operational: { pt: 'Operacional', en: 'Operational' },
  technical:   { pt: 'Técnica',     en: 'Technical' },
  risk:        { pt: 'Risco e ética', en: 'Risk and ethics' }
};

const ABOUT = {
  lead: {
    pt: 'Esta ferramenta aplica a TIGA, uma taxonomia para classificar o uso de IA generativa em filme, série, clipe, publicidade e animação: obras que o público assiste sem interagir.',
    en: 'This tool applies TIGA, a taxonomy for classifying the use of generative AI in film, series, music videos, advertising and animation: works the audience watches without interacting.'
  },
  p1: {
    pt: 'As perguntas são sempre as mesmas, para que projetos, estudos e ferramentas possam ser comparados lado a lado. A ficha não dá nota à qualidade da peça: ela mostra quanto cuidado aquele uso de IA pede com autoria, trabalho das pessoas, chance de repetir o resultado e aviso ao público.',
    en: 'The questions are always the same, so that projects, studies and tools can be compared side by side. The sheet does not grade the quality of the piece: it shows how much care that use of AI calls for around authorship, people’s work, the chance to repeat the result and telling the audience.'
  },
  p2: {
    pt: 'Esta é uma versão preliminar, em desenvolvimento no mestrado em Informática da Universidade Federal do Paraná (PPGInf/UFPR). As regras usadas aqui (rubrica v2) ainda não foram validadas: use a ficha para apoiar uma decisão, não como prova ou parecer final.',
    en: 'This is a preliminary version, under development in the Master’s in Computer Science at the Federal University of Paraná (PPGInf/UFPR). The rules used here (rubric v2) have not been validated yet: use the sheet to support a decision, not as proof or a final opinion.'
  },
  author: {
    pt: 'Pesquisa de Guilherme de Queiroz Lima Roth. Orientação de Natasha Malveira Costa Valentim. Coorientação de Rafael de Andrade Pereira.',
    en: 'Research by Guilherme de Queiroz Lima Roth. Supervised by Natasha Malveira Costa Valentim. Co-supervised by Rafael de Andrade Pereira.'
  }
};

const CONTACT = {
  lead: {
    pt: 'Ficou com alguma dúvida, achou um erro ou quer conversar sobre a pesquisa? Fale com Guilherme de Queiroz Lima Roth, o pesquisador responsável pela ferramenta.',
    en: 'Have a question, found a mistake or want to talk about the research? Contact Guilherme de Queiroz Lima Roth, the researcher behind the tool.'
  },
  items: [
    { label: { pt: 'E-mail da universidade', en: 'University e-mail' }, text: 'guilherme.roth@ufpr.br', href: 'mailto:guilherme.roth@ufpr.br' },
    { label: { pt: 'E-mail pessoal', en: 'Personal e-mail' }, text: 'guiroth29@gmail.com', href: 'mailto:guiroth29@gmail.com' },
    { label: { pt: 'Telefone', en: 'Phone' }, text: '+55 (41) 99277-2907', href: 'tel:+5541992772907' },
    { label: { pt: 'GitHub', en: 'GitHub' }, text: 'github.com/Guiroth29', href: 'https://github.com/Guiroth29' },
    { label: { pt: 'Artigo publicado (DOI)', en: 'Published paper (DOI)' }, text: '10.5753/webmedia.2026.29899', href: 'https://doi.org/10.5753/webmedia.2026.29899' }
  ]
};

/* --- Como a TIGA foi construída -----------------------------------------
   Resumo da dissertação para quem não é da área. Todos os números vêm dela:
   capítulo do mapeamento (contagens sobre 60 estudos), capítulo da taxonomia
   e capítulo do Experimento 1. Ao atualizar o texto lá, atualize aqui.
   ----------------------------------------------------------------------- */
const BUILT = {
  total: 60,
  lead: {
    pt: 'De onde vieram as perguntas desta ferramenta: um resumo da dissertação de mestrado, do levantamento de 60 estudos científicos até as regras usadas aqui. Você não precisa ler isto para usar a ficha.',
    en: 'Where this tool’s questions came from: a summary of the master’s dissertation, from the survey of 60 scientific studies to the rules used here. You do not need to read this to use the sheet.'
  },
  nav: [
    { id: 'levantamento', label: { pt: 'Levantamento', en: 'Survey' } },
    { id: 'achados',      label: { pt: 'Resultados', en: 'Results' } },
    { id: 'estrutura',    label: { pt: 'Taxonomia', en: 'Taxonomy' } },
    { id: 'artigo',       label: { pt: 'Artigo', en: 'Paper' } },
    { id: 'experimento',  label: { pt: 'Experimento 1', en: 'Experiment 1' } },
    { id: 'situacao',     label: { pt: 'Situação atual', en: 'Current status' } }
  ],

  survey: {
    title: { pt: 'O levantamento dos estudos', en: 'The survey of studies' },
    body: {
      pt: 'A base é um mapeamento sistemático da literatura: uma busca de pesquisas com regras definidas antes de começar. Elas dizem onde procurar, o que entra, o que sai e quem avalia, para que outra pessoa possa refazer o caminho.',
      en: 'The foundation is a systematic mapping of the literature: a search for research with rules set before starting. They say where to look, what goes in, what stays out and who assesses, so that someone else can retrace the path.'
    },
    funnel: [
      { n: 667, label: { pt: 'artigos encontrados na busca', en: 'papers found in the search' } },
      { n: 162, label: { pt: 'passaram na leitura de título, resumo e palavras-chave', en: 'passed the reading of title, abstract and keywords' } },
      { n: 60,  label: { pt: 'passaram na leitura completa e formam a base', en: 'passed the full reading and form the base' } }
    ],
    facts: [
      { k: { pt: 'Onde', en: 'Where' },
        v: { pt: 'IEEE Xplore e ACM Digital Library, duas bibliotecas científicas de computação. Dos 60 estudos, 35 vieram da primeira e 25 da segunda.',
             en: 'IEEE Xplore and the ACM Digital Library, two scientific computing libraries. Of the 60 studies, 35 came from the first and 25 from the second.' } },
      { k: { pt: 'Período', en: 'Period' },
        v: { pt: 'De 1º de janeiro de 2022 a 26 de abril de 2025. Nenhum estudo de 2022 passou nos critérios: são 12 de 2023, 39 de 2024 e 9 de 2025.',
             en: '1 January 2022 to 26 April 2025. No 2022 study met the criteria: there are 12 from 2023, 39 from 2024 and 9 from 2025.' } },
      { k: { pt: 'O que entrou', en: 'What went in' },
        v: { pt: 'Estudos sobre IA em conteúdo audiovisual que avaliam de alguma forma o que foi gerado, revisados por outros pesquisadores e escritos em português ou inglês.',
             en: 'Studies on AI in audiovisual content that assess the generated content in some way, peer reviewed and written in Portuguese or English.' } },
      { k: { pt: 'O que ficou de fora', en: 'What stayed out' },
        v: { pt: 'Jogos e outras mídias interativas, usos biomédicos e forenses, textos incompletos ou repetidos e artigos que só revisam a literatura.',
             en: 'Games and other interactive media, biomedical and forensic uses, incomplete or duplicate texts and papers that only review the literature.' } },
      { k: { pt: 'Quem avaliou', en: 'Who assessed' },
        v: { pt: 'Quatro pesquisadores, cada um por conta própria, nas duas etapas de leitura. Eles concordaram bastante nas duas: kappa de 0,730 e 0,645, em uma medida em que 1 é concordância total.',
             en: 'Four researchers, each on their own, in both reading stages. They agreed substantially in both: kappa of 0.730 and 0.645, on a measure where 1 is total agreement.' } },
      { k: { pt: 'O que se perguntou', en: 'What was asked' },
        v: { pt: '17 perguntas a cada estudo: o que ele gera, com que tecnologia, como a pessoa interage, que problemas e que riscos relata.',
             en: '17 questions to each study: what it generates, with which technology, how people interact, which problems and risks it reports.' } }
    ]
  },

  findings: {
    title: { pt: 'O que os 60 estudos mostram', en: 'What the 60 studies show' },
    top: [
      { n: 24, label: { pt: 'veem aumento de produtividade, o efeito mais citado sobre a indústria', en: 'see higher productivity, the most cited effect on the industry' } },
      { n: 16, label: { pt: 'relatam que a imagem não se mantém entre os quadros, o problema técnico específico mais comum', en: 'report that the image does not hold between frames, the most common specific technical problem' } },
      { n: 19, label: { pt: 'apontam impacto na indústria criativa, a preocupação ética mais comum', en: 'flag impact on the creative industry, the most common ethical concern' } },
      { n: 29, label: { pt: 'não dizem se querem que o público perceba o uso de IA', en: 'do not say whether they want the audience to notice the use of AI' } }
    ],
    note: {
      pt: 'Cada barra mostra quantos dos 60 estudos deram aquela resposta. Um estudo pode ter mais de uma resposta ou nenhuma, por isso a soma nem sempre é 60. As barras cinza juntam respostas variadas ou estudos que não informam.',
      en: 'Each bar shows how many of the 60 studies gave that answer. A study may have more than one answer or none, so the sum is not always 60. Grey bars group miscellaneous answers or studies that do not say.'
    },
    // rest: resposta residual ou ausência de informação, em cor neutra.
    groups: [
      { dim: 'dimOp', charts: [
        { title: { pt: 'Foco do uso de IA', en: 'Focus of AI use' }, rows: [
          [19, { pt: 'Gerar ou modificar vídeo', en: 'Generating or modifying video' }],
          [12, { pt: 'Histórias e narrativas', en: 'Stories and narratives' }],
          [7,  { pt: 'Imagem estática', en: 'Still image' }],
          [5,  { pt: 'Efeitos audiovisuais', en: 'Audiovisual effects' }],
          [2,  { pt: 'Automação da edição', en: 'Editing automation' }],
          [10, { pt: 'Outros', en: 'Other' }, 'rest'] ] },
        { title: { pt: 'Finalidade principal', en: 'Main purpose' }, rows: [
          [9,  { pt: 'Automatizar a pós-produção', en: 'Automating post-production' }],
          [9,  { pt: 'Criar roteiro e narrativa', en: 'Creating script and narrative' }],
          [3,  { pt: 'Criar imagem e fotografia', en: 'Creating image and photography' }],
          [3,  { pt: 'Gerar efeitos especiais', en: 'Generating special effects' }],
          [2,  { pt: 'Animações interativas', en: 'Interactive animations' }],
          [13, { pt: 'Outros', en: 'Other' }, 'rest'] ] },
        { title: { pt: 'Como a pessoa comanda a ferramenta', en: 'How people drive the tool' }, rows: [
          [29, { pt: 'Comando em texto (prompt)', en: 'Text command (prompt)' }],
          [12, { pt: 'Botões e menus', en: 'Buttons and menus' }],
          [7,  { pt: 'Texto, imagem e som juntos', en: 'Text, image and sound together' }],
          [1,  { pt: 'Código ou integração', en: 'Code or integration' }],
          [2,  { pt: 'Outros', en: 'Other' }, 'rest'] ] }
      ] },
      { dim: 'dimTe', charts: [
        { title: { pt: 'Tecnologia', en: 'Technology' }, rows: [
          [29, { pt: 'Modelos de difusão', en: 'Diffusion models' }],
          [22, { pt: 'Transformers', en: 'Transformers' }],
          [10, { pt: 'GANs', en: 'GANs' }],
          [6,  { pt: 'Modelos híbridos', en: 'Hybrid models' }],
          [3,  { pt: 'Autoencoders', en: 'Autoencoders' }],
          [2,  { pt: 'Redes recorrentes', en: 'Recurrent networks' }],
          [12, { pt: 'Outros', en: 'Other' }, 'rest'] ] },
        { title: { pt: 'Modelo usado', en: 'Model used' }, rows: [
          [23, { pt: 'Stable Diffusion', en: 'Stable Diffusion' }],
          [12, { pt: 'GPT-4', en: 'GPT-4' }],
          [8,  { pt: 'Midjourney', en: 'Midjourney' }],
          [7,  { pt: 'DALL·E', en: 'DALL·E' }],
          [7,  { pt: 'CLIP', en: 'CLIP' }],
          [3,  { pt: 'GPT-3', en: 'GPT-3' }],
          [11, { pt: 'Outros', en: 'Other' }, 'rest'] ] },
        { title: { pt: 'O que é gerado', en: 'What is generated' }, rows: [
          [14, { pt: 'Imagens estáticas', en: 'Still images' }],
          [13, { pt: 'Animações', en: 'Animations' }],
          [12, { pt: 'Vídeos completos', en: 'Full videos' }],
          [9,  { pt: 'Outros', en: 'Other' }, 'rest'] ] },
        { title: { pt: 'Equipamento', en: 'Equipment' }, rows: [
          [24, { pt: 'Computador ou notebook', en: 'Desktop or laptop' }],
          [12, { pt: 'Nuvem', en: 'Cloud' }],
          [2,  { pt: 'Dispositivos especializados', en: 'Specialised devices' }],
          [1,  { pt: 'Ambientes imersivos', en: 'Immersive environments' }],
          [1,  { pt: 'Assistentes de voz', en: 'Voice assistants' }],
          [1,  { pt: 'Dispositivos móveis', en: 'Mobile devices' }],
          [7,  { pt: 'Outros', en: 'Other' }, 'rest'],
          [5,  { pt: 'Não informado', en: 'Not informed' }, 'rest'] ] },
        { title: { pt: 'Problemas técnicos', en: 'Technical problems' }, rows: [
          [16, { pt: 'Coerência entre quadros', en: 'Coherence between frames' }],
          [7,  { pt: 'Estabilidade do sistema', en: 'System stability' }],
          [5,  { pt: 'Demora', en: 'Slowness' }],
          [4,  { pt: 'Volume do projeto', en: 'Project volume' }],
          [4,  { pt: 'Resolução', en: 'Resolution' }],
          [4,  { pt: 'Som e imagem fora de sincronia', en: 'Sound and picture out of sync' }],
          [22, { pt: 'Outros, específicos de cada estudo', en: 'Other, specific to each study' }, 'rest'] ] }
      ] },
      { dim: 'dimRi', charts: [
        { title: { pt: 'Preocupações éticas e criativas', en: 'Ethical and creative concerns' }, rows: [
          [19, { pt: 'Impacto na indústria criativa', en: 'Impact on the creative industry' }],
          [17, { pt: 'Autoria e autenticidade', en: 'Authorship and authenticity' }],
          [10, { pt: 'Viés algorítmico', en: 'Algorithmic bias' }],
          [4,  { pt: 'Privacidade', en: 'Privacy' }],
          [3,  { pt: 'Referências sem autorização', en: 'Unauthorised references' }],
          [2,  { pt: 'Plágio e direitos autorais', en: 'Plagiarism and copyright' }],
          [15, { pt: 'Outros', en: 'Other' }, 'rest'] ] },
        { title: { pt: 'Efeito esperado na indústria', en: 'Expected effect on the industry' }, rows: [
          [24, { pt: 'Mais produtividade', en: 'Higher productivity' }],
          [18, { pt: 'Novos fluxos criativos', en: 'New creative workflows' }],
          [12, { pt: 'Produção mais acessível', en: 'More accessible production' }] ] },
        { title: { pt: 'O que dificulta repetir o resultado', en: 'What makes results hard to repeat' }, rows: [
          [22, { pt: 'Dependência de dados', en: 'Dependence on data' }],
          [17, { pt: 'Resultado varia a cada vez', en: 'Result varies each time' }],
          [7,  { pt: 'Falta de testes padronizados', en: 'No standard benchmarks' }],
          [3,  { pt: 'Validação técnica difícil', en: 'Hard technical validation' }],
          [3,  { pt: 'Diferença entre ambientes', en: 'Differences between environments' }],
          [3,  { pt: 'Viés nos dados', en: 'Bias in the data' }],
          [8,  { pt: 'Outros', en: 'Other' }, 'rest'] ] },
        { title: { pt: 'O público deve perceber a IA?', en: 'Should the audience notice the AI?' }, rows: [
          [18, { pt: 'Sim, é intencional', en: 'Yes, it is intentional' }],
          [12, { pt: 'Não, deve passar despercebida', en: 'No, it should go unnoticed' }],
          [1,  { pt: 'Em parte', en: 'Partly' }],
          [29, { pt: 'O estudo não diz', en: 'The study does not say' }, 'rest'] ] }
      ] }
    ]
  },

  structure: {
    title: { pt: 'Dos resultados à taxonomia', en: 'From results to taxonomy' },
    body: {
      pt: 'A TIGA seguiu um método conhecido para criar taxonomias, o de Nickerson e colegas (2013): começar pelos dados e melhorar a estrutura aos poucos, em rodadas.',
      en: 'TIGA followed a well-known method for creating taxonomies, by Nickerson and colleagues (2013): start from the data and improve the structure little by little, in rounds.'
    },
    steps: [
      { title: { pt: 'Definir o foco', en: 'Set the focus' },
        body: { pt: 'Cada campo precisa dizer algo sobre como a IA generativa entra na produção de obras que o público só assiste, sem interagir.',
                en: 'Each field must say something about how generative AI enters the production of works the audience only watches, without interacting.' } },
      { title: { pt: 'Agrupar as respostas', en: 'Group the answers' },
        body: { pt: 'Das 17 perguntas, 15 tratam disso e viraram as facetas, que são os campos da ficha. As outras duas descrevem o próprio artigo e ficaram de fora.',
                en: 'Of the 17 questions, 15 deal with that and became the facets, which are the fields of the sheet. The other two describe the paper itself and were left out.' } },
      { title: { pt: 'Testar em estudos reais', en: 'Test on real studies' },
        body: { pt: 'Três estudos do levantamento foram classificados. Isso trouxe três ajustes: saída em texto, mais de uma resposta por faceta e “não reportado” separado de risco baixo.',
                en: 'Three studies from the survey were classified. That led to three adjustments: text as an output, more than one answer per facet and “not reported” kept apart from low risk.' } },
      { title: { pt: 'Saber quando parar', en: 'Know when to stop' },
        body: { pt: 'As rodadas terminam quando a taxonomia é curta, separa bem os casos, cobre todos eles, aceita campos novos e ajuda a entender cada um.',
                en: 'The rounds end when the taxonomy is short, tells cases apart well, covers all of them, accepts new fields and helps to understand each one.' } }
    ],
    outcome: { pt: 'O resultado: 3 dimensões (grupos) e 13 facetas (campos da ficha)', en: 'The outcome: 3 dimensions (groups) and 13 facets (fields of the sheet)' }
  },

  paper: {
    title: { pt: 'O artigo publicado', en: 'The published paper' },
    body: {
      pt: 'O levantamento foi publicado e apresentado no WebMedia 2026, o Simpósio Brasileiro de Multimídia e Web, em Lavras (MG).',
      en: 'The survey was published and presented at WebMedia 2026, the Brazilian Symposium on Multimedia and the Web, in Lavras, Brazil.'
    },
    name: 'Systematic Mapping Study on the Use of Generative Artificial Intelligence in Non-Interactive Audiovisual: Applications, Challenges, and Impacts',
    ref: 'Guilherme de Queiroz Lima Roth, Rafael de Andrade Pereira, Natasha Malveira Costa Valentim. Proceedings of the 32nd Brazilian Symposium on Multimedia and the Web (WebMedia 2026).',
    doi: '10.5753/webmedia.2026.29899',
    open: { pt: 'Abrir o artigo (em inglês)', en: 'Open the paper' }
  },

  trial: {
    title: { pt: 'Experimento 1: duas pessoas chegam à mesma ficha?', en: 'Experiment 1: do two people reach the same sheet?' },
    body: {
      pt: 'Dois avaliadores da equipe de pesquisa classificaram, cada um por conta própria, os mesmos três artigos sobre ferramentas de IA para vídeo (ReelFramer, GPT4Motion e SadTalker). Com 13 facetas por artigo, foram 39 pares de respostas para comparar.',
      en: 'Two raters from the research team classified the same three papers on AI video tools (ReelFramer, GPT4Motion and SadTalker), each on their own. With 13 facets per paper, there were 39 pairs of answers to compare.'
    },
    stats: [
      { n: { pt: '30 de 39', en: '30 of 39' }, label: { pt: 'respostas iguais (76,9%)', en: 'identical answers (76.9%)' } },
      { n: { pt: '0,60', en: '0.60' }, label: { pt: 'de kappa, concordância que desconta o acaso. A meta era 0,61: faltou pouco', en: 'kappa, agreement corrected for chance. The target was 0.61: it fell just short' } },
      { n: { pt: '3 de 3', en: '3 of 3' }, label: { pt: 'vereditos gerais iguais', en: 'identical overall verdicts' } },
      { n: { pt: '15 de 18', en: '15 of 18' }, label: { pt: 'vereditos por tópico iguais', en: 'identical topic verdicts' } }
    ],
    facetsTitle: { pt: 'Em quantos dos 3 artigos os dois deram a mesma resposta', en: 'In how many of the 3 papers both gave the same answer' },
    equal: { stage: 1, autonomy: 3, interaction: 3, family: 3, baseModel: 1, output: 3, infra: 3, bottleneck: 2,
             authorship: 2, bias: 2, labor: 1, reproducibility: 3, perceptibility: 3 },
    limits: {
      pt: 'Foi um piloto, com três artigos e avaliadores da própria equipe: os números são indicativos.',
      en: 'It was a pilot, with three papers and raters from the team itself: the figures are indicative.'
    },
    changesTitle: { pt: 'O que mudou nas regras (rubrica v2, usada nesta ferramenta)', en: 'What changed in the rules (rubric v2, used in this tool)' },
    changesBody: { pt: 'As seis facetas em que os avaliadores divergiram foram reescritas.', en: 'The six facets on which the raters disagreed were rewritten.' },
    before: { pt: 'Antes', en: 'Before' },
    after: { pt: 'Agora', en: 'Now' },
    changes: [
      { id: 'stage',
        before: { pt: 'Valia a etapa do material gerado, mesmo quando o estudo não dizia onde ele seria usado.', en: 'The stage of the generated material counted, even when the study did not say where it would be used.' },
        after:  { pt: 'Vale a tarefa que o próprio estudo declara.', en: 'The task the study itself declares is what counts.' } },
      { id: 'baseModel',
        before: { pt: 'Modelos geradores e ferramentas de apoio se misturavam.', en: 'Generating models and helper tools were mixed together.' },
        after:  { pt: 'Só contam os modelos que geram o material. O resto vai em “outros componentes”.', en: 'Only the models that generate the material count. The rest goes under “other components”.' } },
      { id: 'bottleneck',
        before: { pt: 'Não havia limite de gargalos.', en: 'There was no limit on bottlenecks.' },
        after:  { pt: 'Um principal e, no máximo, um secundário.', en: 'One main and at most one secondary.' } },
      { id: 'authorship',
        before: { pt: '“Baixo” e “não reportado” podiam valer ao mesmo tempo.', en: '“Low” and “not reported” could both apply.' },
        after:  { pt: 'Primeiro se pergunta se o tema foi discutido. Só depois vem o nível.', en: 'First comes whether the topic was discussed. Only then the level.' } },
      { id: 'bias',
        before: { pt: 'Faltava opção para o risco conhecido, mas não avaliado.', en: 'There was no option for a risk known but not assessed.' },
        after:  { pt: 'Existe a opção “reconhecido, não avaliado”.', en: 'There is an “acknowledged, not assessed” option.' } },
      { id: 'labor',
        before: { pt: 'Era preciso escolher um efeito mesmo quando o estudo não tratava do tema.', en: 'An effect had to be chosen even when the study did not address the topic.' },
        after:  { pt: 'Existe a opção “não reportado”, e “substitutivo” exige que o estudo declare o fim de uma função.', en: 'There is a “not reported” option, and “substitutive” requires the study to declare that a role is removed.' } }
    ]
  },

  status: {
    title: { pt: 'Situação atual', en: 'Current status' },
    done: { pt: 'Concluído', en: 'Done' },
    now:  { pt: 'Em andamento', en: 'In progress' },
    next: { pt: 'Previsto', en: 'Planned' },
    items: [
      { state: 'done', title: { pt: 'Levantamento, taxonomia e artigo', en: 'Survey, taxonomy and paper' } },
      { state: 'done', title: { pt: 'Experimento 1 e rubrica v2', en: 'Experiment 1 and rubric v2' } },
      { state: 'now', title: { pt: 'Experimento 2, painel de especialistas', en: 'Experiment 2, expert panel' },
        body: { pt: 'Pelo menos cinco especialistas, entre pesquisadores de IA e profissionais do audiovisual, vão avaliar a clareza, a completude e a utilidade da taxonomia. O estudo foi aprovado pelo comitê de ética da UFPR, e a coleta de respostas está prevista para janeiro de 2027.',
                en: 'At least five experts, from AI research and audiovisual production, will assess the taxonomy’s clarity, completeness and usefulness. The study was approved by the UFPR ethics committee, and responses are due to be collected in January 2027.' } },
      { state: 'next', title: { pt: 'Nova rodada de concordância', en: 'A new round of agreement' },
        body: { pt: 'Vai testar a rubrica v2, que ainda não foi validada, com mais tipos de ferramenta e um avaliador de fora da equipe.',
                en: 'It will test rubric v2, not validated yet, with more kinds of tools and a rater from outside the team.' } }
    ]
  }
};

/* --- Facetas da taxonomia ----------------------------------------------
   Cada faceta guarda: a pergunta em linguagem de produção, a regra formal
   da rubrica (modo técnico) e a subquestão de origem no MSL. A frequência das
   respostas no mapeamento fica em BUILT.
   ----------------------------------------------------------------------- */
const FACETS = [
  {
    id: 'stage', dim: 'operational', sq: 'SQ9', step: 1, multi: true, required: true,
    icon: 'clapper',
    question: { pt: 'Em que momento da produção a IA entra?',
                en: 'At what point of production does the AI come in?' },
    hint:     { pt: 'Marque todas as fases em que a ferramenta é usada.',
                en: 'Tick every phase where the tool is used.' },
    formalName: { pt: 'Etapa do pipeline', en: 'Pipeline stage' },
    help:     { pt: 'Em estudos, pela tarefa que o próprio estudo diz substituir ou apoiar, com todas as declaradas marcadas. Se o estudo só traz aplicações genéricas, pela fase em que a saída gerada entra no pipeline. Admite mais de um valor.',
                en: 'In studies, by the task the study itself says it replaces or supports, ticking every declared one. If the study only gives generic applications, by the phase in which the generated output enters the pipeline. Accepts more than one value.' },
    options: [
      { id: 'pre',  label: { pt: 'Pré-produção', en: 'Pre-production' },
        desc: { pt: 'Antes de filmar ou animar: roteiro, desenhos do visual (concept art), storyboard, animatic, pesquisa de imagens.',
                en: 'Before shooting or animating: script, drawings of the look (concept art), storyboard, animatic, image research.' }, icon: 'pencil' },
      { id: 'prod', label: { pt: 'Produção', en: 'Production' },
        desc: { pt: 'Durante a filmagem ou a animação: gravação de imagem e som, iluminação, movimento dos personagens.',
                en: 'During shooting or animation: recording picture and sound, lighting, character movement.' }, icon: 'camera' },
      { id: 'post', label: { pt: 'Pós-produção', en: 'Post-production' },
        desc: { pt: 'Depois de filmar ou animar: montagem, efeitos visuais, cor, som, dublagem (inclusive o ajuste da boca à nova fala), finalização.',
                en: 'After shooting or animating: editing, VFX, colour, sound, dubbing (including matching lips to the new line), finishing.' }, icon: 'layers' }
    ]
  },

  {
    id: 'autonomy', dim: 'operational', sq: 'SQ3, SQ9', step: 2, multi: false, required: true,
    icon: 'steering', pivotal: true,
    question: { pt: 'Quando a ferramenta entrega um resultado, quem dá a palavra final?',
                en: 'When the tool delivers a result, who has the final say?' },
    hint:     { pt: 'É a resposta que mais muda o resultado. Pense no uso do dia a dia, não na exceção.',
                en: 'This answer changes the result the most. Think about everyday use, not the exception.' },
    formalName: { pt: 'Grau de autonomia', en: 'Degree of autonomy' },
    help:     { pt: 'Atribuída pelo locus da decisão criativa final. Assistente: tarefa discreta e verificável, decisão integralmente humana. Colaboradora: humano e máquina alternam contribuições, com a palavra final do humano. Geradora autônoma: artefato completo com intervenção humana mínima, em que o sistema planeja, gera e autoavalia.',
                en: 'Assigned by the locus of the final creative decision. Assistant: discrete, verifiable task, decision entirely human. Collaborator: human and machine alternate contributions, human has the last word. Autonomous generator: complete artifact with minimal human intervention, the system plans, generates and self-evaluates.' },
    options: [
      { id: 'assistant', label: { pt: 'Eu: ela só executa uma tarefa', en: 'Me: it only performs a task' },
        desc: { pt: 'O pedido é bem definido e eu confiro se ficou certo. Ex.: aumentar resolução, tirar um objeto da cena, limpar ruído do áudio, recortar um personagem do fundo.',
                en: 'The request is well defined and I check it came out right. E.g. upscaling, removing an object from a shot, cleaning audio noise, cutting a character out of the background.' },
        formal: { pt: 'Assistente', en: 'Assistant' }, icon: 'wrench', score: 20 },
      { id: 'collaborator', label: { pt: 'Eu: mas ela cria junto comigo', en: 'Me: but it creates with me' },
        desc: { pt: 'Ela propõe, eu ajusto, ela refaz, e eu aprovo no fim. Ex.: escrever o roteiro em conversa com ela, gerar versões de um personagem até acertar, montar o storyboard a partir de descrições.',
                en: 'It proposes, I adjust, it redoes, and I approve in the end. E.g. writing the script in conversation with it, generating versions of a character until it is right, building the storyboard from descriptions.' },
        formal: { pt: 'Colaboradora', en: 'Collaborator' }, icon: 'handshake', score: 55 },
      { id: 'autonomous', label: { pt: 'Ela: decide quase tudo sozinha', en: 'The tool: it decides almost everything' },
        desc: { pt: 'Eu dou o comando e ela planeja, gera, escolhe entre as próprias opções e entrega a peça quase pronta. Ex.: uma história curta entra e uma animação completa sai.',
                en: 'I give the command and it plans, generates, picks among its own options and delivers a near-finished piece. E.g. a short story goes in and a full animation comes out.' },
        formal: { pt: 'Geradora autônoma', en: 'Autonomous generator' }, icon: 'robot', score: 95 }
    ]
  },

  {
    id: 'interaction', dim: 'operational', sq: 'SQ12', step: 3, multi: true, required: true,
    icon: 'cursor',
    question: { pt: 'Como você comanda a ferramenta?',
                en: 'How do you drive the tool?' },
    hint:     { pt: 'Vale a forma que você usa no dia a dia.',
                en: 'Go with the way you actually use it day to day.' },
    formalName: { pt: 'Modo de interação', en: 'Interaction mode' },
    help:     { pt: 'Atribuída pela forma primária de entrada do usuário. Admite mais de um valor.',
                en: 'Assigned by the primary form of user input. Accepts more than one value.' },
    options: [
      { id: 'prompt', label: { pt: 'Escrevendo o que quero', en: 'Typing what I want' },
        desc: { pt: 'Você descreve em texto e ela produz, como numa conversa. Esse texto se chama prompt.',
                en: 'You describe it in text and it produces, as in a chat. That text is called a prompt.' },
        formal: { pt: 'Prompt textual', en: 'Textual prompt' }, icon: 'text' },
      { id: 'gui', label: { pt: 'Por botões e menus', en: 'Through buttons and menus' },
        desc: { pt: 'Uma tela com botões, controles de arrastar e painéis, como um programa de edição.',
                en: 'A screen with buttons, drag controls and panels, like editing software.' },
        formal: { pt: 'Interface gráfica (GUI)', en: 'Graphical interface (GUI)' }, icon: 'sliders' },
      { id: 'multimodal', label: { pt: 'Misturando texto, imagem e som', en: 'Mixing text, image and sound' },
        desc: { pt: 'Você entrega uma foto, um áudio ou um vídeo de referência junto com a instrução.',
                en: 'You hand over a reference photo, audio or video along with the instruction.' },
        formal: { pt: 'Multimodal', en: 'Multimodal' }, icon: 'multi' },
      { id: 'api', label: { pt: 'Por programação', en: 'Through programming' },
        desc: { pt: 'Alguém escreveu um código que aciona a ferramenta (API), ou ela funciona dentro de outro sistema, sem ninguém clicar nela.',
                en: 'Someone wrote code that triggers the tool (API), or it runs inside another system, with nobody clicking on it.' },
        formal: { pt: 'Programática (API/SDK)', en: 'Programmatic (API/SDK)' }, icon: 'code' }
    ]
  },

  {
    id: 'family', dim: 'technical', sq: 'SQ4', step: 3, multi: false, required: true,
    icon: 'chip',
    question: { pt: 'Que tipo de tecnologia está por trás?',
                en: 'What kind of technology is behind it?' },
    hint:     { pt: 'Guie-se pelos exemplos. Se nenhum ajudar, marque “Não sei dizer”: é uma resposta válida.',
                en: 'Go by the examples. If none helps, tick “I don’t know”: it is a valid answer.' },
    formalName: { pt: 'Família arquitetural', en: 'Architectural family' },
    help:     { pt: 'Atribuída pela arquitetura declarada. Classificar como híbrido quando duas ou mais famílias operam de forma integrada.',
                en: 'Assigned by the declared architecture. Classify as hybrid when two or more families operate in an integrated way.' },
    options: [
      { id: 'diffusion', label: { pt: 'Geração de imagem e vídeo', en: 'Image and video generation' },
        desc: { pt: 'Parte de um chuvisco, como o de TV fora do ar, e vai limpando até formar a cena. Ex.: Stable Diffusion, Midjourney.',
                en: 'It starts from static, like an off-air TV, and cleans it up until the scene appears. E.g. Stable Diffusion, Midjourney.' },
        formal: { pt: 'Modelos de difusão', en: 'Diffusion models' }, icon: 'grain', score: 70 },
      { id: 'transformer', label: { pt: 'Conversa e escrita', en: 'Chat and writing' },
        desc: { pt: 'Modelo de linguagem: conversa, escreve e planeja em texto. Ex.: ChatGPT.',
                en: 'A language model: it chats, writes and plans in text. E.g. ChatGPT.' },
        formal: { pt: 'Transformers / LLMs', en: 'Transformers / LLMs' }, icon: 'text', score: 60 },
      { id: 'hybrid', label: { pt: 'Duas ou mais trabalhando juntas', en: 'Two or more working together' },
        desc: { pt: 'Tecnologias diferentes no mesmo sistema. Ex.: uma planeja a cena em texto e outra desenha, como fazem os agentes.',
                en: 'Different technologies in the same system. E.g. one plans the scene in text and another draws it, as agents do.' },
        formal: { pt: 'Modelos híbridos', en: 'Hybrid models' }, icon: 'merge', score: 80 },
      { id: 'gan', label: { pt: 'Rede adversarial (GAN)', en: 'Adversarial network (GAN)' },
        desc: { pt: 'Tecnologia mais antiga, ainda usada em rosto, voz e efeitos pontuais. Marque só se a ferramenta informar que usa GAN.',
                en: 'An older technology, still used for faces, voice and targeted effects. Tick it only if the tool says it uses a GAN.' },
        formal: { pt: 'GANs', en: 'GANs' }, icon: 'swap', score: 65 },
      { id: 'other', label: { pt: 'Outra tecnologia', en: 'Another technology' },
        desc: { pt: 'Você sabe qual é e ela não está nesta lista. Ex.: autoencoders, redes recorrentes.',
                en: 'You know which one it is and it is not on this list. E.g. autoencoders, recurrent networks.' },
        formal: { pt: 'Autoencoders / redes recorrentes / outra', en: 'Autoencoders / recurrent networks / other' }, icon: 'dots', score: 50 },
      { id: 'unknown', label: { pt: 'Não sei dizer', en: 'I don’t know' },
        desc: { pt: 'Você usa a ferramenta pronta e nunca precisou saber o que roda por dentro.',
                en: 'You use the tool as it comes and never needed to know what runs inside.' },
        formal: { pt: 'Não informado', en: 'Not informed' }, icon: 'question', score: 55 }
    ]
  },

  {
    id: 'baseModel', dim: 'technical', sq: 'SQ13', step: 3, multi: true, required: false,
    icon: 'box', allowOther: true,
    question: { pt: 'Qual ferramenta de IA você usa?',
                en: 'Which AI tool do you use?' },
    hint:     { pt: 'Marque só o que cria o material. A versão não importa. Programas que apenas ajudam vão no último campo.',
                en: 'Tick only what creates the material. The version does not matter. Programs that only help go in the last field.' },
    formalName: { pt: 'Modelo base', en: 'Base model' },
    help:     { pt: 'Pelos modelos generativos que produzem a saída, no nível de família (SDXL conta como Stable Diffusion). Registrar todos quando houver orquestração de vários modelos generativos. Módulos de condicionamento (ControlNet), modelos auxiliares (MiniLM, CLIP) e ferramentas não generativas (Blender) ficam fora da faceta, em outros componentes.',
                en: 'By the generative models that produce the output, at family level (SDXL counts as Stable Diffusion). Record all of them when several generative models are orchestrated. Conditioning modules (ControlNet), auxiliary models (MiniLM, CLIP) and non-generative tools (Blender) stay out of the facet, under other components.' },
    options: [
      { id: 'sd', label: { pt: 'Stable Diffusion', en: 'Stable Diffusion' },
        desc: { pt: 'Gera imagens. Modelo aberto: dá para baixar, ajustar e rodar no próprio computador.',
                en: 'Generates images. Open model: you can download it, adjust it and run it on your own computer.' },
        formal: { pt: 'Stable Diffusion (aberto)', en: 'Stable Diffusion (open)' }, access: 'open', icon: 'grain' },
      { id: 'gpt', label: { pt: 'ChatGPT / GPT-4', en: 'ChatGPT / GPT-4' },
        desc: { pt: 'Conversa e escreve textos. Serviço fechado: só funciona pela empresa dona dele.',
                en: 'Chats and writes text. Closed service: it only works through the company that owns it.' },
        formal: { pt: 'GPT-4 (fechado)', en: 'GPT-4 (closed)' }, access: 'closed', icon: 'text' },
      { id: 'mj', label: { pt: 'Midjourney', en: 'Midjourney' },
        desc: { pt: 'Gera imagens, muito usado em concept art e storyboard. Serviço fechado.',
                en: 'Generates images, widely used for concept art and storyboards. Closed service.' },
        formal: { pt: 'MidJourney (fechado)', en: 'MidJourney (closed)' }, access: 'closed', icon: 'sail' },
      { id: 'dalle', label: { pt: 'DALL·E', en: 'DALL·E' },
        desc: { pt: 'Gera imagens a partir de texto. Serviço fechado, da mesma empresa do ChatGPT.',
                en: 'Generates images from text. Closed service, from the same company as ChatGPT.' },
        formal: { pt: 'DALL·E (fechado)', en: 'DALL·E (closed)' }, access: 'closed', icon: 'palette' },
      { id: 'video', label: { pt: 'Gerador de vídeo (Runway, Pika, Sora e afins)', en: 'Video generator (Runway, Pika, Sora and similar)' },
        desc: { pt: 'Geram vídeo a partir de texto ou imagem. Serviços fechados.',
                en: 'They generate video from text or images. Closed services.' },
        formal: { pt: 'Outro (gerador de vídeo, fechado)', en: 'Other (video generator, closed)' }, access: 'closed', icon: 'film' },
      { id: 'unknown', label: { pt: 'Não sei qual modelo roda por dentro', en: 'I don’t know which model runs inside' },
        desc: { pt: 'A ferramenta não informa, ou você nunca precisou verificar.',
                en: 'The tool does not say, or you never needed to check.' },
        formal: { pt: 'Não informado', en: 'Not informed' }, access: 'unknown', icon: 'question' }
    ]
  },

  {
    id: 'output', dim: 'technical', sq: 'SQ10', step: 3, multi: true, required: true,
    icon: 'export',
    question: { pt: 'O que sai da ferramenta?',
                en: 'What comes out of the tool?' },
    hint:     { pt: 'O material que você leva para a próxima etapa da produção.',
                en: 'The material you carry into the next production stage.' },
    formalName: { pt: 'Tipo de saída', en: 'Output type' },
    help:     { pt: 'Atribuída pelo artefato entregue. Admite mais de um valor. O valor texto/roteiro foi incorporado após a aplicação da taxonomia a estudos reais.',
                en: 'Assigned by the delivered artifact. Accepts more than one value. The text/script value was added after applying the taxonomy to real studies.' },
    options: [
      { id: 'text', label: { pt: 'Texto ou roteiro', en: 'Text or script' },
        desc: { pt: 'Cenas escritas, diálogos, tratamento, descrição de plano, legenda.',
                en: 'Written scenes, dialogue, treatment, shot descriptions, subtitles.' },
        formal: { pt: 'Texto/roteiro', en: 'Text/script' }, icon: 'pencil', score: 15 },
      { id: 'image', label: { pt: 'Imagem parada', en: 'Still image' },
        desc: { pt: 'Concept art, quadro de storyboard, referência de figurino, cartaz.',
                en: 'Concept art, storyboard frame, costume reference, poster.' },
        formal: { pt: 'Imagem estática', en: 'Static image' }, icon: 'image', score: 30 },
      { id: 'audio', label: { pt: 'Áudio ou voz', en: 'Audio or voice' },
        desc: { pt: 'Narração, dublagem, voz clonada, trilha, efeito sonoro.',
                en: 'Narration, dubbing, cloned voice, score, sound effect.' },
        formal: { pt: 'Áudio', en: 'Audio' }, icon: 'wave', score: 40 },
      { id: 'asset', label: { pt: 'Elemento reaproveitável', en: 'Reusable element' },
        desc: { pt: 'Uma parte que você ainda vai montar em outro programa: personagem 3D, movimento, textura.',
                en: 'A part you will still assemble in another program: 3D character, motion, texture.' },
        formal: { pt: 'Asset', en: 'Asset' }, icon: 'cube', score: 50 },
      { id: 'animation', label: { pt: 'Animação', en: 'Animation' },
        desc: { pt: 'Sequência animada, estilizada ou 2D/3D, com movimento próprio.',
                en: 'Animated sequence, stylised or 2D/3D, with its own motion.' },
        formal: { pt: 'Animação', en: 'Animation' }, icon: 'sparkle', score: 70 },
      { id: 'video', label: { pt: 'Vídeo pronto', en: 'Finished video' },
        desc: { pt: 'Um trecho ou uma peça inteira que já entra na linha de tempo da edição, sem montar mais nada.',
                en: 'A clip or an entire piece that goes straight to the editing timeline, with nothing left to assemble.' },
        formal: { pt: 'Vídeo completo', en: 'Full video' }, icon: 'film', score: 90 }
    ]
  },

  {
    id: 'infra', dim: 'technical', sq: 'SQ11', step: 3, multi: false, required: true,
    icon: 'server',
    question: { pt: 'Quem faz o trabalho pesado da IA?',
                en: 'Who does the heavy work of the AI?' },
    hint:     { pt: 'Trabalho pesado é gerar o texto, a imagem, o som ou o vídeo. Se você abre um site no seu computador e pede algo à IA, quem gera é a empresa, não a sua máquina.',
                en: 'Heavy work means generating the text, image, sound or video. If you open a website on your computer and ask the AI for something, the company generates it, not your machine.' },
    formalName: { pt: 'Infraestrutura', en: 'Infrastructure' },
    help:     { pt: 'Atribuída por onde ocorre o processamento do modelo. Local: roda em máquina do usuário. Nuvem: acessado por API ou serviço remoto. Híbrido: combina os dois.',
                en: 'Assigned by where model processing occurs. Local: runs on the user’s machine. Cloud: accessed by API or remote service. Hybrid: combines both.' },
    options: [
      { id: 'local', label: { pt: 'A minha própria máquina', en: 'My own machine' },
        desc: { pt: 'Você instalou o modelo, e ele funciona até sem internet. Exige placa de vídeo potente.',
                en: 'You installed the model, and it works even offline. Requires a powerful graphics card.' },
        formal: { pt: 'Local', en: 'Local' }, icon: 'desktop', score: 65 },
      { id: 'cloud', label: { pt: 'A empresa dona do serviço', en: 'The company that owns the service' },
        desc: { pt: 'Você só acessa por site ou aplicativo, e sem internet não funciona. ChatGPT e Claude entram aqui, grátis ou pagos.',
                en: 'You only access it through a website or app, and it does not work offline. ChatGPT and Claude belong here, free or paid.' },
        formal: { pt: 'Nuvem', en: 'Cloud' }, icon: 'cloud', score: 45 },
      { id: 'hybrid', label: { pt: 'As duas', en: 'Both' },
        desc: { pt: 'Uma parte é gerada por um modelo instalado na sua máquina, e outra por um serviço de site ou aplicativo.',
                en: 'One part is generated by a model installed on your machine, and another by a website or app service.' },
        formal: { pt: 'Híbrido', en: 'Hybrid' }, icon: 'shuffle', score: 55 }
    ]
  },

  {
    id: 'bottleneck', dim: 'technical', sq: 'SQ6', step: 3, multi: true, required: true, ranked: true,
    icon: 'alert',
    question: { pt: 'Qual é o maior problema que você enfrenta com a ferramenta?',
                en: 'What is the biggest problem you face with the tool?' },
    hint:     { pt: 'Escolha o principal. Depois dá para marcar um segundo, se houver.',
                en: 'Pick the main one. You can then tick a second, if there is one.' },
    formalName: { pt: 'Gargalo dominante', en: 'Dominant bottleneck' },
    help:     { pt: 'Um gargalo principal, tomado da seção de limitações do estudo, e no máximo um secundário. Estabilidade do sistema vale apenas para falha de execução ou de controle, distinta da variabilidade da saída.',
                en: 'One main bottleneck, taken from the study’s limitations section, and at most one secondary. System stability applies only to execution or control failure, distinct from output variability.' },
    options: [
      { id: 'temporal', label: { pt: 'A imagem não se mantém igual entre um quadro e outro', en: 'The image does not hold from one frame to the next' },
        desc: { pt: 'O rosto muda, a camisa listrada troca o número de listras, a luz pisca. A indústria chama isso de cintilação.',
                en: 'The face changes, the striped shirt swaps its number of stripes, the light flickers. The industry calls it flickering.' },
        formal: { pt: 'Coerência temporal', en: 'Temporal coherence' }, icon: 'flicker', score: 85 },
      { id: 'stability', label: { pt: 'A ferramenta falha ou não obedece', en: 'The tool fails or does not obey' },
        desc: { pt: 'Trava, dá erro ou ignora o controle que você deu. Só variar o resultado a cada tentativa não conta aqui.',
                en: 'It crashes, errors out or ignores the control you gave. Results merely varying between attempts does not count here.' },
        formal: { pt: 'Estabilidade do sistema', en: 'System stability' }, icon: 'dice', score: 65 },
      { id: 'latency', label: { pt: 'Demora demais', en: 'It takes too long' },
        desc: { pt: 'Cada tentativa leva tempo o bastante para atrapalhar o cronograma.',
                en: 'Each attempt takes long enough to disrupt the schedule.' },
        formal: { pt: 'Latência / tempo de resposta', en: 'Latency / response time' }, icon: 'clock', score: 55 },
      { id: 'scale', label: { pt: 'Não aguenta o volume do projeto', en: 'It does not hold the project’s volume' },
        desc: { pt: 'Funciona em um teste curto, mas não em um episódio ou longa inteiro.',
                en: 'It works on a short test, but not on a whole episode or feature.' },
        formal: { pt: 'Escalabilidade', en: 'Scalability' }, icon: 'stack', score: 60 },
      { id: 'resolution', label: { pt: 'A qualidade não chega no padrão de entrega', en: 'Quality does not reach delivery standard' },
        desc: { pt: 'A imagem sai pequena, sem nitidez ou com cor pobre para o que o cliente ou a emissora exige.',
                en: 'The image comes out small, soft or poor in colour for what the client or broadcaster requires.' },
        formal: { pt: 'Limitações de resolução', en: 'Resolution limits' }, icon: 'grid', score: 45 },
      { id: 'sync', label: { pt: 'Som e imagem não batem', en: 'Sound and picture do not match' },
        desc: { pt: 'Boca fora de sincronia, efeito atrasado, trilha desencontrada da ação.',
                en: 'Lip out of sync, delayed effect, score out of step with the action.' },
        formal: { pt: 'Sincronização áudio-vídeo', en: 'Audio-video synchronisation' }, icon: 'wave', score: 60 },
      { id: 'cost', label: { pt: 'Sai caro para rodar', en: 'It is expensive to run' },
        desc: { pt: 'Custo de máquina, de créditos ou de assinatura pesa no orçamento.',
                en: 'Machine, credit or subscription cost weighs on the budget.' },
        formal: { pt: 'Custo computacional', en: 'Computational cost' }, icon: 'coin', score: 70 },
      { id: 'none', label: { pt: 'Nenhum problema sério até agora', en: 'No serious problem so far' },
        desc: { pt: 'A ferramenta atende ao que você precisa hoje.',
                en: 'The tool meets what you need today.' },
        formal: { pt: 'Sem gargalo declarado', en: 'No declared bottleneck' }, icon: 'check', score: 10, exclusive: true }
    ]
  },

  {
    id: 'authorship', dim: 'risk', sq: 'SQ7', step: 4, multi: false, required: true,
    gate: { value: 'unreported',
            question: { pt: 'A equipe já conversou sobre isso?', en: 'Has your team talked about this yet?' },
            yes:      { pt: 'Já se falou em quem assina, quem leva o crédito ou quem pode usar o material.', en: 'Someone has raised who signs it, who gets credit or who may use the material.' },
            no:       { pt: 'O assunto ainda não apareceu. A ficha vai lembrar você dele.', en: 'It has not come up yet. The sheet will remind you of it.' },
            then:     { pt: 'E como ficou?', en: 'And where did it land?' } },
    icon: 'signature',
    question: { pt: 'O que a IA gera é de quem?',
                en: 'Who does the AI’s output belong to?' },
    hint:     { pt: 'Sobre a sua equipe: quem assina, leva o crédito e pode usar o material. Não é sobre dar autoria à IA, nem sobre quem criou o material usado para treiná-la.',
                en: 'About your team: who signs it, gets credit and may use the material. Not about crediting the AI, nor whoever made the material it was trained on.' },
    formalName: { pt: 'Autoria e autenticidade', en: 'Authorship and authenticity' },
    help:     { pt: 'Primeiro passo: se o estudo não discute autoria nem crédito, não reportado, mesmo havendo controle humano claro. Se discute: baixo, autoria humana clara, sem preocupação reportada; moderado, tema discutido, com salvaguarda de autoria; alto, geração autônoma sem atribuição clara.',
                en: 'First step: if the study discusses neither authorship nor credit, not reported, even with clear human control. If it does: low, clear human authorship, no reported concern; moderate, discussed with an authorship safeguard; high, autonomous generation with no clear attribution.' },
    options: [
      { id: 'low', label: { pt: 'É das pessoas da equipe, sem dúvida', en: 'It clearly belongs to the people on the team' },
        desc: { pt: 'Vocês criaram e decidiram; a IA só ajudou.',
                en: 'You created and decided; the AI only helped.' },
        formal: { pt: 'Baixo', en: 'Low' }, icon: 'user', score: 10 },
      { id: 'moderate', label: { pt: 'Houve dúvida, e combinamos como fica', en: 'There was a doubt, and we agreed how it works' },
        desc: { pt: 'Há um acordo ou regra sobre quem assina, quem leva o crédito e quem pode usar.',
                en: 'There is an agreement or rule on who signs, who gets credit and who may use it.' },
        formal: { pt: 'Moderado', en: 'Moderate' }, icon: 'doc', score: 45 },
      { id: 'high', label: { pt: 'A IA entrega pronto, e não dá para dizer de quem é', en: 'The AI delivers it finished, and nobody can say whose it is' },
        desc: { pt: 'Ninguém da equipe se considera, com segurança, autor do material.',
                en: 'Nobody on the team can confidently claim to be its author.' },
        formal: { pt: 'Alto', en: 'High' }, icon: 'ghost', score: 90 },
      { id: 'unreported', label: { pt: 'Ainda não paramos para pensar nisso', en: 'We have not stopped to think about it yet' },
        desc: { pt: 'Não é o mesmo que risco baixo: o assunto continua em aberto.',
                en: 'This is not the same as low risk: the topic is still open.' },
        formal: { pt: 'Não reportado', en: 'Not reported' }, icon: 'question', score: 65, silence: true }
    ]
  },

  {
    id: 'bias', dim: 'risk', sq: 'SQ7', step: 4, multi: false, required: true,
    icon: 'balance',
    question: { pt: 'Vocês conferiram se o que a ferramenta gera repete estereótipos?',
                en: 'Have you checked whether what the tool generates repeats stereotypes?' },
    hint:     { pt: 'Ex.: todo médico gerado é homem, todo vilão tem o mesmo sotaque, toda periferia é violenta.',
                en: 'E.g. every generated doctor is a man, every villain has the same accent, every poor area is violent.' },
    formalName: { pt: 'Viés algorítmico', en: 'Algorithmic bias' },
    help:     { pt: 'Moderado: mitigação implementada. Alto: viés observado e não mitigado; mitigação apenas proposta conta como não mitigada. Reconhecido, não avaliado: o estudo nomeia o risco, mas não o mede nem o corrige. Baixo: ausência de viés observado. Não reportado quando o estudo não aborda o tema.',
                en: 'Moderate: mitigation implemented. High: bias observed and not mitigated; a merely proposed mitigation counts as not mitigated. Acknowledged, not assessed: the study names the risk but neither measures nor corrects it. Low: no bias observed. Not reported when the study does not address the topic.' },
    options: [
      { id: 'low', label: { pt: 'Sim, e não encontramos problema relevante', en: 'Yes, and we found no relevant problem' },
        desc: { pt: 'Alguém conferiu o material gerado e anotou o que checou.',
                en: 'Someone reviewed the generated material and noted what was checked.' },
        formal: { pt: 'Baixo', en: 'Low' }, icon: 'check', score: 10 },
      { id: 'moderate', label: { pt: 'Sim, e corrigimos o que apareceu', en: 'Yes, and we corrected what showed up' },
        desc: { pt: 'Foi preciso mudar o comando, escolher outras versões ou trocar material.',
                en: 'It took changing the prompt, choosing other versions or replacing material.' },
        formal: { pt: 'Moderado', en: 'Moderate' }, icon: 'doc', score: 45 },
      { id: 'high', label: { pt: 'Sim, e o problema persiste', en: 'Yes, and the problem persists' },
        desc: { pt: 'O estereótipo continua no material, ou a correção ainda não saiu do papel.',
                en: 'The stereotype is still in the material, or the fix has only been proposed.' },
        formal: { pt: 'Alto', en: 'High' }, icon: 'ghost', score: 90 },
      { id: 'recognized', label: { pt: 'Sabemos do risco, mas não avaliamos', en: 'We know the risk but have not assessed it' },
        desc: { pt: 'O risco já foi citado, mas ninguém conferiu nem corrigiu o material.',
                en: 'The risk has been mentioned, but nobody checked or corrected the material.' },
        formal: { pt: 'Reconhecido, não avaliado', en: 'Acknowledged, not assessed' }, icon: 'half', score: 60 },
      { id: 'unreported', label: { pt: 'Não tratamos do assunto', en: 'We have not addressed it' },
        desc: { pt: 'Ninguém falou disso nem conferiu o material até agora.',
                en: 'Nobody has raised it or checked the material so far.' },
        formal: { pt: 'Não reportado', en: 'Not reported' }, icon: 'question', score: 65, silence: true }
    ]
  },

  {
    id: 'labor', dim: 'risk', sq: 'SQ7, SQ15', step: 4, multi: false, required: true,
    icon: 'people',
    question: { pt: 'O que a ferramenta faz com o trabalho das pessoas da equipe?',
                en: 'What does the tool do to your team’s work?' },
    hint:     { pt: 'Compare as funções da equipe antes e depois da ferramenta.',
                en: 'Compare the team’s roles before and after the tool.' },
    formalName: { pt: 'Impacto no trabalho', en: 'Impact on labour' },
    help:     { pt: 'Pelo grau de substituição da tarefa humana, somente quando o estudo trata do tema. Assistivo: aumenta o profissional. Reconfigurador: desloca competências. Substitutivo: o estudo declara dispensar uma função. Não reportado: o estudo não discute trabalho.',
                en: 'By the degree of substitution of the human task, only when the study addresses the topic. Assistive: augments the professional. Reconfiguring: shifts competences. Substitutive: the study declares that a role is removed. Not reported: the study does not discuss labour.' },
    options: [
      { id: 'assistive', label: { pt: 'Poupa tempo de quem já faz o trabalho', en: 'It saves time for whoever already does the work' },
        desc: { pt: 'A mesma pessoa segue responsável, com menos etapas repetitivas.',
                en: 'The same person stays responsible, with fewer repetitive steps.' },
        formal: { pt: 'Assistivo', en: 'Assistive' }, icon: 'plus', score: 15 },
      { id: 'reconfiguring', label: { pt: 'Muda o que a pessoa faz no dia a dia', en: 'It changes what the person does day to day' },
        desc: { pt: 'Ela passa a escolher, dirigir e revisar mais do que a executar.',
                en: 'They now choose, direct and review more than they execute.' },
        formal: { pt: 'Reconfigurador', en: 'Reconfiguring' }, icon: 'shuffle', score: 50 },
      { id: 'substitutive', label: { pt: 'Dispensa uma função que existia antes', en: 'It removes a role that existed before' },
        desc: { pt: 'A vaga ou a diária deixa de ser contratada por causa da ferramenta.',
                en: 'The position or the day rate stops being hired because of the tool.' },
        formal: { pt: 'Substitutivo', en: 'Substitutive' }, icon: 'minus', score: 95 },
      { id: 'unreported', label: { pt: 'O tema não foi discutido', en: 'The topic has not been discussed' },
        desc: { pt: 'Ninguém tratou do efeito sobre o trabalho. Não é o mesmo que não haver efeito.',
                en: 'Nobody has addressed the effect on work. That is not the same as there being none.' },
        formal: { pt: 'Não reportado', en: 'Not reported' }, icon: 'question', score: 65, silence: true }
    ]
  },

  {
    id: 'reproducibility', dim: 'risk', sq: 'SQ16', step: 4, multi: false, required: true,
    icon: 'repeat',
    question: { pt: 'Outra pessoa conseguiria repetir o seu processo e chegar perto do mesmo resultado?',
                en: 'Could someone else repeat your process and get close to the same result?' },
    hint:     { pt: 'Pense em daqui a um ano, com outra equipe e a ferramenta já atualizada.',
                en: 'Think a year from now, with a different team and the tool already updated.' },
    formalName: { pt: 'Transparência e reprodutibilidade', en: 'Transparency and reproducibility' },
    help:     { pt: 'Alta: dados e modelo abertos, resultado estável. Parcial: dependência de dados fechados ou variabilidade moderada. Baixa: dados fechados e alta variabilidade estocástica.',
                en: 'High: open data and model, stable result. Partial: dependence on closed data or moderate variability. Low: closed data and high stochastic variability.' },
    options: [
      { id: 'high', label: { pt: 'Sim, está tudo registrado', en: 'Yes, everything is recorded' },
        desc: { pt: 'Comandos, versões, configurações e materiais de referência ficam guardados.',
                en: 'Prompts, versions, settings and reference materials are all kept.' },
        formal: { pt: 'Alta', en: 'High' }, icon: 'archive', score: 10 },
      { id: 'partial', label: { pt: 'Mais ou menos, chegaria perto', en: 'Roughly, it would come close' },
        desc: { pt: 'Parte do caminho está anotada, ou a ferramenta é um serviço que muda sem avisar.',
                en: 'Part of the path is written down, or the tool is a service that changes without notice.' },
        formal: { pt: 'Parcial', en: 'Partial' }, icon: 'half', score: 50 },
      { id: 'low', label: { pt: 'Não, seria outro resultado', en: 'No, it would be a different result' },
        desc: { pt: 'Nada foi anotado, ou a ferramenta nunca devolve o mesmo material duas vezes.',
                en: 'Nothing was written down, or the tool never returns the same material twice.' },
        formal: { pt: 'Baixa', en: 'Low' }, icon: 'ghost', score: 90 }
    ]
  },

  {
    id: 'perceptibility', dim: 'risk', sq: 'SQ17', step: 4, multi: false, required: true,
    icon: 'eye',
    question: { pt: 'Você vai avisar o público que usou IA?',
                en: 'Will you tell the audience that you used AI?' },
    hint:     { pt: 'Vale crédito, cartela final, selo ou legenda.',
                en: 'A credit, end card, label or caption all count.' },
    formalName: { pt: 'Perceptibilidade', en: 'Perceptibility' },
    help:     { pt: 'Explícita: intenção de sinalizar a origem sintética. Ausente: intenção de não sinalizar, buscando imperceptibilidade. Não informada: intenção não declarada.',
                en: 'Explicit: intention to signal synthetic origin. Absent: intention not to signal, pursuing imperceptibility. Not informed: intention not declared.' },
    options: [
      { id: 'explicit', label: { pt: 'Sim, o público vai saber', en: 'Yes, the audience will know' },
        desc: { pt: 'Há crédito ou aviso na peça, ou o visual deixa claro, de propósito, que é IA.',
                en: 'There is a credit or notice in the piece, or the look makes it clear, on purpose, that it is AI.' },
        formal: { pt: 'Explícita', en: 'Explicit' }, icon: 'eye', score: 10 },
      { id: 'absent', label: { pt: 'Não, quero que passe despercebido', en: 'No, I want it to go unnoticed' },
        desc: { pt: 'A ideia é que ninguém perceba o que foi gerado por IA.',
                en: 'The idea is that nobody notices what was generated by AI.' },
        formal: { pt: 'Ausente', en: 'Absent' }, icon: 'eyeoff', score: 85 },
      { id: 'unreported', label: { pt: 'Ainda não decidimos', en: 'We have not decided yet' },
        desc: { pt: 'A equipe não conversou sobre isso ou ainda está em dúvida.',
                en: 'The team has not talked about it or is still in doubt.' },
        formal: { pt: 'Não informada', en: 'Not informed' }, icon: 'question', score: 65, silence: true }
    ]
  }
];

/* Nome do dia a dia de cada faceta, para quem não conhece o termo acadêmico. */
const FACET_PLAIN = {
  stage:           { pt: 'Em que etapa a IA entra',  en: 'Which stage AI is used in' },
  autonomy:        { pt: 'Quem dá a palavra final',  en: 'Who has the final say' },
  interaction:     { pt: 'Como se comanda a ferramenta', en: 'How the tool is driven' },
  family:          { pt: 'Tipo de tecnologia',       en: 'Type of technology' },
  baseModel:       { pt: 'Ferramenta que cria o material', en: 'Tool that creates the material' },
  output:          { pt: 'O que ela entrega',        en: 'What it delivers' },
  infra:           { pt: 'Quem faz o trabalho pesado', en: 'Who does the heavy work' },
  bottleneck:      { pt: 'Maior problema',           en: 'Biggest problem' },
  authorship:      { pt: 'Autoria e crédito',        en: 'Authorship and credit' },
  bias:            { pt: 'Estereótipos',             en: 'Stereotypes' },
  labor:           { pt: 'Trabalho da equipe',       en: 'The team’s work' },
  reproducibility: { pt: 'Repetir o resultado',      en: 'Repeating the result' },
  perceptibility:  { pt: 'Aviso ao público',         en: 'Telling the audience' }
};

/* --- Modo estudo: as mesmas facetas, perguntadas sobre um artigo ------ */
const STUDY = {
  stage: {
    question: { pt: 'Que tarefa de produção o estudo quer substituir ou apoiar?', en: 'Which production task does the study aim to replace or support?' },
    hint:     { pt: 'Marque a etapa de cada tarefa que o estudo cita. Se ele não citar nenhuma, marque a etapa em que o material gerado seria usado.', en: 'Tick the stage of every task the study mentions. If it mentions none, tick the stage where the generated material would be used.' }
  },
  autonomy: {
    question: { pt: 'No sistema que o estudo descreve, quem dá a palavra final?', en: 'In the system the study describes, who has the final say?' },
    hint:     { pt: 'Veja quem escolhe a versão que vale: uma pessoa ou o próprio sistema.', en: 'Look at who picks the version that counts: a person or the system itself.' }
  },
  interaction: {
    question: { pt: 'Como a pessoa comanda a ferramenta, segundo o estudo?', en: 'How does a person drive the tool, according to the study?' },
    hint:     { pt: 'Vale a forma principal que o estudo descreve.', en: 'Use the main way the study describes.' }
  },
  family: {
    question: { pt: 'Que tipo de tecnologia o estudo diz usar?', en: 'What kind of technology does the study say it uses?' },
    hint:     { pt: 'Costuma estar no resumo ou na parte de método, com o nome “arquitetura”.', en: 'It is usually in the abstract or the method section, under the name “architecture”.' }
  },
  baseModel: {
    question: { pt: 'Que modelos criam o material no estudo?', en: 'Which models create the material in the study?' },
    hint:     { pt: 'Marque só os que criam. Versões contam como a mesma família (SDXL é Stable Diffusion). Os de apoio, como CLIP e ControlNet, vão no último campo.', en: 'Tick only those that create. Versions count as the same family (SDXL is Stable Diffusion). Helpers such as CLIP and ControlNet go in the last field.' }
  },
  output: {
    question: { pt: 'O que o sistema do estudo entrega?', en: 'What does the study’s system deliver?' },
    hint:     { pt: 'Marque tudo o que ele gera como resultado final.', en: 'Tick everything it generates as a final result.' }
  },
  infra: {
    question: { pt: 'Quem faz o trabalho pesado da IA, segundo o estudo?', en: 'Who does the heavy work of the AI, according to the study?' },
    hint:     { pt: 'Trabalho pesado é gerar o texto, a imagem, o som ou o vídeo. Se o estudo cita placa de vídeo própria, é a máquina de quem usa. Se cita serviço on-line ou API, é uma empresa.', en: 'Heavy work means generating the text, image, sound or video. If the study mentions its own graphics card, it is the user’s machine. If it mentions an online service or API, it is a company.' }
  },
  bottleneck: {
    question: { pt: 'Qual é o maior problema técnico que o estudo relata?', en: 'What is the biggest technical problem the study reports?' },
    hint:     { pt: 'Procure na parte de limitações. Escolha o principal e, no máximo, um segundo.', en: 'Look in the limitations section. Pick the main one and at most a second.' }
  },
  authorship: {
    question: { pt: 'O que o estudo diz sobre autoria e crédito?', en: 'What does the study say about authorship and credit?' },
    hint:     { pt: 'É sobre de quem é o material gerado: quem assina, quem recebe crédito e de quem são os direitos.', en: 'This is about who the generated material belongs to: who signs it, who gets credit and who holds the rights.' },
    gate: {
      question: { pt: 'O estudo trata do assunto?', en: 'Does the study address it?' },
      yes:      { pt: 'O texto fala de autoria, crédito ou direitos.', en: 'The text talks about authorship, credit or rights.' },
      no:       { pt: 'O texto não fala disso, mesmo que fique claro que uma pessoa controla o resultado.', en: 'The text does not mention it, even if a person clearly controls the result.' },
      then:     { pt: 'E o que ele diz?', en: 'And what does it say?' }
    }
  },
  bias: {
    question: { pt: 'Os autores conferiram se o material gerado repete estereótipos?', en: 'Did the authors check whether the generated material repeats stereotypes?' },
    hint:     { pt: 'Estereótipo é, por exemplo, todo médico gerado ser homem. Se os autores só sugeriram como corrigir, o problema continua.', en: 'A stereotype is, for example, every generated doctor being a man. If the authors only suggested a fix, the problem persists.' }
  },
  labor: {
    question: { pt: 'O que o estudo diz sobre o efeito no trabalho das pessoas?', en: 'What does the study say about the effect on people’s work?' },
    hint:     { pt: 'Marque que uma função é dispensada só se o estudo afirmar isso.', en: 'Tick that a role is removed only if the study states it.' }
  },
  reproducibility: {
    question: { pt: 'Com o que o estudo publica, dá para repetir o processo e chegar perto do mesmo resultado?', en: 'With what the study publishes, can the process be repeated with a similar result?' },
    hint:     { pt: 'Veja se os dados e o modelo são abertos e se o resultado muda muito a cada tentativa.', en: 'Check whether the data and the model are open and whether the result changes a lot at each attempt.' }
  },
  perceptibility: {
    question: { pt: 'O estudo diz se o público deve saber que houve uso de IA?', en: 'Does the study say whether the audience should know AI was used?' },
    hint:     { pt: 'Se ele não diz nada, marque a última opção.', en: 'If it says nothing, tick the last option.' }
  }
};

/* Alternativas em terceira pessoa, usadas no modo estudo. */
const STUDY_OPTIONS = {
  autonomy: {
    assistant: { label: { pt: "Uma pessoa: a ferramenta só executa uma tarefa", en: "A person: the tool only performs a task" }, desc: { pt: "O pedido é bem definido e alguém confere. Ex.: aumentar resolução, tirar um objeto da cena, limpar ruído, recortar um personagem.", en: "The request is well defined and someone checks it. E.g. upscaling, removing an object, cleaning noise, cutting out a character." } },
    collaborator: { label: { pt: "Uma pessoa: mas a ferramenta cria junto", en: "A person: but the tool creates with them" }, desc: { pt: "A ferramenta propõe, a pessoa ajusta e aprova no fim. Ex.: roteiro, concept art ou storyboard feitos em idas e vindas.", en: "The tool proposes, the person adjusts and approves in the end. E.g. script, concept art or storyboard made back and forth." } },
    autonomous: { label: { pt: "O sistema: decide quase tudo sozinho", en: "The system: it decides almost everything" }, desc: { pt: "A pessoa dá o comando e o sistema planeja, gera, escolhe entre as próprias opções e entrega a peça quase pronta.", en: "The person gives the command and the system plans, generates, picks among its own options and delivers a near-finished piece." } }
  },
  interaction: {
    prompt: { label: { pt: "Escrevendo o que quer", en: "Typing what they want" }, desc: { pt: "A pessoa descreve em texto e a ferramenta produz. Esse texto se chama prompt.", en: "The person describes it in text and the tool produces. That text is called a prompt." } },
    multimodal: { desc: { pt: "A pessoa entrega uma foto, um áudio ou um vídeo de referência junto com a instrução.", en: "The person hands over a reference photo, audio or video along with the instruction." } },
    api: { desc: { pt: "Um código aciona a ferramenta (API), ou ela funciona dentro de outro sistema.", en: "Code triggers the tool (API), or it runs inside another system." } }
  },
  family: {
    gan: { desc: { pt: "Tecnologia mais antiga, ainda usada em rosto, voz e efeitos pontuais.", en: "An older technology, still used for faces, voice and targeted effects." } },
    other: { desc: { pt: "O estudo diz qual é e ela não está nesta lista. Ex.: autoencoders, redes recorrentes.", en: "The study says which one and it is not on this list. E.g. autoencoders, recurrent networks." } },
    unknown: { label: { pt: "O estudo não informa", en: "The study does not say" }, desc: { pt: "O texto não diz que tecnologia usa.", en: "The text does not say which technology it uses." } }
  },
  baseModel: {
    unknown: { label: { pt: "O estudo não informa o modelo", en: "The study does not name the model" }, desc: { pt: "O texto não diz qual modelo cria o material.", en: "The text does not say which model creates the material." } }
  },
  infra: {
    local: { label: { pt: "A máquina de quem usa", en: "The user’s own machine" }, desc: { pt: "O modelo fica instalado nela. Exige placa de vídeo potente, e os arquivos não saem dali.", en: "The model is installed on it. Requires a powerful graphics card, and files never leave it." } },
    cloud: { label: { pt: "Uma empresa, em servidor remoto", en: "A company, on a remote server" }, desc: { pt: "A ferramenta só acessa o serviço pela internet e depende da empresa que o oferece.", en: "The tool only accesses the service over the internet and depends on the company offering it." } },
    hybrid: { desc: { pt: "Uma parte é feita na máquina de quem usa, e outra em um serviço acessado pela internet.", en: "One part is done on the user’s machine, and another by a service accessed over the internet." } }
  },
  bottleneck: {
    stability: { desc: { pt: "Trava, dá erro ou ignora o controle dado pela pessoa. Só variar o resultado a cada tentativa não conta aqui.", en: "It crashes, errors out or ignores the control given. Results merely varying between attempts does not count here." } },
    none: { label: { pt: "O estudo não relata problema sério", en: "The study reports no serious problem" }, desc: { pt: "A ferramenta faz o que o estudo se propõe a fazer.", en: "The tool does what the study sets out to do." } }
  },
  authorship: {
    low: { label: { pt: "A autoria é claramente das pessoas", en: "Authorship clearly belongs to people" }, desc: { pt: "O estudo fala do tema e não relata preocupação.", en: "The study addresses it and reports no concern." } },
    moderate: { label: { pt: "O tema é discutido, e há uma proteção", en: "It is discussed, and there is a safeguard" }, desc: { pt: "O estudo relata acordo, crédito definido, regra ou recurso que preserva a autoria.", en: "The study reports an agreement, a defined credit, a rule or a feature that preserves authorship." } },
    high: { desc: { pt: "Pelo estudo, não dá para dizer de quem é o resultado.", en: "From the study, one cannot tell whose the result is." } },
    unreported: { label: { pt: "O estudo não trata do assunto", en: "The study does not address it" }, desc: { pt: "O texto não fala de autoria, crédito ou direitos.", en: "The text does not mention authorship, credit or rights." } }
  },
  bias: {
    low: { label: { pt: "Conferiram e não acharam", en: "They checked and found none" }, desc: { pt: "Olharam o material e não viram estereótipos.", en: "They looked at the material and saw no stereotypes." } },
    moderate: { label: { pt: "Acharam e corrigiram", en: "They found some and fixed them" }, desc: { pt: "Fizeram algo para resolver, e não só sugeriram.", en: "They did something about it, not just suggested it." } },
    high: { label: { pt: "Acharam, e o problema continua", en: "They found some, and they are still there" }, desc: { pt: "Não corrigiram, ou só sugeriram como corrigir.", en: "They did not fix it, or only suggested how." } },
    recognized: { label: { pt: "Só avisam que pode acontecer", en: "They only warn it can happen" }, desc: { pt: "Falam do risco, mas não conferiram o material.", en: "They mention the risk but did not check the material." } },
    unreported: { label: { pt: "Não falam disso", en: "They do not mention it" }, desc: { pt: "O estudo não toca no assunto.", en: "The study does not bring it up." } }
  },
  output: {
    asset: { desc: { pt: "Uma parte que ainda será montada em outro programa: personagem 3D, movimento, textura.", en: "A part still to be assembled in another program: 3D character, motion, texture." } }
  },
  labor: {
    unreported: { label: { pt: "Não fala do assunto", en: "It does not address it" }, desc: { pt: "O texto não trata do efeito sobre o trabalho. Não é o mesmo que não haver efeito.", en: "The text does not address the effect on work. That is not the same as there being none." } }
  },
  reproducibility: {
    high: { label: { pt: "Sim, está tudo aberto e documentado", en: "Yes, everything is open and documented" }, desc: { pt: "Dados e modelo são abertos, e o resultado é estável.", en: "Data and model are open, and the result is stable." } },
    partial: { desc: { pt: "Depende de dados fechados, ou o resultado varia um pouco.", en: "It depends on closed data, or the result varies somewhat." } },
    low: { desc: { pt: "Os dados são fechados e o resultado varia muito a cada tentativa.", en: "The data are closed and the result varies a lot at each attempt." } }
  },
  perceptibility: {
    explicit: { label: { pt: "Sim, o público deve saber", en: "Yes, the audience should know" }, desc: { pt: "O estudo quer sinalizar que o material foi feito com IA.", en: "The study wants to signal that the material was made with AI." } },
    absent: { label: { pt: "Não, deve passar despercebido", en: "No, it should go unnoticed" }, desc: { pt: "O estudo busca que ninguém perceba o que foi gerado.", en: "The study aims for nobody to notice what was generated." } },
    unreported: { label: { pt: "O estudo não diz", en: "The study does not say" }, desc: { pt: "O texto não fala em avisar nem em esconder.", en: "The text mentions neither telling nor hiding." } }
  }
};

/* --- Vereditos por tópico ----------------------------------------------
   Sete frentes fixas. O nível (ok | warn | alert) é escolhido pela função
   level(a), que recebe o objeto de respostas.
   ----------------------------------------------------------------------- */
/* Depois da ação imediata de cada veredito: o que conferir antes de entregar e
   o que fazer se não resolver. São sugestões práticas, não achados da pesquisa. */
const ROUTES = {
  authorship: {
    warn: [{ pt: 'Mostre essa linha a quem encomendou o trabalho e peça um “de acordo” por escrito.', en: 'Show that line to whoever commissioned the work and ask for a written OK.' },
           { pt: 'Se não houver acordo, não entregue o material gerado como peça final: use como rascunho e refaça com autoria definida.', en: 'If there is no agreement, do not deliver the generated material as final: use it as a draft and remake it with a defined author.' }],
    alert: [{ pt: 'Guarde o comando usado, os arquivos gerados e o que uma pessoa mudou depois.', en: 'Keep the prompt, the generated files and what a person changed afterwards.' },
            { pt: 'Se a licença não permitir vender ou ninguém puder responder pela peça, troque de ferramenta ou faça esse trecho sem IA.', en: 'If the licence does not allow selling or nobody can answer for the piece, change tools or make that part without AI.' }],
  },
  bias: {
    warn: [{ pt: 'Peça a alguém de fora da equipe, de preferência do grupo retratado, para ver o material.', en: 'Ask someone outside the team, ideally from the group portrayed, to look at the material.' },
           { pt: 'Se aparecer estereótipo e não der para corrigir, troque a cena ou faça essa parte sem IA.', en: 'If a stereotype shows up and cannot be corrected, change the scene or make that part without AI.' }],
    silent: [{ pt: 'Peça a alguém que não gerou o material para fazer a mesma conferência na versão final.', en: 'Ask someone who did not generate the material to do the same check on the final version.' },
           { pt: 'Se o mesmo estereótipo se repetir, mude o comando e gere de novo, ou faça essa parte sem IA.', en: 'If the same stereotype keeps coming up, change the prompt and generate again, or make that part without AI.' }],
    alert: [{ pt: 'Mostre a versão corrigida a alguém do grupo retratado e pergunte se o problema saiu.', en: 'Show the corrected version to someone from the group portrayed and ask whether the problem is gone.' },
           { pt: 'Se o estereótipo continuar, não use esse material: troque de ferramenta ou faça essa parte sem IA.', en: 'If the stereotype is still there, do not use that material: change tools or make that part without AI.' }],
  },
  labor: {
    silent: [{ pt: 'Diga à equipe quais tarefas passam para a ferramenta e quem passa a revisar.', en: 'Tell the team which tasks move to the tool and who now reviews.' },
             { pt: 'Se houver discordância, mantenha o jeito antigo nessa tarefa até combinar.', en: 'If there is disagreement, keep the old way for that task until you agree.' }],
    warn: [{ pt: 'Confirme com a pessoa se o novo volume de revisão cabe no prazo.', en: 'Confirm with the person that the new review load fits the schedule.' },
           { pt: 'Se a revisão tomar mais tempo que a tarefa antiga, use a ferramenta só nas partes em que ela ajuda.', en: 'If reviewing takes longer than the old task, use the tool only where it helps.' }],
    alert: [{ pt: 'Registre por escrito o que foi combinado com a pessoa afetada.', en: 'Put in writing what was agreed with the affected person.' },
            { pt: 'Se não houver outra função nem acordo, reveja se a troca vale o que a equipe perde.', en: 'If there is no other role or agreement, reconsider whether the switch is worth what the team loses.' }],
  },
  reproducibility: {
    warn: [{ pt: 'Refaça um trecho usando só as anotações e compare com o aprovado.', en: 'Remake one part using only the notes and compare it with the approved one.' },
           { pt: 'Se sair diferente, não gere de novo o que já foi aprovado: edite o arquivo guardado.', en: 'If it comes out different, do not regenerate what was approved: edit the stored file.' }],
    alert: [{ pt: 'Peça a outra pessoa da equipe para refazer um trecho com o seu registro.', en: 'Ask someone else on the team to remake one part from your log.' },
            { pt: 'Se não der para repetir, avise o cliente que mudanças futuras podem exigir refazer a peça inteira.', en: 'If it cannot be repeated, tell the client that later changes may require remaking the whole piece.' }],
  },
  perceptibility: {
    warn: [{ pt: 'Escreva a frase do aviso e combine onde ela aparece.', en: 'Write the notice and agree where it appears.' },
           { pt: 'Se a equipe não chegar a uma decisão, avise: é a opção que menos expõe a peça.', en: 'If the team cannot decide, disclose: it is the option that exposes the piece least.' }],
    alert: [{ pt: 'Confira se o aviso está na peça e na descrição de onde ela será publicada.', en: 'Check that the notice is in the piece and in the description where it is published.' },
            { pt: 'Se não puder avisar e a cena parecer real, não use o material gerado nela.', en: 'If you cannot disclose and the scene looks real, do not use the generated material there.' }],
  },
  bottleneck: {
    warn: [{ pt: 'Teste o trecho mais difícil da peça, na duração e no tamanho finais.', en: 'Test the hardest part of the piece at its final length and size.' },
           { pt: 'Se o problema continuar, teste outra ferramenta nesse trecho ou faça essa parte sem IA.', en: 'If the problem persists, test another tool for that part or make it without AI.' }],
    alert: [{ pt: 'Assista à peça inteira quadro a quadro nos cortes e nos rostos, com alguém que não a gerou.', en: 'Watch the whole piece frame by frame at cuts and faces, with someone who did not generate it.' },
            { pt: 'Se a imagem continuar mudando, teste outra ferramenta nesse trecho ou filme essa parte.', en: 'If the image still changes, test another tool for that part or film it.' }],
  },
  dependency: {
    warn: [{ pt: 'Confirme que os arquivos aprovados estão guardados fora da plataforma.', en: 'Confirm that approved files are stored outside the platform.' },
           { pt: 'Se o serviço mudar ou sair do ar, tenha anotada uma segunda ferramenta que faça a mesma etapa.', en: 'If the service changes or goes offline, have a second tool noted for the same step.' }],
    alert: [{ pt: 'Leia o que as regras do serviço dizem sobre preço, uso comercial e guarda dos arquivos.', en: 'Read what the service terms say about price, commercial use and file storage.' },
            { pt: 'Se não houver alternativa, diga o risco ao cliente e combine o que acontece se o serviço parar.', en: 'If there is no alternative, tell the client the risk and agree what happens if the service stops.' }],
  },
};

const VERDICTS = [
  {
    id: 'authorship', icon: 'signature',
    title: { pt: 'Autoria e crédito', en: 'Authorship and credit' },
    level: a => ({ low: 'ok', moderate: 'ok', high: 'alert', unreported: 'warn' })[a.authorship] || 'warn',
    body: {
      ok:   { pt: 'Dá para dizer qual pessoa tomou as decisões criativas, e é isso que sustenta o crédito na peça. Mantenha anotado quem decidiu o quê.',
              en: 'You can tell which person made the creative decisions, and that is what sustains the credit on the piece. Keep a note of who decided what.' },
      warn: { pt: 'Ainda não está combinado de quem é o material gerado. Até lá, cada entrega reabre a discussão sobre quem assina e o que pode ser reutilizado.',
              en: 'It is not agreed yet whose the generated material is. Until then, every delivery reopens the discussion of who signs it and what can be reused.' },
      alert:{ pt: 'O material sai pronto da ferramenta e ninguém é o autor definido. É a situação mais arriscada: sem saber em que obras o modelo se apoiou, você não consegue garantir ao cliente que a peça está livre para uso.',
              en: 'The material comes out finished and nobody is its defined author. This is the riskiest situation: without knowing which works the model leaned on, you cannot assure the client the piece is clear for use.' }
    },
    action: {
      ok:   { pt: 'Registre no contrato da equipe quem responde pelas decisões tomadas com ajuda de IA.',
              en: 'Record in the team contract who answers for decisions made with help from AI.' },
      warn: { pt: 'Antes da próxima entrega, defina em uma linha quem assina o material gerado e o que a produtora pode reutilizar dele.',
              en: 'Before the next delivery, define in one line who signs the generated material and what the studio may reuse from it.' },
      alert:{ pt: 'Faça uma pessoa aprovar o material e anote quem foi. Confira também se a licença da ferramenta permite vender o que ela gera.',
              en: 'Have a person approve the material and note who it was. Also check whether the tool’s licence lets you sell what it generates.' }
    }
  },
  {
    /* Mesma régua de autoria: tratado é tranquilo, em aberto pede atenção,
       encontrado e não resolvido é crítico. */
    id: 'bias', icon: 'balance',
    title: { pt: 'Estereótipos', en: 'Stereotypes' },
    level: a => ({ low: 'ok', moderate: 'ok', recognized: 'warn', unreported: 'warn', high: 'alert' })[a.bias] || 'warn',
    textKey: a => (a.bias === 'moderate' ? 'fixed' : a.bias && a.bias !== 'unreported' ? null : 'silent'),
    body: {
      ok: { pt: 'Alguém conferiu o material gerado e não encontrou problema relevante. Isso vale para o que foi conferido: material novo pede nova conferência.', en: 'Someone checked the generated material and found no relevant problem. That holds for what was checked: new material needs a new check.' },
      fixed: { pt: 'Apareceram estereótipos, e a equipe corrigiu. A ferramenta continua com a mesma tendência, então eles podem voltar no próximo material.', en: 'Stereotypes showed up and the team corrected them. The tool still leans the same way, so they may come back in the next material.' },
      warn: { pt: 'A equipe sabe que a ferramenta pode repetir estereótipos, mas ninguém conferiu o material. Saber do risco não mostra se ele aconteceu nesta peça.', en: 'The team knows the tool may repeat stereotypes, but nobody checked the material. Knowing the risk does not show whether it happened in this piece.' },
      silent: { pt: 'Ninguém olhou ainda se o material repete estereótipos. Não falar do assunto não quer dizer que o problema não exista.', en: 'Nobody has looked yet at whether the material repeats stereotypes. Not talking about it does not mean the problem is not there.' },
      alert: { pt: 'A conferência encontrou estereótipos, e eles ainda não foram corrigidos. Se a peça sair assim, ela repete uma imagem injusta de um grupo de pessoas e fica exposta a críticas.', en: 'The check found stereotypes, and they have not been corrected yet. If the piece goes out like this, it repeats an unfair picture of a group of people and is open to criticism.' }
    },
    action: {
      ok: { pt: 'Anote o que foi conferido e repita a conferência quando gerar personagens ou lugares novos.', en: 'Note what was checked and repeat the check when you generate new characters or places.' },
      fixed: { pt: 'Guarde o que resolveu (comando, versão ou material trocado) e use de novo nas próximas cenas.', en: 'Keep what solved it (prompt, version or replaced material) and use it again in the next scenes.' },
      warn: { pt: 'Separe o material já gerado e veja quem aparece em cada papel: gênero, cor da pele, idade, sotaque e lugar.', en: 'Gather the material generated so far and see who appears in each role: gender, skin colour, age, accent and place.' },
      silent: { pt: 'Junte o material já gerado e olhe lado a lado quem aparece como chefe, vilão, médico ou empregado. Anote o que se repete.', en: 'Put the generated material side by side and look at who appears as boss, villain, doctor or servant. Note what repeats.' },
      alert: { pt: 'Descreva no comando quem são as pessoas da cena, gere de novo as partes com problema e escolha as versões sem o estereótipo.', en: 'Describe in the prompt who the people in the scene are, generate the problem parts again and choose the versions without the stereotype.' }
    }
  },
  {
    id: 'labor', icon: 'people',
    title: { pt: 'Trabalho da equipe', en: 'Team’s work' },
    level: a => ({ assistive: 'ok', reconfiguring: 'warn', substitutive: 'alert' })[a.labor] || 'warn',
    textKey: a => (a.labor === 'unreported' ? 'silent' : null),
    body: {
      silent: { pt: 'Ninguém tratou ainda do efeito sobre o trabalho da equipe. Não falar do assunto não quer dizer que não haja efeito.',
                en: 'Nobody has addressed the effect on the team’s work yet. Not talking about it does not mean there is no effect.' },
      ok:   { pt: 'A ferramenta tira o peso das tarefas repetitivas e ninguém perde a função. É o uso mais fácil de defender diante da equipe.',
              en: 'The tool takes the weight off repetitive tasks and nobody loses their role. This is the easiest use to defend to the team.' },
      warn: { pt: 'A função muda: a pessoa executa menos e escolhe e revisa mais. É a mudança mais comum nos estudos sobre o tema, e precisa ser combinada com quem faz o trabalho.',
              en: 'The role changes: the person executes less and chooses and reviews more. This is the most common change in studies on the subject, and it must be agreed with whoever does the work.' },
      alert:{ pt: 'Uma função deixa de ser contratada por causa da ferramenta. Além do efeito sobre as pessoas, a equipe perde quem sabia fazer aquela tarefa.',
              en: 'A role stops being hired because of the tool. Beyond the effect on people, the team loses whoever knew how to do that task.' }
    },
    action: {
      silent: { pt: 'Converse com quem faz a tarefa hoje e registre o que muda antes de ampliar o uso.',
                en: 'Talk to whoever does the task today and record what changes before expanding use.' },
      ok:   { pt: 'Meça o tempo economizado e devolva parte dele à etapa criativa, não só ao cronograma.',
              en: 'Measure the time saved and give part of it back to the creative stage, not just to the schedule.' },
      warn: { pt: 'Escreva qual é a nova função e ajuste o pagamento ao que passou a ser exigido.',
              en: 'Write down what the new role is and adjust the pay to what is now required.' },
      alert:{ pt: 'Confira contratos e acordos do sindicato antes de confirmar a mudança, e pense em treinar a pessoa para outra função em vez de dispensar.',
              en: 'Check contracts and union agreements before confirming the change, and consider training the person for another role instead of dismissal.' }
    }
  },
  {
    id: 'reproducibility', icon: 'repeat',
    title: { pt: 'Conseguir repetir o resultado', en: 'Being able to repeat the result' },
    level: a => ({ high: 'ok', partial: 'warn', low: 'alert' })[a.reproducibility] || 'warn',
    body: {
      ok:   { pt: 'Seu processo está bem anotado e pode ser retomado depois. Em uma série, é isso que mantém o mesmo visual entre os episódios.',
              en: 'Your process is well recorded and can be resumed later. On a series, this is what keeps the same look across episodes.' },
      warn: { pt: 'Parte do caminho está anotada, mas o resultado pode mudar. Uma atualização da ferramenta no meio do projeto já basta para o material sair diferente.',
              en: 'Part of the path is written down, but the result may change. A tool update mid-project is enough for the material to come out different.' },
      alert:{ pt: 'Não dá para refazer o caminho. Se o cliente pedir uma mudança daqui a três meses, você começa do zero e o material novo não vai combinar com o que já foi entregue.',
              en: 'The path cannot be retraced. If the client asks for a change in three months, you start from scratch and the new material will not match what was already delivered.' }
    },
    action: {
      ok:   { pt: 'Guarde essas anotações junto do projeto de edição, não em uma pasta pessoal.',
              en: 'Keep those notes alongside the edit project, not in a personal folder.' },
      warn: { pt: 'Anote a versão da ferramenta, evite atualizar no meio do projeto e guarde os arquivos aprovados na maior resolução.',
              en: 'Note the tool version, avoid updating mid-project and keep the approved files at the highest resolution.' },
      alert:{ pt: 'Comece hoje um registro simples: comando usado, data, versão da ferramenta e arquivo gerado. Quatro colunas em uma planilha já resolvem.',
              en: 'Start a simple log today: prompt used, date, tool version and generated file. Four columns in a spreadsheet are enough.' }
    }
  },
  {
    id: 'perceptibility', icon: 'eye',
    title: { pt: 'Avisar o público', en: 'Telling the audience' },
    level: a => ({ explicit: 'ok', unreported: 'warn', absent: 'alert' })[a.perceptibility] || 'warn',
    body: {
      ok:   { pt: 'O público sabe que houve IA. Isso protege a peça de questionamentos depois e acompanha as regras que já começaram a exigir esse aviso.',
              en: 'The audience knows AI was used. That protects the piece from later challenges and keeps up with rules that have begun to require such notice.' },
      warn: { pt: 'Ainda não se decidiu se o público será avisado. Quase metade dos 60 estudos da pesquisa também não diz. O risco é a decisão acontecer sozinha no dia da entrega.',
              en: 'It is not decided yet whether the audience will be told. Nearly half of the 60 studies in the research do not say either. The risk is the decision making itself on delivery day.' },
      alert:{ pt: 'A ideia é que ninguém perceba o que foi feito com IA. É a escolha que mais expõe a peça a críticas e a problemas com regras, e quanto mais real o resultado, mais pesa não avisar.',
              en: 'The idea is that nobody notices what was made with AI. This choice exposes the piece the most to criticism and rule problems, and the more real the result, the heavier it is not to tell.' }
    },
    action: {
      ok:   { pt: 'Use o mesmo aviso em todas as peças, nos créditos finais ou na ficha técnica.',
              en: 'Use the same notice on every piece, in the end credits or the spec sheet.' },
      warn: { pt: 'Decida agora, e não na entrega. Uma linha na ficha técnica costuma bastar e evita a discussão depois.',
              en: 'Decide now, not at delivery. One line in the spec sheet usually suffices and heads off the later argument.' },
      alert:{ pt: 'Antes de finalizar, confira o que o canal, a plataforma e o anunciante exigem de aviso, e guarde uma lista do que foi gerado.',
              en: 'Before finishing, check what notice the channel, the platform and the advertiser require, and keep a list of what was generated.' }
    }
  },
  {
    id: 'bottleneck', icon: 'alert',
    title: { pt: 'Maior problema técnico', en: 'Biggest technical problem' },
    level: a => {
      const b = a.bottleneck || [];
      if (!b.length || (b.length === 1 && b[0] === 'none')) return 'ok';
      if (b.includes('temporal')) return 'alert';
      return 'warn';
    },
    body: {
      ok:   { pt: 'Você não apontou problema sério no uso atual. Se o projeto crescer, este costuma ser o primeiro ponto a mudar.',
              en: 'You reported no serious problem in the current use. If the project grows, this is usually the first point to change.' },
      warn: { pt: 'Existe um problema, mas dá para contornar mudando o jeito de trabalhar. O importante é não descobrir o limite na véspera da entrega.',
              en: 'There is a problem, but you can work around it by changing how you work. What matters is not finding the limit the day before delivery.' },
      alert:{ pt: 'A imagem muda de um quadro para o outro: rosto, roupa ou luz não se mantêm. É o problema técnico específico mais comum na pesquisa (16 dos 60 estudos) e o que mais separa um teste de um vídeo que dá para entregar.',
              en: 'The image changes from one frame to the next: face, clothing or light do not hold. It is the most common specific technical problem in the research (16 of 60 studies) and what most separates a test from a video you can deliver.' }
    },
    action: {
      ok:   { pt: 'Antes de fechar o cronograma, teste a ferramenta com a duração real da peça.',
              en: 'Before locking the schedule, test the tool at the piece’s real duration.' },
      warn: { pt: 'Reserve tempo no cronograma para refazer o que sair errado por causa desse problema.',
              en: 'Set aside time in the schedule to redo whatever goes wrong because of this problem.' },
      alert:{ pt: 'Faça cenas curtas, com mais cortes e um visual menos realista. Se a ferramenta tiver o campo “semente” (um número que ajuda a repetir o resultado), use sempre o mesmo. No fim, peça a alguém para conferir se rosto, roupa e luz continuam iguais.',
              en: 'Make short scenes, with more cuts and a less realistic look. If the tool has a “seed” field (a number that helps repeat a result), always use the same one. At the end, ask someone to check that faces, clothes and light stay the same.' }
    }
  },
  {
    id: 'dependency', icon: 'server',
    title: { pt: 'Dependência de outras empresas', en: 'Dependence on other companies' },
    level: a => {
      const closed = (a.baseModel || []).filter(m => ['gpt', 'mj', 'dalle', 'video'].includes(m)).length;
      const unknown = (a.baseModel || []).includes('unknown') || a.family === 'unknown';
      if (closed >= 2 || (closed >= 1 && a.infra === 'cloud')) return 'alert';
      if (closed === 1 || unknown || a.infra === 'cloud') return 'warn';
      return 'ok';
    },
    body: {
      ok:   { pt: 'Você não marcou serviço fechado, e pelo menos parte do trabalho da IA é feita na sua máquina. É a situação em que a decisão de outra empresa menos atrapalha.',
              en: 'You ticked no closed service, and at least part of the AI’s work is done on your machine. It is the situation where another company’s decision gets in the way the least.' },
      warn: { pt: 'Parte do trabalho pode depender de um serviço que você não controla: preço, acesso e resultado podem mudar sem aviso no meio do projeto.',
              en: 'Part of the work may depend on a service you do not control: price, access and results can change without notice mid-project.' },
      alert:{ pt: 'Sua entrega se apoia em serviços fechados, que pertencem a poucas empresas. Se uma delas mudar o preço, as regras ou sair do ar, o projeto para.',
              en: 'Your delivery rests on closed services owned by a few companies. If one of them changes its price or rules, or goes offline, the project stops.' }
    },
    action: {
      ok:   { pt: 'Anote que computador e que programas são necessários, para outra máquina conseguir repetir o trabalho.',
              en: 'Note which computer and programs are needed, so that another machine can repeat the work.' },
      warn: { pt: 'Baixe e guarde os arquivos aprovados na maior resolução. Não conte com eles continuarem na plataforma.',
              en: 'Download and keep the approved files at the highest resolution. Do not count on them staying on the platform.' },
      alert:{ pt: 'Some quanto cada serviço custa por mês e teste uma alternativa para a etapa mais importante antes de prometer prazo ao cliente.',
              en: 'Add up what each service costs per month and test an alternative for the most important stage before promising the client a deadline.' }
    }
  }
];

/* --- Recomendações condicionais ---------------------------------------- */
/* --- Lista "Onde estão os problemas": contagem e motivo de cada nível --- */
const TOPIC_SUM = {
  alert: {
    none: { pt: 'Nenhum dos {total} temas tem problema sério.', en: 'None of the {total} topics has a serious problem.' },
    one:  { pt: '1 dos {total} temas tem problema sério (Crítico).', en: '1 of the {total} topics has a serious problem (Critical).' },
    many: { pt: '{n} dos {total} temas têm problema sério (Crítico).', en: '{n} of the {total} topics have a serious problem (Critical).' },
    all:  { pt: 'Os {total} temas têm problema sério (Crítico).', en: 'All {total} topics have a serious problem (Critical).' }
  },
  warn: {
    one:  { pt: '1 pede atenção.', en: '1 calls for attention.' },
    many: { pt: '{n} pedem atenção.', en: '{n} call for attention.' }
  },
  ok: {
    one:  { pt: '1 está tranquilo.', en: '1 is clear.' },
    many: { pt: '{n} estão tranquilos.', en: '{n} are clear.' }
  }
};
const TOPIC_WHY = {
  authorship: {
    ok:    { pt: 'Está claro ou combinado de quem é o material.', en: 'It is clear or agreed whose the material is.' },
    warn:  { pt: 'Falta combinar de quem é o material gerado.', en: 'Whose the generated material is still has to be agreed.' },
    alert: { pt: 'Não dá para dizer quem é o autor do material.', en: 'Nobody can say who the author of the material is.' }
  },
  bias: {
    ok: { pt: 'O material foi conferido e não apareceu problema relevante.', en: 'The material was checked and no relevant problem showed up.' },
    fixed: { pt: 'Apareceram estereótipos, e eles foram corrigidos.', en: 'Stereotypes showed up and were corrected.' },
    warn: { pt: 'O risco é conhecido, mas ninguém conferiu o material.', en: 'The risk is known, but nobody checked the material.' },
    silent: { pt: 'Ninguém tratou ainda do risco de repetir estereótipos.', en: 'Nobody has addressed the risk of repeating stereotypes yet.' },
    alert: { pt: 'Foram encontrados estereótipos, e o problema continua.', en: 'Stereotypes were found, and the problem is still there.' }
  },
  labor: {
    silent: { pt: 'Ninguém conversou ainda sobre o efeito no trabalho da equipe.', en: 'Nobody has talked yet about the effect on the team’s work.' },
    ok:    { pt: 'A IA poupa tempo e ninguém perde a função.', en: 'AI saves time and nobody loses their role.' },
    warn:  { pt: 'A IA muda o que as pessoas fazem no dia a dia.', en: 'AI changes what people do day to day.' },
    alert: { pt: 'A IA dispensa uma função que existia antes.', en: 'AI does away with a role that existed before.' }
  },
  reproducibility: {
    ok:    { pt: 'Está tudo anotado: dá para refazer o mesmo resultado.', en: 'Everything is written down: the same result can be made again.' },
    warn:  { pt: 'Só parte está anotada: ao refazer, o resultado pode mudar.', en: 'Only part is written down: made again, the result may change.' },
    alert: { pt: 'Não dá para refazer: sairia outro resultado.', en: 'It cannot be made again: the result would be different.' }
  },
  perceptibility: {
    ok:    { pt: 'O público vai saber que houve IA.', en: 'The audience will know AI was used.' },
    warn:  { pt: 'Falta decidir se o público será avisado.', en: 'Whether the audience will be told is still to be decided.' },
    alert: { pt: 'O público não será avisado de que houve IA.', en: 'The audience will not be told AI was used.' }
  },
  bottleneck: {
    ok:    { pt: 'Nenhum problema técnico sério até agora.', en: 'No serious technical problem so far.' },
    warn:  { pt: 'Existe um problema, mas dá para contornar.', en: 'There is a problem, but you can work around it.' },
    alert: { pt: 'A imagem muda de um quadro para o outro.', en: 'The image changes from one frame to the next.' }
  },
  dependency: {
    ok:    { pt: 'Nenhum serviço fechado foi marcado, e pelo menos parte do trabalho da IA é feita na própria máquina.', en: 'No closed service was ticked, and at least part of the AI’s work is done on your own machine.' },
    warn:  { pt: 'Parte do trabalho pode depender de uma empresa de fora.', en: 'Part of the work may depend on an outside company.' },
    alert: { pt: 'O trabalho se apoia em serviços fechados: se a empresa mudar as regras, o projeto para.', en: 'The work rests on closed services: if the company changes the rules, the project stops.' }
  }
};

/* --- Vereditos de um estudo: o que o artigo diz, sem falar como se fosse um
   projeto de quem lê. why aparece na lista de problemas; why e so formam a
   explicação; act troca o conselho que supõe uma produção em andamento. --- */
const STUDY_VERDICTS = {
  authorship: {
    ok: {
      why: { pt: 'O estudo deixa claro de quem é o material, ou mostra um acordo sobre isso.', en: 'The study makes clear whose the material is, or shows an agreement about it.' },
      so: { pt: 'É isso que permite dar crédito a uma pessoa quando a ferramenta é usada em uma peça.', en: 'That is what lets a person be credited when the tool is used on a piece.' }
    },
    warn: {
      why: { pt: 'O estudo não diz de quem é o material gerado.', en: 'The study does not say whose the generated material is.' },
      so: { pt: 'Quem usar a ferramenta vai ter que decidir por conta própria quem assina e o que pode ser reutilizado.', en: 'Whoever uses the tool will have to decide on their own who signs it and what can be reused.' },
      act: { pt: 'Antes de entregar qualquer peça, defina em uma linha quem assina o material gerado e o que a produtora pode reutilizar dele.', en: 'Before delivering any piece, define in one line who signs the generated material and what the studio may reuse from it.' }
    },
    alert: {
      why: { pt: 'Pelo estudo, não dá para dizer de quem é o resultado.', en: 'From the study, nobody can say whose the result is.' },
      so: { pt: 'É a situação mais arriscada: o material sai pronto e, sem saber em que obras o modelo se apoiou, ninguém garante que a peça está livre para uso.', en: 'This is the riskiest situation: the material comes out finished and, without knowing which works the model leaned on, nobody can assure the piece is clear for use.' }
    }
  },
  bias: {
    ok: {
      why: { pt: 'Os autores conferiram o material e não acharam estereótipos.', en: 'The authors checked the material and found no stereotypes.' },
      so: { pt: 'Isso vale para os testes que eles fizeram. Outro uso da ferramenta pede nova conferência.', en: 'That holds for the tests they ran. Another use of the tool needs a new check.' }
    },
    fixed: {
      why: { pt: 'O estudo encontrou estereótipos e corrigiu.', en: 'The study found stereotypes and corrected them.' },
      so: { pt: 'A correção vale para os testes do estudo. Em outro material, eles podem voltar.', en: 'The correction holds for the study’s tests. In other material, they may come back.' },
      act: { pt: 'Veja no estudo como os autores corrigiram e use o mesmo cuidado no material novo.', en: 'See in the study how the authors corrected it and take the same care with new material.' }
    },
    warn: {
      why: { pt: 'O estudo avisa que pode haver estereótipos, mas não conferiu.', en: 'The study warns that there may be stereotypes, but did not check.' },
      so: { pt: 'Sem conferência, não dá para saber se a ferramenta repete estereótipos nem com que frequência.', en: 'Without a check, there is no way to know whether the tool repeats stereotypes, or how often.' },
      act: { pt: 'Gere alguns testes antes de adotar a ferramenta e veja quem aparece em cada papel: gênero, cor da pele, idade, sotaque e lugar.', en: 'Generate a few tests before adopting the tool and see who appears in each role: gender, skin colour, age, accent and place.' }
    },
    silent: {
      why: { pt: 'O estudo não fala de estereótipos.', en: 'The study does not mention stereotypes.' },
      so: { pt: 'Não falar do assunto não quer dizer que o problema não exista: quer dizer que falta informação.', en: 'Not talking about it does not mean the problem is not there: it means information is missing.' },
      act: { pt: 'Gere alguns testes antes de adotar a ferramenta e olhe lado a lado quem aparece como chefe, vilão, médico ou empregado.', en: 'Generate a few tests before adopting the tool and look side by side at who appears as boss, villain, doctor or servant.' }
    },
    alert: {
      why: { pt: 'O estudo encontrou estereótipos, e o problema continua.', en: 'The study found stereotypes, and they are still there.' },
      so: { pt: 'Os autores não corrigiram, ou só sugeriram como corrigir. Quem usar a ferramenta deve esperar o mesmo problema.', en: 'The authors did not correct it, or only suggested how. Whoever uses the tool should expect the same problem.' }
    }
  },
  labor: {
    silent: {
      why: { pt: 'O estudo não trata do efeito sobre o trabalho.', en: 'The study does not address the effect on work.' },
      so: { pt: 'Não falar do assunto não quer dizer que não haja efeito.', en: 'Not talking about it does not mean there is no effect.' },
      act: { pt: 'Converse com quem faz a tarefa hoje e registre o que vai mudar antes de adotar a ferramenta.', en: 'Talk to whoever does the task today and record what will change before adopting the tool.' }
    },
    ok: {
      why: { pt: 'Pelo estudo, a ferramenta poupa tempo e ninguém perde a função.', en: 'According to the study, the tool saves time and nobody loses their role.' },
      so: { pt: 'É o uso mais fácil de defender diante de uma equipe.', en: 'This is the easiest use to defend to a team.' }
    },
    warn: {
      why: { pt: 'Pelo estudo, a ferramenta muda o que a pessoa faz no dia a dia.', en: 'According to the study, the tool changes what the person does day to day.' },
      so: { pt: 'Ela executa menos e escolhe e revisa mais. É a mudança mais comum nos estudos sobre o tema.', en: 'They execute less and choose and review more. This is the most common change in studies on the subject.' }
    },
    alert: {
      why: { pt: 'O estudo afirma que a ferramenta dispensa uma função.', en: 'The study states that the tool removes a role.' },
      so: { pt: 'Além do efeito sobre as pessoas, a equipe que usar a ferramenta perde quem sabia fazer aquela tarefa.', en: 'Beyond the effect on people, a team that uses the tool loses whoever knew how to do that task.' }
    }
  },
  reproducibility: {
    ok: {
      why: { pt: 'O estudo abre os dados e o modelo, e o resultado é estável.', en: 'The study opens its data and model, and the result is stable.' },
      so: { pt: 'Outra pessoa consegue repetir o processo e chegar a um resultado parecido.', en: 'Someone else can repeat the process and get a similar result.' },
      act: { pt: 'Guarde o comando, a versão e as configurações que usar junto do projeto de edição.', en: 'Keep the prompt, the version and the settings you use alongside the edit project.' }
    },
    warn: {
      why: { pt: 'Com o que o estudo publica, dá para repetir o processo só em parte.', en: 'With what the study publishes, the process can be repeated only in part.' },
      so: { pt: 'Ele depende de dados fechados, ou o resultado varia um pouco a cada tentativa.', en: 'It depends on closed data, or the result varies somewhat at each attempt.' }
    },
    alert: {
      why: { pt: 'Com o que o estudo publica, não dá para repetir o resultado.', en: 'With what the study publishes, the result cannot be repeated.' },
      so: { pt: 'Os dados são fechados e o resultado varia muito a cada tentativa. Em uma produção, uma mudança pedida meses depois sairia diferente do que já foi entregue.', en: 'The data are closed and the result varies a lot at each attempt. In a production, a change requested months later would come out different from what was delivered.' },
      act: { pt: 'Desde o primeiro teste, mantenha um registro simples: comando usado, data, versão da ferramenta e arquivo gerado. Quatro colunas em uma planilha já resolvem.', en: 'From the first test, keep a simple log: prompt used, date, tool version and generated file. Four columns in a spreadsheet are enough.' }
    }
  },
  perceptibility: {
    ok: {
      why: { pt: 'O estudo quer que o público saiba que houve IA.', en: 'The study wants the audience to know AI was used.' },
      so: { pt: 'Isso protege a peça de questionamentos depois e acompanha as regras que já começaram a exigir esse aviso.', en: 'That protects the piece from later challenges and keeps up with rules that have begun to require such notice.' }
    },
    warn: {
      why: { pt: 'O estudo não diz se o público deve ser avisado.', en: 'The study does not say whether the audience should be told.' },
      so: { pt: 'Quase metade dos 60 estudos da pesquisa também não diz.', en: 'Nearly half of the 60 studies in the research do not say either.' },
      act: { pt: 'Decida isso antes de começar, e não na entrega. Uma linha na ficha técnica costuma bastar e evita a discussão depois.', en: 'Decide this before starting, not at delivery. One line in the spec sheet usually suffices and heads off the later argument.' }
    },
    alert: {
      why: { pt: 'O estudo busca que ninguém perceba o uso de IA.', en: 'The study aims for nobody to notice that AI was used.' },
      so: { pt: 'É a escolha que mais expõe uma peça a críticas e a problemas com regras, e quanto mais real o resultado, mais pesa não avisar.', en: 'This choice exposes a piece the most to criticism and rule problems, and the more real the result, the heavier it is not to tell.' }
    }
  },
  bottleneck: {
    ok: {
      why: { pt: 'O estudo não relata problema técnico sério.', en: 'The study reports no serious technical problem.' },
      so: { pt: 'Isso vale para os testes que ele fez. Em um projeto maior, este costuma ser o primeiro ponto a mudar.', en: 'That holds for the tests it ran. On a larger project, this is usually the first point to change.' }
    },
    warn: {
      why: { pt: 'O estudo relata um problema técnico, mas dá para contornar.', en: 'The study reports a technical problem, but it can be worked around.' },
      so: { pt: 'O importante é não descobrir esse limite na véspera de uma entrega.', en: 'What matters is not finding that limit the day before a delivery.' }
    },
    alert: {
      why: { pt: 'O estudo relata que a imagem muda de um quadro para o outro.', en: 'The study reports that the image changes from one frame to the next.' },
      so: { pt: 'Rosto, roupa ou luz não se mantêm. É o problema técnico específico mais comum na pesquisa (16 dos 60 estudos) e o que mais separa um teste de um vídeo que dá para entregar.', en: 'Face, clothing or light do not hold. It is the most common specific technical problem in the research (16 of 60 studies) and what most separates a test from a video you can deliver.' }
    }
  },
  dependency: {
    ok: {
      why: { pt: 'O estudo não usa serviço fechado, e pelo menos parte do trabalho da IA é feita na máquina de quem usa.', en: 'The study uses no closed service, and at least part of the AI’s work is done on the user’s machine.' },
      so: { pt: 'É a situação em que a decisão de outra empresa menos atrapalha.', en: 'It is the situation where another company’s decision gets in the way the least.' }
    },
    warn: {
      why: { pt: 'Parte do sistema pode depender de uma empresa de fora.', en: 'Part of the system may depend on an outside company.' },
      so: { pt: 'Preço, acesso e resultado podem mudar sem aviso.', en: 'Price, access and results can change without notice.' }
    },
    alert: {
      why: { pt: 'O sistema do estudo se apoia em serviços fechados.', en: 'The study’s system rests on closed services.' },
      so: { pt: 'Eles pertencem a poucas empresas. Se uma delas mudar o preço, as regras ou sair do ar, a ferramenta para.', en: 'They belong to a few companies. If one of them changes its price or rules, or goes offline, the tool stops.' }
    }
  }
};

/* study: a mesma recomendação, quando a ficha é de um artigo. */
const RULES = [
  {
    id: 'underreported',
    when: (a, s) => s.autonomy >= 90 && s.social < 42,
    tone: 'alert',
    title: { pt: 'Combinação incomum: a máquina decide muito e quase nenhum risco foi marcado',
             en: 'Unusual combination: the machine decides a lot and almost no risk was ticked' },
    body: { pt: 'Nos 60 estudos da pesquisa, quanto mais a máquina decide, maior costuma ser o impacto nas pessoas. O seu caso foge disso. Reveja as respostas sobre autoria, trabalho e aviso ao público: pode ser que falte olhar de perto.',
            en: 'Across the 60 studies in the research, the more the machine decides, the higher the impact on people tends to be. Your case breaks that pattern. Review your answers on authorship, work and telling the audience: something may need a closer look.' },
    study: {
      body: { pt: 'Nos 60 estudos da pesquisa, quanto mais a máquina decide, maior costuma ser o impacto nas pessoas. Este estudo foge disso. Releia o que ele diz sobre autoria, trabalho e aviso ao público: pode ser que falte olhar de perto.', en: 'Across the 60 studies in the research, the more the machine decides, the higher the impact on people tends to be. This study breaks that pattern. Reread what it says about authorship, work and telling the audience: something may need a closer look.' }
    }
  },
  {
    id: 'autonomousInvisible',
    when: a => a.autonomy === 'autonomous' && a.perceptibility === 'absent',
    tone: 'alert',
    title: { pt: 'A máquina decide sozinha e o público não será avisado', en: 'The machine decides alone and the audience will not be told' },
    body: { pt: 'É a combinação mais arriscada da ficha, e pesa mais quanto mais real fica o resultado. Trate o aviso ao público como item obrigatório da entrega, como se faz com autorização de uso de imagem.',
            en: 'This is the riskiest combination on the sheet, and it weighs more the more real the result looks. Treat telling the audience as a mandatory delivery item, as you would an image release.' },
    study: {
      title: { pt: 'O sistema decide sozinho e busca que o público não perceba', en: 'The system decides alone and aims for the audience not to notice' },
      body: { pt: 'É a combinação mais arriscada da ficha, e pesa mais quanto mais real fica o resultado. Quem usar a ferramenta deve tratar o aviso ao público como item obrigatório da entrega, como se faz com autorização de uso de imagem.', en: 'This is the riskiest combination on the sheet, and it weighs more the more real the result looks. Whoever uses the tool should treat telling the audience as a mandatory delivery item, as with an image release.' }
    }
  },
  {
    id: 'videoTemporal',
    when: a => (a.output || []).includes('video') && (a.bottleneck || []).includes('temporal'),
    tone: 'warn',
    title: { pt: 'Vídeo pronto com imagem que muda entre os quadros', en: 'Finished video with an image that changes between frames' },
    body: { pt: 'Em vídeo pronto, qualquer tremida na imagem aparece e tira o público da história. Cenas curtas, mais cortes e uma pessoa conferindo se rosto, roupa e luz continuam iguais resolvem a maior parte dos casos, sem trocar de ferramenta.',
            en: 'In finished video, any flicker shows and pulls the audience out of the story. Short scenes, more cuts and someone checking that faces, clothes and light stay the same solve most cases, without changing tools.' }
  },
  {
    id: 'closedNoRecord',
    when: a => a.reproducibility === 'low' && (a.baseModel || []).some(m => ['gpt', 'mj', 'dalle', 'video'].includes(m)),
    tone: 'warn',
    title: { pt: 'Serviço fechado e nada anotado', en: 'Closed service and nothing written down' },
    body: { pt: 'É a combinação que mais dificulta retomar um projeto: a empresa atualiza a ferramenta quando quer, e só as suas anotações mostram como você chegou ao resultado. Anote comando, data e versão.',
            en: 'This combination makes it hardest to resume a project: the company updates the tool whenever it wants, and only your notes show how you got the result. Write down prompt, date and version.' },
    study: {
      title: { pt: 'Serviço fechado e resultado difícil de repetir', en: 'Closed service and a result that is hard to repeat' },
      body: { pt: 'É a combinação que mais dificulta repetir um resultado: a empresa atualiza a ferramenta quando quer, e o estudo não permite refazer o caminho. Quem usar deve anotar comando, data e versão.', en: 'This combination makes a result hardest to repeat: the company updates the tool whenever it wants, and the study does not let you retrace the path. Whoever uses it should write down prompt, date and version.' }
    }
  },
  {
    id: 'silenceHeavy',
    when: (a, s) => s.silence >= 2,
    tone: 'warn',
    title: { pt: 'Há mais de um assunto que ninguém tratou', en: 'More than one topic nobody has addressed' },
    body: { pt: 'A lista está em “Assuntos ainda não conversados”, nesta ficha. Escolha um, converse com a equipe e refaça a resposta: o resultado já muda.',
            en: 'The list is under “Topics not discussed yet”, on this sheet. Pick one, talk to the team and answer again: the result already changes.' },
    study: {
      title: { pt: 'O estudo deixa mais de um assunto de fora', en: 'The study leaves out more than one topic' },
      body: { pt: 'A lista está em “Assuntos que o estudo não trata”, nesta ficha. Quem usar a ferramenta precisa olhar cada um por conta própria.', en: 'The list is under “Topics the study does not address”, on this sheet. Whoever uses the tool needs to look at each one on their own.' }
    }
  },
  {
    id: 'localHeavy',
    when: a => a.infra === 'local' && ((a.output || []).includes('video') || (a.output || []).includes('animation')),
    tone: 'info',
    title: { pt: 'Vídeo ou animação gerados na sua máquina', en: 'Video or animation generated on your machine' },
    body: { pt: 'É o uso que mais exige da placa de vídeo. O lado bom é que o material não sai da produtora; o ruim é o computador ficar ocupado por horas. Meça quantas horas de render o projeto gasta antes de fechar o orçamento.',
            en: 'This use demands the most from the graphics card. The upside is that the material never leaves the studio; the downside is a computer tied up for hours. Measure how many render hours the project takes before locking the budget.' },
    study: {
      title: { pt: 'Vídeo ou animação gerados na máquina de quem usa', en: 'Video or animation generated on the user’s machine' },
      body: { pt: 'É o uso que mais exige da placa de vídeo. O lado bom é que o material não sai dali; o ruim é o computador ficar ocupado por horas. Quem for usar deve medir essas horas antes de fechar um orçamento.', en: 'This use demands the most from the graphics card. The upside is that the material never leaves that machine; the downside is a computer tied up for hours. Whoever uses it should measure those hours before locking a budget.' }
    }
  },
  {
    id: 'videoStage',
    when: a => (a.output || []).includes('video'),
    tone: 'info',
    title: { pt: 'Vídeo pronto: confira a etapa que você marcou', en: 'Finished video: check the stage you ticked' },
    body: { pt: 'Um vídeo pronto parece caber em qualquer etapa. Marque a da tarefa que ele de fato faz ou ajuda a fazer, não a de um uso que poderia ter.',
            en: 'A finished video seems to fit any stage. Tick the one for the task it actually does or helps with, not for a use it might have.' },
    study: {
      title: { pt: 'Vídeo pronto: atenção à etapa marcada', en: 'Finished video: mind the stage ticked' },
      body: { pt: 'Um vídeo pronto parece caber em qualquer etapa. Vale a da tarefa que o estudo diz fazer ou apoiar, não a de um uso que a ferramenta poderia ter.', en: 'A finished video seems to fit any stage. What counts is the task the study says it does or supports, not a use the tool might have.' }
    }
  },
  {
    id: 'assistantSolid',
    when: (a, s) => a.autonomy === 'assistant' && s.social < 35,
    tone: 'good',
    title: { pt: 'Uso bem resolvido', en: 'A well-settled use' },
    body: { pt: 'A ferramenta faz uma tarefa específica, as pessoas decidem e há pouco a resolver. É o uso que os estudos mostram funcionar melhor em produção de verdade. O próximo passo é medir em horas quanto tempo ela poupa.',
            en: 'The tool does a specific task, people decide and there is little to settle. It is the use that studies show working best in real production. The next step is to measure in hours how much time it saves.' },
    study: {
      body: { pt: 'A ferramenta faz uma tarefa específica, uma pessoa decide e há pouco a resolver. É o uso que os estudos mostram funcionar melhor em produção de verdade.', en: 'The tool does a specific task, a person decides and there is little to settle. It is the use that studies show working best in real production.' }
    }
  },
  {
    id: 'preOnly',
    when: a => (a.stage || []).length === 1 && (a.stage || [])[0] === 'pre',
    tone: 'good',
    title: { pt: 'IA só na pré-produção', en: 'AI only in pre-production' },
    body: { pt: 'É o caminho mais tranquilo para usar IA: um erro vira ideia em vez de defeito e, em geral, o material gerado não chega ao público. Se algo dele for para a tela, volte à pergunta sobre avisar o público.',
            en: 'This is the smoothest way to use AI: a mistake becomes an idea instead of a defect and, in general, the generated material does not reach the audience. If any of it goes on screen, go back to the question about telling the audience.' },
    study: {
      body: { pt: 'É o caminho mais tranquilo para usar IA: um erro vira ideia em vez de defeito e, em geral, o material gerado não chega ao público. Se algo dele for para a tela, é preciso decidir se o público será avisado.', en: 'This is the smoothest way to use AI: a mistake becomes an idea instead of a defect and, in general, the generated material does not reach the audience. If any of it goes on screen, someone must decide whether the audience will be told.' }
    }
  }
];

/* --- Estudos reais do corpus, classificados com a mesma ficha ---------- */
const CASES = [
  {
    id: 'wraiter', name: 'wr-AI-ter',
    note: { pt: 'Ferramenta que escreve roteiro junto com o roteirista, usando o GPT-4. A pessoa continua se sentindo autora do texto.',
            en: 'A tool that writes scripts together with the screenwriter, using GPT-4. The person still feels like the author of the text.' },
    answers: { stage: ['pre'], autonomy: 'collaborator', interaction: ['gui', 'prompt'], family: 'transformer',
      baseModel: ['gpt'], output: ['text'], infra: 'hybrid', bottleneck: ['temporal'],
      authorship: 'moderate', bias: 'unreported', labor: 'reconfiguring', reproducibility: 'partial', perceptibility: 'absent' }
  },
  {
    id: 'magicvfx', name: 'MagicVFX',
    note: { pt: 'Ferramenta que cria efeitos visuais em um vídeo já filmado. A pessoa marca a área e descreve o efeito em texto.',
            en: 'A tool that creates visual effects on footage already shot. The person marks the area and describes the effect in text.' },
    answers: { stage: ['post'], autonomy: 'assistant', interaction: ['multimodal'], family: 'diffusion',
      baseModel: ['video'], output: ['video'], infra: 'local', bottleneck: ['temporal', 'resolution'],
      authorship: 'low', bias: 'unreported', labor: 'assistive', reproducibility: 'partial', perceptibility: 'absent' }
  },
  {
    id: 'animdirector', name: 'Anim-Director',
    note: { pt: 'Sistema que recebe uma história curta e entrega a animação completa, sem ninguém aprovar cada etapa.',
            en: 'A system that takes a short story and delivers the full animation, with nobody approving each stage.' },
    answers: { stage: ['prod', 'post'], autonomy: 'autonomous', interaction: ['multimodal'], family: 'hybrid',
      baseModel: ['gpt', 'mj', 'video'], output: ['video', 'animation'], infra: 'hybrid', bottleneck: ['temporal', 'stability'],
      authorship: 'high', bias: 'unreported', labor: 'substitutive', reproducibility: 'low', perceptibility: 'absent' }
  }
];

/* --- Glossário ---------------------------------------------------------- */
// match: formas que viram atalho para o glossário quando aparecem nos textos.
const GLOSSARY = [
  { term: { pt: 'Taxonomia', en: 'Taxonomy' },
    match: { pt: ["taxonomia"], en: ["taxonomy"] },
    def: { pt: 'Uma ficha técnica padronizada. Em vez de descrever o uso de IA com palavras soltas, você preenche sempre os mesmos campos, e por isso consegue comparar dois projetos lado a lado.',
           en: 'A standardised spec sheet. Instead of describing AI usage in loose words, you always fill in the same fields, which is what lets you compare two projects side by side.' } },
  { term: { pt: 'Audiovisual não interativo', en: 'Non-interactive audiovisual' },
    match: { pt: ["audiovisual não interativa", "audiovisual não interativo"], en: ["non-interactive audiovisual"] },
    def: { pt: 'Obras de progressão linear, em que o espectador assiste sem interferir: filme, série, curta, videoclipe, publicidade. Diferente de jogo ou realidade virtual, onde o público decide o rumo.',
           en: 'Linear works the viewer watches without interfering: film, series, short, music video, advertising. Unlike a game or VR, where the audience decides the course.' } },
  { term: { pt: 'Mídias interativas', en: 'Interactive media' },
    match: { pt: ["mídias interativas"], en: ["interactive media"] },
    def: { pt: 'Obras em que o público age e muda o que acontece, como jogos e realidade virtual. Ficam fora do foco da TIGA.',
           en: 'Works where the audience acts and changes what happens, such as games and VR. They are outside the focus of TIGA.' } },
  { term: { pt: 'IA generativa (modelos generativos)', en: 'Generative AI (generative models)' },
    match: { pt: ["IA generativa", "modelos generativos"], en: ["generative AI", "generative models"] },
    def: { pt: 'Programas que criam material novo (imagem, texto, som, vídeo) a partir de padrões aprendidos em uma quantidade enorme de material existente. Diferente da IA que apenas reconhece ou classifica.',
           en: 'Software that creates new material (image, text, sound, video) from patterns learned across an enormous amount of existing material. Unlike AI that only recognises or classifies.' } },
  { term: { pt: 'Prompt', en: 'Prompt' },
    match: { pt: ["prompt", "prompts"], en: ["prompt", "prompts"] },
    def: { pt: 'O comando em texto que você escreve para a ferramenta. É a instrução, e o quanto ela é detalhada muda bastante o resultado.',
           en: 'The text command you write for the tool. It is the instruction, and how detailed it is changes the result considerably.' } },
  { term: { pt: 'Cintilação (flickering)', en: 'Flickering' },
    match: { pt: ["cintilação"], en: ["flickering", "flicker"] },
    def: { pt: 'Quando a imagem gerada não se mantém igual de um quadro para o outro: o rosto muda, a roupa troca de padrão, a luz pisca. É o principal obstáculo técnico da área.',
           en: 'When the generated image does not hold from one frame to the next: the face changes, clothing swaps pattern, light pulses. It is the field’s main technical obstacle.' } },
  { term: { pt: 'Coerência temporal (entre quadros)', en: 'Temporal coherence (between frames)' },
    match: { pt: ["coerência temporal", "coerência entre quadros"], en: ["temporal coherence", "coherence between frames", "frame coherence"] },
    def: { pt: 'A imagem se manter igual de um quadro para o outro: mesmo rosto, mesma roupa, mesma luz. Quando ela falta, a imagem treme ou pisca.',
           en: 'The image staying the same from one frame to the next: same face, same clothes, same light. When it is missing, the image flickers.' } },
  { term: { pt: 'Modelo aberto e modelo fechado', en: 'Open and closed model' },
    match: { pt: ["modelo fechado", "modelo aberto"], en: ["closed model", "open model"] },
    def: { pt: 'No aberto, o programa e os parâmetros são públicos e podem ser ajustados por você. No fechado, você só acessa pelo serviço da empresa e controla o resultado pelo comando.',
           en: 'In an open model, the program and its parameters are public and you can adjust them. In a closed one, you only reach it through the company’s service and steer the result by the prompt.' } },
  { term: { pt: 'Serviço fechado', en: 'Closed service' },
    match: { pt: ["serviço fechado", "serviços fechados"], en: ["closed service", "closed services"] },
    def: { pt: 'Ferramenta que você só usa pelo site ou aplicativo de uma empresa. É ela que decide o preço, as regras e o que muda.',
           en: 'A tool you can only use through a company’s website or app. The company decides the price, the rules and what changes.' } },
  { term: { pt: 'Pipeline de produção', en: 'Production pipeline' },
    match: { pt: ["pipeline"], en: ["pipeline"] },
    def: { pt: 'O caminho que a obra percorre: pré-produção (roteiro, storyboard), produção (filmagem ou animação) e pós-produção (montagem, efeitos, cor, som).',
           en: 'The path the work travels: pre-production (script, storyboard), production (shooting or animation) and post-production (editing, effects, colour, sound).' } },
  { term: { pt: 'Pré-produção', en: 'Pre-production' },
    match: { pt: ["pré-produção"], en: ["pre-production"] },
    def: { pt: 'Tudo o que se faz antes de filmar ou animar: ideia, roteiro, storyboard, concept art e planejamento.',
           en: 'Everything done before shooting or animating: idea, script, storyboard, concept art and planning.' } },
  { term: { pt: 'Pós-produção', en: 'Post-production' },
    match: { pt: ["pós-produção"], en: ["post-production"] },
    def: { pt: 'Tudo o que se faz depois de filmar ou animar: montagem, efeitos visuais, cor, som, dublagem e finalização.',
           en: 'Everything done after shooting or animating: editing, visual effects, colour, sound, dubbing and finishing.' } },
  { term: { pt: 'Impacto nas pessoas (custo sociotécnico)', en: 'Impact on people (sociotechnical cost)' },
    match: { pt: ["impacto nas pessoas", "custo sociotécnico"], en: ["impact on people", "sociotechnical cost"] },
    def: { pt: 'Não é dinheiro. É quanto o uso de IA mexe com as pessoas: autoria, estereótipos, trabalho da equipe, chance de repetir o resultado e o que o público fica sabendo.',
           en: 'It is not money. It is how much the use of AI affects people: authorship, stereotypes, the team’s work, the chance to repeat the result and what the audience gets to know.' } },
  { term: { pt: 'Faceta', en: 'Facet' },
    match: { pt: ["faceta", "facetas"], en: ["facet", "facets"] },
    def: { pt: 'Cada campo da ficha. A taxonomia é facetada porque um mesmo projeto recebe um valor em todos os campos ao mesmo tempo, em vez de ser encaixado em uma única gaveta.',
           en: 'Each field on the sheet. The taxonomy is faceted because one project receives a value in every field at once, instead of being filed into a single drawer.' } },
  { term: { pt: 'Mapeamento sistemático', en: 'Systematic mapping' },
    match: { pt: ["mapeamento sistemático", "mapeamento"], en: ["systematic mapping", "mapping"] },
    def: { pt: 'Um levantamento feito com regra escrita antes: onde buscar, o que incluir, o que excluir e quem avalia. É o que separa uma revisão de literatura de uma leitura pessoal do assunto.',
           en: 'A survey run under rules written in advance: where to search, what to include, what to exclude and who assesses. It is what separates a literature review from a personal reading of the subject.' } },
  { term: { pt: "Rubrica", en: "Rubric" },
    match: { pt: ["rubrica"], en: ["rubric"] },
    def: { pt: "As regras que dizem quando marcar cada alternativa, para que duas pessoas classifiquem o mesmo caso do mesmo jeito. A v2 é a segunda versão delas.", en: "The rules that say when to tick each option, so that two people classify the same case the same way. v2 is their second version." } },
  { term: { pt: "Grau de autonomia", en: "Degree of autonomy" },
    match: { pt: ["grau de autonomia"], en: ["degree of autonomy"] },
    def: { pt: "Quem dá a palavra final: a ferramenta pode ser assistente (executa uma tarefa conferida por alguém), colaboradora (pessoa e máquina se alternam) ou geradora autônoma (entrega a peça quase pronta).", en: "Who has the final say: the tool may be an assistant (performs a task someone checks), a collaborator (person and machine take turns) or an autonomous generator (delivers a near-finished piece)." } },
  { term: { pt: 'Geração autônoma (geradora autônoma)', en: 'Autonomous generation (autonomous generator)' },
    match: { pt: ["geração autônoma", "geradora autônoma"], en: ["autonomous generation", "autonomous generator"] },
    def: { pt: 'Quando a ferramenta entrega a peça quase pronta, com pouca decisão de uma pessoa no meio do caminho.',
           en: 'When the tool delivers the piece almost finished, with few human decisions along the way.' } },
  { term: { pt: "Modelo base", en: "Base model" },
    match: { pt: ["modelo base"], en: ["base model"] },
    def: { pt: "O modelo que de fato gera o material, como Stable Diffusion ou GPT-4. Apoios como CLIP, ControlNet ou Blender não contam.", en: "The model that actually generates the material, such as Stable Diffusion or GPT-4. Helpers such as CLIP, ControlNet or Blender do not count." } },
  { term: { pt: "Modelo de difusão", en: "Diffusion model" },
    match: { pt: ["modelo de difusão", "modelos de difusão"], en: ["diffusion model", "diffusion models"] },
    def: { pt: "Gera imagem ou vídeo partindo de ruído e limpando aos poucos até chegar ao que foi pedido.", en: "Generates image or video by starting from noise and cleaning it step by step." } },
  { term: { pt: "Transformer", en: "Transformer" },
    match: { pt: ["transformers"], en: ["transformers"] },
    def: { pt: "Tecnologia por trás do ChatGPT e de programas parecidos: olha o texto inteiro para decidir a próxima palavra.", en: "The technology behind ChatGPT and similar programs: it looks at the whole text to decide the next word." } },
  { term: { pt: "GAN", en: "GAN" },
    match: { pt: ["GAN", "GANs"], en: ["GAN", "GANs"] },
    def: { pt: "Tecnologia mais antiga, com dois programas que competem: um cria a imagem e o outro tenta descobrir se ela é falsa.", en: "An older technology, with two programs competing: one creates the image and the other tries to tell whether it is fake." } },
  { term: { pt: "Autoencoder", en: "Autoencoder" },
    match: { pt: ["autoencoders"], en: ["autoencoders"] },
    def: { pt: "Tecnologia que resume o material em uma versão pequena e depois o reconstrói.", en: "A technology that condenses the material into a small version and then rebuilds it." } },
  { term: { pt: "Rede recorrente (RNN)", en: "Recurrent network (RNN)" },
    match: { pt: ["redes recorrentes"], en: ["recurrent networks"] },
    def: { pt: "Tecnologia mais antiga, que lê o material aos poucos e guarda na memória o que já leu.", en: "An older technology that reads the material bit by bit and keeps what it has read in memory." } },
  { term: { pt: "Gargalo", en: "Bottleneck" },
    match: { pt: ["gargalo", "gargalos"], en: ["bottleneck", "bottlenecks"] },
    def: { pt: "O problema técnico que mais atrapalha o resultado, como falta de coerência entre quadros ou demora.", en: "The technical problem that most hurts the result, such as incoherence between frames or latency." } },
  { term: { pt: "Autoria e autenticidade", en: "Authorship and authenticity" },
    match: { pt: ["autoria e autenticidade"], en: ["authorship and authenticity"] },
    def: { pt: "De quem é o resultado e se fica claro quanto dele veio de pessoas.", en: "Whose the result is, and whether it is clear how much came from people." } },
  { term: { pt: "Viés algorítmico", en: "Algorithmic bias" },
    match: { pt: ["viés algorítmico", "viés"], en: ["algorithmic bias", "bias"] },
    def: { pt: "Padrão indesejado que o modelo repete, como representar sempre o mesmo tipo de pessoa em um papel.", en: "An unwanted pattern the model repeats, such as always casting the same kind of person in a role." } },
  { term: { pt: "Reprodutibilidade", en: "Reproducibility" },
    match: { pt: ["reprodutibilidade"], en: ["reproducibility"] },
    def: { pt: "Possibilidade de repetir o processo e chegar perto do mesmo resultado.", en: "Whether the process can be repeated with a similar result." } },
  { term: { pt: "Perceptibilidade", en: "Perceptibility" },
    match: { pt: ["perceptibilidade"], en: ["perceptibility"] },
    def: { pt: "Se o público fica sabendo, ou consegue notar, que houve uso de IA.", en: "Whether the audience learns, or can tell, that AI was used." } },
  { term: { pt: 'Imperceptibilidade', en: 'Imperceptibility' },
    match: { pt: ["imperceptibilidade"], en: ["imperceptibility"] },
    def: { pt: 'Quando o público não consegue notar que houve uso de IA.',
           en: 'When the audience cannot tell that AI was used.' } },
  { term: { pt: 'Não reportado', en: 'Not reported' },
    match: { pt: ["não reportado"], en: ["not reported"] },
    def: { pt: "O tema que ninguém tratou. Não tratar não quer dizer que o risco seja baixo.", en: "A topic nobody addressed. Not addressing it does not mean the risk is low." } },
  { term: { pt: 'Assuntos ainda não conversados (índice de silêncio)', en: 'Topics not discussed yet (silence index)' },
    match: { pt: ["assuntos ainda não conversados", "índice de silêncio"], en: ["topics not discussed yet", "silence index"] },
    def: { pt: 'Conta quantos temas de risco ninguém tratou ainda. Silêncio não quer dizer risco baixo.',
           en: 'Counts how many risk topics nobody has addressed yet. Silence does not mean low risk.' } },
  { term: { pt: "Asset", en: "Asset" },
    match: { pt: ["asset"], en: ["asset"] },
    def: { pt: "Peça reaproveitável (modelo 3D, textura, movimento) que ainda será montada em outro software.", en: "A reusable piece (3D model, texture, motion) still to be assembled in other software." } },
  { term: { pt: "Corpus", en: "Corpus" },
    match: { pt: ["corpus"], en: ["corpus"] },
    def: { pt: "O conjunto dos 60 estudos analisados no mapeamento que deu origem à taxonomia.", en: "The set of 60 studies analysed in the mapping behind the taxonomy." } },
  { term: { pt: "API e SDK", en: "API and SDK" },
    match: { pt: ["API/SDK", "API"], en: ["API/SDK", "API"] },
    def: { pt: "API é a porta de entrada para um programa usar outro sem ninguém clicar em nada. SDK é o kit de peças prontas para programar esse uso.", en: "An API is the doorway that lets one program use another with nobody clicking anything. An SDK is the kit of ready-made parts for programming that use." } },
  { term: { pt: "Interface gráfica (GUI)", en: "Graphical interface (GUI)" },
    match: { pt: ["interface gráfica", "interface"], en: ["graphical interface", "interface"] },
    def: { pt: "Tela com botões, menus e painéis, usada sem programar.", en: "A screen with buttons, menus and panels, used without programming." } },
  { term: { pt: "Slider", en: "Slider" },
    match: { pt: ["sliders"], en: ["sliders"] },
    def: { pt: "Controle deslizante: você arrasta para aumentar ou diminuir um valor.", en: "A control you drag to raise or lower a value." } },
  { term: { pt: "Script (programação)", en: "Script (programming)" },
    match: { pt: ["script"], en: ["called by a script"] },
    def: { pt: "Programa curto que executa uma lista de tarefas sozinho. Aqui não é o roteiro da obra.", en: "A short program that runs a list of tasks on its own. Not to be confused with the script of a film." } },
  { term: { pt: "Modelo de linguagem (LLM)", en: "Language model (LLM)" },
    match: { pt: ["modelo de linguagem", "LLMs", "LLM"], en: ["language model", "LLMs", "LLM"] },
    def: { pt: "Programa treinado com uma quantidade enorme de texto para entender e escrever, como o GPT-4.", en: "Software trained on an enormous amount of text to understand and write, such as GPT-4." } },
  { term: { pt: 'GPT-3, GPT-4 e ChatGPT', en: 'GPT-3, GPT-4 and ChatGPT' },
    match: { pt: ["GPT-4", "GPT-3", "ChatGPT"], en: ["GPT-4", "GPT-3", "ChatGPT"] },
    def: { pt: "GPT-4 é um modelo de linguagem fechado. ChatGPT é o serviço de conversa que usa modelos dessa família.", en: "GPT-4 is a closed language model. ChatGPT is the chat service that uses models from that family." } },
  { term: { pt: 'Stable Diffusion (SDXL)', en: 'Stable Diffusion (SDXL)' },
    match: { pt: ["Stable Diffusion", "SDXL"], en: ["Stable Diffusion", "SDXL"] },
    def: { pt: "Modelo aberto que gera imagens a partir de texto. SDXL é uma de suas versões.", en: "An open model that generates images from text. SDXL is one of its versions." } },
  { term: { pt: "Midjourney e DALL·E", en: "Midjourney and DALL·E" },
    match: { pt: ["Midjourney", "DALL·E"], en: ["Midjourney", "DALL·E"] },
    def: { pt: "Serviços fechados que geram imagens a partir de texto.", en: "Closed services that generate images from text." } },
  { term: { pt: "Runway, Pika e Sora", en: "Runway, Pika and Sora" },
    match: { pt: ["Runway, Pika, Sora"], en: ["Runway, Pika, Sora"] },
    def: { pt: "Serviços fechados que geram vídeos a partir de texto ou de imagem.", en: "Closed services that generate video from text or from an image." } },
  { term: { pt: "CLIP e MiniLM", en: "CLIP and MiniLM" },
    match: { pt: ["CLIP", "MiniLM"], en: ["CLIP", "MiniLM"] },
    def: { pt: "Modelos de apoio. O CLIP mede o quanto um texto combina com uma imagem, e o MiniLM compara textos. Nenhum dos dois gera o material.", en: "Helper models. CLIP measures how well a text matches an image, and MiniLM compares texts. Neither generates the material." } },
  { term: { pt: "ControlNet", en: "ControlNet" },
    match: { pt: ["ControlNet"], en: ["ControlNet"] },
    def: { pt: "Complemento dos modelos de difusão que faz a imagem seguir uma guia, como a pose de uma pessoa ou o contorno de uma cena.", en: "An add-on for diffusion models that makes the image follow a guide, such as a person’s pose or a scene’s outline." } },
  { term: { pt: "Blender", en: "Blender" },
    match: { pt: ["Blender"], en: ["Blender"] },
    def: { pt: "Programa gratuito de modelagem e animação 3D. Não é IA generativa.", en: "Free software for 3D modelling and animation. It is not generative AI." } },
  { term: { pt: "Arquitetura", en: "Architecture" },
    match: { pt: ["família arquitetural", "arquitetura"], en: ["architectural family", "architecture"] },
    def: { pt: "A forma como um modelo de IA é montado por dentro. Modelos da mesma família funcionam de modo parecido.", en: "How an AI model is built inside. Models of the same family work in similar ways." } },
  { term: { pt: "Pesos do modelo", en: "Model weights" },
    match: { pt: ["pesos"], en: ["weights"] },
    def: { pt: "Os números que o modelo aprendeu no treino. Com eles abertos, qualquer pessoa pode rodar e ajustar o modelo.", en: "The numbers the model learned in training. When they are open, anyone can run and adjust the model." } },
  { term: { pt: 'Ajuste fino (fine-tuning)', en: 'Fine-tuning' },
    match: { pt: ["ajuste fino"], en: ["fine-tune"] },
    def: { pt: 'Treinar um pouco mais um modelo que já existe, para ele aprender um estilo ou assunto específico.',
           en: 'Training an existing model a little further so it learns a specific style or subject.' } },
  { term: { pt: "Placa de vídeo (GPU)", en: "Graphics card (GPU)" },
    match: { pt: ["placa de vídeo"], en: ["graphics card", "GPU"] },
    def: { pt: "Peça do computador que faz os cálculos de imagem. Gerar vídeo na própria máquina exige uma potente.", en: "The computer part that handles image calculations. Generating video on your own machine needs a powerful one." } },
  { term: { pt: 'Nuvem (servidor remoto)', en: 'Cloud (remote server)' },
    match: { pt: ["nuvem", "servidor remoto"], en: ["cloud", "remote server"] },
    def: { pt: "Computadores de uma empresa, usados pela internet. O seu material é enviado e processado lá.", en: "A company’s computers, used over the internet. Your material is sent and processed there." } },
  { term: { pt: "Render", en: "Render" },
    match: { pt: ["render"], en: ["render", "rendering"] },
    def: { pt: "Cálculo que transforma o projeto em imagem ou vídeo final. Cenas pesadas levam horas.", en: "The calculation that turns the project into final image or video. Heavy scenes take hours." } },
  { term: { pt: "Latência", en: "Latency" },
    match: { pt: ["latência"], en: ["latency"] },
    def: { pt: "O tempo entre fazer o pedido e receber o resultado.", en: "The time between making the request and getting the result." } },
  { term: { pt: "Escalabilidade", en: "Scalability" },
    match: { pt: ["escalabilidade"], en: ["scalability"] },
    def: { pt: "Capacidade de continuar funcionando quando o volume cresce, por exemplo de um teste curto para um longa.", en: "The ability to keep working as volume grows, for example from a short test to a feature film." } },
  { term: { pt: "Híbrido", en: "Hybrid" },
    match: { pt: ["híbrido", "modelos híbridos"], en: ["hybrid", "hybrid models"] },
    def: { pt: "Mistura de dois tipos: de tecnologia (dois modelos juntos) ou de lugar (parte na sua máquina, parte na nuvem).", en: "A mix of two kinds: of technology (two models together) or of place (part on your machine, part in the cloud)." } },
  { term: { pt: "Multimodal", en: "Multimodal" },
    match: { pt: ["multimodal"], en: ["multimodal"] },
    def: { pt: "Que trabalha com mais de um tipo de material ao mesmo tempo, como texto, imagem e som.", en: "Working with more than one kind of material at once, such as text, image and sound." } },
  { term: { pt: "Agente", en: "Agent" },
    match: { pt: ["agente", "agentes"], en: ["agent", "agents"] },
    def: { pt: "IA que planeja e executa várias etapas sozinha, muitas vezes coordenando (orquestrando) outros modelos.", en: "AI that plans and carries out several steps on its own, often coordinating (orchestrating) other models." } },
  { term: { pt: 'Orquestração', en: 'Orchestration' },
    match: { pt: ["orquestração", "orquestrando"], en: ["orchestrated", "orchestrating"] },
    def: { pt: 'Coordenar várias ferramentas ou modelos para que cada um faça uma parte do trabalho, na ordem certa.',
           en: 'Coordinating several tools or models so that each does part of the work, in the right order.' } },
  { term: { pt: "Variabilidade", en: "Variability" },
    match: { pt: ["variabilidade estocástica", "variabilidade"], en: ["stochastic variability", "variability"] },
    def: { pt: "O quanto o resultado muda quando o mesmo pedido é repetido. Estocástico quer dizer que há sorteio envolvido.", en: "How much the result changes when the same request is repeated. Stochastic means that chance is involved." } },
  { term: { pt: "Semente (seed)", en: "Seed" },
    match: { pt: ["semente"], en: ["seed"] },
    def: { pt: "Número que define o sorteio inicial da geração. Usar a mesma semente ajuda a repetir o resultado.", en: "The number that sets the initial draw of the generation. Using the same seed helps repeat the result." } },
  { term: { pt: "Máscara", en: "Mask" },
    match: { pt: ["máscara"], en: ["mask"] },
    def: { pt: "Área marcada na imagem para dizer onde a ferramenta pode mexer.", en: "An area marked on the image to tell the tool where it may make changes." } },
  { term: { pt: 'Aumentar resolução (upscaling)', en: 'Upscaling' },
    match: { pt: ["aumentar resolução"], en: ["upscaling"] },
    def: { pt: "Aumentar a resolução de uma imagem ou de um vídeo já pronto.", en: "Raising the resolution of an image or video that already exists." } },
  { term: { pt: "Resolução e profundidade de cor", en: "Resolution and colour depth" },
    match: { pt: ["profundidade de cor", "limitações de resolução"], en: ["colour depth", "resolution limits"] },
    def: { pt: "Resolução é a quantidade de pontos da imagem. Profundidade de cor é a quantidade de tons que cada ponto pode ter.", en: "Resolution is how many dots the image has. Colour depth is how many shades each dot can take." } },
  { term: { pt: "Quadro (frame)", en: "Frame" },
    match: { pt: ["entre um quadro e outro", "entre os quadros", "entre quadros"], en: ["from one frame to the next", "between frames"] },
    def: { pt: "Cada imagem parada que, em sequência, forma o vídeo.", en: "Each still image that, in sequence, makes up the video." } },
  { term: { pt: "Continuidade", en: "Continuity" },
    match: { pt: ["continuidade"], en: ["continuity"] },
    def: { pt: "Cuidado para que rosto, roupa, luz e objetos fiquem iguais de um plano para o outro.", en: "Making sure faces, clothing, light and objects stay the same from one shot to the next." } },
  { term: { pt: "Plano", en: "Shot" },
    match: { pt: ["planos curtos", "descrição de plano"], en: ["short shots", "shorter shots", "shot descriptions"] },
    def: { pt: "Trecho filmado sem corte.", en: "A stretch filmed without a cut." } },
  { term: { pt: "Linha de tempo", en: "Timeline" },
    match: { pt: ["linha de tempo"], en: ["timeline"] },
    def: { pt: "A parte do programa de edição onde os trechos de vídeo e som são postos em ordem.", en: "The part of editing software where video and sound clips are put in order." } },
  { term: { pt: "Sincronia labial (lip sync)", en: "Lip sync" },
    match: { pt: ["ajuste da boca à nova fala", "boca fora de sincronia"], en: ["matching lips to the new line", "lip out of sync"] },
    def: { pt: "Ajuste do movimento da boca à fala, muito usado em dublagem.", en: "Matching mouth movement to speech, widely used in dubbing." } },
  { term: { pt: "Voz clonada", en: "Cloned voice" },
    match: { pt: ["voz clonada"], en: ["cloned voice"] },
    def: { pt: "Voz artificial feita para soar como a de uma pessoa real, a partir de gravações dela.", en: "An artificial voice made to sound like a real person’s, from recordings of them." } },
  { term: { pt: 'Efeitos visuais ou especiais (VFX)', en: 'Visual or special effects (VFX)' },
    match: { pt: ["efeitos visuais", "efeitos especiais", "VFX"], en: ["visual effects", "special effects", "VFX"] },
    def: { pt: "Imagens criadas ou alteradas depois da filmagem, como explosões, cenários e criaturas digitais.", en: "Images created or altered after shooting, such as explosions, digital sets and creatures." } },
  { term: { pt: "Textura", en: "Texture" },
    match: { pt: ["textura"], en: ["texture"] },
    def: { pt: "Imagem aplicada sobre um modelo 3D para dar cor e aparência de material, como pele ou madeira.", en: "An image laid over a 3D model to give it colour and the look of a material, such as skin or wood." } },
  { term: { pt: "Storyboard", en: "Storyboard" },
    match: { pt: ["storyboard"], en: ["storyboard", "storyboards"] },
    def: { pt: "A história em quadrinhos do filme: desenhos que mostram cada cena antes de filmar.", en: "The film as a comic strip: drawings that show each scene before shooting." } },
  { term: { pt: "Concept art", en: "Concept art" },
    match: { pt: ["concept art"], en: ["concept art"] },
    def: { pt: "Desenhos feitos no começo do projeto para definir o visual de personagens, cenários e objetos.", en: "Drawings made early in a project to define how characters, sets and objects look." } },
  { term: { pt: "Animatic", en: "Animatic" },
    match: { pt: ["animatic"], en: ["animatic"] },
    def: { pt: "Storyboard em vídeo, com tempo e som provisórios, para testar o ritmo antes de produzir.", en: "A storyboard turned into video, with temporary timing and sound, to test the rhythm before production." } },
  { term: { pt: "Tratamento", en: "Treatment" },
    match: { pt: ["tratamento"], en: ["treatment"] },
    def: { pt: "Texto corrido que conta a história do filme antes do roteiro final.", en: "A prose version of the film’s story, written before the final script." } },
  { term: { pt: "Curadoria", en: "Curation" },
    match: { pt: ["curadoria"], en: ["curation"] },
    def: { pt: "Escolher, entre muitas saídas da ferramenta, as que servem para a obra.", en: "Choosing, among many outputs of the tool, the ones that suit the work." } },
  { term: { pt: "Cartela final", en: "End card" },
    match: { pt: ["cartela final"], en: ["end card"] },
    def: { pt: "Tela com créditos ou avisos no fim da obra.", en: "A screen with credits or notices at the end of the work." } },
  { term: { pt: "Origem sintética", en: "Synthetic origin" },
    match: { pt: ["origem sintética"], en: ["synthetic origin"] },
    def: { pt: "Material criado por IA, e não filmado, gravado ou desenhado por pessoas.", en: "Material created by AI rather than filmed, recorded or drawn by people." } },
  { term: { pt: "Proveniência", en: "Provenance" },
    match: { pt: ["proveniência"], en: ["provenance"] },
    def: { pt: "Registro de onde um material veio e de como foi feito, inclusive se houve uso de IA.", en: "A record of where material came from and how it was made, including any use of AI." } },
  { term: { pt: "Mitigação", en: "Mitigation" },
    match: { pt: ["mitigação", "mitigado"], en: ["mitigation", "mitigated"] },
    def: { pt: "Medida tomada para reduzir um problema conhecido.", en: "A step taken to reduce a known problem." } },
  { term: { pt: "Artefato", en: "Artifact" },
    match: { pt: ["artefato"], en: ["artifact"] },
    def: { pt: "Aquilo que a ferramenta entrega: um texto, uma imagem, um vídeo, um som.", en: "What the tool delivers: a text, an image, a video, a sound." } },
  { term: { pt: "Locus", en: "Locus" },
    match: { pt: ["locus"], en: ["locus"] },
    def: { pt: "Palavra em latim para lugar. Aqui, quem fica com a decisão.", en: "Latin for place. Here, who holds the decision." } },
  { term: { pt: "Dimensão", en: "Dimension" },
    match: { pt: ["dimensões"], en: ["dimensions"] },
    def: { pt: "Grupo de facetas sobre o mesmo assunto. São três: operacional, técnica, e de risco e ética.", en: "A group of facets on the same subject. There are three: operational, technical, and risk and ethics." } },
  { term: { pt: "Veredito", en: "Verdict" },
    match: { pt: ["veredito", "vereditos"], en: ["verdict", "verdicts"] },
    def: { pt: "A leitura que a ficha faz de cada tema a partir das respostas: tranquilo, atenção ou crítico.", en: "The sheet’s reading of each topic based on the answers: clear, attention or critical." } },
  { term: { pt: "Subquestão", en: "Sub-question" },
    match: { pt: ["subquestão"], en: ["sub-question"] },
    def: { pt: "Cada uma das perguntas feitas aos estudos do mapeamento. O número mostra de qual delas a faceta nasceu.", en: "Each of the questions put to the studies in the mapping. The number shows which one the facet came from." } },
  { term: { pt: "Literatura", en: "Literature" },
    match: { pt: ["literatura"], en: ["literature"] },
    def: { pt: "O conjunto de estudos já publicados sobre um assunto.", en: "The body of studies already published on a subject." } },
  { term: { pt: "Revisão por pares", en: "Peer review" },
    match: { pt: ["revisados por outros pesquisadores"], en: ["peer reviewed"] },
    def: { pt: "Avaliação de um artigo por outros pesquisadores da área antes de ele ser publicado.", en: "Assessment of a paper by other researchers in the field before it is published." } },
  { term: { pt: "Teste padronizado (benchmark)", en: "Benchmark" },
    match: { pt: ["testes padronizados"], en: ["benchmarks"] },
    def: { pt: "Prova igual para todos, usada para comparar ferramentas de forma justa.", en: "The same test for everyone, used to compare tools fairly." } },
  { term: { pt: "Ambiente imersivo", en: "Immersive environment" },
    match: { pt: ["ambientes imersivos"], en: ["immersive environments"] },
    def: { pt: "Espaço que envolve a pessoa, como a realidade virtual.", en: "A space that surrounds the person, such as virtual reality." } },
  { term: { pt: "Piloto", en: "Pilot" },
    match: { pt: ["piloto"], en: ["pilot"] },
    def: { pt: "Teste pequeno, feito para ajustar o método antes de um estudo maior.", en: "A small test, run to adjust the method before a larger study." } },
  { term: { pt: "Concordância", en: "Agreement" },
    match: { pt: ["concordância"], en: ["agreement was", "round of agreement"] },
    def: { pt: "O quanto pessoas diferentes, trabalhando separadas, chegam à mesma resposta.", en: "How often different people, working apart, reach the same answer." } },
  { term: { pt: "Kappa", en: "Kappa" },
    match: { pt: ["kappa"], en: ["kappa"] },
    def: { pt: "Medida de concordância que desconta os acertos por acaso. Vai até 1, que é concordância total; perto de 0, é o que o acaso daria.", en: "A measure of agreement that discounts lucky matches. It goes up to 1, full agreement; near 0 is what chance would give." } },
  { term: { pt: "Índice de Jaccard", en: "Jaccard index" },
    match: { pt: ["Jaccard"], en: ["Jaccard"] },
    def: { pt: "Mede o quanto duas listas de respostas se parecem: o que têm em comum dividido por tudo o que foi marcado. Vai de 0 a 1.", en: "Measures how alike two lists of answers are: what they share divided by everything that was ticked. It goes from 0 to 1." } },
  { term: { pt: "Trade-off", en: "Trade-off" },
    match: { pt: ["trade-off"], en: ["trade-off"] },
    def: { pt: "Escolha em que ganhar de um lado significa perder de outro, como mais qualidade com mais custo.", en: "A choice where gaining on one side means losing on another, such as more quality at a higher cost." } },
  { term: { pt: "Autonomia da máquina", en: "Machine autonomy" },
    match: { pt: ["autonomia da máquina"], en: ["machine autonomy"] },
    def: { pt: "Quanto da decisão criativa ficou com a ferramenta, de 0 a 100. Número baixo: as pessoas decidem.", en: "How much of the creative decision went to the tool, from 0 to 100. A low number means people decide." } },
  { term: { pt: "Complexidade da tecnologia (exigência técnica)", en: "Technology complexity (technical demand)" },
    match: { pt: ["complexidade da tecnologia", "exigência técnica"], en: ["technology complexity", "technical demand"] },
    def: { pt: "Quanto a tecnologia dá trabalho, de 0 a 100: computador necessário, tipo de material gerado e problemas no caminho.", en: "How demanding the technology is, from 0 to 100: the computer needed, the kind of material generated and problems along the way." } },
  { term: { pt: "Montagem", en: "Editing" },
    match: { pt: ["montagem"], en: ["editing"] },
    def: { pt: "Escolher e juntar os trechos filmados na ordem final. O mesmo que edição.", en: "Choosing and joining the filmed clips in their final order." } },
  { term: { pt: "Finalização", en: "Finishing" },
    match: { pt: ["finalização"], en: ["finishing"] },
    def: { pt: "Últimos ajustes de cor, som e formato antes de entregar a obra.", en: "The last adjustments to colour, sound and format before delivering the work." } },
  { term: { pt: "Captação", en: "Capture" },
    match: { pt: ["captação"], en: ["capture"] },
    def: { pt: "Gravação de imagem e de som.", en: "Recording picture and sound." } },
  { term: { pt: "Estereótipo", en: "Stereotype" },
    match: { pt: ["estereótipo", "estereótipos"], en: ["stereotype", "stereotypes"] },
    def: { pt: "Imagem repetida e simplificada de um grupo de pessoas, como mostrar todo médico como homem.", en: "A repeated, simplified picture of a group of people, such as showing every doctor as a man." } },
  { term: { pt: "IEEE Xplore e ACM Digital Library", en: "IEEE Xplore and ACM Digital Library" },
    match: { pt: ["IEEE Xplore", "ACM Digital Library"], en: ["IEEE Xplore", "ACM Digital Library"] },
    def: { pt: "Sites que reúnem artigos científicos de computação e engenharia.", en: "Websites that gather scientific papers on computing and engineering." } },
  { term: { pt: "DOI", en: "DOI" },
    match: { pt: ["DOI"], en: ["DOI"] },
    def: { pt: "Endereço permanente de um artigo científico na internet.", en: "A permanent internet address for a scientific paper." } },
  { term: { pt: "CSV", en: "CSV" },
    match: { pt: ["CSV"], en: ["CSV"] },
    def: { pt: "Arquivo de tabela que abre no Excel e em programas parecidos.", en: "A table file that opens in Excel and similar programs." } }
];
