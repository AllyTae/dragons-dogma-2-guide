// Guia completo e passo a passo sem spoilers — Dragon's Dogma 2 (PT-BR Oficial)
// Auditoria factual completa considerando patches até Novembro/2026:
// 68 missões/eventos cronológicos, todas as 10 Vocações, todos os 12 Pergaminhos de Habilidades Mestras,
// 10 Enigmas da Esfinge, 7 Portacristais Portáteis + 6 Fixos (+ 3 do Pós-Jogo), Pedra Barca Eterna e Final Verdadeiro.
window.DD2_CAMPAIGN = {
  meta: {
    guideTitlePt: "Dragon's Dogma 2 — Companheiro de Campanha PT-BR",
    translation: "Tradução Oficial PT-BR (Steam / Capcom)"
  },

  intro: {
    title: "Regras Essenciais Antes de Começar (DD2)",
    lead: "Dragon's Dogma 2 tem apenas 1 espaço de save automático e várias missões com prazo real ou pontos sem retorno. Siga estas 6 regras para jogar tranquilo sem perder nada:",
    cards: [
      {
        heading: "1. Anote seu 1º Símbolo do Buscador!",
        body: "Assim que pegar a primeira moeda brilhante (Símbolo do Buscador) no mapa, anote o local exato no Diário do Nascen do item 01 do guia! Um enigma obrigatório da Esfinge exige voltar exatamente a esse ponto em até 7 dias."
      },
      {
        heading: "2. Missões com Ampulheta = Faça na Hora",
        body: "No diário do jogo, missões com uma ampulheta têm prazo real (algumas avançam mesmo sem você falar com ninguém). Não durma em pousadas nem viaje de carroça enquanto uma missão urgente estiver ativa!"
      },
      {
        heading: "3. Save da Pousada é seu Seguro contra Erros",
        body: "Escolher 'Carregar do último autosave' após morrer não reduz sua barra de vida máxima! Mesmo assim, o save de Pousada/Casa continua essencial para desfazer escolhas erradas ou falhas em enigmas."
      },
      {
        heading: "4. USE os Pergaminhos de Habilidade Mestra!",
        body: "Sempre que um Mestre de Vocação te entregar um pergaminho especial, abra seu Inventário e clique em 'Usar' nele para aprender a técnica suprema (guardar no baú sem ler não ativa a habilidade nem conta para a conquista)."
      },
      {
        heading: "5. Atenção aos Olhos dos Peões (Peste Dracônica)",
        body: "Se algum Peão começar a responder com arrogância, segurar a cabeça com dor ou tiver olhos vermelhos pulsando, NÃO durma em pousadas (no Modo Normal)! Dispense os Peões contratados e jogue seu Peão principal na água funda para limpá-lo."
      },
      {
        heading: "6. Nomes Oficiais & Pedra Barca Eterna",
        body: "Nascen = seu personagem (Arisen); Sovran = governante de Vernworth; Portacristal = cristal de teleporte; Pedra Barca = item de viagem rápida (o Capitão Brant entrega a Pedra Barca Eterna infinita na missão 'Trono do Sovran'!)."
      }
    ]
  },

  stages: [
    {
      id: "stage-1",
      shortLabel: "Ato 1 · Início",
      title: "Ato 1 — Início, Posto de Guarda e Melve",
      subtitle: "Primeiros passos, regra da 1ª moeda e chegada à capital Vernworth",
      entries: [
        {
          type: "quest",
          id: "ev-first-seeker-token",
          titlePt: "REGRA DE OURO: Anote o Local do Seu 1º Símbolo do Buscador!",
          titleEn: "Note Your Very First Seeker's Token Location",
          category: "event",
          missable: true,
          highRisk: true,
          timed: false,
          shortGiver: "Logo no início · Qualquer região",
          giver: "Assim que encontrar sua 1ª moeda brilhante no mundo",
          cutoffLabel: "Enigma da Esfinge (Ato 3)",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Pelo mundo aberto você encontrará moedas douradas brilhantes no chão, em telhados e rochas chamadas Símbolo do Buscador.",
            "Na HORA em que pegar a PRIMEIRA moeda da sua campanha, coloque um marcador especial no mapa do jogo E escreva exatamente onde ela estava no 'Diário do Nascen' aqui ao lado!",
            "Dica: lugares bem fáceis logo no começo ficam no telhado da ferraria/casas de Melve, em cima do penhasco atrás do Posto de Guarda ou na fonte na estrada indo para Vernworth (entregar 1 Símbolo na Guilda das Vocações também rende 1 Pedra Barca!)."
          ],
          pitfalls: [
            "Se você não lembrar onde pegou a 1ª moeda, o 5º enigma da Esfinge mais tarde vira um pesadelo (e tem prazo de 7 dias no jogo para entregar)."
          ],
          items: ["Símbolo do Buscador"],
          summary: "Registrar o local exato da sua primeira moeda Símbolo do Buscador logo no começo.",
          prereqIds: [],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Seeker's+Token"
        },
        {
          type: "quest",
          id: "mq-prologue-awakening",
          titlePt: "Despertar na Prisão & Começo da História",
          titleEn: "Gaoled Awakening & Tale's Beginning",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Prólogo · Sítio de Escavação -> Posto de Guarda",
          giver: "Automáticas no início do jogo",
          cutoffLabel: null,
          guideStyle: "simple",
          prepare: [],
          steps: [
            "Conclua a fuga inicial no Sítio de Escavação e escolha sua vocação inicial ao chegar ao Posto de Guarda da Fronteira (qualquer uma das 4 — dá para trocar depois à vontade na Guilda).",
            "Examine a Pedra da Fenda para criar seu Peão principal e converse com Justus no posto."
          ],
          pitfalls: [],
          items: [],
          summary: "Completar o prólogo, criar seu Peão principal e chegar ao Posto de Guarda.",
          prereqIds: [],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Tale's+Beginning"
        },
        {
          type: "quest",
          id: "sq-provisioners-plight",
          titlePt: "Um Fornecedor em Apuros",
          titleEn: "The Provisioner's Plight",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Posto de Guarda · Geoffrey (lado oeste)",
          giver: "Geoffrey — soldado perto das bancas no lado oeste do Posto de Guarda (após dormir e iniciar 'No Rastro do Dragão')",
          cutoffLabel: "Iniciar Banquete de Enganos (e sensível ao tempo ao aceitar)",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Após dormir na pousada do Posto de Guarda e iniciar 'No Rastro do Dragão', fale com o guarda Geoffrey perto das bancas no lado oeste do acampamento para pegar um bilhete de suprimentos.",
            "Saia pelo portão rumo ao norte até a colina indicada no mapa para entregar o bilhete ao soldado Markus.",
            "Markus pede 3x Tubérculo (colhidos em plantas rasteiras avermelhadas nos arredores — NÃO entregue podres!) + 2x Bebida Salutar (combine 1x Erva Verde ou Folha de Xarope + 1x Maçã/Uva no inventário). Entregue a Markus (ganha Pó do Despertar) e reporte de volta a Geoffrey no posto."
          ],
          pitfalls: [],
          items: ["Bebida Salutar", "Pó do Despertar"],
          summary: "Levar o bilhete de Geoffrey a Markus e entregar 3x Tubérculo + 2x Bebida Salutar.",
          prereqIds: ["mq-prologue-awakening"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Provisioner's+Plight"
        },
        {
          type: "quest",
          id: "sq-ordeals-of-a-new-recruit",
          titlePt: "Provações de um Novo Recruta",
          titleEn: "Ordeals of a New Recruit",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Posto de Guarda · Portão Sul (Phill)",
          giver: "Phill e Enrique — guardas junto ao Portão Sul do Posto de Guarda da Fronteira",
          cutoffLabel: "Iniciar Banquete de Enganos (e prazo curto ao aceitar — faça na hora!)",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Perto do Portão Sul do Posto de Guarda (a caminho de Melve), o guarda Phill aborda você preocupado com o recruta Accardo, que enfrentou harpias sozinho.",
            "Corra pela estrada imediatamente rumo ao marcador a oeste/sul, elimine as harpias atacando Accardo (se elas começarem a cantar com aura roxa, interrompa para não dormir!) e fale com ele.",
            "PASSO FINAL OBRIGATÓRIO: volte ao Posto de Guarda da Fronteira e reporte para Phill que Accardo está salvo (1.000G + Óleo de Lanterna)."
          ],
          pitfalls: [
            "Se demorar ou dormir depois que Phill pedir ajuda, Accardo morre e a missão falha."
          ],
          items: [],
          summary: "Salvar o recruta Accardo das harpias perto do Posto de Guarda e reportar a Phill.",
          prereqIds: ["mq-prologue-awakening"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Ordeals+of+a+New+Recruit"
        },
        {
          type: "quest",
          id: "sq-medicament-predicament",
          titlePt: "Dilema Medicinal",
          titleEn: "Medicament Predicament",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Melve · Flora (frente ao boticário do Runne)",
          giver: "Flora — menininha em frente à loja de poções do Runne em Melve",
          cutoffLabel: "Iniciar Banquete de Enganos",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Em Melve, converse com a garotinha Flora em frente ao Boticário do Runne; ela pede 1x Tônico de Frutas (Fruit Roborant).",
            "COMO OBTER: compre pronto dentro da loja do Runne ali atrás por 600G OU combine 1x Fruta Seca (junte 2x Fruta Madura no menu Combinar) + 1x Erva Verde/Brilho da Manhã.",
            "Entregue para Flora — quando você chegar a Vernworth e falar com ela na barraca do pai (Auriol), você ganha 20% de desconto permanente na loja E o Tomo do Cirurgião (especialização de Peão)!"
          ],
          pitfalls: [],
          items: ["Tônico de Frutas", "Tomo do Cirurgião"],
          summary: "Entregar 1x Tônico de Frutas para Flora em Melve e garantir desconto futuro + Tomo em Vernworth.",
          prereqIds: ["mq-prologue-awakening"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Medicament+Predicament"
        },
        {
          type: "quest",
          id: "sq-nesting-troubles",
          titlePt: "Problemas no Ninho",
          titleEn: "Nesting Troubles",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Melve · Praça do poço (Lennart)",
          giver: "Lennart — na praça de Melve durante o dia (após falar com ele na Pousada do Tristan)",
          cutoffLabel: "Iniciar Banquete de Enganos",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Depois de conversar com Lennart na pousada durante 'No Rastro do Dragão', fale com ele na praça do poço em Melve sobre o ninho de saurianos na beira do rio.",
            "1ª Etapa: vá à margem do rio, pegue os BARRIS EXPLOSIVOS no chão e arremesse-os no ninho dos saurianos (cuidado com a água funda!) até limpar a área, depois volte e avise Lennart.",
            "2ª Etapa: Lennart pede para você voltar ao ninho e jogar os JARROS DE VENENO espalhados pelo chão dentro do ninho dos ovos — depois fale com ele mais uma vez para concluir!"
          ],
          pitfalls: [],
          items: [],
          summary: "Destruir o ninho de saurianos em Melve em duas etapas (barris explosivos e depois jarros de veneno).",
          prereqIds: ["mq-prologue-awakening"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Nesting+Troubles"
        },
        {
          type: "quest",
          id: "sq-brothers-brave-and-timid",
          titlePt: "Irmãos Corajoso e Tímido",
          titleEn: "Brothers Brave and Timid",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Melve · Frente à casa de Lennart (Ian)",
          giver: "Ian — parado em frente à casa de Lennart em Melve",
          cutoffLabel: "Iniciar Banquete de Enganos (e PRAZO CURTO ao aceitar — não durma!)",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Fale com Ian em Melve — o irmão dele (Norbert) foi sozinho à floresta buscar ervas e está cercado por lobos. NÃO acampe nem durma!",
            "Acompanhe Ian imediatamente pela trilha, derrote todos os lobos protegendo Norbert e escolte os dois de volta até Melve (se o diálogo não fechar na volta, descanse até a manhã seguinte na pousada e fale com eles)."
          ],
          pitfalls: [
            "Se acampar/dormir depois de aceitar, Norbert morre e você perde a ajuda dos irmãos mais tarde na missão 'Lar é Onde Está o Coração'!"
          ],
          items: [],
          summary: "Acompanhar Ian na mesma hora para salvar Norbert dos lobos perto de Melve.",
          prereqIds: ["mq-prologue-awakening"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Brothers+Brave+and+Timid"
        },
        {
          type: "quest",
          id: "mq-in-dragons-wake",
          titlePt: "No Rastro do Dragão & Intruso de Um Olho Só",
          titleEn: "In Dragon's Wake & One-Eyed Interloper",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Posto de Guarda (Warrick) -> Melve (Gregor) -> Vernworth",
          giver: "Warrick após descansar no Posto de Guarda da Fronteira",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Em Melve, examine o poço destruído na praça e fale com Lennart dentro da Pousada do Tristan.",
            "IMPORTANTE: antes de partir, encoste no Portacristal FIXO de Melve perto dos estábulos ao lado da Casa de Ulrika para deixá-lo ativo no seu mapa!",
            "Fale com Gregor perto do portão de Melve para marchar rumo a Vernworth; no caminho ajude os soldados a derrotar o Ciclope ('Intruso de Um Olho Só') e quebre as pedras da barragem para liberar a estrada.",
            "Ao entrar na capital Vernworth, ative logo o Portacristal FIXO do lado de fora do prédio da Grande Pedra da Fenda!"
          ],
          pitfalls: [],
          items: [],
          summary: "Ativar o Portacristal fixo de Melve, acompanhar Gregor derrotando o Ciclope e ativar o cristal de Vernworth.",
          prereqIds: ["mq-prologue-awakening"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/In+Dragon's+Wake"
        },
        {
          type: "quest",
          id: "mq-seat-of-the-sovran",
          titlePt: "Trono do Sovran (Entrega a Pedra Barca Eterna!)",
          titleEn: "Seat of the Sovran",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Capitão Brant (Taberna à noite)",
          giver: "Capitão Brant — aborda você nos portões e aguarda na Taberna Estrela Caída à noite",
          cutoffLabel: null,
          guideStyle: "simple",
          prepare: [],
          steps: [
            "Após a conversa inicial nos portões de Vernworth, espere cair a NOITE e entre na Taberna Estrela Caída na praça comercial.",
            "Fale com o Capitão Brant e siga-o para a sala reservada nos fundos do balcão para iniciar o arco da capital.",
            "RECOMPENSA AUTOMÁTICA: ao falar com Brant nesta missão você recebe a 'Pedra Barca Eterna' no inventário — permitindo teleporte INFINITO entre Portacristais sem gastar Pedras Barca comuns!"
          ],
          pitfalls: [],
          items: ["Pedra Barca Eterna"],
          summary: "Encontrar o Capitão Brant à noite na taberna de Vernworth e ganhar a Pedra Barca Eterna.",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Seat+of+the+Sovran"
        }
      ]
    },

    {
      id: "stage-2",
      shortLabel: "Ato 2 · Vernworth",
      title: "Ato 2 — Vernworth, Vocações e Investigações de Brant",
      subtitle: "Desbloqueie vocações, habilidades mestras e fique atento ao Ponto de Corte #1",
      entries: [
        {
          type: "quest",
          id: "sq-claw-them-into-shape",
          titlePt: "Entrar em Forma (Prepara Mestre de Guerreiro + Tomo do Guardião)",
          titleEn: "Claw Them Into Shape",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Jardim do Luar (noite) -> Vernworth (Humphrey) · Beren",
          giver: "Beren — tenda no Jardim do Luar à noite (oeste do Posto de Guarda, após iniciar 'No Rastro do Dragão')",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: [
            "3x Espadas de uma mão quaisquer (o comerciante do Posto de Guarda vende por 850G cada, ou use espadas saqueadas)",
            "Você já pode iniciar e entregar as 3 espadas no Ato 1, mas o recruta Humphrey só é encontrado em Vernworth!"
          ],
          steps: [
            "COMO ENCONTRAR BEREN: siga pela estrada a oeste/sudoeste do Posto de Guarda da Fronteira, vire ao norte no acampamento perto da ponte até a tenda de Beren no Jardim do Luar à NOITE (se ele não estiver lá, fale com ele primeiro no pátio de treino do Posto de Guarda e descanse até a noite).",
            "OBJETIVO 1 — 3 ESPADAS: entregue quaisquer 3 espadas de uma mão para Beren (pode comprar 3 baratas por 850G cada no Posto de Guarda).",
            "OBJETIVO 2 — RECRUTA EM VERNWORTH: no Bairro Comercial de Vernworth, caminhe a sudeste da Barbearia do Clovis (perto da Guilda das Vocações / Grande Pedra da Fenda) até o jovem Humphrey abordar você — escolha 'Falar sobre Beren'.",
            "DUELO DE TREINO: volte a falar com Beren à noite na tenda (ele leva você ao círculo de treino). O objetivo é EMPURRAR ou JOGAR Beren para fora do círculo (atordoe e agarre/arremesse, ou use golpe de escudo de Lutador — NÃO fique só tirando vida dele!). Mesmo se você perder ou sair do círculo, a missão continua normalmente.",
            "PASSO FINAL OBRIGATÓRIO (ATAQUE DE GOBLINS): logo após o duelo, o soldado Eli avisa sobre um ataque de Goblins. SIGA BEREN saindo do acampamento para oeste, derrote os Goblins no caminho até o acampamento/ponte de corda e chegue ao soldado ferido para concluir (1.200 XP, 4.500G e Tomo do Guardião, que evita emboscadas em carroças!)."
          ],
          pitfalls: [
            "Humphrey fica em Vernworth (perto da Barbearia do Clovis), NÃO no Posto de Guarda.",
            "Não saia após o duelo: você precisa seguir Beren atrás dos Goblins até o soldado ferido para concluir e liberar 'A Última Lição de Beren'."
          ],
          items: ["Tomo do Guardião"],
          summary: "Entregar 3 espadas a Beren à noite, recrutar Humphrey em Vernworth, duelar no círculo e seguir Beren contra os Goblins.",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Claw+Them+Into+Shape"
        },
        {
          type: "quest",
          id: "sq-vocation-frustration",
          titlePt: "Frustração de Vocação (Desbloqueia Guerreiro e Feiticeiro)",
          titleEn: "Vocation Frustration",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Guilda das Vocações (Klaus)",
          giver: "Klaus — balcão da Guilda das Vocações em Vernworth (após Trono do Sovran)",
          cutoffLabel: "Concluir 'Banquete de Enganos'",
          guideStyle: "detailed",
          prepare: ["Dica: faça junto com 'Expurgo de Monstros' do Capitão Brant, que também manda para a Mina de Trevo!"],
          steps: [
            "Fale com Klaus na Guilda das Vocações e depois passe na Forja do Roderick na praça para marcar a Mina de Trevo no mapa.",
            "Vá para oeste até a Mina de Trevo e pegue 1x Montante e 1x Arquicajado nos baús lá dentro (qualquer Montante e Arquicajado comprados ou achados também servem!).",
            "Entregue ambos para Klaus na Guilda para liberar na hora as vocações Guerreiro e Feiticeiro (além de 7.500G)."
          ],
          pitfalls: [],
          items: ["Montante", "Arquicajado"],
          summary: "Entregar um Montante e um Arquicajado para Klaus liberar Guerreiro e Feiticeiro.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Vocation+Frustration"
        },
        {
          type: "quest",
          id: "sq-ornate-box",
          titlePt: "A Caixa Ornamentada",
          titleEn: "The Ornate Box",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Bairro Comercial (Auriol / Sven)",
          giver: "Sven — discutindo na barraca de Auriol no nordeste do Bairro Comercial (perto da Forja do Roderick)",
          cutoffLabel: "Concluir 'Banquete de Enganos'",
          guideStyle: "detailed",
          prepare: ["1.000G (ou 800G se ajudou Flora em 'Dilema Medicinal'!)"],
          steps: [
            "Assista à conversa do jovem Sven na barraca do mercador Auriol no mercado de Vernworth.",
            "MELHOR ESCOLHA: compre você mesmo a Caixa Ornamentada com Auriol por 1.000G (800G com desconto) e entregue a caixa para Sven (NÃO dê apenas ouro!).",
            "Nos dias seguintes, fale com Sven sentado na fonte do Bairro Comercial algumas vezes (esperando 1 dia entre conversas) até ganhar todas as recompensas: 1x Jaspe, Anel de Acúmulo, 1x Pedra Barca, Túnica Formal, Calças Formais e 4.000G!"
          ],
          pitfalls: [],
          items: ["Caixa Ornamentada", "Anel de Acúmulo", "Túnica Formal", "Calças Formais", "Pedra Barca"],
          summary: "Comprar a Caixa Ornamentada para Sven e falar com ele nos dias seguintes pelo Anel de Acúmulo e Traje Formal grátis.",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Ornate+Box"
        },
        {
          type: "quest",
          id: "sq-a-place-to-call-home",
          titlePt: "Um Lugar para Chamar de Lar (Casa Própria em Vernworth)",
          titleEn: "A Place to Call Home",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth · Bairro Comum atrás da taberna (Mildred)",
          giver: "Mildred — parada em frente a uma casa atrás da Taberna Estrela Caída no Bairro Comum",
          cutoffLabel: "Compre antes de 'Uma Nova Mata-Deuses' (obrigatória para 'Cruzando às Sombras')",
          guideStyle: "detailed",
          prepare: ["20.000G ao final dos 7 dias para comprar a casa (economiza todas as hospedagens em Vernworth!)"],
          steps: [
            "Fale com Mildred no Bairro Comum; aceite cuidar da casa dela por 7 dias (você já pode dormir lá de graça e acessar o baú!).",
            "Após passar 7 dias no jogo, volte à porta da casa e fale com Mildred.",
            "Aceite comprar a casa por 20.000G para ficar com ela permanentemente (dormir lá conta como save de Pousada e desbloqueia missões futuras!)."
          ],
          pitfalls: [],
          items: [],
          summary: "Cuidar da casa de Mildred por 7 dias e comprá-la por 20.000G.",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Place+to+Call+Home"
        },
        {
          type: "quest",
          id: "sq-gift-of-the-bow",
          titlePt: "Presente do Arco",
          titleEn: "Gift of the Bow",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Glyndwr (frente à Forja do Roderick)",
          giver: "Glyndwr — elfo olhando arcos em frente à Forja do Roderick",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: [
            "1x Arco feito por humanos (compre o mais barato na Forja do Roderick ali do lado!)",
            "Troque sua vocação do Nascen para Arqueiro na Guilda antes de ir às ruínas"
          ],
          steps: [
            "Entregue qualquer arco humano comum para o elfo Glyndwr em frente à Forja do Roderick.",
            "Mude sua vocação para Arqueiro, viaje até as Ruínas da Montanha (noroeste de Vernworth, perto da Mina de Trevo) e fale com ele.",
            "Mire e atire uma flecha no alvo pendurado à frente e fale com Glyndwr novamente para concluir (ganha 8.500G + Anel da Proximidade)."
          ],
          pitfalls: [],
          items: [],
          summary: "Dar um arco humano a Glyndwr e demonstrar um disparo como Arqueiro nas ruínas.",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Gift+of+the+Bow"
        },
        {
          type: "quest",
          id: "sq-a-trial-of-archery",
          titlePt: "Um Teste de Arquearia (Portacristal #2 + Habilidade Mestra de Arqueiro)",
          titleEn: "A Trial of Archery",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth · Glyndwr -> Bosque Sagrado",
          giver: "Glyndwr — frente à Forja do Roderick (alguns dias após Presente do Arco)",
          cutoffLabel: "Prazo curto após iniciar o resgate de Doireann! Disponível até 'Legado'",
          guideStyle: "detailed",
          prepare: [
            "Contrate 1 Peão na Pedra da Fenda com a especialização 'Intérprete Élfico' (Woodland Wordsmith) para entender os elfos!",
            "Leve 1 Portacristal portátil se quiser colocar perto do Bosque Sagrado (ele NÃO tem Portacristal fixo antes do Pós-Jogo!)"
          ],
          steps: [
            "Fale com Glyndwr em Vernworth e encontre-o na entrada da trilha ao norte rumo ao Bosque Sagrado.",
            "Escolte-o até o Bosque Sagrado (dica: coloque 1 Portacristal portátil ali por perto — o cristal permanente do Bosque Sagrado só aparece no Pós-Jogo!).",
            "Siga Glyndwr e o líder Taliesin até a Câmara Ancestral e derrote o Ogro rapidamente para salvar Doireann (se o Ogro agarrá-la, acerte a cabeça/braço dele para soltá-la!).",
            "Fale com Glyndwr e Taliesin para concluir e ganhar 16.000G, Arco do Repelente e o Portacristal Portátil #2!",
            "HABILIDADE MESTRA DE ARQUEIRO: volte a falar com Taliesin no Bosque Sagrado (dê 1–2 buquês de flores se ele ainda não entregar de primeira) para ganhar o pergaminho 'Segredo do Caçador' (Disparo Celestial) — lembre-se de USAR no inventário!"
          ],
          pitfalls: [
            "Depois de aceitar resgatar Doireann na Câmara Ancestral, NÃO durma nem abandone o local, senão o Ogro mata ela!"
          ],
          items: ["Portacristal", "Segredo do Caçador"],
          summary: "Escoltar Glyndwr ao Bosque Sagrado, salvar Doireann do Ogro e pegar o Portacristal #2 + habilidade mestra.",
          prereqIds: ["sq-gift-of-the-bow"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Trial+of+Archery"
        },
        {
          type: "quest",
          id: "sq-the-heel-of-history",
          titlePt: "O Calcanhar da História (Libera Biblioteca do Magistrado)",
          titleEn: "The Heel of History",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Favelas de Vernworth · Kendrick",
          giver: "Kendrick — padre em frente à Mão Graciosa nas Favelas",
          cutoffLabel: "Obrigatória ANTES de resgatar Waldhar em 'O Magistrado Enjaulado'! Fecha em 'Legado'",
          guideStyle: "detailed",
          prepare: ["1.000G e 1 comida NÃO podre qualquer para doar"],
          steps: [
            "Nas Favelas de Vernworth, fale com Kendrick e faça as 2 doações seguidas (1.000G e 1 comida fresca) até ele pedir ajuda para achar o menino Malcolm.",
            "Fale com as 3 crianças nas Favelas (Harvey, Rick e Aimee) e volte a Kendrick — ele abre os Cofres da Mão Graciosa.",
            "Desça pelas ruínas subterrâneas (quebre a trava da porta de metal para abrir atalho!) até encontrar Malcolm e a grande biblioteca perdida."
          ],
          pitfalls: [
            "Conclua esta missão ANTES de tentar libertar o Magistrado Waldhar da cela, senão ele se recusa a sair da prisão!"
          ],
          items: [],
          summary: "Doar para Kendrick nas Favelas e achar Malcolm para abrir a biblioteca subterrânea.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Heel+of+History"
        },
        {
          type: "quest",
          id: "mq-brant-early-trio",
          titlePt: "Investigações de Brant: Expurgo de Monstros (Portacristal #1!), Plano de Disa e O Magistrado Enjaulado",
          titleEn: "Monster Culling, Disa's Plot & The Caged Magistrate",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Capitão Brant (Taberna à noite)",
          giver: "Capitão Brant — Taberna Estrela Caída à noite",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: ["Armadura da Guarda de Marcha (baú do poço perto da torre da prisão ou quartel do castelo) para andar no castelo à noite sem ataque"],
          steps: [
            "1) Expurgo de Monstros (PORTACRISTAL #1!): elimine os monstros nos 3 locais marcados (Mina de Trevo, Vila de Harve e acampamento a leste). Reportar a Brant recompensa o Portacristal Portátil #1!",
            "2) Plano de Disa: à NOITE, vista a Armadura da Guarda de Marcha, suba ao 2º andar do Castelo de Vernworth, entre nos aposentos de Disa, pegue a Carta Rasgada na escrivaninha e leve a Brant.",
            "3) O Magistrado Enjaulado: com a Chave da Masmorra dada por Brant (e roupa de guarda), desça à torre da prisão, abra a cela de Waldhar, conte sobre a biblioteca dos Cofres da Mão Graciosa e escolte-o para fora sem esbarrar nos guardas.",
            "IMPORTANTE: visite Waldhar depois na biblioteca subterrânea para ganhar o grimório 'Terra Elevada' (Towering Earth)!"
          ],
          pitfalls: [],
          items: ["Portacristal", "Chave da Masmorra", "Terra Elevada"],
          summary: "Completar as 3 primeiras missões de Brant (ganha o Portacristal #1 na 1ª!) e pegar Terra Elevada com Waldhar.",
          prereqIds: ["mq-seat-of-the-sovran", "sq-the-heel-of-history"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Caged+Magistrate"
        },
        {
          type: "quest",
          id: "sq-scaly-invaders",
          titlePt: "Invasores Escamosos",
          titleEn: "Scaly Invaders",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vila de Harve · Fyoran (após Expurgo de Monstros)",
          giver: "Fyoran — aborda você ao sair da Caverna Vento de Tempestade em Harve após 'Expurgo de Monstros'",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado') — faça já para liberar 'Problemas no Cabo'",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Na Vila de Harve (ative o Portacristal FIXO na ponta sudoeste perto da praia!), após limpar os monstros em 'Expurgo de Monstros', Fyoran pede ajuda contra novos saurianos.",
            "Elimine todos os saurianos na vila, fale com Fyoran e SAIA da vila por 2 a 3 dias.",
            "Volte à Vila de Harve, proteja os aldeões derrotando a segunda leva de saurianos e fale com Fyoran (5.000G + 6x Escama de Sauriano)."
          ],
          pitfalls: [],
          items: [],
          summary: "Limpar as duas ondas de saurianos em Vila de Harve a pedido de Fyoran (volte após 2–3 dias).",
          prereqIds: ["mq-brant-early-trio"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Scaly+Invaders"
        },
        {
          type: "quest",
          id: "sq-oxcart-courier",
          titlePt: "Correio de Carroça",
          titleEn: "Oxcart Courier",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth · Estação de Carroças Norte (Donovan)",
          giver: "Donovan — junto ao ponto da carroça norte em Vernworth (que segue para Melve)",
          cutoffLabel: "Concluir 'Banquete de Enganos' (e sensível ao tempo ao aceitar)",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Fale com Donovan na estação de carroças norte de Vernworth — ele entrega uma carta para levar a Lennart em Melve.",
            "Vá para Melve (se o dragão atacar em 'Retorno da Calamidade', espere o combate passar), entregue a carta a Lennart na parte arruinada da vila durante o dia e reporte de volta a Donovan em Vernworth (5.000G)."
          ],
          pitfalls: [],
          items: [],
          summary: "Entregar a carta de Donovan para Lennart em Melve e reportar em Vernworth.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Oxcart+Courier"
        },
        {
          type: "quest",
          id: "sq-readvent-of-calamity",
          titlePt: "Retorno da Calamidade (Libera Lanceiro Místico + Mestre de Lutador + Tomo Guardião)",
          titleEn: "Readvent of Calamity",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Melve · Ataque do Dragão -> Sigurd & Lennart",
          giver: "Retorne a Melve após concluir pelo menos 1 investigação de Brant",
          cutoffLabel: "Concluir 'Banquete de Enganos' (obrigatória para romance de Ulrika!)",
          guideStyle: "detailed",
          prepare: ["1x Pedra do Despertar (caso Ian, Norbert ou algum morador caia morto durante o ataque do dragão!)"],
          steps: [
            "Ao retornar a Melve durante o dia, um Dragão Menor cheio de pústulas ataca a vila: acerte as pústulas brilhantes até derrubar metade da 1ª barra de vida e fazê-lo fugir!",
            "1º PRÊMIO CRÍTICO (LANCEIRO MÍSTICO): logo após a luta, fale na praça com o guerreiro de capuz e lança dupla chamado Sigurd ('Perguntar sobre o estilo de luta dele') para desbloquear a vocação Lanceiro Místico na hora!",
            "2º PRÊMIO CRÍTICO (LUTADOR + GUARDIÃO): você também ganha o 'Tomo do Guardião', e falando com Lennart (aumente afinidade se precisar durante os passos abaixo) recebe o pergaminho mestre de Lutador 'Código do Soldado' (Fúria Tumultuosa) — USE no inventário!",
            "Saia de Melve e deixe passar 1 dia -> volte ao quarto no canto direito da Casa de Ulrika para passar a noite -> assista à cena na manhã seguinte -> vá até a Vila de Harve falar com Ulrika -> VOLTE A MELVE e avise Lennart na antiga casa de Ulrika que ela está bem!"
          ],
          pitfalls: [
            "Se Ian ou Norbert morrerem no ataque e você não revivê-los com Pedra do Despertar, não terá a ajuda deles na missão 'Lar é Onde Está o Coração'!"
          ],
          items: ["Código do Soldado", "Tomo do Guardião"],
          summary: "Expulsar o dragão em Melve, liberar Lanceiro Místico com Sigurd, falar com Ulrika em Harve e avisar Lennart.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Readvent+of+Calamity"
        },
        {
          type: "quest",
          id: "sq-trouble-on-the-cape",
          titlePt: "Problemas no Cabo",
          titleEn: "Trouble on the Cape",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vila de Harve · Ulrika / Fyoran",
          giver: "Vila de Harve (ao ver Jonas, Fyoran e Ulrika discutindo após 'Invasores Escamosos' + 'Retorno da Calamidade')",
          cutoffLabel: "Concluir 'Banquete de Enganos'",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Em Vila de Harve, aproxime-se da discussão de Jonas, Fyoran e Ulrika: o morador Zoran ficou preso dentro da Caverna Vento de Tempestade.",
            "Entre na caverna com Ulrika e os guardas, vá até o fundo derrotar os saurianos que cercam Zoran e escolte-o vivo de volta até Vila de Harve (6.500G + 1x Pedra Barca — Ulrika torna-se líder de Harve!)."
          ],
          pitfalls: [],
          items: ["Pedra Barca"],
          summary: "Resgatar Zoran dentro da Caverna Vento de Tempestade em Vila de Harve com Ulrika.",
          prereqIds: ["sq-scaly-invaders", "sq-readvent-of-calamity"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Trouble+on+the+Cape"
        },
        {
          type: "quest",
          id: "sq-berens-final-lesson",
          titlePt: "A Última Lição de Beren (Prepara Mestre de Guerreiro)",
          titleEn: "Beren's Final Lesson",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Jardim do Luar · Beren",
          giver: "Beren — barraca no Jardim do Luar (após Entrar em Forma)",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Volte à barraca de Beren no Jardim do Luar: durante a cena sobre a transferência dele, um Ciclope ataca o acampamento.",
            "Derrote o Ciclope junto com Beren e os recrutas, acampe 1 dia na fogueira ali perto e volte a falar com Beren para receber 4.500G + montante Lifetaker antes dele partir para Battahl.",
            "HABILIDADE MESTRA DE GUERREIRO: quando cruzar a fronteira para Battahl no Ato 3, visite a 'Casa de Infância de Beren' (logo ao sul do portão) e fale com ele para ganhar a 'Fábula do Campeão' (Arco do Poder)!"
          ],
          pitfalls: [],
          items: ["Fábula do Campeão"],
          summary: "Derrotar o Ciclope com Beren e despedir-se dele após 1 dia para liberar a habilidade mestra em Battahl.",
          prereqIds: ["sq-claw-them-into-shape", "mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Beren's+Final+Lesson"
        },
        {
          type: "quest",
          id: "sq-a-magisterial-amenity",
          titlePt: "Uma Amenidade Magistral",
          titleEn: "A Magisterial Amenity",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Cofres da Mão Graciosa · Magistrado Waldhar",
          giver: "Magistrado Waldhar — biblioteca subterrânea nas Favelas (alguns dias após resgatá-lo)",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: ["Vá durante o DIA para entrar tranquilo sem precisar de traje formal (ou vista Túnica + Calças Formais se for à noite)."],
          steps: [
            "Alguns dias após enviar Waldhar à biblioteca dos Cofres da Mão Graciosa, fale com ele lá dentro — ele pede seus óculos confiscados.",
            "Vá de DIA ao Salão de Vernworth (prédio do baile na ala real) e entre no depósito no canto SUDOESTE para pegar os Óculos Finos na prateleira.",
            "Devolva os Óculos Finos para Waldhar nos Cofres e receba o tomo 'Caminho do Inverno'."
          ],
          pitfalls: [],
          items: ["Óculos Finos"],
          summary: "Pegar os Óculos Finos no depósito do Salão de Vernworth (melhor de dia) e devolver a Waldhar.",
          prereqIds: ["mq-brant-early-trio"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Magisterial+Amenity"
        },
        {
          type: "quest",
          id: "mq-the-nameless-village",
          titlePt: "A Vila Sem Nome (2 Habilidades Mestras de Ladrão!)",
          titleEn: "The Nameless Village",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Capitão Brant -> Extremo Leste",
          giver: "Capitão Brant ('Fale sobre o falso Sovran' à noite na taberna)",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Siga a estrada para o extremo LESTE de Vermund e atravesse a ponte quebrada até A Vila Sem Nome.",
            "Suba até a Velha Mansão Nobre no topo do morro. PRIMEIRO fale várias vezes com Flaude dentro da mansão até ele entregar 'Obra da Lenda' (1ª habilidade mestra de Ladrão: Lâminas da Pira)!",
            "Saia da mansão e dê a volta pelos fundos/lateral para descer pela escada escondida num buraco no chão.",
            "Atravesse as gangorras e plataformas subterrâneas pulando no tempo certo.",
            "Na câmara final, fale com o verdadeiro mestre Srail para receber a carta de prova sobre o falso Sovran E o 'Manual do Gatuno' (2ª habilidade mestra de Ladrão: Finta Sem Forma — esquiva automática!). USE os dois pergaminhos no inventário e reporte a Brant."
          ],
          pitfalls: [
            "Fale com Flaude dentro da mansão ANTES de descer no subterrâneo para garantir o 1º pergaminho!"
          ],
          items: ["Obra da Lenda", "Manual do Gatuno"],
          summary: "Pegar os 2 pergaminhos mestres de Ladrão (Flaude e Srail) e a prova em A Vila Sem Nome.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Nameless+Village"
        },
        {
          type: "quest",
          id: "mq-the-stolen-throne",
          titlePt: "O Trono Roubado & Correspondência Mascarada",
          titleEn: "The Stolen Throne & Masked Correspondence",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Capitão Brant & Sven -> Baile à noite",
          giver: "Capitão Brant (taberna à noite) + Sven (quarto no 2º andar do castelo)",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: ["Túnica Formal + Calças Formais + Máscara do Anoitecer (dada por Brant)"],
          steps: [
            "(Secundária bônus — Correspondência Mascarada): se você completou 'A Caixa Ornamentada', visite Sven no quarto dele no 2º andar do Castelo de Vernworth antes do baile — ele pede para entregar uma carta a Lorde Patrick dentro do baile (capa azul e máscara dourada; rende 6.000G + Ônix ao voltar para Sven!).",
            "À NOITE, vista Túnica Formal + Calças Formais + Máscara do Anoitecer e entre no Salão de Vernworth (bailes acontecem dia sim, dia não à noite).",
            "Entregue a carta de Sven a Lorde Patrick no salão central e depois caminhe encostado na parede arredondada dos fundos até achar a passagem secreta na pedra rumo à Casa da Rosa.",
            "Assista à cena com Wilhelmina e depois reporte a Sven (se pegou a carta) e ao Capitão Brant."
          ],
          pitfalls: [],
          items: ["Máscara do Anoitecer"],
          summary: "Entrar no baile de máscaras à noite, entregar a carta de Sven a Lorde Patrick e achar a porta secreta.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Stolen+Throne"
        },
        {
          type: "quest",
          id: "mq-an-unsettling-encounter",
          titlePt: "Um Encontro Perturbador",
          titleEn: "An Unsettling Encounter",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Capitão Brant -> Aposentos de Allard à noite",
          giver: "Capitão Brant — Taberna Estrela Caída à noite",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: ["Armadura da Guarda de Marcha (facilita andar pelo castelo à noite)"],
          steps: [
            "Aceite a missão com Brant à noite e entre no Castelo de Vernworth (a guarda Sonia guia até a guarita).",
            "Suba ao 2º andar até o corredor dos Aposentos de Allard: ESPERE escondido do lado de fora até Allard sair conversando com um guarda!",
            "Entre no quarto vazio e examine a parede suspeita nos fundos para abrir o cômodo secreto e pegar a Carta com Brasão de Battahl.",
            "Pule pela janela aberta na cena automática: Wilhelmina ajuda você a despistar os guardas (obrigatório para liberar a missão futura dela!). Reporte a Brant."
          ],
          pitfalls: [],
          items: ["Carta com Brasão de Battahl"],
          summary: "Invadir o cômodo secreto no quarto de Allard à noite, escapar com Wilhelmina e reportar a Brant.",
          prereqIds: ["mq-brant-early-trio", "mq-the-stolen-throne"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/An+Unsettling+Encounter"
        },
        {
          type: "quest",
          id: "sq-the-arisens-shadow",
          titlePt: "A Sombra do Nascen",
          titleEn: "The Arisen's Shadow",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth · Bairro Comercial (perseguidor furtivo)",
          giver: "Automática andando por Vernworth — seus Peões avisam sobre um espião encapuzado",
          cutoffLabel: "Concluir 'Banquete de Enganos'",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Ao caminhar pelo Bairro Comercial de Vernworth após avançar com Brant, um espião chamado Bermudo começará a te seguir e fugirá se for notado.",
            "Corra atrás dele e aperte o botão de AGARRAR para derrubá-lo. Recuse o suborno dele, avise o Capitão Brant à noite e retorne depois de alguns dias para receber 4.000G."
          ],
          pitfalls: [],
          items: [],
          summary: "Agarrar o espião que segue você em Vernworth e entregá-lo ao Capitão Brant.",
          prereqIds: ["mq-seat-of-the-sovran"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Arisen's+Shadow"
        },
        {
          type: "quest",
          id: "sq-a-beggars-tale",
          titlePt: "Um Conto de Mendigo",
          titleEn: "A Beggar's Tale",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Estátua do Mercado (Benton / Albert)",
          giver: "Benton — perto da estátua do mercado ouvindo o mendigo Albert durante o dia",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "De manhã/meio-dia, ouça Albert na praça do mercado e fale com Benton ao lado.",
            "ROTINA EXATA DE ALBERT: à tarde ele vai à Taberna de Walter (Favelas, perto da praia); ao ANOITECER, siga-o quando sair da taberna e correr para a casa no canto inferior direito do Bairro Comum encostada na muralha.",
            "Espere alguns instantes do lado de fora até ele sair para o Bairro Nobre: entre pela porta destrancada e pegue os Trajes de Mendigo no chão!",
            "ESCOLHA DE ENTREGA (volte após ~2 dias para ver o resultado): 1) Entregar para Hilda na Mansão Baldwin (Bairro Nobre, atrás da capela) = 3x Ônix (melhor desfecho pacífico!); 2) Devolver a Albert = 5.000G; 3) Entregar para Celina (Favelas) = final trágico."
          ],
          pitfalls: [],
          items: ["Trajes de Mendigo"],
          summary: "Seguir Albert até a casa no canto do Bairro Comum ao anoitecer e entregar os Trajes de Mendigo a Hilda (3x Ônix).",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Beggar's+Tale"
        },
        {
          type: "quest",
          id: "sq-house-of-the-blue-sunbright",
          titlePt: "O Dom de Doar & Casa do Brilho do Sol Azul",
          titleEn: "The Gift of Giving & House of the Blue Sunbright",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Favelas -> Mansão Townsend · Daphne / Sebastian",
          giver: "Daphne (menina nas Favelas) -> empregada Diana na escadaria para as Favelas",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: [
            "Para 'O Dom de Doar' (4 pedidos de Daphne): 1 Buquê de Flores, 1 Minério de Prata, 2 Minérios de Ouro e 5x Decocção Desintoxicante.",
            "Para Sebastian viajar vivo em 'Casa do Brilho do Sol Azul': 1x Olho Disforme (ou Osso Robusto de Ciclope — NUNCA dê carne!), 1x Decocção Desintoxicante e 1x Pó do Despertar."
          ],
          steps: [
            "1) 'O Dom de Doar': fale com Daphne nas Favelas (perto da Mão Graciosa) e entregue em etapas: 1x Buquê de Flores -> 1x Minério de Prata -> (espere alguns dias) -> 2x Minério de Ouro -> 5x Decocção Desintoxicante (recebe Besouro Dourado!).",
            "2) 'Casa do Brilho do Sol Azul': ao descer a escadaria rumo às Favelas, Diana convida você à Mansão Townsend (Bairro Nobre). Escolte Daphne até a mansão para substituir o jovem Sebastian.",
            "CRÍTICO PARA ELE SOBREVIVER: entregue a Sebastian 1x Olho Disforme (ou Osso Robusto) + 1x Decocção Desintoxicante + 1x Pó do Despertar antes da viagem para Melve! Volte à mansão depois para concluir."
          ],
          pitfalls: [
            "Entregar itens errados (como Carne) ou faltar algum remédio faz Sebastian sofrer uma emboscada mortal no caminho!"
          ],
          items: ["Olho Disforme", "Decocção Desintoxicante", "Pó do Despertar", "Besouro Dourado"],
          summary: "Concluir os 4 pedidos de Daphne e dar os 3 itens corretos a Sebastian na Mansão Townsend.",
          prereqIds: ["mq-in-dragons-wake"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/House+of+the+Blue+Sunbright"
        },
        {
          type: "quest",
          id: "sq-saint-of-the-slums",
          titlePt: "Santa das Favelas",
          titleEn: "Saint of the Slums",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Favelas de Vernworth · Abadessa Elena",
          giver: "Abadessa Elena — frente à Mão Graciosa nas Favelas",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado') — prazo curto ao investigar os doentes!",
          guideStyle: "detailed",
          prepare: ["3x Miasmito (drop de Fantasmas que surgem à NOITE nas estradas fora da cidade)"],
          steps: [
            "Entregue 3x Miasmito para Elena na Mão Graciosa, faça o tour lá dentro e aceite investigar o que o paciente Lubomir pediu.",
            "À NOITE (porta do porão fica destrancada), desça ao porão da enfermaria e colete os Registros de Tratamento e o Remédio Sem Rótulo — MOSTRE ambos primeiro para Lubomir no andar de cima!",
            "Fale com os ex-pacientes Jehan e Bruno ao lado da Taberna de Walter (Favelas) -> espere a NOITE e vá ao lado leste da Praça do Mercado flagrar Elena encontrando um suspeito.",
            "Leve o Remédio Sem Rótulo ao médico Dr. Radcliff na Vila de Descanso (morro acima na vila), espere 1 dia no banco, ouça o veredito dele, volte ao porão da Mão Graciosa e AGARRE Elena para prendê-la (11.000G)!"
          ],
          pitfalls: [
            "Não pule a etapa de falar com Lubomir/Jehan/Bruno e espionar o encontro noturno antes de prender Elena!"
          ],
          items: ["Miasmito", "Remédio Sem Rótulo"],
          summary: "Coletar provas no porão à noite, flagrar Elena no mercado, consultar Radcliff na Vila de Descanso e prendê-la.",
          prereqIds: ["mq-seat-of-the-sovran", "sq-the-heel-of-history"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Saint+of+the+Slums"
        },
        {
          type: "quest",
          id: "sq-till-death-do-us-part",
          titlePt: "Até que a Morte nos Separe (Portacristal #3 ao Lado!)",
          titleEn: "Till Death Do Us Part",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Vernworth · Bairro Nobre (Oswald -> Margit)",
          giver: "Ouça o rumor sobre Sor Ludolph (Oswald/mensageiro) e fale com Margit no Bairro Nobre",
          cutoffLabel: "PRAZO CURTO (ampulheta) — corra sem dormir! Disponível até 'Legado'",
          guideStyle: "detailed",
          prepare: ["1x Pedra do Despertar por precaução (caso Gregor caia contra o Dullahan)"],
          steps: [
            "Após ouvir o rumor sobre Sor Ludolph, fale com Margit no Bairro Nobre e CONTE a ela sobre o plano de Sor Ludolph (não escolha ficar calado, senão Gregor morre!).",
            "VÁ IMEDIATAMENTE (sem dormir!) até os Pântanos Nebulosos a noroeste (Illdoers' Resting Place) e ajude Sor Gregor contra o cavaleiro sem cabeça (Dullahan) — basta tirar metade da vida dele para ele fugir!",
            "BÔNUS IMPERDÍVEL ALI PERTO: suba até o Ninho do Grifo na borda sul dos Pântanos Nebulosos para pegar no chão o Portacristal Portátil #3! Depois reporte a Margit em Vernworth (5.000G + espada + escudo)."
          ],
          pitfalls: [
            "Ficar calado no diálogo com Margit ou dormir antes de ir aos pântanos causa a morte de Gregor!"
          ],
          items: ["Portacristal"],
          summary: "Alertar Margit, salvar Sor Gregor do Dullahan nos Pântanos Nebulosos e pegar o Portacristal #3 no Ninho do Grifo.",
          prereqIds: ["mq-brant-early-trio"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Till+Death+Do+Us+Part"
        },
        {
          type: "quest",
          id: "sq-home-is-where-the-hearth-is",
          titlePt: "Lar é Onde Está o Coração",
          titleEn: "Home Is Where the Hearth Is",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Melve -> Vila de Harve · Lennart / Ulrika",
          giver: "Volte a Melve após completar 'Retorno da Calamidade', 'Problemas no Cabo' e 'Um Encontro Perturbador'",
          cutoffLabel: "Concluir 'Banquete de Enganos'",
          guideStyle: "detailed",
          prepare: ["5.000G para subornar o guarda da entrada + 4 espadas comuns na mochila (economiza invadir o depósito!)"],
          steps: [
            "Chegue ao portão bloqueado de Melve e pague 5.000G ao guarda.",
            "Suba à antiga casa de Ulrika e entregue 4 espadas comuns a Lennart (ou saqueie os baús do depósito a nordeste — se salvou Ian e Norbert no Ato 1, Ian distrai os guardas!).",
            "Ajude os moradores a derrotar os soldados na praça e depois visite Ulrika na Vila de Harve para concluir (12.000G + Anel da Garantia + cena noturna no píer com Ulrika!)."
          ],
          pitfalls: [],
          items: [],
          summary: "Entregar 4 espadas a Lennart para libertar Melve e visitar Ulrika na Vila de Harve.",
          prereqIds: ["sq-readvent-of-calamity", "sq-trouble-on-the-cape", "mq-an-unsettling-encounter"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Home+Is+Where+the+Hearth+Is"
        },
        {
          type: "quest",
          id: "sq-tolled-to-rest",
          titlePt: "Dobrando pelo Descanso (Dá o Grimório 'Dobrando os Sinos'!)",
          titleEn: "Tolled to Rest",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Campo de Batalha Antigo · Oskar",
          giver: "Oskar — sendo atacado na entrada sul do Campo de Batalha Antigo (nordeste de Vila de Descanso)",
          cutoffLabel: "Faça na hora ao encontrar Oskar para ele não morrer! Fecha em 'Legado'",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Na estrada subindo para o Campo de Batalha Antigo (noroeste de Harve / nordeste de Vila de Descanso), salve Oskar dos monstros imediatamente.",
            "Escolte Oskar pelo interior da fortaleza cheia de esqueletos (destrua o crânio deles no chão!) até a capela do sino.",
            "Quando Oskar tocar o sino, pegue o grimório único 'Dobrando os Sinos' (Nation's Death Knell) perto do sino — se já tinha pego antes, mostre a ele — e use a Chave do Campo de Batalha Antigo na porta trancada ali ao lado (2.200G + Pedra Barca + arma Infernal Edge!)."
          ],
          pitfalls: [],
          items: ["Dobrando os Sinos", "Chave do Campo de Batalha Antigo", "Pedra Barca"],
          summary: "Escoltar Oskar até o sino no Campo de Batalha Antigo para pegar Dobrando os Sinos e a chave do baú.",
          prereqIds: [],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Tolled+to+Rest"
        },
        {
          type: "quest",
          id: "sq-spellbound-and-appraisal",
          titlePt: "Avaliação do Feiticeiro & Enfeitiçada (3 Habilidades Mestras: Feiticeiro e Mago!)",
          titleEn: "The Sorcerer's Appraisal & Spellbound",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Vila de Descanso (Myrddin) & Norte de Melve (Trysha/Eini)",
          giver: "Myrddin (mansão em Vila de Descanso com Traje Formal) & Trysha (Casa da Eini, norte de Melve)",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado') — FAÇA MYRDDIN PRIMEIRO!",
          guideStyle: "detailed",
          prepare: [
            "LOCAL EXATO DOS 5 GRIMÓRIOS: 1) 'Haja Luz' (Let There Be Light) = mesa do 2º andar da mansão de Myrddin em Vila de Descanso — ESCALE o muro quebrado à direita fora da casa e pule pela sacada (se entrar pela porta ele te ataca!); 2) 'Escudo Fulminante' = compre com o mercador Dudley na entrada de MELVE por 5.000G; 3) 'Terra Elevada' = dado por Waldhar nos Cofres da Mão Graciosa; 4) 'Dobrando os Sinos' = em 'Dobrando pelo Descanso'; 5) 'Nevasca Uivante' (e 2ª cópia de Dobrando os Sinos) = baú no 2º andar da Caverna da Cachoeira (nordeste do Posto de Guarda / Melve — cuidado, abre um Lich!).",
            "CUSTO DA FALSIFICAÇÃO: Ibrahim (Vila de Descanso) cobra 6.000G e leva 1 dia por livro falsificado!"
          ],
          steps: [
            "PASSO 1 — FALSIFIQUE 3 LIVROS NO IBRAHIM: faça 3 cópias falsificadas (6.000G e 1 dia cada; pode guardar as falsificações separadas dos originais no baú para não errar!).",
            "PASSO 2 — AVALIAÇÃO DO FEITICEIRO (FAÇA MYRDDIN PRIMEIRO!): vista Túnica Formal + Calças Formais, entre na mansão de Myrddin (no morro a leste da Vila de Descanso) e entregue as 3 FALSIFICAÇÕES de uma vez! Ele te dá 11.000G, túnica e 'Crônica de Myrddin' (Voragem / Maelstrom — Feiticeiro)! (Fazer Trysha antes de Myrddin pode deixá-lo chateado e travar este pergaminho!).",
            "PASSO 3 — ENFEITIÇADA (Trysha na Casa da Eini ao norte de Melve): espere os avós Eini e Eino saírem de perto (ou carregue-os gentilmente para fora) e entregue 3 a 5 grimórios VERDADEIROS para Trysha -> ganha Anel Turquesa!",
            "Acampe/durma 1 dia fora e volte: Trysha entrará em surto mágico! Mande seus Peões 'ESPERAREM!' bem longe, NUNCA ataque ela, apenas desvie até ela ficar sem fôlego e aperte AGARRAR para segurá-la.",
            "Durma mais 1 dia e volte: fale com Trysha pela 'Anotação do Conjurador' (Meteoron — Feiticeiro) E fale com a avó Eini (não o avô Eino!) pelo 'Almanaque do Encantador' (Peã Celestial — Mago)! Lembre-se de USAR os 3 pergaminhos no inventário!"
          ],
          pitfalls: [
            "Entregar falsificações para Trysha ou deixar os Peões baterem nela no surto faz você perder 2 habilidades mestras!"
          ],
          items: ["Haja Luz", "Escudo Fulminante", "Terra Elevada", "Dobrando os Sinos", "Nevasca Uivante", "Crônica de Myrddin", "Anotação do Conjurador", "Almanaque do Encantador"],
          summary: "Pegar os 5 grimórios, entregar 3 falsificações a Myrddin PRIMEIRO e depois os originais a Trysha/Eini.",
          prereqIds: ["mq-brant-early-trio", "sq-tolled-to-rest"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Spellbound"
        },
        {
          type: "warning",
          id: "warn-feast-of-deception",
          severity: "critical",
          title: "PONTO SEM RETORNO #1: PARE ANTES DE IR À COROAÇÃO EM \"Banquete de Enganos\"",
          body: "Confirmar com o Capitão Brant que você está pronto para ir à coroação em 'Banquete de Enganos' CANCELA definitivamente todas as missões iniciais de Melve, Posto de Guarda e várias investigações de Vernworth abaixo!",
          exactTrigger: "Confirmar ida à coroação com o Capitão Brant na taberna.",
          guards: [
            "sq-provisioners-plight",
            "sq-ordeals-of-a-new-recruit",
            "sq-medicament-predicament",
            "sq-nesting-troubles",
            "sq-brothers-brave-and-timid",
            "sq-vocation-frustration",
            "sq-ornate-box",
            "sq-oxcart-courier",
            "sq-readvent-of-calamity",
            "sq-trouble-on-the-cape",
            "sq-home-is-where-the-hearth-is",
            "sq-the-arisens-shadow"
          ]
        },
        {
          type: "quest",
          id: "mq-feast-of-deception",
          titlePt: "Banquete de Enganos (Portacristal #4 + Passe para Battahl)",
          titleEn: "Feast of Deception",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Capitão Brant (Traje Formal)",
          giver: "Capitão Brant — Taberna Estrela Caída à noite",
          cutoffLabel: null,
          guideStyle: "simple",
          prepare: ["Vista Túnica Formal + Calças Formais antes de falar com Brant"],
          steps: [
            "Com as missões de Melve e de Vernworth listadas acima concluídas (e vestindo traje formal), confirme com Brant para ir à coroação.",
            "Após as cenas, volte à taberna à noite e fale com Brant para ganhar o Portacristal Portátil #4 e o Passe de Entrada na Fronteira para entrar em Battahl!"
          ],
          pitfalls: [],
          items: ["Portacristal", "Passe de Entrada na Fronteira"],
          summary: "Concluir a coroação para receber de Brant o Portacristal #4 e o passe para Battahl.",
          prereqIds: ["mq-brant-early-trio", "mq-the-nameless-village", "mq-an-unsettling-encounter"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Feast+of+Deception"
        }
      ]
    },

    {
      id: "stage-3",
      shortLabel: "Ato 3 · Esfinge & Fronteira",
      title: "Ato 3 — Pós-Coroação, Vila de Descanso e Os 10 Enigmas da Esfinge",
      subtitle: "Feche as intrigas de Vernworth, pegue os Portacristais #5 e #6 na Esfinge e entre em Battahl",
      entries: [
        {
          type: "quest",
          id: "sq-a-noble-exchange",
          titlePt: "Uma Nobre Troca",
          titleEn: "A Noble Exchange",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth · Salão do Baile de Máscaras à noite",
          giver: "Automática ao entrar num baile no Salão de Vernworth (após 'Correspondência Mascarada' + 'Banquete de Enganos')",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: ["Túnica Formal + Calças Formais + Máscara do Anoitecer"],
          steps: [
            "Vá a um baile noturno no Salão de Vernworth (acontecem noite sim, noite não) vestindo o traje formal e máscara: um nobre mascarado aborda você falando sobre troca de presentes e coloca um 'Cajado do Paragão' na sua mochila.",
            "Circule pelo salão trocando cumprimentos até os guardas trancarem as portas anunciando o roubo do cajado!",
            "COMO NÃO SER PRESO E AINDA SALVAR O CAJADO: entre numa sala lateral no canto noroeste antes dos guardas te revistarem, abra o Inventário e clique em 'Descartar' no Cajado do Paragão no chão (ele depois aparece à venda no Ibrahim por 60.000G!).",
            "Volte ao salão, passe pela revista dos guardas e então corra e aperte AGARRAR no culpado (o homem de máscara preta e dourada e cabelo penteado para trás que começou a missão) para encerrar com justiça!"
          ],
          pitfalls: [
            "Sair ou ser revistado ainda carregando o Cajado do Paragão leva você preso!"
          ],
          items: ["Cajado do Paragão"],
          summary: "Descartar o cajado na sala lateral antes da revista no baile e agarrar o nobre mascarado culpado.",
          prereqIds: ["mq-the-stolen-throne", "mq-feast-of-deception"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Noble+Exchange"
        },
        {
          type: "quest",
          id: "sq-every-rose-has-its-thorn",
          titlePt: "Toda Rosa Tem Espinhos",
          titleEn: "Every Rose Has Its Thorn",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Vernworth · Casa da Rosa (Wilhelmina)",
          giver: "Wilhelmina — andar superior da Casa da Rosa (logo após Banquete de Enganos)",
          cutoffLabel: "PRAZO RIGOROSO DE 3 DIAS após espiar pelo quadro!",
          guideStyle: "detailed",
          prepare: ["Assim que começar no olho mágico, NÃO durma à toa — você tem 3 dias no jogo para concluir!"],
          steps: [
            "COMO ATIVAR SEM ERRAR: logo após 'Banquete de Enganos', visite Wilhelmina no quarto dela na Casa da Rosa -> abra o baú ao lado e pegue o Buquê de Flores -> dê presentes a ela e esgote todo o diálogo até ela citar que 'um homem mudou sua vida' -> SAIA de Vernworth e durma 3 dias FORA da cidade (ex: Vila de Descanso ou acampamento).",
            "Volte à Casa da Rosa à NOITE: se Rolf estiver barrando a porta ao lado, entre no quarto vazio de Wilhelmina e olhe pelo quadro oval na parede para iniciar e aceitar a missão (prazo de 3 dias!).",
            "1ª Prova (Relatório de Suborno): fale com Brant à noite ('Fale sobre o Myrmecoleon') -> vá à casa logo ao SUL da Barbearia do Clovis (lado oeste da cidade) e pegue os papéis em cima da mesa.",
            "2ª Prova (Relatório de Assassinato): de dia fale com Sven no castelo -> à noite vá à Mansão de Patrick (Bairro Nobre) e aceite o plano dele -> espere Allard sair da Mansão de Allard (vizinha a sudoeste), suba ao 2º andar, entre no 1º quarto à esquerda e examine o quadro oval de flor (NUNCA mate Allard!).",
            "ORDEM EXATA COM BRANT À NOITE: fale 'Sobre o Myrmecoleon' e entregue PRIMEIRO o Relatório de Suborno -> escolha 'Procurar mais provas' -> fale de novo e entregue o Relatório de Assassinato -> escolha 'Aceito qualquer ajuda que puder dar'.",
            "Entregue o Relatório de Assassinato a Wilhelmina, siga-a até a sala ao lado, AGARRE Allard após o diálogo, pule pela janela e siga o Capitão Brant!"
          ],
          pitfalls: [
            "Matar Allard antes ou entregar só o Relatório de Suborno a Wilhelmina faz ela ser presa!",
            "Não deixe passar de 3 dias após o olho mágico!"
          ],
          items: ["Anel da Benevolência"],
          summary: "Ativar com afinidade + 3 dias fora, juntar as 2 provas, pedir apoio a Brant na ordem certa e agarrar Allard.",
          prereqIds: ["mq-an-unsettling-encounter", "mq-feast-of-deception"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Every+Rose+Has+Its+Thorn"
        },
        {
          type: "quest",
          id: "sq-a-veil-of-gossamer-clouds",
          titlePt: "Um Véu de Nuvens Tênues",
          titleEn: "A Veil of Gossamer Clouds",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Castelo de Vernworth · Quarto de Sven",
          giver: "Sven — quarto no 2º andar do Castelo de Vernworth (após Banquete de Enganos e Correspondência Mascarada)",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Suba ao quarto de Sven no Castelo de Vernworth após receber o Passe de Battahl: ele entrega uma carta endereçada a 'Lorde Phaesus'.",
            "Você completará a missão ao entrar no Laboratório de Pesquisa Proibida de Bakbattahl (no Ato 4): pegue a 'Carta para Lorde Phaesus' sobre a mesa lá dentro e volte a entregar para Sven em Vernworth (ganha 20.000G + 1x Pedra Barca!)."
          ],
          pitfalls: [],
          items: ["Pedra Barca"],
          summary: "Pegar a carta com Sven no castelo, achar a resposta no laboratório em Bakbattahl e devolver a ele.",
          prereqIds: ["sq-ornate-box", "mq-the-stolen-throne", "mq-feast-of-deception"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Veil+of+Gossamer+Clouds"
        },
        {
          type: "quest",
          id: "sq-prey-for-the-pack",
          titlePt: "Presa para a Matilha (PRAZO URGENTE!)",
          titleEn: "Prey for the Pack",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Vila de Descanso · Morris (boticário)",
          giver: "Morris — aborda você ao passar em frente (ou entrar) no Boticário do Morris na Vila de Descanso",
          cutoffLabel: "PRAZO ~1–2 DIAS — Rodge morre se você dormir! Faça na hora!",
          guideStyle: "detailed",
          prepare: [
            "Faça IMEDIATAMENTE na hora em que Morris falar com você — NÃO durma!",
            "DICA: a Vila de Descanso tem um Portacristal FIXO no centro, perto da Pedra da Fenda ao sul da pousada — ative-o!"
          ],
          steps: [
            "Ao chegar à Vila de Descanso, aproxime-se (ou entre) no boticário de Morris: o morador Lutz avisa que o neto Rodge foi levado por lobos.",
            "Pergunte às testemunhas na praça do mercado: Timothy e Alsa (à noite as pétalas brilham em azul pela estrada a leste!).",
            "Corra para leste pela estrada cruzando a ponte até a Caverna Pútrida (Putrid Cave), mate os lobos rapidamente antes que firam Rodge e escolte-o vivo A PÉ de volta até a loja de Morris (se o diálogo não ativar na porta, entre dentro da loja!). Rende 11.000G + 2x Elixir Milagroso."
          ],
          pitfalls: [
            "Se passar ~2 dias depois do pedido de Morris, você só encontrará restos mortais na caverna!"
          ],
          items: [],
          summary: "Correr imediatamente até a Caverna Pútrida a leste da Vila de Descanso e salvar o menino Rodge.",
          prereqIds: [],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Prey+for+the+Pack"
        },
        {
          type: "quest",
          id: "sq-hunt-for-the-jadeite-orb",
          titlePt: "Caça ao Orbe de Jadeíta",
          titleEn: "Hunt for the Jadeite Orb",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vila de Descanso · Offulve & Everard",
          giver: "Offulve (perto da entrada) & Everard (entre a ferraria e a Guilda) na Vila de Descanso",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: ["7.500G para comprar o Orbe verdadeiro + 500G para falsificar 1 cópia no Ibrahim (rende 15.000G no total!)"],
          steps: [
            "Aceite o pedido de Offulve e de Everard na Vila de Descanso e vá ao Empório de Sucatas do Ibrahim comprar o Orbe de Jadeíta verdadeiro (7.500G).",
            "Recompensa dupla: peça ao próprio Ibrahim para fazer 1x Falsificação do Orbe de Jadeíta por apenas 500G, espere 1–2 dias e retire a cópia.",
            "Entregue a CÓPIA FALSA para Offulve (ele não autentica e te dá 3.000G + Kit de Acampamento de Elite) e entregue o Orbe VERDADEIRO para Everard (ele manda Ibrahim checar e te paga 12.000G + Anel da Traiçoeira!)."
          ],
          pitfalls: [
            "NUNCA entregue a cópia falsa para Everard — ele descobre na checagem com Ibrahim!"
          ],
          items: ["Orbe de Jadeíta"],
          summary: "Comprar o Orbe em Ibrahim, dar a falsificação (500G) a Offulve e o verdadeiro a Everard.",
          prereqIds: [],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Hunt+for+the+Jadeite+Orb"
        },
        {
          type: "quest",
          id: "sq-sphinx-part-1",
          titlePt: "Um Jogo de Inteligência (1/2): Os 5 Enigmas da Montanha (Portacristais #5 e #6!)",
          titleEn: "A Game of Wits (Part 1 — Mountain Shrine)",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Santuário da Montanha (Norte do Campo de Batalha Antigo)",
          giver: "A Esfinge — Santuário da Montanha (atravessando a Caverna do Fim do Mundo)",
          cutoffLabel: "Prazo de 7 dias no Enigma 5! Durma em pousada antes de começar!",
          guideStyle: "detailed",
          prepare: [
            "SEGURO OBRIGATÓRIO: durma numa pousada antes de ir (você só tem 1 tentativa por enigma!).",
            "Contrate antes um Peão oficial da Capcom chamado 'SphinxParent', 'SphinxMother' ou 'SphinxFather' (em Harve ou na Pedra da Fenda da Irmandade a noroeste de Vila de Descanso; se não aparecer, desligue 'Recursos de Rede' nas opções).",
            "Coloque 1 Portacristal portátil no Santuário da Montanha — com sua Pedra Barca Eterna fica tudo instantâneo!"
          ],
          steps: [
            "COMO CHEGAR: passe pelo castelo em ruínas no norte do Campo de Batalha Antigo e atravesse a Caverna do Fim do Mundo (Worldsend Cavern) até o Santuário da Montanha.",
            "1) Enigma dos Olhos: entre na porta selada ao lado, vire IMEDIATAMENTE de costas olhando para CIMA da porta de entrada, suba e pegue a Ampola Seladora (NÃO use esse frasco depois!). Entregue à Esfinge -> ganha 1x Pedra do Despertar.",
            "2) Enigma da Loucura: coloque seu próprio Peão principal nos braços sobre o pedestal em frente a ela! -> ganha o Portacristal Portátil #5!",
            "3) Enigma da Sabedoria: coloque o Peão 'SphinxParent' / 'SphinxMother' / 'SphinxFather' no pedestal! -> ganha 1.200 CR.",
            "4) Enigma da Convicção: entregue 1x Portacristal portátil para ela (use o que acabou de ganhar no Enigma 2!) — ela devolve o original E te dá outra cópia idêntica no baú! -> ganha o Portacristal Portátil #6!",
            "5) Enigma da Ruminação (PRAZO DE 7 DIAS): volte ao local EXATO onde pegou seu 1º Símbolo do Buscador (confira seu Diário do Nascen no item 01!), recolha o Símbolo do Descobridor no chão e entregue antes de 7 dias! -> ganha 3x Pedra Barca. Após o 5º enigma ela voa para o Santuário da Fronteira."
          ],
          pitfalls: [
            "Não consuma a Ampola Seladora antes de entregá-la e nunca acerte golpes na Esfinge antes do final!"
          ],
          items: ["Ampola Seladora", "Portacristal", "Símbolo do Descobridor"],
          summary: "Resolver os 5 primeiros enigmas da Esfinge no Santuário da Montanha (rende os Portacristais #5 e #6!).",
          prereqIds: ["ev-first-seeker-token"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Game+of+Wits"
        },
        {
          type: "quest",
          id: "sq-mercy-among-thieves",
          titlePt: "Misericórdia Entre Ladrões (+ Mestre de Guerreiro ali Perto!)",
          titleEn: "Mercy Among Thieves",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Sul do Portão da Fronteira · Tobias / Lyssandro",
          giver: "Tobias — perto do portão da fronteira no lado sul -> encaminha a Lyssandro",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado') — pré-requisito de 'Fora do Caminho Furtado'",
          guideStyle: "detailed",
          prepare: ["2 comidas não podres (maçã/carne/peixe) para dar ao menino Toumi"],
          steps: [
            "Ao cruzar o portão de Vila de Descanso para Battahl com seu Passe: primeiro dê um pulo ali perto na 'Casa de Infância de Beren' (se fez as 2 missões dele no Ato 1/2) e fale com Beren para ganhar o pergaminho mestre de Guerreiro ('Fábula do Campeão') — USE no inventário!",
            "Logo abaixo do portão, fale com Tobias e depois com Lyssandro em frente ao rancho; entregue 2 comidas não podres ao garoto Toumi perto da tenda branca.",
            "Siga a pé pela estrada ao sul até Seferinno, depois entre na caverna perseguindo Hugo pelo caminho da ESQUERDA até alcançar o Esconderijo das Serpentes de Coral e encerrar (8.000G)."
          ],
          pitfalls: [],
          items: ["Fábula do Campeão"],
          summary: "Pegar o pergaminho de Guerreiro com Beren na fronteira e capturar Hugo nas Serpentes de Coral.",
          prereqIds: ["mq-feast-of-deception"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Mercy+Among+Thieves"
        },
        {
          type: "quest",
          id: "mq-nation-of-the-lambent-flame",
          titlePt: "Nação da Chama Bruxuleante & Bem-vindo a Battahl",
          titleEn: "Nation of the Lambent Flame & Welcome to Battahl",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Estrada de Battahl -> Bakbattahl · Menella",
          giver: "Automática rumo à capital Bakbattahl",
          cutoffLabel: "Bem-vindo a Battahl fecha ao concluir 'Uma Nova Mata-Deuses'",
          guideStyle: "detailed",
          prepare: ["Bakbattahl JÁ POSSUI Portacristal FIXO — NÃO precisa gastar seu Portacristal portátil aqui!"],
          steps: [
            "Desça pelos cânions até a capital Bakbattahl e ative logo o Portacristal FIXO da cidade (fica perto do Bairro Comercial, na avenida principal logo após a entrada!).",
            "Diante da taberna Pedra Cortada acontecerá o duelo de boas-vindas ('Bem-vindo a Battahl') — vença a luta (8.500G + Vinho de Frutas) e conheça Menella na taberna."
          ],
          pitfalls: [],
          items: ["Vinho de Frutas"],
          summary: "Chegar a Bakbattahl, ativar o Portacristal fixo da cidade, vencer o duelo e falar com Menella.",
          prereqIds: ["mq-feast-of-deception"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Nation+of+the+Lambent+Flame"
        },
        {
          type: "quest",
          id: "sq-the-phantom-oxcart",
          titlePt: "A Carroça Fantasma",
          titleEn: "The Phantom Oxcart",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth · Portão Oeste (Guerrero) -> Portão Leste à noite",
          giver: "Guerrero — falando no ponto de carroça oeste de Vernworth (após chegar em Bakbattahl)",
          cutoffLabel: "Entregar 'Uma Nova Mata-Deuses' / 'Legado' — escolha uma vocação boa no mano-a-mano sem Peões",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Ao voltar a Vernworth após concluir 'Nação da Chama Bruxuleante', ouça Guerrero perto da Estação de Carroças Oeste.",
            "À NOITE, saia pelo PORTÃO LESTE de Vernworth (cruzamento após a ponte): aborde a carroça com chamas azuis, persiga e AGARRE o guarda Navil para pegar o Documento de Mercador (entregue a Brant à noite).",
            "DISFARCE DE PEÃO: guarde ou DESEQUIPE todas as suas armas, armaduras, capa e anéis (pode manter só a Lanterna!), mande seus Peões 'ESPERAREM!' longe e CAMINHE devagar (sem correr) até o cocheiro Mansenn subir na carroça.",
            "No ataque de goblins na estrada, lute APENAS com os punhos sem equipar nada! Na fronteira aguente os golpes do guarda sem revidar. Ao chegar ao Portão Selado do palácio de Bakbattahl, aí sim reequipe tudo, derrote os guardas pelas Ordens de Requisição e leve a Brant em Vernworth (14.500G + Anel do Ímpeto)."
          ],
          pitfalls: [
            "Equipar armas ou armaduras antes de chegar ao portão final em Bakbattahl faz o cocheiro descobrir a farsa!"
          ],
          items: [],
          summary: "Prender Navil no Portão Leste, desequipar tudo para viajar como Peão até Bakbattahl e entregar as provas a Brant.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Phantom+Oxcart"
        },
        {
          type: "quest",
          id: "sq-sphinx-part-2",
          titlePt: "Um Jogo de Inteligência (2/2): Santuário da Fronteira + Como Matá-la Sem Falhar!",
          titleEn: "A Game of Wits (Part 2 — Frontier Shrine)",
          category: "side",
          missable: true,
          highRisk: true,
          timed: false,
          shortGiver: "Santuário da Fronteira (Oeste de Vila de Descanso)",
          giver: "A Esfinge — Santuário da Fronteira (coloque 1 Portacristal portátil lá e use os fixos de Bakbattahl e Vila de Descanso!)",
          cutoffLabel: "DURMA EM POUSADA ANTES do 10º enigma e do tiro final! Fecha em 'Legado'",
          guideStyle: "detailed",
          prepare: [
            "Troque a vocação do Nascen para Arqueiro antes de encerrar os enigmas (só Arqueiro dispara a Flecha Aniquilante!).",
            "Deixe 1 Portacristal portátil no Santuário da Fronteira para usar sua Pedra Barca Eterna nos enigmas abaixo!"
          ],
          steps: [
            "COMO CHEGAR: na Vila de Descanso, desça ao leito seco do rio ao lado da ponte norte e siga para oeste/sudoeste até subir ao Santuário da Fronteira.",
            "6) Enigma do Reencontro: falar com ela lá já resolve o 6º enigma -> abra o baú esquerdo para pegar 100.000G! Os 4 próximos vêm em ordem aleatória:",
            "• Enigma da Recordação ('Quantos enigmas já resolveu até agora?'): conte quantos BAÚS de recompensa você já destrancou somando os dois santuários (se acertou todos, conte: 5 do 1º + os abertos ali no 2º) e coloque esse número EXATO de estátuas à esquerda diante dela -> ganha 1x Flecha Aniquilante!",
            "• Enigma da Disputa: equipe o Anel da Zombaria que ela te entrega, agarre o soldado na arena e JOGUE-O DO PENHASCO à direita! -> ganha Anel da Ambição (+50% XP!).",
            "• Enigma da Futilidade: NUNCA carregue o vaso! Deixe o vaso no chão, use a Pedra Barca Eterna para o Portacristal FIXO de Bakbattahl, vá ao norte até o mural ('Mural Byway') falar com Maurits, AGARRE Maurits nos braços, saia para área aberta sem teto e teleporte de volta para o vaso! -> ganha Laço Eterno.",
            "• Enigma da Diferenciação (OLHE BEM A IMAGEM!): compare o retrato no Menu -> Histórico -> Registro de NPCs! Ambos os irmãos têm cicatriz: DANTE tem CABELO LISO (sobre o olho esquerdo — fica no lado Norte/Vermund da Vila de Descanso); VERGIL tem CABELO ONDULADO/CACHEADO (sobre o olho direito — fica perto da carroça no lado Sul/Battahl da Vila de Descanso!). Traga o irmão certo carregado via Pedra Barca -> ganha o mangual Devaneio Caprichoso!",
            "PASSO FINAL SECRETO (PEDRA DO DESPERTAR ETERNA): após o 10º enigma, ANTES de ela fugir: 1) Mande os Peões 'ESPERAREM!' longe; 2) Atire flechas normais para abrir a barra de chefe; 3) Equipe a Flecha Aniquilante no arco e acerte AS PATAS TRASEIRAS / CORPO DE LEÃO (JAMAIS no rosto humano dela, senão não morre!). Ela cai e derruba a Chave da Sabedoria para abrir o baú dourado gigante!"
          ],
          pitfalls: [
            "O jogo salva automaticamente no segundo em que você atira a Flecha Aniquilante — mire apenas nas patas traseiras ou corpo de leão!"
          ],
          items: ["Flecha Aniquilante", "Anel da Ambição", "Laço Eterno", "Devaneio Caprichoso", "Chave da Sabedoria", "Pedra do Despertar Eterna"],
          summary: "Resolver os 5 enigmas finais (checando Dante cabelo liso vs Vergil ondulado) e abater a Esfinge pela Pedra Eterna.",
          prereqIds: ["sq-sphinx-part-1", "mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Game+of+Wits"
        },
        {
          type: "quest",
          id: "sq-tensions-on-the-highroad",
          titlePt: "Tensões na Estrada Principal",
          titleEn: "Tensions on the Highroad",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Portão Norte de Carroças (Simon)",
          giver: "Simon — guarda no ponto de carroça norte de Vernworth (após chegar em Bakbattahl / Bem-vindo a Battahl)",
          cutoffLabel: "Concluir 'Uma Nova Mata-Deuses'",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Ao passar por Vernworth após chegar a Bakbattahl, fale com o guarda Simon no ponto norte de carroças.",
            "Encontre a carroça escoltando Sor Augustin na estrada de Battahl: quando Raghnall barrar a estrada dizendo que é uma armadilha, ESCOLHA O LADO DE RAGHNALL (acerte um golpe em Simon ou em um guarda distante de Raghnall!).",
            "Persiga Raghnall pela mata e pela Gruta de Guerco derrotando os inimigos até a saída na praia para descobrir a verdade (ganha 12.000G — o dobro do que se ajudasse Simon — e libera 'Confronto Final' no Ato 5!)."
          ],
          pitfalls: [
            "Não acerte Raghnall por acidente na briga para garantir a recompensa integral de 12.000G!"
          ],
          items: [],
          summary: "Ficar do lado de Raghnall na estrada de Battahl e acompanhá-lo pela Gruta de Guerco até a praia.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Tensions+on+the+Highroad"
        },
        {
          type: "quest",
          id: "sq-unlock-trickster",
          titlePt: "Vocação Ilusionista + Habilidade Mestra (Santuário Reverente)",
          titleEn: "Unlock Trickster & Dragon's Delusion",
          category: "side",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Santuário Reverente (Nordeste de Battahl) · Luz",
          giver: "Oráculo Luz — Santuário Reverente (a caminho do Santuário da Costa da Baía)",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Visite o Santuário Reverente (no caminho entre Bakbattahl e a costa leste) e fale com a projeção de Luz lá dentro para desbloquear a vocação Ilusionista na hora!",
            "NÃO SAIA SEM A HABILIDADE MESTRA: saia do prédio, olhe na parede externa lateral, suba a escada de mão até o TELHADO do santuário e fale com a Luz real sentada lá em cima para ganhar 'Rito do Teurgista' (Ilusão do Dragão) — USE no inventário!"
          ],
          pitfalls: [],
          items: ["Rito do Teurgista"],
          summary: "Falar com a projeção de Luz (libera Ilusionista) e subir no telhado para pegar a habilidade mestra.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Trickster"
        }
      ]
    },

    {
      id: "stage-4",
      shortLabel: "Ato 4 · Battahl & Ilha Vulcânica",
      title: "Ato 4 — Bakbattahl, Forja Anã, Vocações Finais e Ponto de Corte #2",
      subtitle: "Pegue as últimas vocações, habilidades mestras e Forja Anã ANTES do clímax",
      entries: [
        {
          type: "quest",
          id: "sq-dragonsbreath-sigurd",
          titlePt: "Torre do Sopro do Dragão (Habilidade Mestra de Lanceiro Místico!)",
          titleEn: "Dragonsbreath Tower — Mystic Spearhand Maister Skill",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Sudoeste de Battahl · Torre do Sopro do Dragão (Sigurd)",
          giver: "Sigurd — entrada da Torre do Sopro do Dragão (evento de exploração, exige ter enfrentado o dragão de Melve)",
          cutoffLabel: "Subir a Torre Brilho da Lua (Ato 5)",
          guideStyle: "detailed",
          prepare: ["Boas curas e Pedra do Despertar (luta contra o Dragão Menor no topo da torre!)"],
          steps: [
            "Siga até a Torre do Sopro do Dragão no extremo sudoeste de Battahl: se você enfrentou o dragão de Melve em 'Retorno da Calamidade', Sigurd espera na entrada.",
            "Suba até o topo da torre com Sigurd e derrote o Dragão Menor.",
            "Fale com Sigurd no topo após a luta para ganhar o pergaminho 'Enigma do Paladino' (Fúria Selvagem — USE no inventário!). Se ele não entregar no topo, visite-o depois na Cabana Costeira de Harve e dê alguns presentes/Cristais de Vida de Wyrm."
          ],
          pitfalls: [
            "Se Sigurd morrer durante a batalha, reviva-o com 1 Pedra do Despertar imediatamente!"
          ],
          items: ["Enigma do Paladino"],
          summary: "Derrotar o dragão no topo da Torre do Sopro do Dragão com Sigurd para ganhar a habilidade mestra.",
          prereqIds: ["sq-readvent-of-calamity", "mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Sigurd"
        },
        {
          type: "quest",
          id: "sq-shadowed-prayers",
          titlePt: "Preces Sombrias (PRAZO REAL CURTO!)",
          titleEn: "Shadowed Prayers",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Bakbattahl · Palácio da Chama (Menella)",
          giver: "Menella — escadaria do Palácio da Chama em Bakbattahl",
          cutoffLabel: "Durma na pousada antes! Ao iniciar a oração, agarre o assassino rápido!",
          guideStyle: "detailed",
          prepare: ["Durma na pousada de Bakbattahl até a manhã antes de subir ao palácio para ter save seguro!"],
          steps: [
            "Fale com Menella no Palácio da Chama, descanse numa pousada até a manhã e volte ao interior do palácio para a oração da Imperatriz Nadinia.",
            "Durante a prece você tem poucos minutos (Menella avisa quando o tempo está acabando) para achar o assassino e apertar AGARRAR nele:",
            "QUEM É O ASSASSINO (Herman): fica na PARTE SUPERIOR DIREITA DA ESCADARIA, com CABELO COMPRIDO PRESO PARA TRÁS e uma FERIDA/CICATRIZ NO BRAÇO DIREITO! Agarre-o imediatamente (rende 18.000G + 5x Jaspe!)."
          ],
          pitfalls: [
            "Se falhar aqui, Nadinia morre, você NÃO consegue comprar casa em Bakbattahl e perde 'Uma Vela na Tempestade' e 'Cruzando às Sombras'!"
          ],
          items: [],
          summary: "Agarrar Herman (cabelo preso atrás e braço direito ferido, no topo direito da escada) durante a prece.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Shadowed+Prayers"
        },
        {
          type: "quest",
          id: "sq-off-the-pilfered-path",
          titlePt: "Fora do Caminho Furtado",
          titleEn: "Off the Pilfered Path",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Prisão de Bakbattahl · Ekratt / Brefft / Hugo",
          giver: "Prisão de Bakbattahl (após Misericórdia Entre Ladrões; se não abrir ainda, avance Preces Sombrias / Uma Vela na Tempestade)",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: ["7.500G para subornar o guarda Ekratt em duas etapas (2.500G + 5.000G) pelo caminho seguro"],
          steps: [
            "Na Prisão de Bakbattahl, converse várias vezes com o preso Brefft até saber que Lanzo matou os pais de Hugo e que o novo esconderijo fica no Campo de Batalha Antigo.",
            "CAMINHO MAIS SEGURO PARA HUGO VIVER: ao falar com Hugo, NÃO conte ainda a verdade (responda apenas que ele pode viver honestamente) -> pague 2.500G ao guarda Ekratt -> vá AO CAMPO DE BATALHA ANTIGO matar Lanzo -> volte à prisão e pague mais 5.000G a Ekratt para soltar Hugo vivo!",
            "(Caso tenha contado a verdade a Hugo, corra imediatamente ao Campo de Batalha Antigo para evitar que ele morra lutando contra Lanzo, ou leve 1 Pedra do Despertar.)",
            "EMPREGO DE HUGO: indique a Casa da Rosa (exige ter feito 'Toda Rosa Tem Espinhos') — só é possível indicá-lo à loja de Isaac se você tiver feito o final ruim de 'Ambição Míope'."
          ],
          pitfalls: [
            "Se contar a verdade a Hugo e demorar para ir ao Campo de Batalha Antigo, ele foge e morre lá."
          ],
          items: [],
          summary: "Subornar Ekratt (ou correr após avisar Hugo), eliminar Lanzo no Campo de Batalha Antigo e indicar trabalho a Hugo.",
          prereqIds: ["sq-mercy-among-thieves"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Off+the+Pilfered+Path"
        },
        {
          type: "quest",
          id: "sq-a-case-of-sculptors-block",
          titlePt: "Bloqueio de Escultor",
          titleEn: "A Case of Sculptor's Block",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth (Klark) -> Bakbattahl (Fulvio)",
          giver: "Klark — frente à mansão dele no Bairro Nobre de Vernworth",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: [
            "(Opcional — melhor estátua e maior prêmio): vá às Profundezas Caliginosas (sudoeste de Bakbattahl), escale o pescoço da Medusa para decapitá-la rápido e guarde a Cabeça de Medusa Preservada no baú até a hora da luta!"
          ],
          steps: [
            "Fale com Klark em Vernworth e depois visite o escultor Fulvio no ateliê dele em Bakbattahl.",
            "Encontre Fulvio perto do Ninho do Grifo das Terras Áridas (oeste da Floresta Enoa Battahl): se trouxe a Cabeça de Medusa Preservada, equipe no cinto e petrifique o Grifo para Fulvio esculpir com perfeição! Sem ela, apenas segure o Grifo vivo o máximo de tempo possível.",
            "Espere alguns dias, fale com Fulvio em Bakbattahl e vá ao 2º andar (porta à esquerda) da Mansão de Klark em Vernworth assistir à revelação da estátua."
          ],
          pitfalls: [],
          items: ["Cabeça de Medusa Preservada"],
          summary: "Petrificar (ou segurar) o Grifo para o escultor Fulvio e inaugurar a estátua em Vernworth.",
          prereqIds: ["mq-feast-of-deception"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Case+of+Sculptor's+Block"
        },
        {
          type: "quest",
          id: "sq-short-sighted-ambition",
          titlePt: "Ambição Míope",
          titleEn: "Short-Sighted Ambition",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Bakbattahl · Empório do Isaac",
          giver: "Isaac — compre qualquer item na loja de poções dele em Bakbattahl",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: ["1x Marmelo Maduro (colha 1 Marmelo perto do rio a sudoeste de Bakbattahl e deixe ~3 dias e meio na mochila até amadurecer)"],
          steps: [
            "Compre 1 item com Isaac em Bakbattahl e depois entregue 1x Marmelo Maduro para ele.",
            "Espere 1 dia e volte: ele pede o tomo 'A Transferência de Almas 2' — compre no Ibrahim (Vila de Descanso) por 2.000G.",
            "ESCOLHA (FINAL BOM): peça ao Ibrahim uma FALSIFICAÇÃO do livro (1 dia) e entregue a CÓPIA FALSA para Isaac! Isso salva a esposa e filha dele, mantém a loja aberta, rende 16.000G e libera o Vol. 1 à venda na loja (entregar o verdadeiro mata a família, fecha a loja e dá o Anel da Desaprovação)."
          ],
          pitfalls: [],
          items: ["Marmelo Maduro"],
          summary: "Entregar 1x Marmelo Maduro e uma cópia falsificada do livro a Isaac para salvar a família dele (16.000G).",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Short-Sighted+Ambition"
        },
        {
          type: "quest",
          id: "sq-a-poisonous-proposal",
          titlePt: "Uma Proposta Venenosa",
          titleEn: "A Poisonous Proposal",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Bakbattahl · Casa do Jarle (noroeste)",
          giver: "Jarle — andar inferior da casa ao lado da taberna Pedra Cortada em Bakbattahl",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: ["Tire anéis anti-veneno e mande os Peões 'Esperarem!' longe para não curarem você nem matarem os monstros cedo!"],
          steps: [
            "1º Teste: saia para o NORTE de Bakbattahl, deixe uma Áspide te envenenar e corra falar com Jarle ainda envenenado.",
            "2º Teste: vá ao SUL de Bakbattahl, deixe uma Harpia Venenosa aplicar o veneno dela em você e volte envenenado a Jarle.",
            "3º Teste: encontre Jarle na toca da Quimera ao NORTE do Palácio da Chama, mantenha a atenção longe de Jarle enquanto posiciona ele atrás da cauda de cobra da Quimera para ser envenenado vivo -> depois visite Jarle em casa (19.000G + Anel da Purificação)."
          ],
          pitfalls: [],
          items: [],
          summary: "Levar veneno de Áspide e Harpia para Jarle e ajudar no experimento com a Quimera.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Poisonous+Proposal"
        },
        {
          type: "quest",
          id: "sq-dulled-steel-and-blazing-forge",
          titlePt: "Aço Cego, Forja Fria & Determinação de Aço (Forja Anã!)",
          titleEn: "Dulled Steel, Cold Forge & Steeled Resolve, Blazing Forge",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Vernworth (Roman) -> Bakbattahl (Brokkr e Sara)",
          giver: "Roman — guarda perto da fonte do pátio do Castelo de Vernworth",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: ["APAGUE SUA LANTERNA dentro das Ruínas do Escavador!"],
          steps: [
            "Pegue a Espada Régia Cega com Roman no pátio do Castelo de Vernworth e leve para Sara na Forja do Brokkr em Bakbattahl.",
            "Vá às Ruínas do Escavador (sudoeste de Bakbattahl), APAGUE SUA LANTERNA e junte 15 ou mais unidades de Brasa Cintilante (as pedras que brilham forte verde-azulado no escuro; pedras apagadas são falsas!). Entregue para Sara.",
            "Espere ~1–2 dias e fale com Brokkr/Sara: ela partiu para a Caverna da Base da Montanha (no caminho sul rumo à Ilha Vulcânica).",
            "Ajude Sara lá dentro, escolte-a de volta à saída da caverna e retorne à forja dias depois: libera a FORJA ANÃ de Sara em Bakbattahl (além de 35.000G) e você devolve a espada restaurada a Roman em Vernworth."
          ],
          pitfalls: [
            "Com a lanterna acesa você não enxerga quais Brasas Cintilantes brilham de verdade!"
          ],
          items: ["Espada Régia Cega", "Brasa Cintilante"],
          summary: "Coletar 15+ Brasas Cintilantes no escuro, resgatar Sara e desbloquear a Forja Anã em Bakbattahl.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Dulled+Steel,+Cold+Forge"
        },
        {
          type: "quest",
          id: "sq-ailing-arborheart-and-forge",
          titlePt: "O Coração da Árvore Enfermo & Da Floresta para a Forja",
          titleEn: "The Ailing Arborheart & Out of the Forest, Into the Forge",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Bosque Sagrado (Doireann) -> Bakbattahl (Sara)",
          giver: "Doireann — base da grande árvore no Bosque Sagrado (leve Peão Intérprete Élfico!)",
          cutoffLabel: "Faça antes da reta final (facilita muito a evacuação dos elfos no Pós-Jogo!)",
          guideStyle: "detailed",
          prepare: ["1x Maçã Podre + 1x Peixe Podre (deixe 1 maçã e 1 peixe na mochila por 2–3 dias até apodrecerem!)"],
          steps: [
            "Com Peão Intérprete Élfico, fale com Doireann no Bosque Sagrado e depois consulte Sara na Forja do Brokkr em Bakbattahl.",
            "Volte a Doireann entregando Maçã Podre + Peixe Podre para ela cozinhar o prato élfico Nutriabh.",
            "Leve o Nutriabh a Sara (ou leve Doireann junto para usar a forja de lá!), acompanhe Sara na caverna coletando a Escória de Escama e devolva no Bosque Sagrado para curar a árvore (13.000G + capa)."
          ],
          pitfalls: [],
          items: ["Maçã Podre", "Peixe Podre"],
          summary: "Preparar Nutriabh com Doireann, obter Escória de Escama com Sara e curar a árvore dos elfos.",
          prereqIds: ["sq-a-trial-of-archery", "sq-dulled-steel-and-blazing-forge"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Ailing+Arborheart"
        },
        {
          type: "quest",
          id: "sq-twixt-a-rock",
          titlePt: "Entre a Cruz e a Espada",
          titleEn: "Twixt a Rock and a Hard Place",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Bakbattahl (Akakios) -> Ilha Vulcânica (Ernesto)",
          giver: "Akakios — abordagem no Bairro Comercial de Bakbattahl",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "simple",
          prepare: ["O Acampamento da Ilha Vulcânica JÁ TEM Portacristal FIXO entre as balistas da entrada norte!"],
          steps: [
            "Aceite levar a carta de Akakios até Ernesto no Acampamento da Ilha Vulcânica (a oeste atravessando a Gruta de Drabnir; se Ernesto estiver sumido por ataques de monstros lá, cheque o necrotério de Bakbattahl para revivê-lo!).",
            "Entregue a carta a Ernesto, ative o Portacristal FIXO do acampamento e leve o próximo recado a Barbas no Sítio de Escavação (20.000G + 1x Pedra Barca)."
          ],
          pitfalls: [],
          items: ["Pedra Barca"],
          summary: "Levar a carta de Akakios a Ernesto (Acampamento da Ilha Vulcânica) e Barbas (Escavação).",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Twixt+a+Rock+and+a+Hard+Place"
        },
        {
          type: "quest",
          id: "sq-a-candle-in-the-storm",
          titlePt: "Uma Vela na Tempestade",
          titleEn: "A Candle in the Storm",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Ilha Vulcânica · Acampamento (Menella)",
          giver: "Menella — perto da loja de armas no Acampamento da Ilha Vulcânica (exige salvar Nadinia em Preces Sombrias!)",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: ["5.000G para interrogar Herman na Prisão de Bakbattahl"],
          steps: [
            "Fale com Menella no Acampamento da Ilha Vulcânica -> vá à Prisão de Bakbattahl e pague 5.000G para Herman falar -> reporte a Menella no acampamento.",
            "Volte à Prisão de Bakbattahl e fale com o preso Ashe para vazar o local falso -> depois encontre Menella na entrada OESTE de Bakbattahl para ir ao esconderijo na rocha a noroeste.",
            "APOIE A PROPOSTA DA IMPERATRIZ NADINIA de atuar pessoalmente como isca (durma numa pousada se quiser save seguro!).",
            "Quando a traidora Sor Irmhild entrar e mandar você provar lealdade matando Nadinia, dê APENAS 1 ATAQUE BÁSICO em direção à Imperatriz na cama (sem acertar Irmhild!) — Irmhild confessa tudo e é presa (25.000G + Anel da Amplificação!)."
          ],
          pitfalls: [],
          items: [],
          summary: "Interrogar Herman, vazar pista falsa a Ashe e apoiar Nadinia no esconderijo para desmascarar Irmhild.",
          prereqIds: ["sq-shadowed-prayers"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+Candle+in+the+Storm"
        },
        {
          type: "quest",
          id: "sq-crossing-in-shadow",
          titlePt: "Cruzando às Sombras",
          titleEn: "Crossing in Shadow",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Vernworth · Sua Casa Própria à noite (Vera / Nadinia)",
          giver: "Vera — bate à porta da sua casa própria em Vernworth à NOITE (exige 'Um Lugar para Chamar de Lar' + 'Uma Vela na Tempestade')",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: ["1.000G na carteira"],
          steps: [
            "Entre na sua casa própria do Bairro Comum em Vernworth à NOITE: Vera pede para escoltar Nadinia disfarçada pelas ruas até a Casa da Rosa (seus Peões ficam para trás).",
            "1º Encontro no caminho: um Fera quer remédio para a esposa — fale com Philbert atrás do balcão e pague 1.000G do seu bolso para liberar o remédio!",
            "2º Encontro no caminho: um ladrão fugindo dos guardas pede ajuda -> RECUSE AJUDÁ-LO! (Ajudá-lo manda você preso na hora e falha a missão!). Chegue à Casa da Rosa para ganhar 20.000G + Flor do Sol."
          ],
          pitfalls: [
            "Ajudar o ladrão fugitivo faz você ser preso e falhar na escolta imediatamente!"
          ],
          items: [],
          summary: "Escoltar Nadinia à noite em Vernworth (pagar 1.000G a Philbert e recusar ajudar o ladrão).",
          prereqIds: ["sq-a-place-to-call-home", "sq-a-candle-in-the-storm"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Crossing+in+Shadow"
        },
        {
          type: "quest",
          id: "sq-put-a-spring-in-thy-step",
          titlePt: "Passos Renovados (Arqueiro Mágico + Habilidade Mestra + Forja Anã de Gautstafr!)",
          titleEn: "Put a Spring in Thy Step",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Ilha Vulcânica de Agamen · Gautstafr & Cliodhna",
          giver: "Gautstafr — anão na estrada a oeste do Acampamento da Ilha Vulcânica",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: ["3x Flores/Ervas silvestres quaisquer (ex: Folha de Xarope, Pétala Grandiosa, Cardo Dourado)"],
          steps: [
            "Na Ilha Vulcânica (cruzando a Gruta de Drabnir), entregue 3 ervas/flores quaisquer a Gautstafr na estrada.",
            "Siga-o até a Casa do Caminhante do Vento: ATENÇÃO — já pegue 1x LICOR DE TRITÃO grátis em cima da mesa perto da porta para a missão seguinte! Depois aceite escoltá-lo até as Fontes Termais (se quiser acelerar, carregue-o nos braços).",
            "Nas Fontes Termais, a esposa élfica dele (Cliodhna) aparece e libera a vocação Arqueiro Mágico — FALE COM ELA UMA 2ª VEZ para receber o pergaminho mestre 'Paradoxo do Arco Mágico' (Seta do Mártir)! Além disso, Gautstafr também libera Forja Anã na casa dele!"
          ],
          pitfalls: [],
          items: ["Paradoxo do Arco Mágico", "Licor de Tritão"],
          summary: "Levar Gautstafr às Fontes Termais para liberar Arqueiro Mágico, o pergaminho de Cliodhna e 1 Licor grátis na casa.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Put+a+Spring+in+Thy+Step"
        },
        {
          type: "quest",
          id: "sq-the-sotted-sage",
          titlePt: "O Sábio Embriagado (Desbloqueia Chefe de Guerra + Habilidade Mestra!)",
          titleEn: "The Sotted Sage",
          category: "side",
          missable: true,
          highRisk: false,
          timed: false,
          shortGiver: "Ilha Vulcânica · Fontes Termais (Lamond)",
          giver: "Lamond — subindo as rampas/escadas das Fontes Termais no Acampamento da Ilha Vulcânica",
          cutoffLabel: "Entrar no Pós-Jogo ('Legado')",
          guideStyle: "detailed",
          prepare: [
            "3x Licor de Tritão (você já pega 1 grátis na mesa de Gautstafr acima! Os outros 2 compre na Taberna do Higgs usando Máscara Feral se for humano, ou combine Vinho de Frutas + Rabo de Sauriano)."
          ],
          steps: [
            "COMO COMPRAR LICOR NA TABERNA DO HIGGS (Bakbattahl norte): se for humano, vista uma Máscara Feral (comprada no Ibrahim por 8.700G), pegue 1 saco perto do cercadinho de madeira da barraca do Higgs e coloque DENTRO do cercado (se os sacos não aparecerem, durma 1 noite na pousada de Bakbattahl!). Compre os licores por 5.000G cada.",
            "Volte ao Acampamento da Ilha Vulcânica (ele JÁ TEM Portacristal FIXO entre as balistas da entrada norte!) e entregue 3x Licor de Tritão a Lamond.",
            "Ele libera a vocação Chefe de Guerra (Warfarer) — FALE COM ELE UMA 2ª VEZ para receber o pergaminho mestre 'Caminho do Grão-Mestre' (Rearmamento — USE no inventário!)."
          ],
          pitfalls: [
            "Mover o saco no cercado do Higgs sendo humano SEM Máscara Feral faz o atendente chamar os guardas!"
          ],
          items: ["Máscara Feral", "Licor de Tritão", "Caminho do Grão-Mestre"],
          summary: "Entregar 3x Licor de Tritão a Lamond e falar de novo para pegar Chefe de Guerra e Rearmamento.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Sotted+Sage"
        },
        {
          type: "quest",
          id: "mq-flickering-shadows-and-convergence",
          titlePt: "Sombras Cintilantes & Convergência (Portacristal #7!)",
          titleEn: "Flickering Shadows & Convergence",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Bakbattahl (Ambrosius) -> Costa da Baía -> Fundo do Mar",
          giver: "Ambrosius — praia/laboratório em Bakbattahl",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: ["20x Cristal de Vida de Wyrm para comprar o Portacristal #7 em O Forjado pelo Dragão!"],
          steps: [
            "Entregue o cristal azul na costa para Ambrosius e visite a caverna de O Forjado pelo Dragão no Santuário da Costa da Baía (nordeste de Bakbattahl).",
            "NA LOJA DE O FORJADO PELO DRAGÃO: compre o Portacristal Portátil #7 por 20x Cristal de Vida de Wyrm (ele também vende 1x Flecha Aniquilante por 8 cristais, opcional para o Gigantus!).",
            "Visite Luz no Santuário Reverente, desça ao Santuário do Fundo do Mar que emerge das águas para falar com Rothais (recebe a Lâmina Mata-Deuses sem brilho) — ao sair aproveite para pegar a 'Carta para Lorde Phaesus' no laboratório de Bakbattahl para fechar a missão de Sven!"
          ],
          pitfalls: [],
          items: ["Portacristal", "Lâmina Mata-Deuses", "Cristal de Vida de Wyrm"],
          summary: "Comprar o Portacristal #7 em O Forjado pelo Dragão e pegar a Lâmina Mata-Deuses com Rothais.",
          prereqIds: ["mq-nation-of-the-lambent-flame"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Convergence"
        },
        {
          type: "warning",
          id: "warn-a-new-godsway",
          severity: "critical",
          title: "PONTO SEM RETORNO #2 & #3: PARE ANTES DE CONCLUIR \"Uma Nova Mata-Deuses\" e \"O Gigante Guardião\"",
          body: "Entregar os 15 Cristais de Vida de Wyrm a Ambrosius (e descansar até o dia seguinte) já fecha 'Bem-vindo a Battahl' e 'Tensões na Estrada Principal', além de empurrar o mundo para a reta final cujo corte absoluto de TODAS as secundárias ocorre ao subir a Torre Brilho da Lua!",
          exactTrigger: "Entregar 15x Cristal de Vida de Wyrm a Ambrosius e avançar rumo à Torre Brilho da Lua.",
          guards: [
            "sq-spellbound-and-appraisal",
            "sq-a-noble-exchange",
            "sq-a-veil-of-gossamer-clouds",
            "sq-the-phantom-oxcart",
            "sq-hunt-for-the-jadeite-orb",
            "sq-sphinx-part-2",
            "sq-tensions-on-the-highroad",
            "sq-dragonsbreath-sigurd",
            "sq-shadowed-prayers",
            "sq-off-the-pilfered-path",
            "sq-a-case-of-sculptors-block",
            "sq-short-sighted-ambition",
            "sq-a-poisonous-proposal",
            "sq-dulled-steel-and-blazing-forge",
            "sq-ailing-arborheart-and-forge",
            "sq-twixt-a-rock",
            "sq-a-candle-in-the-storm",
            "sq-crossing-in-shadow",
            "sq-put-a-spring-in-thy-step",
            "sq-the-sotted-sage"
          ]
        },
        {
          type: "quest",
          id: "mq-a-new-godsway",
          titlePt: "Uma Nova Mata-Deuses",
          titleEn: "A New Godsway",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Bakbattahl · Laboratório abaixo do Palácio (Ambrosius)",
          giver: "Automática após Convergência — desça ao Laboratório de Pesquisa Proibida abaixo do Palácio da Chama",
          cutoffLabel: null,
          guideStyle: "simple",
          prepare: [
            "15x Cristal de Vida de Wyrm (droppam de drakes pelo mapa; Luz no Santuário Reverente indica um dragão menor)",
            "Durma em uma pousada ANTES de entregar os cristais se quiser um save seguro!"
          ],
          steps: [
            "Entregue os 15 Cristais de Vida de Wyrm a Ambrosius no laboratório abaixo do palácio (ele só aparece lá pela manhã após esperar 1 dia para forjar a espada!).",
            "Retorne na manhã seguinte para receber a Lâmina Mata-Deuses Empoderada e siga pelo Portão Selado ao sul do palácio."
          ],
          pitfalls: [],
          items: ["Cristal de Vida de Wyrm", "Lâmina Mata-Deuses Empoderada"],
          summary: "Entregar os 15 Cristais de Vida de Wyrm a Ambrosius e retirar a Lâmina Mata-Deuses Empoderada na manhã seguinte.",
          prereqIds: ["mq-flickering-shadows-and-convergence"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/A+New+Godsway"
        }
      ]
    },

    {
      id: "stage-5",
      shortLabel: "Ato 5 · Final Verdadeiro",
      title: "Ato 5 — O Gigante, Legado e Final Verdadeiro (Mundo Desamarrado)",
      subtitle: "Ative o Mundo Desamarrado durante o voo e evacue todas as 5 regiões sem perder nenhuma cidade",
      entries: [
        {
          type: "quest",
          id: "mq-the-guardian-gigantus",
          titlePt: "O Gigante Guardião (Talos)",
          titleEn: "The Guardian Gigantus",
          category: "main",
          missable: false,
          highRisk: false,
          timed: true,
          shortGiver: "Ilha Vulcânica · Costa -> Torre Brilho da Lua",
          giver: "Automática após Uma Nova Mata-Deuses",
          cutoffLabel: "SUBIR AS ESCADAS NO TOPO DA TORRE BRILHO DA LUA CANCELA TODAS AS SECUNDÁRIAS DO MAPA NORMAL!",
          guideStyle: "detailed",
          prepare: ["(Opcional rápido): 1x Flecha Aniquilante como Arqueiro derruba Talos rápido; também pode usar as balistas da costa ou escalar e quebrar as estacas brilhantes!"],
          steps: [
            "O colosso Talos marcha pela Ilha Vulcânica: quebre todas as estacas brilhantes no corpo dele o mais cedo possível (rende Fragmentos do Despertar e garante que Talos fique intacto para ajudar seu Peão em 'Quando Vontades Colidem' no Pós-Jogo!).",
            "Ao entrar na Torre Brilho da Lua, você ainda pode descansar no alojamento — PARE antes de subir as escadas finais após a Pedra da Fenda/baú do Elixir se ainda quiser voltar ao mapa normal!"
          ],
          pitfalls: [],
          items: [],
          summary: "Destruir as estacas de Talos cedo na Ilha Vulcânica e seguir até a Torre Brilho da Lua.",
          prereqIds: ["mq-a-new-godsway"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/The+Guardian+Gigantus"
        },
        {
          type: "quest",
          id: "sq-clash-and-conclusion",
          titlePt: "Confronto Final (Duelo de Raghnall na Torre)",
          titleEn: "Clash and Conclusion",
          category: "side",
          missable: true,
          highRisk: false,
          timed: true,
          shortGiver: "Torre Brilho da Lua · Subida (Raghnall)",
          giver: "Automática subindo a Torre Brilho da Lua (apenas se concluiu 'Tensões na Estrada Principal')",
          cutoffLabel: "Durante a subida da Torre Brilho da Lua",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Enquanto sobe a Torre Brilho da Lua rumo ao confronto final, o mercenário Raghnall bloqueia a plataforma desafiando você para um duelo justo 1 contra 1.",
            "COMO VENCER: enfrente e derrote Raghnall em combate (dica prática: como ele é bem ágil, você pode atraí-lo perto da beirada da plataforma para derrubá-lo e vencer rápido!).",
            "Derrotar Raghnall conclui a missão (7.600 XP + 15.000G) e libera a passagem para o topo da torre."
          ],
          pitfalls: [],
          items: [],
          summary: "Derrotar Raghnall no duelo 1v1 durante a subida da Torre Brilho da Lua (15.000G).",
          prereqIds: ["sq-tensions-on-the-highroad", "mq-the-guardian-gigantus"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Clash+and+Conclusion"
        },
        {
          type: "warning",
          id: "warn-true-ending-trigger",
          severity: "critical",
          title: "PASSO SECRETO OBRIGATÓRIO PARA O FINAL VERDADEIRO!",
          body: "Na missão 'Legado', NÃO termine apenas matando o Dragão na arena! Veja abaixo exatamente como usar a Lâmina Mata-Deuses Empoderada durante o voo para desbloquear o Pós-Jogo verdadeiro.",
          exactTrigger: "Durante o voo nas costas do Dragão em 'Legado'.",
          guards: ["mq-legacy-true-ending"]
        },
        {
          type: "quest",
          id: "mq-legacy-true-ending",
          titlePt: "Legado — Como Entrar no Mundo Desamarrado (Final Verdadeiro)!",
          titleEn: "Legacy (Triggering the Unmoored World)",
          category: "main",
          missable: true,
          highRisk: true,
          timed: false,
          shortGiver: "Torre Brilho da Lua -> Voo nas costas do Dragão",
          giver: "Automática ao chegar ao topo da Torre Brilho da Lua",
          cutoffLabel: "Usar a Lâmina Mata-Deuses em si mesmo no peito do Dragão!",
          guideStyle: "detailed",
          prepare: [],
          steps: [
            "Vença o confronto inicial e, diante do Dragão, recuse fugir atacando-o para iniciar o voo nas costas dele.",
            "PASSO EXATO DO FINAL VERDADEIRO: enquanto o Dragão voa, desça/engatinhe pelas costas dele até o CORAÇÃO BRILHANTE no peito.",
            "Sobre o peito brilhante, abra seu Inventário, selecione a 'Lâmina Mata-Deuses Empoderada' -> 'Usar' -> aperte o comando indicado para usar em si mesmo!",
            "(Se você derrotou o Dragão normalmente na arena sem fazer isso: durante os créditos na sala do trono, NÃO fique só parado — converse 2 vezes com a figura brilhante 'O Guia' perto do trono para voltar direto ao voo nas costas do Dragão!)"
          ],
          pitfalls: [],
          items: ["Lâmina Mata-Deuses Empoderada"],
          summary: "Descer até o peito do Dragão em voo e usar a Lâmina Mata-Deuses Empoderada em si mesmo.",
          prereqIds: ["mq-the-guardian-gigantus"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Legacy"
        },
        {
          type: "quest",
          id: "mq-unmoored-world-setup",
          titlePt: "Mundo Desamarrado: Regras de Ouro, Sonhos Separados & Uma Busca Erudita",
          titleEn: "Dreams Apart, A Scholarly Pursuit & Halls of the First Dawn",
          category: "main",
          missable: false,
          highRisk: true,
          timed: true,
          shortGiver: "Leito Seco -> Bakbattahl -> Santuário do Fundo do Mar",
          giver: "Automática ao despertar no Mundo Desamarrado",
          cutoffLabel: "LIMITE DE ~12 DESCANSOS! Só durma se necessário (Poção Total recupera vida máxima sem gastar dias!)",
          guideStyle: "detailed",
          prepare: [
            "COMO FUNCIONA O TEMPO AQUI: não existe ciclo dia/noite; cada descanso em cama/pousada avança 1 DIA e aproxima a névoa vermelha (limite total de ~12 descansos! Acampamentos aqui só cozinham e trocam habilidades!).",
            "ORDEM DE QUEDA SE VOCÊ DORMIR SEM FECHAR PILARES: 1º Acampamento da Ilha Vulcânica (após 4º descanso / Dia 5), 2º Escavação (após 5º / Dia 6), 3º Bosque Sagrado (após 7º / Dia 8), 4º Vernworth e Bakbattahl (após 9º / Dia 10).",
            "PARA NÃO GASTAR DIAS: use Poção Total (Allheal Elixir) para curar barra cinza de vida, Pedras do Despertar ao cair (morrer sem reviver volta ao último descanso/início do Pós-Jogo!) e troque Peões contratados na fenda."
          ],
          steps: [
            "1) Ative o Portacristal FIXO a leste do Santuário do Fundo do Mar — isso destranca automaticamente os fixos de Bosque Sagrado e Ilha Vulcânica de Agamen! Aproveite e fale com Rothais e Luz para iniciar 'Salões da Primeira Aurora' (as 5 evacuações).",
            "2) Sonhos Separados: vá a Bakbattahl (Laboratório de Pesquisa Proibida) falar com Phaesus para recuperar seu Peão principal!",
            "3) Uma Busca Erudita: na saída do palácio de Bakbattahl há um pilar vermelho de missão (NÃO é chefe nem trava nada!) — interagir com ele inicia 'Uma Busca Erudita' com Phaesus (acompanhe-o até os destroços do dragão purificador e escolte-o depois ao Santuário!).",
            "4) Vá fechando os Pilares Vermelhos dos chefes (Purgeners) pelo mapa: cada chefe derrotado atrasa e trava o avanço da névoa vermelha!"
          ],
          pitfalls: [
            "Evite dormir em pousadas/casas até evacuar as regiões (e faça backup no último descanso ou leve bastante Poção Total e Pedra do Despertar!)."
          ],
          items: [],
          summary: "Ativar o Portacristal do Santuário, recuperar seu Peão em 'Sonhos Separados' e concluir 'Uma Busca Erudita' com Phaesus.",
          prereqIds: ["mq-legacy-true-ending"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Halls+of+the+First+Dawn"
        },
        {
          type: "quest",
          id: "mq-unmoored-evacuations",
          titlePt: "Evacuar Todas as 5 Regiões (Passo a Passo Exato Sem Pegadinhas!)",
          titleEn: "All 5 Regional Evacuations",
          category: "side",
          missable: true,
          highRisk: true,
          timed: true,
          shortGiver: "Bakbattahl, Ilha Vulcânica, Escavação, Vernworth e Elfos",
          giver: "Líderes das 5 regiões após iniciar 'Salões da Primeira Aurora' com Rothais",
          cutoffLabel: "Evacuar TODAS as 5 regiões antes da névoa engolir (evite descansar!) e antes do pilar final",
          guideStyle: "detailed",
          prepare: [
            "Estoque de comidas FRESCAS (não podres) para a disputa do mercado em Bakbattahl",
            "1x Peão com 'Intérprete Élfico' ao visitar o Bosque Sagrado",
            "DICA: dê prioridade às regiões das bordas do mapa se pretende dormir algum dia (Ilha Vulcânica e Escavação caem primeiro!)"
          ],
          steps: [
            "1) Bakbattahl ('Instabilidade Civil'): fale com Menella perto do palácio e resolva TODAS AS 3 BRIGAS pacificamente: A) Bairro Residencial (Grantt e Abba): NÃO ataque — apenas corra/defenda com escudo até eles pararem; B) Mercado Central (Glint e Nomos): escolha 'Nenhum dos dois está errado' e dê comida FRESCA às crianças ao lado; C) Guilda das Vocações (Nabrah e Scario): concorde em 'Testemunhar o duelo'! Volte a Menella e depois entre nos aposentos de Nadinia para concluir.",
            "2) Acampamento da Ilha Vulcânica ('A Importância de Ajudar Ernesto' — 1ª a cair se dormir!): fale com Ernesto -> convença e escolte Gautstafr e Cliodhna da casa a oeste até o acampamento (pode carregar Gautstafr se andar lento) -> fale com Lamond perto das fontes termais e escolha a 1ª opção ('Proteger o ferreiro e a esposa') -> reporte a Ernesto!",
            "3) Sítio de Escavação ('Pastor dos Peões' — 2ª a cair se dormir!): derrote o Golem na entrada com Henrique -> siga-o até a prisão dos Peões -> use a 'Chave do Alojamento dos Supervisores' na casa trancada em frente à pousada para pegar a 'Mata-Deuses Diminuta' no corpo do Supervisor -> entregue a Henrique!",
            "4) Vernworth ('A Determinação do Regente'): fale com Brant na taberna e depois com Sven no 2º andar do castelo. A) Para convencer a Rainha Disa: se completou 'A Caixa Ornamentada', pegue a caixa no armário do quarto dela e leve a Sven (ele lê a carta secreta e convence ela!); se não tinha a caixa, PEGUE DISA NOS BRAÇOS fisicamente e carregue até o quarto de Sven! B) Na estação de carroças, saque sua arma (ou agarre Allard) para assustá-lo e liberar as carroças -> reporte a Sven.",
            "5) Bosque Sagrado ('Raízes Errantes'): com Peão Intérprete Élfico, fale com Glyndwr e Taliesin. Se curou a árvore no Ato 4, pegue a 'Muda do Coração da Árvore', plante no monte de terra brilhante a noroeste no Santuário do Fundo do Mar e volte a avisar Taliesin (ou fale 3 vezes com ele insistindo para evacuar)."
          ],
          pitfalls: [
            "Em Bakbattahl são 3 brigas distintas — atacar os briguentos no Bairro Residencial reduz sua recompensa; dê comida NÃO podre às crianças!",
            "Em Vernworth, sem a Caixa Ornamentada, falar com Disa não funciona: carregue-a até o quarto de Sven!"
          ],
          items: ["Mata-Deuses Diminuta", "Muda do Coração da Árvore"],
          summary: "Evacuar Bakbattahl (3 brigas), Ilha Vulcânica, Escavação (chave + Mata-Deuses Diminuta), Vernworth e Bosque Sagrado.",
          prereqIds: ["mq-unmoored-world-setup"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/Halls+of+the+First+Dawn"
        },
        {
          type: "quest",
          id: "mq-when-wills-collide",
          titlePt: "Quando Vontades Colidem & Salões da Primeira Aurora (Final Verdadeiro!)",
          titleEn: "When Wills Collide & Halls of the First Dawn",
          category: "main",
          missable: false,
          highRisk: false,
          timed: false,
          shortGiver: "Corpo de Talos (Ilha Vulcânica) -> Pilar Vermelho Final (Santuário do Fundo do Mar)",
          giver: "Quando Vontades Colidem (no corpo de Talos após Sonhos Separados) -> Pilar Final no Santuário",
          cutoffLabel: null,
          guideStyle: "detailed",
          prepare: ["Antes de interagir com o Pilar Vermelho final no Santuário do Fundo do Mar, compre tudo o que desejar com Cristais de Vida de Wyrm em O Forjado pelo Dragão!"],
          steps: [
            "QUANDO VONTADES COLIDEM: após recuperar seu Peão principal em 'Sonhos Separados', passe pelo corpo de Talos na Ilha Vulcânica para ativar a cena especial em que seu Peão assume o colosso!",
            "LIMPE OS PILARES VERMELHOS: certifique-se de ter concluído todas as 5 evacuações acima e derrotado todos os chefes dos Pilares Vermelhos pelo mapa.",
            "SALÕES DA PRIMEIRA AURORA (FINAL VERDADEIRO): por fim, descanse se quiser ver os comerciantes evacuados reunidos no Santuário do Fundo do Mar e interaja com o PILAR VERMELHO central do Santuário para iniciar a sequência final nas costas do Dragão e encerrar o jogo!"
          ],
          pitfalls: [],
          items: [],
          summary: "Visitar Talos ('Quando Vontades Colidem'), evacuar todas as cidades e tocar o Pilar Vermelho do Santuário para o Final Verdadeiro.",
          prereqIds: ["mq-unmoored-evacuations"],
          wikiUrl: "https://dragonsdogma2.wiki.fextralife.com/When+Wills+Collide"
        }
      ]
    }
  ],

  portcrystals: {
    title: "Portacristais Portáteis (7 na 1ª Campanha)",
    intro: "Você pode posicionar até 10 Portacristais portáteis pelo mapa (e recolher quando quiser para mudar de lugar). O mapa já possui 6 Portacristais fixos na campanha normal (+ 3 exclusivos no Pós-Jogo), e a Pedra Barca Eterna (teleporte infinito) é recebida automaticamente do Capitão Brant na missão 'Trono do Sovran'. Nunca tente falsificar Portacristais no Ibrahim — a cópia vira um 'Partcrystal' inútil.",
    items: [
      {
        id: "pc-monster-culling",
        titlePt: "1. Recompensa do Capitão Brant — 'Expurgo de Monstros'",
        missable: false,
        summary: "Entregue automaticamente pelo Capitão Brant em Vernworth ao concluir a missão principal 'Expurgo de Monstros' (Ato 2)."
      },
      {
        id: "pc-elves",
        titlePt: "2. Missão dos Elfos — 'Um Teste de Arquearia'",
        missable: true,
        summary: "PERDÍVEL: Conclua 'Presente do Arco' e depois salve Doireann do Ogro na Câmara Ancestral em 'Um Teste de Arquearia' (fale com Taliesin no Bosque Sagrado)."
      },
      {
        id: "pc-griffin-nest",
        titlePt: "3. Ninho do Grifo na Floresta (Pântanos Nebulosos)",
        missable: false,
        summary: "Caído no chão dentro do Ninho do Grifo na borda sul/sudoeste dos Pântanos Nebulosos — bem ao lado da área onde você salva Sor Gregor em 'Até que a Morte nos Separe'."
      },
      {
        id: "pc-brant",
        titlePt: "4. Recompensa do Capitão Brant — 'Banquete de Enganos'",
        missable: false,
        summary: "Entregue automaticamente pelo Capitão Brant à noite na taberna de Vernworth após concluir a coroação em 'Banquete de Enganos' (final do Ato 2)."
      },
      {
        id: "pc-sphinx-madness",
        titlePt: "5. Esfinge — Enigma da Loucura (Santuário da Montanha)",
        missable: true,
        summary: "PERDÍVEL: No Santuário da Montanha, resolva o 2º enigma da Esfinge ('Enigma da Loucura' — coloque seu próprio Peão principal no pedestal) e abra o baú."
      },
      {
        id: "pc-sphinx-conviction",
        titlePt: "6. Esfinge — Enigma da Convicção (Duplicando 1 Portacristal)",
        missable: true,
        summary: "PERDÍVEL: No 4º enigma ('Enigma da Convicção'), entregue 1 Portacristal portátil seu (use o que acabou de ganhar no Enigma 2!) — ela devolve o original E coloca uma cópia funcional no baú."
      },
      {
        id: "pc-dragonforged",
        titlePt: "7. Loja de O Forjado pelo Dragão (20 Cristais de Vida de Wyrm)",
        missable: false,
        summary: "Vendido por 20x Cristal de Vida de Wyrm na caverna de O Forjado pelo Dragão no Santuário da Costa da Baía (nordeste de Bakbattahl, visitado no Ato 4)."
      }
    ],
    fixedItems: [
      {
        name: "Fixo 1 · Melve",
        desc: "Junto aos estábulos ao lado da Casa de Ulrika. Basta encostar uma vez ao visitar a vila no Ato 1."
      },
      {
        name: "Fixo 2 · Vernworth (Capital)",
        desc: "Do lado de fora do prédio da Grande Pedra da Fenda de Vermund. Ative logo que chegar à capital."
      },
      {
        name: "Fixo 3 · Vila de Harve (Costa Sudoeste)",
        desc: "Na ponta sudoeste da vila, bem próximo à praia."
      },
      {
        name: "Fixo 4 · Vila de Descanso",
        desc: "No centro da vila de fronteira (Checkpoint Rest Town), ao sul da pousada e perto da Pedra da Fenda."
      },
      {
        name: "Fixo 5 · Bakbattahl (Capital de Battahl)",
        desc: "Na avenida principal perto do Bairro Comercial, logo após entrar na cidade. Não gaste portátil aqui."
      },
      {
        name: "Fixo 6 · Acampamento da Ilha Vulcânica",
        desc: "Logo ao sul da entrada norte do acampamento, entre duas balistas. Não gaste portátil aqui."
      },
      {
        name: "Fixos do Pós-Jogo · Mundo Desamarrado",
        desc: "Santuário do Fundo do Mar (a leste do santuário — ative este primeiro!), Bosque Sagrado (lado norte — não é fixo antes do Pós-Jogo!) e Ilha Vulcânica de Agamen (trilha costeira a sudeste de Bakbattahl)."
      },
      {
        name: "Onde Colocar Primeiro · Prioridade Alta",
        desc: "1º Bosque Sagrado (não tem cristal fixo na campanha normal nem carroça); 2º Santuário da Montanha / Campo de Batalha Antigo (Esfinge Parte 1 e resgate de Hugo); 3º Santuário da Fronteira (Esfinge Parte 2)."
      },
      {
        name: "Onde Colocar Depois · Apoio e Reta Final",
        desc: "4º Sítio de Escavação (extremo sudeste, útil na reta final e evacuação); 5º Casa do Caminhante do Vento / Profundezas Caliginosas (Forja Anã de Gautstafr e Medusa); 6º Santuário da Costa da Baía (O Forjado pelo Dragão) ou A Vila Sem Nome."
      }
    ]
  }
};
