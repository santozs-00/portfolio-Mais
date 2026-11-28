export const MATERIAS_SENAI = [
  { id: 'teste-back-end', nome: 'Teste de Back-end' },
  { id: 'interacao-apis', nome: 'Interação com APIs' },
  { id: 'projeto-front-end', nome: 'Projeto Front-end' },
  { id: 'projeto-back-end', nome: 'Projeto de Back-end' },
  { id: 'desenvolvimento-apis', nome: 'Desenvolvimento de APIs' },
  { id: 'banco-de-dados', nome: 'Banco de Dados' },
  { id: 'codificacao-front-end', nome: 'Codificação para Front-end' },
  { id: 'codificacao-back-end', nome: 'Codificação para Back-end' }
];

export const MATERIAS_SESI = [
  { id: 'matematica', nome: 'Matemática' },
  { id: 'linguagens', nome: 'Linguagens' },
  { id: 'naturezas', nome: 'Naturezas' },
  { id: 'humanas', nome: 'Humanas' }
];

export const CONTEUDOS_PORTFOLIO = {
  SENAI: {
    'teste-back-end': {
      instituicao: 'SENAI',
      materia: 'Teste de Back-end',
      tituloPrincipal: 'PORTFÓLIO DIGITAL SENAI — TESTE DE BACK-END',
      subtituloCurso: 'Curso Técnico em Informática para Internet — Unidade Curricular: Teste de Back-end',
      anoLetivo: 'Ano letivo de 2026',
    identificacao: {
      nome: 'Jorge Henrique Leite dos Santos',
      serie: '3º ano do Ensino Médio',
      turma: '3º ano D',
      itinerario: 'Técnico em Informática para Internet'
    },

    fundamentos: [
      {
        titulo: 'Teste de Back-end',
        conceitos: 'Esta materia foi bastante complicada em conceitos técnicos e, com isso, vieram também novos desafios. Aprendemos sobre a importância dos testes de software, os cinco tipos fundamentais (funcionalidade, usabilidade, confiabilidade, desempenho e manutenibilidade) e as técnicas de Caixa Preta e Caixa Branca. Tive alguns obstáculos para absorver todas as diferenças entre as abordagens e como aplicá-las na prática. '
      },
      
    ],
    participacao: [
      {
        titulo: 'Teste de Back-end',
        reflexao: 'O professor passou vários questionários, além de exemplos práticos em sala. Essa metodologia me ajudou bastante a entender e a praticar o assunto'
      },
      
    ],
    projetos: [
      {
        titulo: '1º Bimestre ',
        imagem: 'imagem-1-Teste_de_Back-end.jpg',
      },
      {
        titulo: '2º Bimestre',
        imagem: 'imagem-2-Teste_de_Back-end.jpg',
  
      },
      
    ],
    reflexaoCritica: {
      aprendizado:' Nessa matéria consegui ter um desempenho melhor do que na primeira, que também foi sobre back-end. Superar essas barreiras não foi fácil, mas essas experiências fortaleceram muito a minha paciência e a minha capacidade de resolver problemas.'
    },
    vida: {
      influencia: 'As experiências nesse itinerário foram fundamentais para o meu crescimento pessoal e no mundo do trabalho. A superação de desafios fortaleceu minha resiliência, paciência e capacidade de resolver problemas, preparando-me para lidar com diferentes situações.'
    }


    
    },
    'interacao-apis': {
      instituicao: 'SENAI',
      materia: 'Interação com APIs',
      tituloPrincipal: 'PORTFÓLIO DIGITAL SENAI — INTERAÇÃO COM APIS',
      subtituloCurso: 'Curso Técnico em Informática para Internet — Unidade Curricular: Interação com APIs',
      anoLetivo: 'Ano letivo de 2026',
    identificacao: {
      nome: 'Jorge Henrique Leite dos Santos',
      serie: '3º ano do Ensino Médio',
      turma: '3º ano D',
      itinerario: 'Técnico em Informática para Internet'
    },
    fundamentos: [
      {
        titulo: 'INTERAÇÃO COM APIS',
        conceitos: 'Nas aulas iniciais da disciplina Integração com API, compreendi a arquitetura básica de comunicação das aplicações atuais, onde a interface (Front-End em React) envia requisições a uma API para buscar ou manipular dados em um servidor. Aprofundei meus conhecimentos nos 3 Pilares da Segurança da Informação (CID) aplicados ao desenvolvimento web'
      },
      
    ],
    participacao: [
      {
        titulo: 'INTERAÇÃO COM APIS',
        reflexao: 'Nessa materia o professor passou diversos slides sobre o assuntoque facilitaram bastante o entendimento dos temas durante as aulas. Essa metodologia me ajudou bastante pois utilizamos muito esse conceito para outros assuntos'
      },
      
    ],
    projetos: [
      {
        titulo: '1º Bimestre',
        imagem: 'imagem-1-INTERAÇÃO_COM_APIS.jpg',
      },
      {
        titulo: '2º Bimestre ',
        imagem: 'imagem-2-INTERAÇÃO_COM_APIS.jpg',
      },
      
    ],
    reflexaoCritica: {
      aprendizado:'Nesta disciplina, alcancei um resultado bem superior. Enfrentar esses desafios exigiu esforço, mas o processo foi essencial para desenvolver minha resiliência e aprimorar minha capacidade analítica na resolução de problemas.'
    },
    vida: {
      influencia: 'As experiências nesse itinerário foram fundamentais para o meu crescimento pessoal e no mundo do trabalho. A superação de desafios fortaleceu minha resiliência, paciência e capacidade de resolver problemas, preparando-me para lidar com diferentes situações.'
    }

    
    },
    'projeto-front-end': {
      instituicao: 'SENAI',
      materia: 'Projeto Front-end',
      tituloPrincipal: 'PORTFÓLIO DIGITAL SENAI — PROJETO FRONT-END',
      subtituloCurso: 'Curso Técnico em Informática para Internet — Unidade Curricular: Projeto Front-end',
      anoLetivo: 'Ano letivo de 2026',
    identificacao: {
      nome: 'Jorge Henrique Leite dos Santos',
      serie: '3º ano do Ensino Médio',
      turma: '3º ano D',
      itinerario: 'Técnico em Informática para Internet'
    },
    fundamentos: [
      {
        titulo: 'PROJETO FRONT-END',
        conceitos: 'Durante este período, estudamos a base fundamental para o desenvolvimento frontend moderno com React, começando pelo domínio do JavaScript moderno (ES6+). Aprendemos a importância de utilizar const e let para controle de escopo, arrow functions para funções mais concisas, além de recursos essenciais para manipulação de dados, como desestruturação (destructuring), operadores spread (...) e rest, e os métodos de array map(), filter() e reduce(). Também compreendemos a lógica de programação assíncrona com Promises e async/await para lidar com requisições e dados futuros, bem como a organização de código em módulos utilizando import e export.'
      },
      
    ],
    participacao: [
      {
        titulo: 'PROJETO FRONT-END',
        reflexao: 'Consegui superar a barreira inicial com o terminal e a estrutura de pastas gerada pelo Vite (src, App.jsx, main.jsx). Ainda sinto que preciso praticar mais a fundo o uso do método reduce() e a lógica de atualização de estados complexos (como arrays de objetos no useState), mas considero que construí uma base sólida e participativa para avançar nos estudos. '
      },
      
    ],
    projetos: [
      {
        titulo: '1º Bimestre ',
        imagem: 'imagem-1-PROJETO_FRONT-END.jpg',
      },
      {
        titulo: '2º Bimestre',
        imagem: 'imagem-2-PROJETO_FRONT-END.jpg',
      },
      
    ],
    reflexaoCritica: {
      aprendizado:' Compreendi que aprender um framework ou biblioteca moderna exige, antes de tudo, domínio da linguagem base. Entender como o JavaScript manipula dados e como o React enxerga a interface como uma função do estado (useState) mudou minha forma de estruturar códigos frontend, tornando-os mais organizados, modulares e previsíveis.'
    },
    vida: {
      influencia: 'As experiências nesse itinerário foram fundamentais para o meu crescimento pessoal e no mundo do trabalho. A superação de desafios fortaleceu minha resiliência, paciência e capacidade de resolver problemas, preparando-me para lidar com diferentes situações.'
    }
    },
    'projeto-back-end': {
      instituicao: 'SENAI',
      materia: 'Projeto de Back-end',
      tituloPrincipal: 'PORTFÓLIO DIGITAL SENAI — PROJETO DE BACK-END',
      subtituloCurso: 'Curso Técnico em Informática para Internet — Unidade Curricular: Projeto de Back-end',
      anoLetivo: 'Ano letivo de 2026',
    identificacao: {
      nome: 'Jorge Henrique Leite dos Santos',
      serie: '3º ano do Ensino Médio',
      turma: '3º ano D',
      itinerario: 'Técnico em Informática para Internet'
    },
     fundamentos: [
      {
        titulo: 'PROJETO DE BACK-END',
        conceitos: 'Durante este período, estudamos a base do desenvolvimento Back-end, que representa a parte da aplicação executada no servidor — ou seja, tudo o que acontece "nos bastidores" e que o usuário comum não vê diretamente na tela, mas que sustenta o funcionamento de qualquer sistema web.'
      },
    ],
    participacao: [
      {
        titulo: 'PROJETO DE BACK-END',
        reflexao: 'Conectei bem os conceitos aprendidos anteriormente em JavaScript (como funções assíncronas, Promises e manipulação de objetos) com a lógica de funcionamento de uma API. Sinto que evoluí bastante na compreensão de como uma aplicação completa funciona de ponta a ponta, embora ainda precise praticar mais a integração com bancos de dados reais e o tratamento de erros mais robustos nas requisições.'
      },
      
    ],
    projetos: [
      {
        titulo: '1º Bimestre',
        imagem: 'imagem-1-PROJETO_DE_BACK-END.jpg',
      },
      {
        titulo: '2º Bimestre',
        imagem: 'imagem-2-PROJETO_DE_BACK-END.jpg',
      },
      
    ],
    reflexaoCritica: {
      aprendizado:' O estudo do back-end mudou minha visão sobre o desenvolvimento de software, mostrando que uma aplicação web não vive apenas de belas interfaces, mas precisa de uma estrutura sólida, segura e organizada no servidor para processar e proteger as informações.'
    },
    vida: {
      influencia: 'As experiências nesse itinerário foram fundamentais para o meu crescimento pessoal e no mundo do trabalho. A superação de desafios fortaleceu minha resiliência, paciência e capacidade de resolver problemas, preparando-me para lidar com diferentes situações.'
    }
    },
    'desenvolvimento-apis': {
      instituicao: 'SENAI',
      materia: 'Desenvolvimento de APIs',
      tituloPrincipal: 'PORTFÓLIO DIGITAL SENAI — DESENVOLVIMENTO DE APIS',
      subtituloCurso: 'Curso Técnico em Informática para Internet — Unidade Curricular: Desenvolvimento de APIs',
      anoLetivo: 'Ano letivo de 2026',
    identificacao: {
      nome: 'Jorge Henrique Leite dos Santos',
      serie: '3º ano do Ensino Médio',
      turma: '3º ano D',
      itinerario: 'Técnico em Informática para Internet'
    },
    fundamentos: [
      {
        titulo: 'DESENVOLVIMENTO DE APIS',
        conceitos: 'Durante este período, estudamos o conceito e a criação de APIs (Application Programming Interface ou Interface de Programação de Aplicações), que funcionam como a "ponte" de comunicação entre diferentes sistemas, permitindo que o frontend (o que o usuário vê) converse com o back-end (o servidor e os dados)'
      },
    ],
    participacao: [
      {
        titulo: 'DESENVOLVIMENTO DE APIS',
        reflexao: 'Durante as aulas e práticas sobre desenvolvimento de APIs, mantive uma participação ativa, testando a criação de rotas básicas e simulando requisições para entender como o servidor processa as informações.'
      },
      
    ],
    projetos: [
      {
        titulo: '1º Bimestre ',
        imagem: 'imagem-1-DESENVOLVIMENTO_DE_APIS.jpg',
      },
      {
        titulo: '2º Bimestre ',
        imagem: 'imagem-2-DESENVOLVIMENTO_DE_APIS.jpg',
      },
      
    ],
    reflexaoCritica: {
      aprendizado:'Compreender o funcionamento de uma API mudou minha perspectiva sobre programação, mostrando que o desenvolvimento moderno se baseia na integração de serviços independentes que trabalham em conjunto.'
    },
    vida: {
      influencia: 'As experiências nesse itinerário foram fundamentais para o meu crescimento pessoal e no mundo do trabalho. A superação de desafios fortaleceu minha resiliência, paciência e capacidade de resolver problemas, preparando-me para lidar com diferentes situações.'
    }
    },
    'banco-de-dados': {
      instituicao: 'SENAI',
      materia: 'Banco de Dados',
      tituloPrincipal: 'PORTFÓLIO DIGITAL SENAI — BANCO DE DADOS',
      subtituloCurso: 'Curso Técnico em Informática para Internet — Unidade Curricular: Banco de Dados',
      anoLetivo: 'Ano letivo de 2026',
    identificacao: {
     nome: 'Jorge Henrique Leite dos Santos',
      serie: '3º ano do Ensino Médio',
      turma: '3º ano D',
      itinerario: 'Técnico em Informática para Internet'
    },
   fundamentos: [
      {
        titulo: 'Banco de Dados',
        conceitos: 'Durante este período, estudamos a base dos bancos de dados relacionais utilizando o MySQL, um dos sistemas de gerenciamento de dados mais populares e utilizados no desenvolvimento de software.'
      },
    ],
    participacao: [
      {
        titulo: 'Banco de Dados',
        reflexao: 'Conectei bem a teoria de organização de tabelas com a prática de inserção e consulta de registros (SELECT com filtros). Sinto que evoluí bastante na compreensão de como as aplicações armazenam informações de forma persistente, embora ainda precise praticar mais a criação de chaves estrangeiras e relacionamentos complexos entre múltiplas tabelas.'
      },
      
    ],
    projetos: [
      {
        titulo: '1º Bimestre',
        imagem: 'imagem-1-bancodados.jpg',
      },
      {
        titulo: '2º Bimestre',
        imagem: 'imagem-2-banco_dados.jpg',
      },
      
    ],
    reflexaoCritica: {
      aprendizado:'Os conceitos aprendidos são vitais para qualquer aplicação web moderna, permitindo salvar cadastros de usuários, catálogos de produtos e histórico de pedidos de maneira segura e estruturada.'
    },
    vida: {
      influencia: 'As experiências nesse itinerário foram fundamentais para o meu crescimento pessoal e no mundo do trabalho. A superação de desafios fortaleceu minha resiliência, paciência e capacidade de resolver problemas, preparando-me para lidar com diferentes situações.'
    }
    },
    'codificacao-front-end': {
      instituicao: 'SENAI',
      materia: 'Codificação para Front-end',
      tituloPrincipal: 'PORTFÓLIO DIGITAL SENAI — CODIFICAÇÃO PARA FRONT-END',
      subtituloCurso: 'Curso Técnico em Informática para Internet — Unidade Curricular: Codificação para Front-end',
      anoLetivo: 'Ano letivo de 2026',
    identificacao: {
      nome: 'Jorge Henrique Leite dos Santos',
      serie: '3º ano do Ensino Médio',
      turma: '3º ano D',
      itinerario: 'Técnico em Informática para Internet'
    },
   fundamentos: [
      {
        titulo: ' CODIFICAÇÃO PARA FRONT-END',
        conceitos: 'Durante este período, estudamos a base da construção de páginas e aplicações web voltadas para o usuário, conhecidas como Front-end. O desenvolvimento front-end é a arte e a ciência de transformar um design visual em uma interface interativa que roda diretamente no navegador.' 
      },
    ],
    participacao: [
      {
        titulo: ' CODIFICAÇÃO PARA FRONT-END',
        reflexao: 'Durante as aulas práticas de codificação front-end, mantive uma participação constante, criando pequenas páginas do zero e testando alterações visuais e comportamentais no código.'
      },
      
    ],
    projetos: [
      {
        titulo: '1º Bimestre',
        imagem: 'imagem-1-CODIFICAÇÃO_PARA_FRONT-END.jpg',
      },
      {
        titulo: '2º Bimestre',
        imagem: 'imagem-2-CODIFICAÇÃO_PARA_FRONT-END.jpg',
      },
      
    ],
    reflexaoCritica: {
      aprendizado:'O estudo do front-end abriu minha visão para o fato de que tudo o que consumimos na internet (sites, redes sociais, sistemas) depende de uma base sólida de código estruturado, estilizado e interativo.'
    },
    vida: {
      influencia: 'As experiências nesse itinerário foram fundamentais para o meu crescimento pessoal e no mundo do trabalho. A superação de desafios fortaleceu minha resiliência, paciência e capacidade de resolver problemas, preparando-me para lidar com diferentes situações.'
    }
    },
    'codificacao-back-end': {
      instituicao: 'SENAI',
      materia: 'Codificação para Back-end',
      tituloPrincipal: 'PORTFÓLIO DIGITAL SENAI — CODIFICAÇÃO PARA BACK-END',
      subtituloCurso: 'Curso Técnico em Informática para Internet — Unidade Curricular: Codificação para Back-end',
      anoLetivo: 'Ano letivo de 2026',
    identificacao: {
      nome: 'Jorge Henrique Leite dos Santos',
      serie: '3º ano do Ensino Médio',
      turma: '3º ano D',
      itinerario: 'Técnico em Informática para Internet'
    },
     fundamentos: [
      {
        titulo: ' CODIFICAÇÃO PARA BACK-END',
        conceitos: 'Durante este período, estudamos a base da programação voltada para o Back-end, que corresponde à parte do software executada no servidor. Enquanto o front-end lida com a interface gráfica, o back-end processa as regras de negócio, gerencia o fluxo de dados e garante a comunicação entre o aplicativo do usuário e o banco de dados.'
      },
    ],
    participacao: [
      {
        titulo: ' CODIFICAÇÃO PARA BACK-END',
        reflexao: 'Durante as aulas práticas de codificação back-end, mantive uma participação ativa, testando a criação de servidores locais e escrevendo rotas simples para entender o ciclo de requisição e resposta.'
      },
      
    ],
    projetos: [
      {
        titulo: '1º Bimestre',
        imagem: 'imagem-1-CODIFICAÇÃO_PARA_BACK-END.jpg',
      },
      
    ],
    reflexaoCritica: {
      aprendizado:'O estudo da codificação back-end ampliou minha visão sobre o desenvolvimento de software, mostrando que aplicações robustas exigem lógica organizada no servidor para processar e proteger dados de forma eficiente.'},
    vida: {
      influencia: 'As experiências nesse itinerário foram fundamentais para o meu crescimento pessoal e no mundo do trabalho. A superação de desafios fortaleceu minha resiliência, paciência e capacidade de resolver problemas, preparando-me para lidar com diferentes situações.'
    }
    }
  },
  SESI: {
    'matematica': {
      instituicao: 'SESI',
      materia: 'Matemática',
      tituloPrincipal: 'PORTFÓLIO DIGITAL SESI — MATEMÁTICA',
      subtituloCurso: 'Ensino Médio — Área do Conhecimento: Matemática',
      anoLetivo: 'Ano letivo de 2026',
    identificacao: {
      nome: 'Jorge Henrique Leite dos Santos',
      serie: '3º ano do Ensino Médio',
      turma: '3º ano D',
      itinerario: 'Técnico em Informática para Internet'
    },
    
    fundamentos: [
      {
        titulo: '1º Bimestre — principais técnicas de contagem e o estudo de fatorial.',
        conceitos: 'No primeiro bimestre, os fundamentos teóricos abordaram as principais técnicas de contagem e o estudo de fatorial. Durante esse período, consegui absorver e aprender bastante sobre os conteúdos apresentados, compreendendo os conceitos sem maiores dificuldades. '
      },
      {
        titulo: '2º Bimestre — estatística e medidas de posição.',
        conceitos:  'No segundo bimestre, tivemos dois assuntos principais trabalhados estatística e medidas de posição. No primeiro assunto, consegui compreender muito bem os conteúdos, já no segundo, tive uma certa dificuldade que acabou me rendendo desempenho baixo em prova. No entanto, para a recuperação, consegui estudar desde o começo e passei sem dificuldades. '
      },
      {
        titulo: '3º Bimestre —  fluxograma e estudo de retas',
        conceitos: 'No terceiro bimestre, os assuntos aprendidos foram fluxograma e estudo de retas. Consegui aprender bastante coisa sobre ambos os temas sem ter maiores dificuldades. '
      },
      {
        titulo: '4º Bimestre — geometria espacial, velocidade média, fração, matriz e unidades de medida',
        conceitos: 'Este foi o bimestre com mais assuntos e, com isso, vieram também mais dificuldades. Aprendemos geometria espacial, velocidade média, fração, matriz e unidades de medida. Tive alguns obstáculos para absorver todo o conteúdo, mas estou me dedicando e trabalhando para melhorar nesses assuntos até o final do bimestre e conseguir ser aprovado. '
      },
    ],
    participacao: [
      {
        titulo: '1º Bimestre',
        atividades:'No primeiro bimestre, as aulas ficaram mais faceis pelo método do professor, que explicava muito bem o conteúdo e sempre disponibilizava listas de questões, o que ajudou bastante tanto a mim quanto a turma. Esses momentos de prática e resolução de exercícios foram essenciais para fixar o aprendizado, alem de servirem como uma base fundamental para o meu planejamento de estudos para o ENEM.  '
      },
      {
        titulo: '2º Bimestre',
        atividades: 'No segundo bimestre, o professor passou um trabalho  sobre a história da Matemática. Essa proposta ajudou toda a turma a compreender a evolução e a origem  da materia, além de mostrar claramente como os conceitos matemáticos estão presentes em praticamente tudo ao nosso redor. Compreender essa disciplina me permitiu enxergar ela no meu dia a dia '
      },
      {
        titulo: '3º Bimestre',
        atividades: ' No terceiro bimestre, o professor passou diversos mapas mentais sobre fluxograma e estudo de retas, acompanhados de listas de questões que facilitaram bastante o entendimento dos temas durante as aulas. Essa metodologia me ajudou bastante, principalmente na parte de fluxograma, pois utilizamos muito esse conceito no nosso itinerário  de Informática. '
      },
      {
        titulo: '4º Bimestre',
        atividades: 'No quarto bimestre, como ainda estamos no começo, as atividades foram mais objetivas, mas o professor preparou listas de questões incluindo uma focada em modelos de provas do ENEM , o que tem ajudado bastante nos meus estudos e na fixação dos conteúdos para essa reta final. '
      }
    ],
    projetos: [
      {
        titulo: '1º Bimestre',
        descricao: 'Atividade Prática: Atividade de revisão feita no Teams, Data de Realização: 10 de março de 2026 ',
        imagem: 'matematica-1-bimestre.jpg',
      },
      {
        titulo: '2º Bimestre',
        descricao: 'Atividade Prática: pagina 43, 44 do Módulo 2 Capítulo 2, Data de Realização: 04 de abril de 2026',
        imagem: 'matematica-2-bimestre.jpg',
      },
      {
        titulo: '3º Bimestre',
        descricao: 'Atividade Prática: Mapa mental sobre fluxograma e algoritmos, Data de Realização: 14 de julho de 2026 ',
        imagem: 'matematica-3-bimestre.jpg',
      },
      {
        titulo: '4º Bimestre',
        descricao: 'Atividade Prática: Atividade de revisão feita no Teams, Data de Realização: 20 de outubro de 2026 ',
        imagem: 'matematica-4-bimestre.jpg',
      }
    ],
    reflexaoCritica: {
      aprendizado: 'Olhando para trás em minha trajetória escolar, o momento mais desafiador foi lidar com conteúdos mais complexos  como a parte de estatística no segundo bimestre onde tive dificuldades que resultaram em notas baixas  e o acúmulo de matérias no quarto bimestre, que envolveu geometria espacial, velocidade média, frações e unidades de medida. Superar essas barreiras não foi fácil, mas essas experiências fortaleceram muito a minha  paciência e a capacidade de resolver problemasa, comecei a estudar desde o início para a recuperação e a me dedicar para alcançar meus objetivos, especialmente tendo em mente o foco no ENEM e na prova da PM.'
    },
    vida: {
      influencia: 'As experiências na escola foram fundamentais para o meu crescimento pessoal e social. A superação de desafios acadêmicos fortaleceu minha resiliência, paciência e capacidade de resolver problemas, preparando-me para lidar com diferentes pessoas e situações. O ambiente escolar moldou minha forma de pensar e agir, mostrando que a dedicação e o foco são essenciais para alcançar metas futuras'
    },
    },
    'linguagens': {
      instituicao: 'SESI',
      materia: 'Linguagens',
      tituloPrincipal: 'PORTFÓLIO DIGITAL SESI — LINGUAGENS',
      subtituloCurso: 'Ensino Médio — Área do Conhecimento: Linguagens',
      anoLetivo: 'Ano letivo de 2026',
    identificacao: {
      nome: 'Jorge Henrique Leite dos Santos',
      serie: '3º ano do Ensino Médio',
      turma: '3º ano D',
      itinerario: 'Técnico em Informática para Internet'
    },
    fundamentos: [
      {
        titulo: '1º Bimestre — leitura e interpretação textual, a literatura de Manoel de Barros, concordância nominal, técnicas de redação',
        conceitos: 'Neste primeiro bimestre, analisámos tópicos essenciais como leitura e interpretação textual, a literatura de Manoel de Barros, concordância nominal, técnicas de redação, além do estudo de géneros de opinião em língua inglesa (Publisher, Opinion Article, Review, Charge) e o tema Marginal Voices no Livro 9. O que mais chamou a minha atenção foi o estudo da poesia de Manoel de Barros e a análise crítica dos géneros de opinião. Durante as aulas, a realização de atividades práticas de produção textual e a discussão de exemplos apresentados pelo professor ajudaram a compreender como a escolha das palavras e a sintaxe influenciam a construção do sentido.  '
      },
      {
        titulo: '2º Bimestre — Interpretação de texto e análise gramatical aplicada a diferentes géneros textuais',
        conceitos:  ' este segundo bimestre, aprofundámos os conteúdos de Linguagens através do estudo completo do Caderno 09 e dos capítulos 1 e 2 do Caderno 10. O que mais sobressaiu foi a continuidade do trabalho com interpretação de texto e análise gramatical aplicada a diferentes géneros textuais. A resolução de exercícios em sala e os debates sobre as estratégias de leitura propostas nos cadernos permitiram esclarecer dúvidas e aperfeiçoar a capacidade de interpretação. A partir dessas vivências, assimilei o conceito de análise e interpretação textual crítica, que aplico diariamente na leitura de notícias, artigos e na resolução de questões em exames oficiais '
      },
      {
        titulo: '3º Bimestre —  leitura e interpretação textual, no uso correto dos porquês, nas figuras de linguagem ',
        conceitos: ' Neste terceiro bimestre, trabalhámos todos os capítulos do Livro 11, focando na leitura e interpretação textual, no uso correto dos porquês, nas figuras de linguagem e no desenvolvimento de redações. O que mais chamou a minha atenção foi o estudo das figuras de linguagem e das regras do uso dos porquês, essenciais para a expressividade e precisão da linguagem escrita. '
      },
      {
        titulo: '4º Bimestre — reflexões sobre o "Eu", o conceito de alteridade nas relações entre "O Outro" e o "Eu",',
        conceitos: ' Neste período, analisámos os conteúdos focados em Linguagens que abordaram as reflexões sobre o "Eu", o conceito de alteridade nas relações entre "O Outro" e o "Eu", e a ligação entre o indivíduo, a sustentabilidade, o consumo e as relações sustentáveis com a natureza, sendo que o que mais chamou a minha atenção foi compreender a alteridade e como a comunicação empatica é essencial para a convivência social.  '
      },
    ],
    participacao: [
      {
        titulo: '1º Bimestre',
        atividades:' Nesta etapa, as atividades e trabalhos realizados envolveram a produção de textos argumentativos, a análise crítica de géneros de opinião em língua inglesa (Publisher, Opinion Article, Review, Charge), além do estudo da literatura de Manoel de Barros e das vozes marginais (Marginal Voices).  '
      },
      {
        titulo: '2º Bimestre',
        atividades: 'Nesta etapa, as atividades e trabalhos realizados envolveram a resolução abrangente das propostas do Caderno 09 e dos capítulos 1 e 2 do Caderno 10, com foco no fortalecimento da interpretação textual e aplicação gramatical. Como evidências visuais e materiais produzidos, destacaram-se as atividades resolvidas nos cadernos, listas de exercícios de compreensão leitora e esquemas de estudo elaborados em sala.   '
      },
      {
        titulo: '3º Bimestre',
        atividades: 'Nesta etapa, as atividades e trabalhos realizados envolveram o estudo aprofundado de todos os capítulos do Livro 11, contemplando o treino intensivo de redação, a análise de figuras de linguagem e a aplicação correta do uso dos porquês. Como evidências visuais e materiais produzidos, destacaram-se os textos dissertativos-argumentativos elaborados, as sínteses gramaticais e os registos visuais sobre os recursos expressivos da língua. '
      },
      {
        titulo: '4º Bimestre',
        atividades: 'Nesta etapa, as atividades e trabalhos realizados envolveram a realização de trabalhos reflexivos e práticos baseados nos módulos de Linguagens que abordaram as reflexões sobre o "Eu", o conceito de alteridade nas relações entre "O Outro" e o "Eu", além da sustentabilidade, do consumo e das relações sustentáveis com a natureza. Como evidências visuais e materiais produzidos, destacaram-se os relatórios reflexivos, as produções textuais temáticas e os materiais voltados para a conscientização socioambiental e identidade. '
      }
    ],
    projetos: [
      {
        titulo: '1º Bimestre ',
        descricao: 'ATIVIDADE DE REVISÃO — DATA: 12/02/2026 ',
        imagem: 'linguagens-1-bimestre.jpg',
      },
      {
        titulo: '2º Bimestre ',
        descricao: 'ATIVIDADE DE REVISÃO — DATA: 08/03/2026 ',
        imagem: 'linguagens-2-bimestre.jpg',
      },
      {
        titulo: '3º Bimestre',
        descricao: 'ATIVIDADE DO MÓDULO — DATA: 07/05/2026  ',
        imagem: 'linguagens-3-bimestre.jpg',
      },
      {
        titulo: '4º Bimestre',
        descricao: 'ATIVIDADE DE REVISÃO — DATA: 06/07/2026 ',
        imagem: 'linguagens-4-bimestre.jpg',
      }
    ],
    reflexaoCritica: {
      aprendizado: 'Olhando para trás em minha trajetória escolar, o momento mais desafiador foi lidar com conteúdos mais complexos de Linguagens, como a aplicação de concordância nominal e a análise crítica de gêneros de opinião em inglês no primeiro e segundo bimestres, além do acúmulo de matérias no terceiro e quarto bimestres, que envolveu figuras de linguagem, o uso correto dos porquês e as reflexões sobre alteridade e sustentabilidade. Superar essas barreiras não foi fácil, mas essas experiências fortaleceram muito a minha paciência e a capacidade de interpretar textos e resolver problemas com mais autonomia.  '
    },
    vida: {
      influencia: 'As experiências na escola e o estudo da disciplina de Linguagens foram fundamentais para o meu crescimento pessoal e social. A superação de desafios acadêmicos — como o domínio das figuras de linguagem, as regras de concordância, o uso dos porquês e o aprofundamento em temas como alteridade, subjetividade e sustentabilidade — fortaleceu minha resiliência, paciência e capacidade de expressar ideias com clareza, preparando-me para lidar com diferentes pessoas e situações. O ambiente escolar e a prática'
    },
    },
    'naturezas': {
      instituicao: 'SESI',
      materia: 'Naturezas',
      tituloPrincipal: 'PORTFÓLIO DIGITAL SESI — NATUREZAS',
      subtituloCurso: 'Ensino Médio — Área do Conhecimento: Naturezas',
      anoLetivo: 'Ano letivo de 2026',
    identificacao: {
     nome: 'Jorge Henrique Leite dos Santos',
      serie: '3º ano do Ensino Médio',
      turma: '3º ano D',
      itinerario: 'Técnico em Informática para Internet'
    },
    fundamentos: [
      {
        titulo: '1º Bimestre — relação entre o DNA e a radioatividade, os fundamentos da genética e o cálculo de hereditariedade e probabilidade',
        conceitos: 'Neste primeiro bimestre, estudamos no Caderno 09 a relação entre o DNA e a radioatividade, os fundamentos da genética e o cálculo de hereditariedade e probabilidade, além de iniciarmos no Caderno 10 o estudo sobre a natureza elétrica da matéria e eletrostática. O que mais chamou minha atenção foi compreender as leis da genética associadas às probabilidades e o impacto da radioatividade no DNA. Durante as aulas, as resoluções de problemas práticos e os esquemas explicativos ajudaram a fixar como os traços hereditários são transmitidos. '
      },
      {
        titulo: '2º Bimestre —  fenômenos físicos e biológicos.',
        conceitos:  'Neste segundo bimestre, aprofundamos os conteúdos do Módulo 09 (capítulos 01 a 04) e do Módulo 10 (capítulos 01 e 02), dando continuidade às análises de fenômenos físicos e biológicos. O que mais sobressaiu foi a transição do estudo da estrutura da matéria para os fenômenos elétricos e energéticos presentes no cotidiano. A participação nas discussões de sala e a resolução das listas de exercícios permitiram conectar os conceitos teóricos da física e da biologia a situações práticas. '
      },
      {
        titulo: '3º Bimestre —  campo magnético e corrente elétrica, energia para um mundo em constante transformação, combustíveis fósseis no sistema produtivo e a vida gerando energia. ',
        conceitos: 'Neste terceiro bimestre, trabalhamos os capítulos do Módulo 11, abordando campo magnético e corrente elétrica, energia para um mundo em constante transformação, combustíveis fósseis no sistema produtivo e a vida gerando energia. O ponto mais interessante foi analisar as matrizes energéticas e entender o impacto dos combustíveis fósseis no ecossistema e na economia global.   '
      },
      {
        titulo: '4º Bimestre — biotecnologia, mecânica quântica, produção e descarte de materiais',
        conceitos: ' Neste quarto bimestre, estudamos os tópicos de biotecnologia, mecânica quântica, produção e descarte de materiais, além de sustentabilidade e cidadania. O foco em biotecnologia e nas implicações ambientais do descarte inadequado de resíduos foi o que mais me marcou. As discussões sobre o papel da ciência no desenvolvimento sustentável permitiram refletir criticamente sobre o consumo consciente e os avanços tecnológicos.   '
      },
    ],
    participacao: [
      {
        titulo: '1º Bimestre',
        atividades:' Nesta etapa, as atividades e trabalhos realizados envolveram o estudo das bases da genética molecular (DNA e radioatividade), da hereditariedade e probabilidade, além dos princípios iniciais da eletrostática e da natureza elétrica da matéria no Caderno 09 e 10. Como evidências visuais e materiais produzidos, destacaram-se as resoluções de problemas genéticos em caderno, mapas conceituais sobre hereditariedade e listas de exercícios de eletrostática '
      },
      {
        titulo: '2º Bimestre',
        atividades: ' Nesta etapa, as atividades e trabalhos realizados envolveram o aprofundamento nos módulos 09 e 10, focando nas interações da matéria, transformações energéticas e fenômenos elétricos aplicados a problemas cotidianos. Como evidências visuais e materiais produzidos, destacaram-se os esquemas ilustrativos, anotações de estudo e relatórios de resolução de exercícios práticos.  '
      },
      {
        titulo: '3º Bimestre',
        atividades: 'Nesta etapa, as atividades e trabalhos realizados envolveram a análise detalhada de todos os capítulos do Módulo 11, abordando campo magnético, corrente elétrica, fontes de energia no sistema produtivo (combustíveis fósseis) e a geração de energia pelos seres vivos. Como evidências visuais & materiais produzidos, destacaram-se sínteses sobre matrizes energéticas, diagramas do eletromagnetismo e gráficos comparativos sobre o consumo de combustível e geração de energia.'
      },
      {
        titulo: '4º Bimestre',
        atividades: ' Nesta etapa, as atividades e trabalhos realizados envolveram estudos práticos e reflexivos sobre biotecnologia, mecânica quântica, produção e descarte de materiais, além do papel da sustentabilidade e cidadania na sociedade. Como evidências visuais e materiais produzidos, destacaram-se relatórios sobre o impacto ambiental dos resíduos, pesquisas sobre avanços da biotecnologia e esquemas conceituais sobre descarte consciente. '
      }
    ],
    projetos: [
      {
        titulo: '1º Bimestre',
        descricao: 'Atividade Prática: Pegada Hídrica dos Produtos do Cotidiano, Data de Realização: 30 de abril de 2026 ',
        imagem: 'naturezas-1-bimestre.jpg',
       
      },
      {
        titulo: '2º Bimestre',
        descricao: 'Atividade Prática: pagina 52, 53 do Módulo 2  Capítulo 1, Data de Realização: 26 de maio de 2026 ',
        imagem:'naturezas-2-bimestre.jpg',
      },
      {
        titulo: '3º Bimestre ',
        descricao: 'Atividade Prática: fazer uma simulação de uma empresa de carvao, Data de Realização: 16 de julho de 2026 ',
        imagem:'naturezas-3-bimestre.jpg',
      },
      {
        titulo: '4º Bimestre',
        descricao: 'Atividade Prática: Mapa conceitual sobre sistema produtivo, Data de Realização: 20 de outubro de 2026 ',
        imagem: 'naturezas-4-bimestre.jpg',
      }
    ],
    reflexaoCritica: {
      aprendizado: 'Olhando para trás em minha trajetória escolar, o momento mais desafiador foi lidar com conteúdos mais complexos de Linguagens, como a aplicação de concordância nominal e a análise crítica de gêneros de opinião em inglês no primeiro e segundo bimestres, além do acúmulo de matérias no terceiro e quarto bimestres, que envolveu figuras de linguagem, o uso correto dos porquês e as reflexões sobre alteridade e sustentabilidade'
    },
    vida: {
      influencia: 'As experiências na escola e o estudo das Ciências da Natureza foram fundamentais para o meu crescimento pessoal e social. A superação de desafios acadêmicos — como a compreensão do DNA, da genética e da radioatividade, o estudo dos fenômenos elétricos e magnéticos, e a análise da biotecnologia, das matrizes energéticas e do descarte consciente de materiais — fortaleceu minha resiliência, paciência e capacidade de resolver problemas de forma científica e racional, preparando-me para lidar com diferentes situações do cotidiano. '
    },
    },
    'humanas': {
      instituicao: 'SESI',
      materia: 'Humanas',
      tituloPrincipal: 'PORTFÓLIO DIGITAL SESI — HUMANAS',
      subtituloCurso: 'Ensino Médio — Área do Conhecimento: Humanas',
      anoLetivo: 'Ano letivo de 2026',
    identificacao: {
      nome: 'Jorge Henrique Leite dos Santos',
      serie: '3º ano do Ensino Médio',
      turma: '3º ano D',
      itinerario: 'Técnico em Informática para Internet'
    },
     fundamentos: [
      {
        titulo: '1º Bimestre — desafios frente ao mercado de trabalho, a inserção dos jovens no cenário profissional, a relação entre tecnologia, gênero e o mercado de trabalho, além de aspetos gerais da sociedade contemporânea.',
        conceitos: ' Neste primeiro bimestre, discutimos os desafios frente ao mercado de trabalho, a inserção dos jovens no cenário profissional, a relação entre tecnologia, gênero e o mercado de trabalho, além de aspetos gerais da sociedade contemporânea. O que mais chamou a minha atenção foi a reflexão sobre como as transformações tecnológicas e as questões de gênero moldam as oportunidades profissionais atuais. A análise e os debates baseados nos capítulos do Livro 9 permitiram compreender em profundidade os desafios da juventude no ingresso no mercado de trabalho, onde os exemplos práticos e as discussões mediadas pelo professor ajudaram a conectar a teoria sociológica com a realidade prática. A partir dessas experiências, compreendi o conceito de relações de trabalho e igualdade de oportunidades, o qual posso aplicar no meu quotidiano ao analisar criticamente as exigências do mercado e ao preparar o meu próprio percurso académico e profissional de forma mais consciente. '
      },
      {
        titulo: '2º Bimestre —  dinâmicas sociais e históricas',
        conceitos:  'Neste segundo bimestre, abordámos os conteúdos essenciais previstos no Módulo 09 (Capítulos 01, 02, 03 e 04) e no Módulo 10 (Capítulos 01 e 02) de Ciências Humanas, onde o que mais chamou a minha atenção foi o aprofundamento das dinâmicas sociais e históricas estudadas nestes módulos. A realização de debates em sala de aula e a resolução de atividades propostas com base nos capítulos estudados permitiram uma troca rica de perspetivas entre os colegas, o que ajudou a esclarecer dúvidas sobre as matérias. Através dessas vivências, compreendi o conceito de dinâmicas estruturais e sociais, o qual aplico no meu dia a dia para interpretar melhor os acontecimentos sociais e compreender o papel dos indivíduos e das instituições na sociedade.'
      },
      {
        titulo: '3º Bimestre —  conceitos de liberdade, igualdade e sustentabilidade, os direitos, a economia e a cultura em tempos de ditadura  ',
        conceitos: 'Neste terceiro bimestre, analisámos os conteúdos do Livro 11, que incluíram os conceitos de liberdade, igualdade e sustentabilidade, os direitos, a economia e a cultura em tempos de ditadura, o Brasil pós-ditadura civil-militar e a relação entre política, educação e direitos, sendo que o que mais chamou a minha atenção foi a compreensão da história política recente do país e a importância da redemocratização. Durante as aulas, uma discussão coletiva sobre o impacto da ditadura e o período pós-ditadura civil-militar ajudou a entender como os direitos civis foram conquistados e a importância da participação política, além de o debate sobre sustentabilidade e igualdade ter gerado ótimas reflexões. Com base nisso, compreendi o conceito de cidadania, direitos fundamentais e sustentabilidade, o qual posso aplicar no meu quotidiano através do exercício consciente da cidadania, do respeito pelos direitos humanos e da participação ativa em práticas sustentáveis na escola e na sociedade. '  
      },
      {
        titulo: '4º Bimestre — impactos do Estado e da política no quotidiano, na relação entre informação e poder',
        conceitos: 'Neste período, analisámos os conteúdos de Ciências Humanas focados nos impactos do Estado e da política no quotidiano, na relação entre informação e poder, na relação entre desigualdade social, meio ambiente e cultura, bem como nos desafios e expectativas da juventude, sendo que o que mais chamou a minha atenção foi compreender como o controle e a circulação da informação exercem poder e influenciam diretamente as nossas decisões diárias. Durante as aulas, os debates e análises sobre como as políticas públicas e as desigualdades sociais afetam a vida dos jovens ajudaram a conectar a teoria sociológica e política com a nossa realidade prática. A partir dessas discussões, compreendi o conceito de cidadania política e democratização da informação, o qual posso aplicar no meu quotidiano ao consumir notícias e conteúdos de forma crítica, analisando fontes e atuando de maneira consciente e responsável na sociedade. '
      },
    ],
    participacao: [
      {
        titulo: '1º Bimestre',
        atividades:' Nesta etapa, destaco que as aulas tornaram-se mais fáceis e dinâmicas graças ao método de resumo de capítulos adotado pelo professor durante as explicações, somado à realização das atividades práticas propostas nos módulos. A produção e o registro desses materiais permitiram consolidar o aprendizado diário, fazendo com que esses momentos servissem como uma base fundamental e estratégica para estruturar o meu planejamento de estudos voltado para o ENEM.  '
      },
      {
        titulo: '2º Bimestre',
        atividades: ' Neste segundo bimestre, como parte das atividades práticas e produções desenvolvidas, os professores passaram mais resumos sobre o conteúdo além de alguns mapas mentais, o que facilitou a fixação da matéria por meio de recursos visuais. Esses conteúdos e materiais organizados permitiram criar uma base importante para os meus estudos, servindo de suporte essencial e estratégico para a minha preparação com foco na prova da PM.   '
      },
      {
        titulo: '3º Bimestre',
        atividades: 'Neste terceiro bimestre, os projetos e trabalhos desenvolvidos envolveram pesquisas e análises práticas baseadas nos capítulos do Livro 11, cobrindo tópicos fundamentais como liberdade, igualdade, sustentabilidade, os direitos e a cultura em tempos de ditadura, o Brasil pós-ditadura civil-militar, além da relação entre política, educação e direitos, essas aulas me permitiram compreender de forma crítica a evolução histórica, política e social do país'
      },
      {
        titulo: '4º Bimestre',
        atividades: ' Neste quarto bimestre, os projetos e trabalhos desenvolvidos envolveram pesquisas e análises práticas focadas nos impactos do Estado e da política no quotidiano, na relação entre informação e poder, na relação entre desigualdade social, meio ambiente e cultura, bem como nos desafios e expectativas da juventude. Como evidências das produções realizadas, elaborei relatórios, sínteses e materiais de estudo que permitiram compreender de forma crítica e aplicada as dinâmicas sociais contemporâneas, fortalecendo a reflexão sobre o papel ativo e consciente dos jovens na sociedade.  '
      }
    ],
    projetos: [
      {
        titulo: '1º Bimestre',
        descricao: 'Resumo do Capítulo 1 — Data: 03/03/26  ',
        imagem: 'humanas-1-bimestre.jpg',
      },
      {
        titulo: '2º Bimestre',
        descricao: 'Resumo do Capítulo 2 — Data: 27/04/26 ',
        imagem: 'humanas-2-bimestre.jpg',
      },
      {
        titulo: '3º Bimestre ',
        descricao: 'Resumo do Capítulo 3 — Data: 24/03/26',
        imagem: 'humanas-3-bimestre.jpg',
      },
      {
        titulo: '4º Bimestre',
        descricao: 'ATIVIDADE DO MÓDULO 2 - CAPITULO 4— DATA: 14/04/2026',
        imagem: 'humanas-4-bimestre.jpg',
      }
    ],
    reflexaoCritica: {
      aprendizado: 'Olhando para trás em minha trajetória escolar, o momento mais desafiador foi lidar com conteúdos mais complexos de Ciências Humanas, como a análise das transformações no mercado de trabalho, tecnologia e gênero no primeiro bimestre, e a densa carga histórica e política sobre o período da ditadura, pós-ditadura e sustentabilidade no terceiro bimestre. Além disso, enfrentar temas profundos no quarto bimestre, como os impactos do Estado na política, a relação entre informação e poder, e a desigualdade social associada ao meio ambiente e à cultura, exigiu bastante reflexão. '
    },
    vida: {
      influencia: 'As experiências na escola e o estudo das Ciências Humanas foram fundamentais para o meu crescimento pessoal e social. A superação de desafios acadêmicos ao analisar temas como o mercado de trabalho, a igualdade de gênero, os direitos fundamentais e o papel da informação na sociedade fortaleceu minha resiliência, paciência e capacidade de resolver problemas de forma crítica, preparando-me para lidar com diferentes pessoas e situações do cotidiano.   '
    },

  
    }
  }
};
