import { TrimesterData, Certificate } from './types';

export const TRIMESTER_DATA: Record<number, TrimesterData> = {
  1: {
    general: [
      {
        id: 'matematica-1',
        name: 'Matemática',
        activities: [
          { 
            title: 'Atividade 1: Jogo Gamificado', 
            description: 'Desenvolvi um jogo original com atividades gamificadas utilizando os conceitos de análise combinatória e teoria das probabilidades, inspirado no filme Quebrando a Banca.', 
            justification: 'Habilidades: C5 H30 e H31.',
            link: 'https://canva.link/nit8rloceoqdnk1'
          },
          { 
            title: 'Atividade 2: Quebrando a Banca', 
            description: 'Fomos realizar uma atividade referente ao filme Quebrando a Banca.', 
            justification: 'Aplicação prática de probabilidade.',
            link: 'https://docs.google.com/document/d/1pgJxVOYN4yjQ24UmDhTkdJP1NAljCQ_XmJr5lAyABwY/edit?usp=sharing'
          },
        ]
      },
      {
        id: 'natureza-1',
        name: 'Ciências da Natureza',
        activities: [
          { 
            title: 'Atividade 1: Relatório de Disputa', 
            description: 'Fiz em meu caderno um relatório explicando o que aconteceu na disputa da última aula.', 
            justification: 'Habilidades: C1 H1 C2, H7 H9 H11 H12',
            link: 'https://docs.google.com/document/d/1Zp2BTvWnEwu82YsxHu9q5YRczE-zTXdSsb3cXEvBKKc/edit?usp=sharing'
          },
          { 
            title: 'Atividade 2: Evolucionismo', 
            description: 'Estudei as ideias evolucionistas, os principais cientistas que trabalharam nessa área e alguns conceitos dentro do evolucionismo.', 
            justification: 'Habilidades: C3 - H15 e H18',
            link: 'https://docs.google.com/document/d/1f87I8TFF9OtxmvKVdm3FcsorjQuhGpoVEO3GJaNKlUg/edit?usp=sharing'
          },
          { 
            title: 'Atividade 3: Combustão e Dependência Energética', 
            description: 'Apresentação sobre Combustão e o problema da dependência energética.', 
            justification: 'Habilidades: C1 - H1 - C2- H9 - H11',
            link: 'https://canva.link/06tp7i0le3fixex'
          },
        ]
      },
      {
        id: 'humanas-1',
        name: 'Ciências Humanas',
        activities: [
          { 
            title: 'Atividade 1: Capa de Jornal de Época', 
            description: 'Desenvolvi a capa de um jornal standard de época, seguindo o tamanho, o estilo e o padrão característicos do começo do século XX.', 
            justification: 'Recriação histórica e design.',
            link: 'https://canva.link/a08985gafsjnt7x'
          },
          { 
            title: 'Atividade 2: Propaganda Soviética', 
            description: 'Procurei um cartaz de propaganda soviético produzido entre os anos de 1914 e 1945, selecionei um exemplo desse período e criei uma arte no Canva com o cartaz centralizado. Em seguida, desenvolvi uma interpretação da arte escolhida.', 
            justification: 'Habilidades: C4 C6',
            link: 'https://docs.google.com/document/d/1RXSc3FfEnczx1rQEQD7vgC15bkiEgTIsAf7LRMursJM/edit?tab=t.0'
          },
          { 
            title: 'Atividade 3: Linha do Tempo Tecnológica', 
            description: 'Desenvolvi uma linha do tempo de difusão tecnológica e industrial que indicava quando e onde determinada tecnologia foi implantada ou difundida.', 
            justification: 'Habilidades: C2 H22',
            link: 'https://canva.link/kdymmm9ra1w5jmg'
          },
        ]
      },
      {
        id: 'linguagens-1',
        name: 'Linguagens',
        activities: [
          { 
            title: 'Atividade 1: A Paixão segundo G.H.', 
            description: 'Analisamos a obra A Paixão segundo G.H. solicitada como leitura obrigatória na Universidade Federal de Santa Catarina.', 
            justification: 'Habilidades: H4 e H22',
            link: 'https://canva.link/ux8hr2gdiy3d542'
          },
          { 
            title: 'Atividade 2: Realismo e Composições Artísticas', 
            description: 'Produzi trabalhos individuais e coletivos, explorando materiais e técnicas ligados ao universo das composições artísticas e das práticas corporais.', 
            justification: 'Habilidades Avaliadas: H4 e H22',
            link: 'https://wordwall.net/pt/resource/108612366/realismo'
          },
        ]
      }
    ],
    technical: [
      {
        id: 'iot-1',
        name: 'IoT',
        activities: [
          { 
            title: 'Pitch de Formação Técnica', 
            description: 'Apresentação em vídeo (Pitch) sobre o desafio Gran Prix, detalhando o projeto integrador e as competências desenvolvidas na formação técnica de Desenvolvimento de Sistemas.', 
            justification: 'Habilidades: Comunicação, Pensamento Crítico e Resolução de Problemas.',
            link: 'https://drive.google.com/file/d/1l62emfUYDejs_JN91NUZ-ceeDTzHywD3/view?usp=sharing'
          },
        ]
      },
      {
        id: 'banco-de-dados-1',
        name: 'Banco de Dados',
        activities: [
          { 
            title: 'Pitch de Formação Técnica', 
            description: 'Apresentação em vídeo (Pitch) sobre o desafio Gran Prix, detalhando o projeto integrador e as competências desenvolvidas na formação técnica de Desenvolvimento de Sistemas.', 
            justification: 'Habilidades: Comunicação, Pensamento Crítico e Resolução de Problemas.',
            link: 'https://drive.google.com/file/d/1l62emfUYDejs_JN91NUZ-ceeDTzHywD3/view?usp=sharing'
          },
        ]
      },
      {
        id: 'modelagem-1',
        name: 'Modelagem de Sistemas',
        activities: [
          { 
            title: 'Pitch de Formação Técnica', 
            description: 'Apresentação em vídeo (Pitch) sobre o desafio Gran Prix, detalhando o projeto integrador e as competências desenvolvidas na formação técnica de Desenvolvimento de Sistemas.', 
            justification: 'Habilidades: Comunicação, Pensamento Crítico e Resolução de Problemas.',
            link: 'https://drive.google.com/file/d/1l62emfUYDejs_JN91NUZ-ceeDTzHywD3/view?usp=sharing'
          },
        ]
      }
    ]
  },
  2: {
    general: [
      {
        id: 'matematica-2',
        name: 'Matemática',
        activities: [
          {
            title: 'AV1 - Estatística',
            description: 'Investiguei uma questão relevante para a nossa realidade de estudantes utilizando a coleta, organização, análise e interpretação de dados estatísticos.',
            justification: 'Habilidades: H27, H28, H29 | Competências: C4',
            link: 'https://canva.link/a48k59tghm33cdy'
          }
        ]
      },
      {
        id: 'natureza-2',
        name: 'Ciências da Natureza',
        activities: [
          {
            title: 'Atividade 1: Mural Interativo',
            description: 'A turma organizou um mural interativo físico fixado na escola reunindo os subtemas trabalhados ao longo do trimestre — introdução ao tema, poluição no meio ambiente, epidemiologia e dados, prevenção, saneamento básico e tratamento de água — combinando cartazes explicativos, infográficos estruturados e QR Codes interativos para aprofundamento, promovendo a divulgação científica para toda a comunidade escolar.',
            justification: 'Competências e Habilidades: C2, H11, C3, H15, H18, C4, H23',
            link: 'https://canva.link/a8qs3akoyvyc6oo'
          },
          {
            title: 'Atividade 2: Seminário sobre Estequiometria na Indústria',
            description: 'Desenvolvimento e apresentação de seminário aplicando conceitos de estequiometria a um processo industrial real, relacionando cálculos químicos quantitativos, proporções estequiométricas de reagentes e produtos com a produção de biodiesel como exemplo de matriz de energia sustentável.',
            justification: 'Competências e Habilidades: C2, H6, H7, H9',
            link: 'https://www.canva.com/design/DAHNSuydloY/UDpRo1W0XOhI21TLx1IudA/view?embed'
          }
        ]
      },
      {
        id: 'humanas-2',
        name: 'Ciências Humanas',
        activities: [
          {
            title: 'Temas Contemporâneos',
            description: 'Realizei a minha apresentação oral de 4 minutos sobre a evolução das apostas e seu impacto social e político.',
            justification: 'Habilidades: H30, H39, H40',
            link: 'https://canva.link/fuw623irensqr6r'
          },
          {
            title: 'Cinema e Totalitarismo',
            description: 'Assisti, em conjunto com o meu professor, ao vídeo sobre o filme Rei Leão. Em seguida, juntamente com a minha turma, defini o conceito de totalitarismo por meio das características que encontramos listadas no documento.',
            justification: 'Habilidades: H10, H22, H26, H27',
            link: 'https://canva.link/sds4d4lr6q4dr7w'
          },
          {
            title: 'Holocausto',
            description: 'Desenvolvi um carrossel de imagens fictício para a minha rede social fictícia sobre a memória do Holocausto e lutas sociais.',
            justification: 'Habilidades: H30 (Lutas sociais e conquistas), H39 (Papel das instituições sociais), H40 (Formação das instituições)',
            link: 'https://canva.link/fyqo71rezlp0mo9'
          }
        ]
      },
      {
        id: 'linguagens-2',
        name: 'Linguagens',
        activities: [
          {
            title: 'Videomanifesto',
            description: 'Videomanifesto - atividade realizada em grupo abordando manifestações e expressões socioculturais.',
            justification: 'Habilidades: H3, H24',
            link: 'https://photos.app.goo.gl/1BBYuLWUCg1EGbhbA'
          },
          {
            title: 'Atividade de Inglês: "Que tipo de arte você consome?"',
            description: 'Portfólio digital em inglês sobre meus gostos de música e cultura.',
            justification: 'Habilidade: H25',
            link: 'https://canva.link/1cvket1jz1xf1b9'
          },
          {
            title: 'Print da Nota do Red1000 - 2º Trimestre',
            description: 'Produção e avaliação de redação técnica no Red1000 com análise de critérios: Língua Portuguesa, Abordagem/Gênero, Defesa/Coerência, Coesão e Proposta de Intervenção.',
            justification: 'Habilidade: H22 - Produzir textos técnicos de acordo com uma estrutura estabelecida.',
            link: 'https://canva.link/jhu0nnyf58i2foz'
          }
        ]
      }
    ],
    technical: [
      {
        id: 'desenvolvimento-sistemas-2',
        name: 'Desenvolvimento de Sistemas',
        activities: [
          {
            title: 'Atividade 1: Projeto BP: Promotora de Crédito',
            description: 'Desenvolvi um sistema de software para solucionar o desafio técnico proposto pela BP – Promotora de Crédito.',
            justification: 'Habilidades: H1, H4, H6',
            link: 'https://github.com/josehmsantos/gateway-quebrabanca.git'
          }
        ]
      },
      {
        id: 'programacao-aplicativos-2',
        name: 'Programação de Aplicativos',
        activities: [
          {
            title: 'Atividade 1: Projeto BP: Promotora de Crédito',
            description: 'Desenvolvi um sistema de software para solucionar o desafio técnico proposto pela BP – Promotora de Crédito.',
            justification: 'Habilidades: H1, H4, H6',
            link: 'https://github.com/josehmsantos/gateway-quebrabanca.git'
          }
        ]
      },
      {
        id: 'iot-2',
        name: 'Internet das Coisas',
        activities: [
          {
            title: 'Atividade 1: Acender LED com Arduino',
            description: 'Programação de microcontrolador Arduino em C/C++ para acender e piscar um LED na porta digital 13 com ciclo de 1 segundo.',
            justification: 'Habilidades: Lógica de controle de atuadores digitais e sintaxe para microcontroladores.',
            codeLanguage: 'cpp',
            code: `void setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(1000);\n  digitalWrite(13, LOW);\n  delay(1000);\n}`
          },
          {
            title: 'Atividade 2: Controle de LED com Botão: Desafio Lógica Toggle',
            description: 'Implementação de lógica toggle com botão e LED, configurando resistor pull-up interno e rotina de debounce de 50ms para evitar ruído mecânico.',
            justification: 'Habilidades: Leitura de entradas digitais, técnica de debounce e inversão de estado condicional.',
            codeLanguage: 'cpp',
            code: `const int botaoPin = 2;\nconst int ledPin = 13;\n\nint estadoLed = LOW;\nint estadoBotao;\nint ultimoEstadoBotao = LOW;\n\nvoid setup() {\n  pinMode(botaoPin, INPUT_PULLUP);\n  pinMode(ledPin, OUTPUT);\n}\n\nvoid loop() {\n  int leitura = digitalRead(botaoPin);\n  \n  if (leitura != ultimoEstadoBotao && leitura == LOW) {\n    estadoLed = !estadoLed;\n    digitalWrite(ledPin, estadoLed);\n    delay(50); // debounce\n  }\n  \n  ultimoEstadoBotao = leitura;\n}`
          }
        ]
      }
    ]
  },
  3: {
    general: [
      {
        id: 'matematica-3',
        name: 'Matemática',
        activities: [
          {
            title: 'Ciclo Trigonométrico – Maquete Interativa "Crazy Math"',
            description: 'Construí em grupo (com José Henrico, Francisco Rick, Everton Saucedo e Davi Pero) uma maquete física e interativa do ciclo trigonométrico chamada "Crazy Math", além de elaborar uma apresentação em slides com todas as etapas do projeto. Tivemos que montar a circunferência de raio unitário com sentido anti-horário, eixos de cosseno e seno, quatro quadrantes coloridos, 16 pinos para os arcos notáveis e fichas relacionando graus e radianos, transformando a maquete em um jogo com roleta e sistema de pontuação. Com essa prática, aprendi a visualizar melhor a equivalência entre graus e radianos (como 90° = π/2) e parei de confundir os sinais do seno e do cosseno em cada quadrante.',
            justification: 'Competência C2 (Linguagem algébrica e modelagem de fenômenos). Habilidades: H5 (Ler e interpretar diferentes linguagens e representações envolvendo variações de grandezas) e H16 (Compreender e construir modelos que correspondem a fenômenos periódicos).',
            pdf: '/assets/aistudio/ciclo-trigonometrico-crazy-math_b44b791a.pdf'
          }
        ]
      },
      {
        id: 'natureza-3',
        name: 'Ciências da Natureza',
        activities: [
          {
            title: 'Ciclos Biogeoquímicos',
            description: 'Desenvolvi um painel em formato de infográfico e apresentação explicando os ciclos biogeoquímicos, a proposta da atividade e as habilidades envolvidas. Precisei pesquisar como os elementos químicos circulam entre os seres vivos e o meio ambiente e organizar essas etapas em diagramas claros, aprendendo a extrair informações científicas de representações visuais e relacionar processos naturais ao equilíbrio ecológico.',
            justification: 'C1 (H4 – Identificar informações relevantes em textos, diagramas, gráficos e imagens para compreender fenômenos naturais); C2 (H11 – Empregar procedimentos de observação, levantamento de hipótese, coleta de dados e conclusões); C5 (H24 – Descrever propriedades físicas, químicas e/ou biológicas dos materiais relacionando-as às suas finalidades).',
            link: 'https://canva.link/94fcmqcr5ayhbqx'
          },
          {
            title: 'Infográfico – Magnetismo no Mundo Real (Trem Maglev)',
            description: 'Produzi um infográfico explicando o funcionamento do magnetismo aplicado aos trens de levitação magnética (Maglev), comparando os modelos da China (EMS por atração), do Japão (EDS por repulsão) e o brasileiro MagLev-Cobra da UFRJ. Tive que pesquisar sobre eletroímãs, supercondutividade, motor linear e a indução eletromagnética de Michael Faraday, aprendendo a comparar tecnologias reais quanto à eficiência, funcionamento e nomenclatura científica.',
            justification: 'C5 (Características das tecnologias associadas às Ciências da Natureza em contextos produtivos). Habilidades: H26 (Utilizar manuais para conhecer processos de instalação e operação de equipamentos), H27 (Executar testes de controle para comparação de serviços, materiais e produtos) e H28 (Reconhecer e utilizar nomenclatura e códigos científicos e tecnológicos).',
            pdf: '/assets/aistudio/infografico-maglev_a31a33c4.pdf'
          },
          {
            title: 'E-book e Vídeo – Óleos Essenciais',
            description: 'Elaborei um e-book acompanhado de apresentação em vídeo sobre óleos essenciais, abordando desde as matérias-primas até os processos de obtenção e aplicações. Nessa atividade, precisei descrever as etapas de transformação e relacionar as propriedades físicas, químicas e biológicas dos compostos às suas finalidades práticas, aprendendo a conectar processos produtivos e modelos científicos.',
            justification: 'C5 (Tecnologias associadas às Ciências da Natureza em contextos produtivos). Habilidades: H12 (Relacionar informações para construir modelos em Ciência e Tecnologia), H24 (Descrever propriedades físicas, químicas e/ou biológicas dos materiais) e H25 (Identificar matérias-primas e etapas de transformação).',
            link: 'https://www.canva.com/design/DAHXVEgpVD4/-978uUuSKA0YIBiOKLqphQ/view?utm_content=DAHXVEgpVD4&utm_campaign=designshare&utm_medium=link&utm_source=viewer'
          }
        ]
      },
      {
        id: 'humanas-3',
        name: 'Ciências Humanas',
        activities: [
          {
            title: 'Guerra Fria (Décadas de 1960 a 1980)',
            description: 'Realizei uma apresentação sobre o contexto mundial das décadas de 1960 a 1980, analisando os conflitos, as disputas ideológicas e as divergências políticas da Guerra Fria. Precisei investigar diferentes fontes históricas para entender como esses acontecimentos impactaram a opinião pública e as políticas da época, aprendendo a relacionar ética, cidadania, democracia e o papel das instituições sociais.',
            justification: 'C5: H28 (Analisar diversas fontes de informação e influência na formação de opinião), H30 (Analisar lutas sociais e conquistas em legislações e políticas públicas), H32 (Relacionar ética, moral, cidadania e democracia). C6: H39 (Papel das instituições sociais na solução de problemas) e H40 (Formação e papel das instituições sociais e políticas).',
            link: 'https://canva.link/072jj7ema1hmyas'
          },
          {
            title: 'Galeria de Fotos – Era Vargas',
            description: 'Criei uma galeria de fotos virtual com 5 fotografias históricas selecionadas e analisadas individualmente para contar a trajetória política e os impactos dos governos de Getúlio Vargas (1930–1945 e 1951–1954). Ao examinar cada imagem histórica, tive que comparar diferentes pontos de vista sobre as ações políticas e sociais do período, aprendendo a analisar criticamente fontes iconográficas da história do Brasil.',
            justification: 'C4 (Interpretar dados e informações referentes aos aspectos políticos, econômicos, sociais e culturais da sociedade contemporânea) e H26 (Comparar pontos de vista e ações sobre práticas do indivíduo ou grupo social em diferentes contextos).',
            link: 'https://canva.link/xyl8z5ar5bqnqmv'
          },
          {
            title: 'Afrofuturismo e Territorialidades Negras',
            description: 'Estudei o movimento do Afrofuturismo — que mistura cultura negra, ancestralidade, ficção científica e construção de futuros possíveis — e criei um personagem afrofuturista original com produção visual e descrição detalhada para apresentar à turma. Com essa atividade criativa, aprendi a refletir sobre territorialidades negras, representatividade e a propor interpretações para desafios sociais no Brasil.',
            justification: 'H36 (Propor interpretações e soluções para problemas identificados no contexto social brasileiro), H39 (Relacionar o papel das instituições sociais às soluções de problemas) e H40 (Analisar o processo de formação das instituições sociais e políticas).',
            link: 'https://canva.link/5qg0mf3enixhtbs'
          }
        ]
      },
      {
        id: 'linguagens-3',
        name: 'Linguagens',
        activities: [
          {
            title: 'Narrativas Hiperlinks – Secos e Molhados',
            description: 'Participei do desenvolvimento de um site com narrativas em hiperlinks sobre o grupo Secos e Molhados, integrando música, contexto cultural e estética artística em formato digital. Ao construir a navegação interativa, aprendi como o hipertexto e diferentes linguagens visuais ajudam a articular identidade cultural e manifestações artísticas na web.',
            justification: 'C3 – Articular aspectos das identidades em textos e manifestações artísticas e culturais, considerando as práticas sociais e as linguagens utilizadas.',
            link: 'https://auranataliquadra.netlify.app/'
          },
          {
            title: 'Redações na Plataforma Imagine',
            description: 'Produzi redações na plataforma Imagine e selecionei uma das produções realizadas para registrar no portfólio junto à análise crítica da atividade. Nesse exercício, precisei estruturar argumentos, manter a coesão e seguir o padrão exigido pela proposta, aprendendo a desenvolver textos técnicos e dissertativos de acordo com uma estrutura estabelecida.',
            justification: 'C4 (Produzir textos orais e escritos como meio de acesso e permanência no mundo do trabalho) e H22 (Produzir textos técnicos de acordo com uma estrutura estabelecida).',
            link: 'https://docs.google.com/document/d/1i3TEin62L7idTUzS-f2jJ--0Ay4_LLVKJsqRRPCb4OU/edit?usp=sharing'
          }
        ]
      }
    ],
    technical: [
      {
        id: 'desenvolvimento-sistemas-3',
        name: 'Desenvolvimento de Sistemas',
        activities: [
          {
            title: 'Hackathon Desafio Florianópolis – Pitch: Sintonia.',
            description: 'Desenvolvi em equipe o pitch "Sintonia." para o Hackathon Desafio Florianópolis, propondo conectar jovens de 15 a 24 anos, empresas de tecnologia e emissoras na era da TV 3.0 (DTV+). Estruturamos uma série semanal de 15 minutos na TV com cortes para redes sociais, missões práticas via QR Code sem baixar app, painel de dados com consentimento (LGPD), modelo de monetização em quatro frentes e plano piloto de 8 semanas. Aprendi a unir dados reais de mercado, visão de produto e modelagem de negócio para resolver um problema real.',
            justification: 'Trabalho em equipe e divisão de papéis em desafios de inovação; Modelagem de negócio, monetização e planejamento de piloto (MVP); Estruturação de pitch orientado por dados de mercado; Integração de tecnologia (TV 3.0 / segunda tela), LGPD, mídia e impacto social.',
            pdf: '/assets/aistudio/pitch-sintonia_8b93a89d.pdf'
          },
          {
            title: 'Pesquisa – DevOps, CI/CD, Testes e Manutenção de Sistemas na Era da IA',
            description: 'Elaborei em grupo (com Davi e José) uma apresentação de pesquisa em 39 slides sobre como empresas de tecnologia planejam, entregam, testam, mantêm e evoluem software na era da IA. Pesquisamos sobre cultura DevOps (CAMS e DORA), pipelines de CI/CD, os 7 tipos de teste e QA (incluindo o caso CrowdStrike 2024), manutenção pela norma ISO/IEC/IEEE 14764, Code Review, a plataforma Fury do Mercado Livre e 15 ferramentas de mercado. Com esse estudo, aprendi que programar é só o começo e que testes automatizados e revisão humana continuam indispensáveis.',
            justification: 'Compreender o ciclo completo de vida, entrega e sustentação de software; Relacionar testes automatizados e garantia de qualidade (QA) ao pipeline de CI/CD; Diferenciar manutenção corretiva, adaptativa, perfectiva e preventiva (ISO 14764); Avaliar criticamente benefícios, revisão humana e riscos do uso de IA na programação.',
            pdf: '/assets/aistudio/devops-cicd-ia_1e499922.pdf'
          },
          {
            title: 'Situação de Aprendizagem – Sistema de Tesouraria Integrada (FinTech Flow)',
            description: 'Desenvolvi em equipe a Situação de Aprendizagem "FinTech Flow" (cenário da startup SafeCash), um sistema fullstack de gestão financeira com Node.js no backend e React.js no frontend. Tivemos que construir uma API REST com CRUD inteligente aplicando Soft Delete para manter a trilha de auditoria sem apagar registros fisicamente, validar esquemas de dados, estruturar rastreabilidade no banco relacional e gerenciar sprints no Git. Aprendi a implementar regras de negócio críticas com segurança, organização em equipe e boas práticas de Clean Code.',
            justification: 'H1 (Rastreabilidade e Soft Delete); H2, H3, H4 (Justificativa da stack Node.js/React); H5 (CRUD fullstack com atualização em tempo real); H6, H10 (Repositório Git e documentação da API); H8 (Cronograma de sprints); C10 (Atitude profissional, colaboração em merge conflicts e Clean Code).',
            pdf: '/assets/aistudio/S.A-_Desenvolviemento_de_Sistemas_8025ddcf.pdf'
          }
        ]
      },
      {
        id: 'programacao-aplicativos-3',
        name: 'Programação de Aplicativos',
        activities: [
          {
            title: 'Hackathon Desafio Florianópolis – Pitch: Sintonia.',
            description: 'Desenvolvi em equipe o pitch "Sintonia." para o Hackathon Desafio Florianópolis, propondo conectar jovens de 15 a 24 anos, empresas de tecnologia e emissoras na era da TV 3.0 (DTV+). Estruturamos uma série semanal de 15 minutos na TV com cortes para redes sociais, missões práticas via QR Code sem baixar app, painel de dados com consentimento (LGPD), modelo de monetização em quatro frentes e plano piloto de 8 semanas. Aprendi a unir dados reais de mercado, visão de produto e modelagem de negócio para resolver um problema real.',
            justification: 'Trabalho em equipe e divisão de papéis em desafios de inovação; Modelagem de negócio, monetização e planejamento de piloto (MVP); Estruturação de pitch orientado por dados de mercado; Integração de tecnologia (TV 3.0 / segunda tela), LGPD, mídia e impacto social.',
            pdf: '/assets/aistudio/pitch-sintonia_8b93a89d.pdf'
          },
          {
            title: 'Pesquisa – DevOps, CI/CD, Testes e Manutenção de Sistemas na Era da IA',
            description: 'Elaborei em grupo (com Davi e José) uma apresentação de pesquisa em 39 slides sobre como empresas de tecnologia planejam, entregam, testam, mantêm e evoluem software na era da IA. Pesquisamos sobre cultura DevOps (CAMS e DORA), pipelines de CI/CD, os 7 tipos de teste e QA (incluindo o caso CrowdStrike 2024), manutenção pela norma ISO/IEC/IEEE 14764, Code Review, a plataforma Fury do Mercado Livre e 15 ferramentas de mercado. Com esse estudo, aprendi que programar é só o começo e que testes automatizados e revisão humana continuam indispensáveis.',
            justification: 'Compreender o ciclo completo de vida, entrega e sustentação de software; Relacionar testes automatizados e garantia de qualidade (QA) ao pipeline de CI/CD; Diferenciar manutenção corretiva, adaptativa, perfectiva e preventiva (ISO 14764); Avaliar criticamente benefícios, revisão humana e riscos do uso de IA na programação.',
            pdf: '/assets/aistudio/devops-cicd-ia_1e499922.pdf'
          },
          {
            title: 'Situação de Aprendizagem – Sistema de Tesouraria Integrada (FinTech Flow)',
            description: 'Desenvolvi em equipe a Situação de Aprendizagem "FinTech Flow" (cenário da startup SafeCash), um sistema fullstack de gestão financeira com Node.js no backend e React.js no frontend. Tivemos que construir uma API REST com CRUD inteligente aplicando Soft Delete para manter a trilha de auditoria sem apagar registros fisicamente, validar esquemas de dados, estruturar rastreabilidade no banco relacional e gerenciar sprints no Git. Aprendi a implementar regras de negócio críticas com segurança, organização em equipe e boas práticas de Clean Code.',
            justification: 'H1 (Rastreabilidade e Soft Delete); H2, H3, H4 (Justificativa da stack Node.js/React); H5 (CRUD fullstack com atualização em tempo real); H6, H10 (Repositório Git e documentação da API); H8 (Cronograma de sprints); C10 (Atitude profissional, colaboração em merge conflicts e Clean Code).',
            pdf: '/assets/aistudio/S.A-_Desenvolviemento_de_Sistemas_8025ddcf.pdf'
          }
        ]
      },
      {
        id: 'iot-3',
        name: 'Internet das Coisas',
        activities: [
          {
            title: 'Hackathon Desafio Florianópolis – Pitch: Sintonia.',
            description: 'Desenvolvi em equipe o pitch "Sintonia." para o Hackathon Desafio Florianópolis, propondo conectar jovens de 15 a 24 anos, empresas de tecnologia e emissoras na era da TV 3.0 (DTV+). Estruturamos uma série semanal de 15 minutos na TV com cortes para redes sociais, missões práticas via QR Code sem baixar app, painel de dados com consentimento (LGPD), modelo de monetização em quatro frentes e plano piloto de 8 semanas. Aprendi a unir dados reais de mercado, visão de produto e modelagem de negócio para resolver um problema real.',
            justification: 'Trabalho em equipe e divisão de papéis em desafios de inovação; Modelagem de negócio, monetização e planejamento de piloto (MVP); Estruturação de pitch orientado por dados de mercado; Integração de tecnologia (TV 3.0 / segunda tela), LGPD, mídia e impacto social.',
            pdf: '/assets/aistudio/pitch-sintonia_8b93a89d.pdf'
          },
          {
            title: 'Pesquisa – DevOps, CI/CD, Testes e Manutenção de Sistemas na Era da IA',
            description: 'Elaborei em grupo (com Davi e José) uma apresentação de pesquisa em 39 slides sobre como empresas de tecnologia planejam, entregam, testam, mantêm e evoluem software na era da IA. Pesquisamos sobre cultura DevOps (CAMS e DORA), pipelines de CI/CD, os 7 tipos de teste e QA (incluindo o caso CrowdStrike 2024), manutenção pela norma ISO/IEC/IEEE 14764, Code Review, a plataforma Fury do Mercado Livre e 15 ferramentas de mercado. Com esse estudo, aprendi que programar é só o começo e que testes automatizados e revisão humana continuam indispensáveis.',
            justification: 'Compreender o ciclo completo de vida, entrega e sustentação de software; Relacionar testes automatizados e garantia de qualidade (QA) ao pipeline de CI/CD; Diferenciar manutenção corretiva, adaptativa, perfectiva e preventiva (ISO 14764); Avaliar criticamente benefícios, revisão humana e riscos do uso de IA na programação.',
            pdf: '/assets/aistudio/devops-cicd-ia_1e499922.pdf'
          },
          {
            title: 'Situação de Aprendizagem – Sistema de Tesouraria Integrada (FinTech Flow)',
            description: 'Desenvolvi em equipe a Situação de Aprendizagem "FinTech Flow" (cenário da startup SafeCash), um sistema fullstack de gestão financeira com Node.js no backend e React.js no frontend. Tivemos que construir uma API REST com CRUD inteligente aplicando Soft Delete para manter a trilha de auditoria sem apagar registros fisicamente, validar esquemas de dados, estruturar rastreabilidade no banco relacional e gerenciar sprints no Git. Aprendi a implementar regras de negócio críticas com segurança, organização em equipe e boas práticas de Clean Code.',
            justification: 'H1 (Rastreabilidade e Soft Delete); H2, H3, H4 (Justificativa da stack Node.js/React); H5 (CRUD fullstack com atualização em tempo real); H6, H10 (Repositório Git e documentação da API); H8 (Cronograma de sprints); C10 (Atitude profissional, colaboração em merge conflicts e Clean Code).',
            pdf: '/assets/aistudio/S.A-_Desenvolviemento_de_Sistemas_8025ddcf.pdf'
          }
        ]
      }
    ]
  }
};

export const CERTIFICATES: Certificate[] = [
  { name: 'Cibersegurança para Iniciantes', description: 'Princípios de proteção de dados.' },
  { name: 'Cloud Practitioner (Simulado)', description: 'Fundamentos de computação em nuvem.' },
];

