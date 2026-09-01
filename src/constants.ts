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
  }
};

export const CERTIFICATES: Certificate[] = [
  { name: 'Cibersegurança para Iniciantes', description: 'Princípios de proteção de dados.' },
  { name: 'Cloud Practitioner (Simulado)', description: 'Fundamentos de computação em nuvem.' },
];

