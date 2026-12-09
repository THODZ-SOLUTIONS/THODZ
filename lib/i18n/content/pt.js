// Portuguese content overlay (European Portuguese). Lists mirror the order of
// lib/content.js and carry only the translatable fields; case studies are
// keyed by slug. Structural data (slugs, stacks, images, links) lives once,
// in lib/content.js.
//
// Retail vocabulary follows pt-PT: an order placed in a shop is an
// "encomenda", not a "pedido" — "pedido" is kept for project enquiries.

const pt = {
  services: [
    { title: 'Desenvolvimento web', description: 'Aplicações full-stack e sites institucionais construídos para escalar, de frontends em React a APIs sobre Postgres.' },
    { title: 'Aplicações móveis', description: 'Aplicações nativas iOS/Android e multiplataforma publicadas na loja, não apenas um ficheiro de Figma.' },
    { title: 'Software de desktop', description: 'Ferramentas de desktop multiplataforma para operações internas, engenharia e ambientes regulados.' },
    { title: 'DevOps', description: 'CI/CD, orquestração de contentores e infraestrutura como código, com implementações medidas em minutos.' },
    { title: 'Cibersegurança', description: 'Modelação de ameaças, endurecimento e arquitetura segura por omissão, para equipas que não podem dar-se ao luxo de uma falha.' },
    { title: 'Soluções de IA / ML', description: 'ML aplicado: recomendação, previsão e fluxos apoiados em LLM, colocados em produção.' },
    { title: 'Automação', description: 'Substitua o trabalho manual por processos robustos: sincronização de dados, relatórios, ferramentas internas.' },
    { title: 'Design UI/UX', description: 'Interfaces desenhadas para quem as vai usar todos os dias, não apenas para a demonstração.' },
    { title: 'Consultoria de projeto', description: 'Auditoria técnica, revisão de arquitetura e planeamento de roadmap para equipas de direção.' },
  ],

  process: [
    { title: 'Descobrir', description: 'Âmbito, restrições e métricas de sucesso: uma auditoria técnica curta, não uma apresentação comercial.' },
    { title: 'Desenhar', description: 'Desenho do sistema, registo de riscos e um plano de entrega que a sua equipa pode rever linha a linha.' },
    { title: 'Construir', description: 'Entrega iterativa em incrementos semanais, visíveis num ambiente de testes desde a primeira semana.' },
    { title: 'Lançar', description: 'Entrada em produção com plano de recuo, monitorização e um manual de operação que fica com a sua equipa.' },
    { title: 'Acompanhar', description: 'Disponibilidade permanente e contrato de manutenção, ou uma passagem limpa. A escolha é sua.' },
  ],

  values: [
    { title: 'Uma equipa que responde', description: 'Sem passagens entre desconhecidos. Os engenheiros que definem o seu projeto são os que o entregam.' },
    { title: 'Documentado por omissão', description: 'As decisões de arquitetura, os manuais de operação e os contratos de API ficam escritos, não na cabeça de alguém.' },
    { title: 'Construído para ser entregue', description: 'Cada trabalho termina com a sua equipa capaz de operar o sistema sem nós, quer nos mantenha em avença quer não.' },
  ],

  team: [
    {
      role: 'Fundador e responsável técnico',
      bio: 'O Hatem define e lidera cada trabalho da THODZ. Vem da criptografia e da segurança de sistemas, e trabalhou como responsável técnico em entregas de web, mobile e ML aplicado: as mesmas três áreas onde aterram a maioria dos projetos da THODZ.',
      credentials: [
        'Mestrado em criptografia e segurança da informação',
        'Responsável técnico em entregas de web, mobile e ML aplicado',
        'Trabalha em francês, inglês e árabe',
      ],
    },
  ],

  engagements: [
    {
      name: 'Projeto a preço fechado',
      placeholderPrice: 'A partir de 6.000 €',
      bestFor: 'Um sistema definido com âmbito conhecido: construir um produto, refazê-lo ou migrá-lo.',
      billing: 'Por marcos. Um adiantamento para começar e o restante distribuído pelos marcos de entrega acordados.',
      includes: [
        'Auditoria inicial e âmbito por escrito',
        'Documento de arquitetura e registo de riscos',
        'Incrementos semanais num ambiente de testes',
        'Manual de operação e passagem na entrega',
        '30 dias de cobertura de erros após o lançamento',
      ],
    },
    {
      name: 'Avença mensal',
      placeholderPrice: 'A partir de 2.500 € / mês',
      bestFor: 'Trabalho de produto contínuo em que o âmbito se move: um roadmap em vez de uma única entrega.',
      billing: 'Um valor mensal fixo por uma capacidade acordada. Cancelável com 30 dias de aviso.',
      includes: [
        'Capacidade de engenharia acordada todos os meses',
        'Planeamento e priorização do roadmap',
        'Entrega contínua para os seus ambientes',
        'Canal direto com os engenheiros que estão a construir',
        'Resumo escrito do progresso todos os meses',
      ],
    },
    {
      name: 'Suporte e operação',
      placeholderPrice: 'A partir de 600 € / mês',
      bestFor: 'Um sistema já em produção, seu ou nosso, mantido atualizado, monitorizado e vivo.',
      billing: 'Um valor mensal fixo consoante o nível de resposta. Sem período mínimo para além dos primeiros três meses.',
      includes: [
        'Monitorização, alertas e atualização de dependências',
        'Janela de resposta acordada para incidentes',
        'Pequenas alterações e correções dentro de um plafond mensal',
        'Revisão trimestral de segurança e dependências',
        'Via de escalada para a equipa que construiu',
      ],
    },
    {
      name: 'Consultoria e auditoria',
      placeholderPrice: 'A partir de 1.200 €',
      bestFor: 'Precisa de uma decisão, não de uma construção: revisão de arquitetura, auditoria técnica, uma segunda opinião.',
      billing: 'Preço fechado para um trabalho definido, ou valor diário para acompanhamento contínuo.',
      includes: [
        'Revisão do código e da arquitetura',
        'Avaliação de segurança e infraestrutura',
        'Conclusões por escrito com correções priorizadas',
        'Sessão de apresentação à sua equipa ou administração',
      ],
    },
  ],

  faq: [
    {
      q: 'De quem é o código que escrevem?',
      a: 'É seu. Com o pagamento final, todo o código-fonte, os desenhos e a documentação produzidos para o seu projeto passam inteiramente para si, incluindo o histórico do repositório. Não ficamos com qualquer licença sobre o seu produto e não reutilizamos o seu código no sistema de outro cliente. Quando um projeto usa componentes de código aberto, as licenças desses componentes continuam a aplicar-se, e listamos todas na documentação de passagem.',
    },
    {
      q: 'Como funciona a faturação?',
      a: 'Os projetos a preço fechado são faturados contra marcos de entrega: um adiantamento para começar e depois o restante à medida que cada marco é aceite. As avenças e os planos de suporte são faturados mensalmente e antecipadamente. As faturas são pagas em EUR, USD ou DZD por transferência bancária. Cada fatura indica exatamente o que cobre.',
    },
    {
      q: 'O que cobre o contrato?',
      a: 'Um acordo escrito antes de qualquer trabalho começar, a cobrir âmbito, marcos, condições de pagamento, transferência de propriedade intelectual, confidencialidade e como qualquer uma das partes pode terminar o trabalho. Os pedidos de alteração são orçamentados e acordados por escrito antes de serem construídos, por isso o âmbito nunca cresce em silêncio dentro da sua fatura.',
    },
    {
      q: 'Assinam um acordo de confidencialidade?',
      a: 'Sim, e assinamos o seu em vez de insistir no nosso. Assinale a caixa de confidencialidade no formulário de contacto e tratamos disso antes de nos enviar fosse o que fosse de sensível. Todos os trabalhos estão cobertos por confidencialidade mútua, quer haja ou não um acordo em separado assinado.',
    },
    {
      q: 'O que acontece depois do lançamento?',
      a: 'Cada projeto é entregue com um manual de operação, um documento de arquitetura e uma sessão de passagem, para que a sua equipa possa operar o sistema sem nós. Os projetos a preço fechado incluem 30 dias de cobertura de erros após o lançamento. A partir daí pode passar para um plano de suporte, ou levar tudo para dentro de casa: ambos são finais normais, e não retemos a sua infraestrutura para o reter a si.',
    },
    {
      q: 'Com que rapidez respondem?',
      a: 'Em um dia útil a contar da sua primeira mensagem, da parte de um engenheiro e não de uma equipa comercial. A partir daí, a primeira conversa para definir o trabalho acontece normalmente na mesma semana.',
    },
    {
      q: 'Onde estão sediados e que fusos horários cobrem?',
      a: 'Estamos sediados em Argel, na Argélia (UTC+1) e trabalhamos remotamente com clientes na Europa, no Médio Oriente e na América do Norte. O nosso horário cobre todo o dia útil europeu e boa parte da manhã da costa leste dos Estados Unidos.',
    },
    {
      q: 'Em que idiomas trabalham?',
      a: 'Francês, inglês e árabe. Isso abrange reuniões, documentação escrita e o próprio produto: construímos interfaces multilingues, incluindo disposições da direita para a esquerda em árabe, como parte normal da entrega e não como um acrescento.',
    },
  ],

  disciplines: ['Web', 'Mobile', 'Desktop', 'DevOps', 'Cibersegurança', 'IA / ML', 'Automação', 'UI/UX', 'Consultoria'],

  problems: [
    {
      title: 'Quero vender ou aceitar marcações online',
      build: 'Uma loja online ou plataforma de marcações com pagamento online e à cobrança, cálculo de portes e uma área de gestão que a sua equipa usa sozinha.',
      gets: ['Catálogo, carrinho e pagamento', 'Gestão de encomendas, stock e preços', 'Alojamento, cópias de segurança e monitorização'],
      first: 'Uma conversa de 30 min e, na primeira semana, um âmbito por escrito.',
      refLabel: 'SADJIA CERAM: catálogo e simulador de preço em tempo real',
    },
    {
      title: 'As nossas operações ainda vivem em folhas de cálculo e telefonemas',
      build: 'Uma única ferramenta interna para o que hoje controla à mão (encomendas, expedições, faturas, pessoal), com os relatórios incluídos.',
      gets: ['Aplicação de desktop ou web, como preferir', 'Faturação e relatórios num só sítio', 'Perfis para cada pessoa ver a sua parte'],
      first: 'Sentamo-nos a ver como a sua equipa trabalha hoje e mapeamos isso.',
      refLabel: 'Painel de distribuição: desktop e web, uma só base de código',
    },
    {
      title: 'Temos uma ideia de aplicação e é preciso lançá-la',
      build: 'O seu produto levado da ideia à App Store e ao Google Play: iOS, Android e web a partir de uma só base de código.',
      gets: ['Desenho navegável antes do código', 'Versões semanais que pode instalar', 'Publicação nas lojas tratada'],
      first: 'Uma sessão de definição para cortar a versão um ao que interessa.',
      refLabel: 'Little Hafiz: aplicação Flutter que funciona offline',
    },
    {
      title: 'O nosso sistema atual é lento, frágil ou inseguro',
      build: 'Uma auditoria e depois uma decisão por escrito: corrigir o que tem ou reconstruí-lo, seguida de endurecimento, CI/CD e monitorização.',
      gets: ['Auditoria de segurança e desempenho', 'Lista de correções priorizada e com custos', 'Implementações automáticas e alertas'],
      first: 'Acesso de leitura e um relatório de auditoria curto.',
      refLabel: null,
    },
    {
      title: 'Queremos usar IA onde realmente ajude',
      build: 'IA integrada num fluxo de trabalho real, com um passo de aprovação humana: redigir, classificar, prever ou recomendar.',
      gets: ['Um fluxo, medido antes e depois', 'Revisão humana onde importa', 'Os seus dados continuam sob o seu controlo'],
      first: 'Escolhemos um fluxo e definimos o que significa «melhor».',
      refLabel: 'Plataforma de doença crónica: a IA redige, os médicos aprovam',
    },
    {
      title: 'Precisamos de uma segunda opinião técnica',
      build: 'Uma revisão independente de uma arquitetura, de uma proposta de fornecedor ou de uma base de código, por escrito e em linguagem clara.',
      gets: ['Revisão de arquitetura e de código', 'Riscos ordenados por impacto', 'Um roadmap que a sua equipa consegue seguir'],
      first: 'Partilhe o que tem; confirmamos âmbito e preço.',
      refLabel: null,
    },
  ],

  timeline: [
    { title: 'Fala com um engenheiro, não com um comercial.', text: 'Quem lê a sua mensagem é quem percebe da tecnologia. É essa pessoa que lhe liga para perceber o seu negócio e o que precisa.' },
    { title: 'Um plano claro por escrito.', text: 'Estudamos o seu projeto e pomos tudo por escrito: o que vamos construir, o que pode correr mal e como vamos medir o sucesso. Sem promessas vagas.' },
    { title: 'Um preço fechado.', text: 'Recebe o plano completo e um preço fechado. Nada começa até o aprovar.' },
    { title: 'Experimente enquanto construímos.', text: 'Cedo no processo tem uma versão privada do seu produto que pode abrir e usar. É atualizada com regularidade, por isso dá a sua opinião enquanto as alterações ainda são fáceis e baratas.' },
    { title: 'Entrar no ar em segurança.', text: 'Lançamos para os seus clientes e ficamos atentos. Se alguma coisa correr mal, voltamos à versão anterior em minutos, antes mesmo de os seus clientes darem por isso. Recebe também um guia simples para o operar.' },
    { title: 'Correção de erros incluída, depois decide.', text: 'Qualquer erro depois do lançamento é corrigido como parte do projeto, dentro do período de suporte incluído. Depois disso, mantenha-nos para o suporte, ou assuma tudo, com tudo entregue.' },
  ],

  openSource: [
    {
      tagline: 'O seu cliente paga uma vez. Nunca duas.',
      description: 'Um cliente toca em «Pagar» mesmo quando a ligação cai. O pagamento passou? A maioria das aplicações adivinha, e adivinhar significa cobranças em duplicado, telefonemas irritados e devoluções. A nossa confirma com o seu sistema e obtém a resposta verdadeira, sempre. O seu dinheiro e a sua reputação ficam protegidos, mesmo com a pior rede.',
    },
    {
      tagline: 'Dados atuais, sem a espera.',
      description: 'Os preços mudam, o stock esgota, as encomendas são atualizadas. A maioria das aplicações ou mostra informação desatualizada ou recarrega tantas vezes que gasta a bateria e fica lenta. A nossa atualiza tudo no momento certo, numa única atualização limpa. Os seus clientes veem sempre a realidade, e a aplicação continua rápida.',
    },
    {
      tagline: 'As suas mensagens chegam mesmo.',
      description: 'Gasta dinheiro a trazer clientes de volta com promoções, lembretes e avisos de encomenda. Mas nos Android e iPhone mais recentes, muitas aplicações perdem em silêncio a autorização para notificar, e essas mensagens nunca chegam. A nossa trata cada caso corretamente, por isso cada mensagem que paga para enviar chega a uma pessoa real.',
    },
    { tagline: 'Ninguém escreve duas vezes.', description: 'Um cliente preenche um formulário longo, atende uma chamada e o telemóvel fecha a app. Tudo o que escreveu desaparece, e muitas vezes o cliente também. O nosso guarda o rascunho enquanto escreve e repõe-no quando volta: o formulário espera exatamente como ficou.' },
    { tagline: 'A sua app lembra-se de onde estavam.', description: 'Um cliente desce muito no seu catálogo, abre um produto, volta atrás… e está outra vez no topo. O nosso lembra-se da posição de deslocação, dos separadores, das páginas e das secções abertas, mesmo depois de reiniciar a app, para que cada pessoa continue onde parou em vez de desistir.' },
    { tagline: 'O que importa chega ao ecrã.', description: 'Quando o servidor diz que uma encomenda foi enviada ou um pagamento falhou, o cliente deve vê-lo de imediato, esteja onde estiver na app. O nosso transforma essas mensagens em avisos claros automaticamente e guarda-as enquanto o telemóvel está offline, para que nada de importante escape.' },
    { tagline: 'As datas pelas quais os seus clientes vivem.', description: 'Promoções do Ramadão, entregas do Eid, marcações à volta das orações e das festas: muitos dos seus clientes planeiam pelo calendário hegírico. O nosso converte entre datas hegíricas e gregorianas e escreve-as em árabe ou inglês, com precisão e sem pesar na sua app.' },
    { tagline: 'Rápida mesmo ao fim de uma hora.', description: 'Algumas apps ficam mais lentas quanto mais tempo estão abertas, até bloquearem ou fecharem. A causa é quase sempre uma fuga de memória que ninguém viu. O nosso encontra essas fugas durante o desenvolvimento, para serem corrigidas antes de um cliente as sentir. Desliga-se sozinho na versão publicada.' },
    { tagline: 'Botões que parecem vivos.', description: 'Cada toque responde com uma mola suave e o movimento mais recente do Material 3 Expressive, adicionado numa linha e sem pesar na app. É o tipo de detalhe que ninguém nomeia, mas que faz uma app parecer premium e não barata.' },
    { tagline: 'Sem surpresas no dia do lançamento.', description: 'Uma única definição errada de Android ou iOS pode bloquear uma publicação ou chumbar a revisão da loja no último minuto. O nosso verifica a configuração do projeto e aponta cada problema cedo: a data de lançamento é decidida por si, não por uma versão rejeitada.' },
    { tagline: 'Feito para ser entregue.', description: 'Uma ferramenta de linha de comandos que cria cada nova funcionalidade com a mesma estrutura limpa e em camadas. A sua app mantém-se organizada à medida que cresce, e qualquer programador que contrate depois orienta-se desde o primeiro dia, em vez de lhe cobrar para desembaraçar.' },
  ],

  caseStudies: {
    'dentidz-dental-booking': {
      tag: 'Saúde · SaaS',
      title: 'DentiDZ: marcações dentárias para clínicas na Argélia',
      metaTitle: 'DentiDZ: consultas dentárias na Argélia',
      metaDescription: 'Plataforma multiclínica de consultas dentárias na Argélia: app Flutter para pacientes, painel em árabe e sinal que reduz as faltas.',
      summary: 'Uma plataforma multiclínica de marcação de consultas dentárias para a Argélia: os pacientes marcam numa app Flutter, as clínicas gerem o dia num painel em árabe e um sinal de reserva faz com que a consulta valha a pena ser cumprida.',
      metric: '5 perfis · 3 apps · 1 backend',
      before: 'Os pacientes marcavam por telefone, e uma falta custava à clínica o horário inteiro.',
      after: 'Os pacientes marcam e pagam um sinal na app; a clínica vê cada horário e cada pagamento num só painel.',
      challenge: 'As clínicas dentárias na Argélia perdem horas todas as semanas com consultas a que ninguém comparece. Marca-se por telefone, o paciente não arrisca nada e a clínica só descobre que o horário está vazio quando a cadeira está. Uma ferramenta de marcações sozinha não resolve isto, e uma para uma única clínica não escala: a plataforma tinha de alojar muitas clínicas independentes, separar rigorosamente os seus pacientes e o seu dinheiro e, ainda assim, deixar um paciente procurar em todas por wilaya, serviço e disponibilidade.',
      approach: 'Construímos um único backend FastAPI sobre PostgreSQL com três clientes: uma app Flutter para pacientes, um painel Next.js para a equipa da clínica e uma consola de Super Admin para a plataforma. Cada pedido transporta a sua clínica, e o controlo de acesso por perfis separa proprietário, dentista, secretariado, paciente e administrador, pelo que o isolamento é imposto no servidor e não confiado à interface. Os horários ficam bloqueados contra marcação dupla e cada consulta segue um ciclo de vida explícito: pagamento pendente, confirmada, concluída, cancelada, falta, reembolsada ou expirada. Uma camada de pagamentos recebe o sinal, com o BaridiMob confirmado manualmente até o pagamento com cartão estar ligado. As clínicas pagam uma subscrição que a plataforma faz cumprir. Toda a interface está em árabe, da direita para a esquerda.',
      result: 'A plataforma está pronta para demonstração e preparada para produção: os testes do backend passam, as migrações e os dados iniciais correm no Supabase e um teste de fumo valida a configuração de produção antes de qualquer lançamento. O sinal, o ciclo de vida das consultas e as subscrições passaram pelo controlo de qualidade de ponta a ponta. Falta o que depende de contratos externos e não de código: pagamentos reais CIB e Edahabia, lembretes por SMS e WhatsApp, mapas reais e a publicação nas lojas.',
      outcomes: [
        'Várias clínicas, isoladas no servidor por pertença',
        'Cinco perfis: Super Admin, proprietário, dentista, secretariado e paciente',
        'Pesquisa por wilaya, dentista, serviço e disponibilidade',
        'Marcação dupla bloqueada e ciclo de vida com sete estados',
        'Sinal através de uma camada de pagamentos, BaridiMob confirmado manualmente',
        'Planos SaaS e subscrição aplicada por clínica',
        'Autenticação JWT com rotação dos tokens de atualização',
        'Painel web e app móvel em árabe, da direita para a esquerda',
      ],
      images: [
        { alt: 'Painel da clínica DentiDZ em árabe com as consultas de hoje, marcações confirmadas, receita e taxa de faltas', caption: 'O painel da clínica: consultas de hoje, receita e faltas' },
        { alt: 'Três ecrãs da app de pacientes DentiDZ: pesquisa por wilaya e serviço, dentistas próximos e escolha do horário', caption: 'A app do paciente: pesquisar, escolher dentista, escolher horário' },
        { alt: 'Perfil de um dentista, pagamento do sinal por CIB, Edahabia, BaridiMob ou na clínica, e próximas consultas do paciente', caption: 'Perfil, sinal e as consultas do paciente' },
        { alt: 'Gestão de consultas DentiDZ com estado do pagamento, aceitar e recusar, e presença de cada marcação', caption: 'Consultas: aceitar ou recusar, e registar a presença' },
        { alt: 'Painel de Super Admin DentiDZ com receita da plataforma, clínicas, marcações e planos', caption: 'Super Admin: clínicas, planos e receita da plataforma' },
      ],
    },
    'education-centre-management': {
      tag: 'Educação · Web',
      title: 'Uma plataforma para centros de explicações e formação',
      metaTitle: 'Plataforma para centros de formação',
      metaDescription: 'Plataforma para centros de explicações e formação: cursos, professores, avisos e site público, geridos a partir de um só painel em árabe.',
      summary: 'Uma plataforma de gestão para centros de explicações e formação: um site público com cursos e notícias, um painel para cursos, professores e conteúdos, e um portal onde cada professor mantém o seu perfil.',
      metric: 'Site público + painel + portal docente',
      before: 'Cursos, professores e avisos viviam em folhas de cálculo, grupos de WhatsApp e papel.',
      after: 'Um só painel publica cursos e notícias, e o site público acompanha.',
      challenge: 'Um centro de explicações ou formação vive de informação que muda todas as semanas: que cursos abrem, quanto custam, quem os dá, quantas vagas restam e que aviso os alunos não podem perder. A maioria espalha isto por folhas de cálculo, grupos de WhatsApp e uma página de Facebook nunca totalmente atualizada, e os pais telefonam a perguntar o que o site já devia dizer. O centro precisava de um site público sempre certo por ser alimentado pelos mesmos dados com que a equipa trabalha, e de um painel simples o bastante para publicar um curso sem programador.',
      approach: 'Construímos uma aplicação React e TypeScript sobre Vite, com Tailwind e shadcn/ui na interface e Supabase para a base de dados e o armazenamento de ficheiros. O lado público lista os cursos com preço, horário, sala, professor e estado, publica avisos com quatro níveis de prioridade e público-alvo, e inclui um blogue para os artigos do centro. O painel cria, edita e retira cursos, professores, avisos e artigos, e resume inscrições, receita e ocupação num relance. Os professores têm o seu próprio portal para manter o perfil e publicar para os alunos. A interface é primeiro em árabe, com inglês e tema escuro, e cada tabela está protegida pela segurança ao nível das linhas do Supabase.',
      result: 'O centro publica a partir de um só lugar e o site reflete-o no momento em que é guardado: um curso novo, um preço alterado ou um aviso urgente chega às famílias sem que ninguém edite uma página. Os professores mantêm os seus perfis em vez de enviarem alterações à secretaria. As capturas vêm de uma versão carregada com dados de demonstração, por isso os números são ilustrativos e não resultados de um cliente.',
      outcomes: [
        'Catálogo público com preço, horário, sala, professor e vagas',
        'Avisos com quatro níveis de prioridade e público-alvo',
        'Blogue com visualizações, gostos e tempo de leitura por artigo',
        'Painel para cursos, professores, avisos e artigos',
        'Inscrições, receita e ocupação resumidas no painel',
        'Portal docente para perfis e avisos',
        'Árabe e inglês, da direita para a esquerda, com tema claro e escuro',
      ],
      images: [
        { alt: 'Painel de administração em árabe com receita, alunos inscritos, ocupação e atividade recente', caption: 'O painel de administração, com dados de demonstração' },
        { alt: 'Catálogo público de cursos com pesquisa, filtros e cartões com preço, horário, sala e professor', caption: 'O catálogo público: preço, horário e professor em cada curso' },
        { alt: 'Três ecrãs móveis do site do centro: lista de cursos, avisos com um urgente e blogue', caption: 'No telemóvel: cursos, avisos e blogue' },
        { alt: 'Gestão de cursos com inscrições face à capacidade e preço de cada curso', caption: 'Gestão de cursos: inscrições face à capacidade' },
        { alt: 'Gestão de avisos com prioridade, público, visualizações, comentários e gostos de cada aviso', caption: 'Avisos: prioridade, público e interação' },
      ],
    },
    'surgeon-digital-clinic': {
      tag: 'Saúde · Web',
      title: 'A clínica digital de um cirurgião, com triagem por IA',
      metaTitle: 'Clínica digital de um cirurgião com triagem IA',
      metaDescription: 'O site de um cirurgião que marca consultas, orienta os pacientes com um assistente de IA e cifra os seus dados, gerido num painel privado.',
      summary: 'Um site e plataforma de pacientes para um cirurgião do aparelho digestivo na Argélia: credenciais e divulgação cirúrgica em destaque, um assistente de IA que faz a triagem das perguntas, marcações online e um painel privado para o consultório.',
      client: 'Um cirurgião do aparelho digestivo, Argélia',
      metric: 'Site, triagem IA e painel num só',
      before: 'Os pacientes chegavam ao cirurgião por recomendação e faziam todas as perguntas por telefone.',
      after: 'Leem, perguntam ao assistente e marcam online; o cirurgião trabalha a partir de um só painel.',
      challenge: 'Hoje os pacientes escolhem o cirurgião na internet, muitas vezes antes de telefonar, e chegam com perguntas a que a receção não sabe responder e para as quais o cirurgião não tem tempo. Um site de apresentação não muda isso. O consultório precisava de um site que inspirasse confiança no primeiro ecrã, respondesse com segurança às perguntas habituais, reconhecesse as que não o são e transformasse uma visita numa consulta marcada. Sendo dados médicos, nomes, telefones e mensagens tinham de ficar ilegíveis para todos exceto o cirurgião.',
      approach: 'Construímo-lo em Next.js 14 com TypeScript e Tailwind, com Framer Motion para um acabamento sereno e premium em azul-marinho e dourado. O lado público apresenta credenciais, hospitais e especialidades, uma videoteca cirúrgica, um guia de anatomia interativo, resultados de antes e depois e guias pré e pós-operatórios. Um assistente baseado no Google Gemini conversa com os pacientes, responde a perguntas gerais e encaminha o que parece urgente para as urgências em vez de para uma marcação. Consultas, mensagens, avaliações e vídeos ficam no Supabase com segurança ao nível das linhas; nomes, telefones e mensagens são cifrados com AES-256-GCM antes de serem guardados, os formulários são limpos e os envios repetidos limitados. O site instala-se como app no Android e no iPhone.',
      result: 'O cirurgião gere toda a parte online do consultório a partir de um painel privado: consultas para confirmar, cancelar ou exportar para Excel, mensagens dos pacientes, avaliações para aprovar e os vídeos e casos mostrados no site. Os pacientes obtêm respostas a qualquer hora e marcam sem telefonar. As páginas públicas destas capturas são o site em produção; o painel é mostrado com dados de demonstração porque o verdadeiro contém processos clínicos.',
      outcomes: [
        'Site premium, primeiro em árabe, com credenciais, hospitais e especialidades',
        'Assistente de IA que faz a triagem e encaminha casos urgentes para as urgências',
        'Marcações online com disponibilidade verificada no servidor',
        'Videoteca cirúrgica, anatomia interativa e guias pré e pós-operatórios',
        'Dados dos pacientes cifrados com AES-256-GCM antes de guardados',
        'Limpeza de dados e limite de envios em cada formulário público',
        'Instalável como app no Android e no iPhone',
        'Painel privado para consultas, mensagens, avaliações e conteúdos',
      ],
      images: [
        { alt: 'Página inicial do site do cirurgião em azul-marinho e dourado com monograma, especialidade, anos de experiência e botões de marcação', caption: 'A página inicial em produção: credenciais e marcação no primeiro ecrã' },
        { alt: 'Três ecrãs móveis do site: início, videoteca cirúrgica e contacto', caption: 'No telemóvel: início, videoteca e contacto' },
        { alt: 'Painel privado do cirurgião com consultas pendentes, confirmadas e de hoje, exportação para Excel e ações de confirmar ou cancelar', caption: 'O painel privado, com dados de demonstração' },
        { alt: 'Guia pré-operatório sobre jejum, medicação e exames necessários, com download em PDF e ligação ao chat médico', caption: 'Guia do paciente: o que fazer antes da operação' },
        { alt: 'Caixa de entrada do painel com as mensagens dos pacientes, assunto e data', caption: 'As mensagens dos pacientes, numa só caixa' },
      ],
    },
    'sadjia-ceram': {
      tag: 'Retalho · Web',
      title: 'SADJIA CERAM: showroom digital',
      // Spanish uses the same headline word for word; this keeps the
      // <title> distinct from /es/work/sadjia-ceram.
      metaTitle: 'SADJIA CERAM: showroom digital de cerâmica',
      metaDescription: 'Catálogo de produto digital e simulador de preço em tempo real para um distribuidor de azulejos em Orão, em autosserviço.',
      client: 'SADJIA CERAM, Es Senia, Orão',
      summary: 'Um catálogo de produto digital e um simulador de preço em tempo real para um distribuidor de azulejos em Orão, que substitui o orçamento por telefone por uma consulta e um cálculo em autosserviço.',
      metric: 'Catálogo, simulador e gestão numa só entrega',
      before: 'Os clientes telefonavam à loja para saber o preço de cada azulejo e de cada obra.',
      after: 'Agora percorrem o catálogo e obtêm sozinhos uma estimativa em DZD em tempo real para a sua divisão.',
      challenge: 'A SADJIA CERAM vende azulejos de pavimento e parede de gama alta a partir de um showroom em Es Senia, Orão. Cada pedido passava pelo mesmo estrangulamento: o cliente via um azulejo algures, telefonava ao showroom, descrevia-o e esperava enquanto alguém calculava quanto custaria uma divisão inteira. Nem o catálogo nem os preços existiam em qualquer sítio a que o cliente pudesse chegar sozinho, por isso a equipa passava o dia a orçamentar ao telefone em vez de vender, e os clientes chegavam sem ideia de orçamento.',
      approach: 'Construímos o showroom como um produto que o cliente pode usar antes de telefonar. O catálogo filtra-se por coleção, dimensão e tipo, de modo que o cliente reduz aos quatro azulejos que vale a pena considerar em vez de percorrer uma folha de cálculo. Cada ficha leva as dimensões reais e o preço real por metro quadrado. Por cima está o simulador: introduz-se uma área, juntam-se vários azulejos a uma obra e devolve um total formatado em dinares argelinos, calculado com as mesmas regras que o showroom aplica à mão. Por trás, uma área de gestão permite à equipa acrescentar produtos, carregar imagens e alterar dimensões e preços sem tocar em código nem esperar por nós. O WhatsApp, o Instagram e a localização do showroom no Google Maps estão ligados em todas as páginas, porque neste mercado o pedido acaba no WhatsApp quer se conte com isso quer não.',
      result: 'O showroom tem agora um catálogo vivo e uma ferramenta de orçamento que os clientes usam antes de pegarem no telefone, além de uma área de gestão que a equipa opera todos os dias. Mudar preços leva um minuto a uma pessoa em vez de um telefonema a um programador, o que conta numa categoria em que o preço por metro quadrado se move com a taxa de câmbio.',
      outcomes: [
        'Catálogo em autosserviço com filtros por dimensão, tipo e coleção',
        'Simulador de obra em tempo real, com preço por m² e formato em DZD',
        'Gestão de produtos, imagens, dimensões e preços',
        'WhatsApp, redes sociais e Maps para o showroom físico em todas as páginas',
        'Adaptado a telemóvel, tablet e desktop',
      ],
      images: [
        { alt: 'Página inicial da SADJIA CERAM: coleções e produtos em destaque com preço por metro quadrado', caption: 'Início: coleções e produtos em destaque, com preço por m²' },
        { alt: 'Catálogo de produtos filtrado por dimensão e tipo de azulejo', caption: 'Filtragem do catálogo por dimensão e tipo' },
        { alt: 'Ficha de produto de um azulejo com dimensões e preço', caption: 'Ficha de produto com dimensões e preço' },
        { alt: 'Área de gestão de produtos, dimensões e preços', caption: 'A área de gestão que a equipa do showroom usa todos os dias' },
      ],
    },
    'logistics-dashboard': {
      tag: 'Logística · Desktop',
      title: 'Painel de gestão de logística e distribuição',
      metaDescription: 'Um painel de desktop e web para acompanhar operações de transporte e distribuição, nativo e como aplicação web.',
      summary: 'Um painel de desktop e web para acompanhar operações de transporte e distribuição, entregue como aplicação nativa e, em paralelo, como aplicação web sobre Supabase.',
      metric: 'Desktop e web a partir de uma só base de código',
      before: 'Transporte e distribuição acompanhados entre ferramentas separadas e folhas de cálculo.',
      after: 'Uma aplicação nativa, mais uma versão web da mesma base de código, acompanha tudo.',
      challenge:
        'Uma operação de transporte e distribuição precisava de um só sistema para acompanhar a frota, as entregas e o lado financeiro do negócio, instalável como ferramenta de desktop e disponível como aplicação web alojada. O lado financeiro é o que costuma escapar: as viagens são despachadas num sítio, os adiantamentos aos motoristas acertados noutro, as faturas de fornecedores chegam em papel, e o que um cliente deve de facto é reconstruído ao fim do mês a partir de várias folhas de cálculo que não batem certo. Ninguém consegue responder à única pergunta que importa — quanto dinheiro há no negócio neste momento e quem tem o resto. A frota vê-se; o dinheiro não.',
      approach:
        'Construímos o painel uma vez em Vite e TypeScript e entregámo-lo de duas formas: uma versão Electron para uso instalado e tolerante à falta de rede, e uma implementação web assente em Supabase, a partir do mesmo código e da mesma camada de dados. O dinheiro está modelado como uma reconciliação e não como um relatório: a tesouraria é derivada dos recebimentos de clientes, menos pagamentos a motoristas, menos pagamentos a fornecedores, menos despesas de exploração, e o valor aparece como essa equação em vez de como um total, para que um número que pareça errado se consiga seguir até ao lado que mexeu. À volta estão contas por cliente com faturado, recebido, em dívida e adiantado; o acerto das contas de motoristas; as contas de fornecedores; e outras despesas de frota, tudo filtrável por intervalo de datas. A interface é inteiramente em árabe, da direita para a esquerda.',
      result:
        'Um único painel a cobrir as operações de distribuição e as finanças por baixo delas, empacotado tanto para instalação como para a web, em que a posição de tesouraria é um valor derivado que um responsável pode auditar e não um número que alguém escreveu. Adiantamentos e dívidas vivem na ficha do cliente e não num livro à parte, pelo que a pergunta «quanto nos deve este cliente» tem uma só resposta, e é a mesma nas duas versões. O fecho do mês deixa de ser uma reconstrução.',
      outcomes: [
        'Um código TypeScript, dois destinos de entrega',
        'Versão Electron para uso instalado, local primeiro',
        'Implementação web em Supabase a partilhar a mesma camada de dados',
        'Tesouraria derivada de uma equação, rastreável até ao lançamento que a moveu',
        'Contas por cliente com faturado, recebido, em dívida e adiantado',
        'Acerto de motoristas e contas de fornecedores no mesmo filtro de período',
        'Interface em árabe, da direita para a esquerda de ponta a ponta',
      ],
      images: [
        { alt: 'Painel financeiro unificado com fluxo de caixa, saldos de clientes e acertos de motoristas', caption: 'O painel unificado: fluxo de caixa, contas de clientes e acertos' },
      ],
    },
    'ability-beyond-disability': {
      tag: 'Impacto social · Web',
      title: 'Ability Beyond Disability',
      // The project name is the same in every language; this keeps the
      // <title> distinct from the other locales' versions of the page.
      metaTitle: 'Ability Beyond Disability: montra de talentos',
      client: 'رغم إعاقتي أبدع: mostra nacional de talento, Argélia',
      summary: 'Uma página bilingue (árabe/inglês) que mostra os talentos e as conquistas de pessoas com deficiência em toda a Argélia.',
      metric: 'Mostra nacional de talento',
      before: 'Pessoas com deficiência e com talento em toda a Argélia não tinham uma mostra comum.',
      after: 'Uma página bilingue árabe / inglês que apresenta os seus talentos e conquistas a nível nacional.',
      challenge:
        'As pessoas com deficiência na Argélia precisavam de uma plataforma pública para mostrar o seu trabalho criativo e profissional: uma que se lesse como uma montra cuidada e não como uma página de caridade. Essa distinção é todo o enunciado, e decide-se sobretudo em escolhas de design, não em palavras. Uma página de caridade começa pela necessidade, usa cores suaves e fotografia de banco, e põe um botão de donativo onde devia estar o trabalho. Uma montra começa pelo trabalho, nomeia a pessoa e a sua especialidade como faria um portefólio, e trata o leitor como alguém que a poderia contratar. A segunda é mais difícil porque exige que o material se sustente sozinho.',
      approach:
        'Desenhámos um site estático acessível e visualmente apelativo: uma galeria de talentos com a especialidade e a localidade de cada pessoa, estatísticas nacionais sobre talentos registados e wilayas representadas, uma secção de eventos para workshops e exposições, e uma inscrição na newsletter. A galeria é a página: cada cartão leva um nome, uma especialidade, uma wilaya e etiquetas, que é a informação de que um visitante precisa para levar alguém a sério e não com pena. Os contadores nacionais ficam por baixo do cabeçalho como contexto, não como argumento. Construído para carregar depressa sem depender de um backend, e escrito em árabe e em inglês para que se leia de forma nativa em cada língua e não como tradução da outra.',
      result:
        'Um site montra online e acessível que destaca talento de todas as wilayas da Argélia. Sem backend, não há nada para manter a funcionar nem nada que possa cair no dia em que uma exposição lhe manda tráfego — o que conta para uma plataforma cujos momentos de maior movimento são os que não consegue agendar. O site é também barato o suficiente para alojar indefinidamente, e para um projeto comunitário isso não é um detalhe: os que desaparecem fazem-no normalmente porque alguém deixou de pagar um servidor, não porque o material se tenha esgotado.',
      outcomes: [
        'Galeria de talentos com especialidade, localidade e etiquetas por pessoa',
        'Estatísticas nacionais: talentos registados, wilayas, obras, eventos',
        'Secção de eventos para workshops, exposições e concursos',
        'Escrito de forma nativa em árabe e inglês, não traduzido de um para o outro',
        'Build estática: nada para operar, nada que caia num dia de grande movimento',
        'Bilingue árabe/inglês, sem dependência de backend',
      ],
      images: [
        { alt: 'Início do Ability Beyond Disability: destaque, talento da semana e estatísticas nacionais', caption: 'Início: o talento da semana e os contadores nacionais por baixo' },
        { alt: 'Cartões da galeria de talento com especialidade, província e etiquetas', caption: 'A galeria: especialidade, província e etiquetas por pessoa' },
        { alt: 'Secção de eventos com workshops, exposições e concursos', caption: 'Eventos: workshops, exposições e concursos' },
      ],
    },
    'little-hafiz': {
      tag: 'Educação · Mobile',
      title: 'Little Hafiz: aplicação de memorização do Corão',
      metaDescription: 'Aplicação Flutter de memorização do Corão, com escuta versículo a versículo, progresso e versão web instalável.',
      summary: 'Uma aplicação Flutter de memorização do Corão para crianças e adultos, com escuta versículo a versículo, acompanhamento do progresso e uma versão web instalável que funciona offline.',
      metric: 'Web, iOS e Android a partir de uma só base de código',
      before: 'A prática de memorização dependia de ter por perto um professor ou um exemplar impresso.',
      after: 'Escuta versículo a versículo e acompanhamento do progresso em qualquer telemóvel, mesmo offline.',
      challenge:
        'Aplicações de memorização do Corão há muitas, mas poucas são feitas especificamente para crianças, com um progresso que os pais consigam mesmo acompanhar. Uma aplicação para crianças tem restrições que uma de adultos não tem: o ecrã inicial tem de ser destinos e não um menu, os alvos têm de servir a mão de uma criança de seis anos, e nada pode penalizar um toque errado. O pai precisa de uma entrada onde a criança não se perca. E o áudio aqui não é uma funcionalidade, é o produto: memoriza-se ouvindo e repetindo, por isso um versículo que para para carregar não degrada a sessão, termina-a — e os sítios onde estas aplicações se usam nem sempre têm ligação. Uma criança não repete um carregamento falhado; pousa o telemóvel.',
      approach:
        'Uma só base de código Flutter cobre tudo: escuta versículo a versículo, vários métodos de memorização, acompanhamento do progresso e compilações para iOS, Android e web a partir da mesma fonte. O ecrã inicial dá quatro destinos em vez de um menu — memorizar uma sura, ouvir e repetir, jogos, e modo de pais atrás de um cadeado — em árabe, da direita para a esquerda, com alvos dimensionados para uma criança e não reduzidos a partir de uma maqueta de computador. O áudio fica em cache para que o ciclo de ouvir e repetir continue sem ligação, porque o ciclo é o método. O progresso é registado por sura, que é aquilo sobre o qual um pai pode agir; o tempo dentro da aplicação não.',
      result:
        'Uma aplicação de memorização multiplataforma instalável diretamente a partir do navegador, sem a barreira de uma loja de aplicações. Para o alcance isso pesa mais do que parece: um pai pode estar a usá-la um minuto depois de abrir uma ligação partilhada, sem conta para criar, sem fila de revisão entre uma correção e a criança que dela precisa, e sem um descarregamento grande numa ligação que talvez se pague ao volume. A mesma fonte continua a produzir as versões iOS e Android para as famílias que preferem instalar a partir de uma loja.',
      outcomes: [
        'Escuta versículo a versículo com navegação por suras',
        'Vários métodos de memorização e acompanhamento do progresso',
        'Quatro destinos no ecrã inicial, não um menu',
        'Áudio em cache: o ciclo de ouvir e repetir funciona offline',
        'Modo de pais atrás de um cadeado, com progresso registado por sura',
        'Interface em árabe, da direita para a esquerda, à medida de uma mão de criança',
        'PWA instalável e utilizável offline, mais versões iOS e Android',
      ],
      images: [
        { alt: 'Ecrã inicial do Little Hafiz com memorizar, ouvir e repetir, jogos e modo de pais', caption: 'Início: memorizar, ouvir e repetir, jogos e modo de pais' },
        { alt: 'Ecrã do modo de pais no telemóvel, protegido por bloqueio', caption: 'Modo de pais na versão para telemóvel' },
      ],
    },
    'sahafood': {
      metaDescription: "Entrega de comida: um app Flutter para clientes, chefs e entregadores, numa API NestJS, PostgreSQL e Redis.",
      tag: "Foodtech · Mobile",
      title: "SahaFood: plataforma de entrega de comida",
      summary: "Uma plataforma de entrega de comida com um único app Flutter para clientes, chefs de restaurantes e entregadores, apoiada por uma API NestJS com PostgreSQL e Redis.",
      metric: "Clientes, chefs e entregadores num só app",
      before: "Os pedidos chegavam por telefone ou por plataformas que ficam com uma comissão de cada venda.",
      after: "Os clientes pedem no app, os chefs gerem a fila da cozinha e os entregadores entregam, numa só plataforma.",
      challenge: "No mercado-alvo, a entrega de comida passa por pedidos por telefone e apps de terceiros que cobram comissão em cada venda e ficam com a relação com o cliente. A SahaFood precisava do seu próprio canal: um app que os clientes realmente usem e as ferramentas de que restaurantes e entregadores precisam por trás, sem três produtos separados para manter.",
      approach: "Um único app Flutter serve os três papéis; as contas da equipe escolhem o papel após o login. Os clientes se cadastram com um número argelino e um código OTP, encontram restaurantes próximos no OpenStreetMap, pedem, pagam com cartão ou em dinheiro na entrega e acompanham o pedido até a porta. Por trás, uma API NestJS sobre PostgreSQL e Redis gere o ciclo de vida do pedido, de pendente a entregue, com verificação de papel em cada etapa, um registro de cada mudança de status e notificações para o cliente.",
      result: "O app do cliente funciona de ponta a ponta com a API: navegação, carrinho, pagamento, cupons, avaliações, favoritos, notificações e rastreamento do pedido. Os apps do chef e do entregador estão construídos e sendo ligados à mesma API.",
      outcomes: [
        "Um único app Flutter para clientes, chefs e entregadores",
        "Cadastro por telefone com OTP, tokens JWT de acesso e renovação",
        "Ciclo de vida do pedido com verificação de papéis e registro de cada mudança de status",
        "Restaurantes próximos no OpenStreetMap, cartão ou dinheiro na entrega",
        "API NestJS, Prisma, PostgreSQL e Redis documentada com Swagger",
      ],
    },
    'id-verification-pipeline': {
      tag: 'Visão computacional · IA/ML',
      title: 'Pipeline de deteção e segmentação de documentos de identificação',
      metaTitle: 'Deteção e segmentação de documentos de identidade',
      metaDescription: 'Um pipeline de visão computacional que deteta e corrige a perspetiva de documentos argelinos, pronto para OCR.',
      summary: 'Um pipeline de visão computacional que deteta, segmenta e corrige a perspetiva de documentos de identificação argelinos a partir de uma imagem de câmara, produzindo um recorte pronto para OCR.',
      metric: 'Da câmara a um recorte pronto para OCR, no dispositivo',
      challenge:
        'Ler um documento de identificação com fiabilidade a partir da foto de um telemóvel implica resolver rotação, enquadramento parcial e iluminação inconstante antes de o OCR sequer correr. A foto tirada ao balcão nunca é a foto com que um conjunto de dados foi construído: o documento está torto em cima da secretária, um canto fica fora do enquadramento, uma janela lança um reflexo sobre a plastificação e a mão que segura o telemóvel mexe-se no disparo. Entregue isso tal e qual a um motor de OCR e ele não falha: devolve um disparate plausível, caracteres que parecem um nome e um número e não são nenhum dos dois. Isso é pior do que não devolver nada, porque o nada é um erro evidente e o disparate plausível acaba escrito numa base de dados.',
      approach:
        'Treinámos um modelo de segmentação YOLOv8 sobre o conjunto MIDV-500 para localizar e mascarar o documento, a par de um detetor leve de caixas orientadas para o enquadramento ao vivo com a câmara em movimento. A deteção corre primeiro e traz uma pontuação de confiança, por isso um fotograma de que o modelo não tem certeza é rejeitado em vez de seguir adiante — o sítio mais barato para travar uma má leitura é antes de ela começar. A segmentação devolve depois a máscara do documento e, a partir dela, os quatro cantos. Esses cantos são todo o propósito da segunda etapa: permitem que a terceira aplique uma correção de perspetiva que projeta o documento sobre um retângulo, de modo que uma imagem tirada em ângulo sai plana e não trapezoidal. A saída é um recorte fixo de 1024 × 646, endireitado e verificado contra reflexos antes de deixar a cadeia. Ambos os modelos exportam para ONNX e TFLite: a inferência corre no telemóvel.',
      result:
        'Uma cadeia da câmara ao recorte — detetar, segmentar, endireitar — que entrega ao motor de OCR uma imagem plana e de tamanho constante em vez de uma fotografia, e é essa a diferença entre um OCR que funciona e um OCR que funciona mais ou menos. Correr no aparelho conta por duas razões distintas: não há fatura por chamada de uma API de visão na nuvem quando o volume sobe, e um documento de identificação nunca sai do telemóvel com que foi fotografado, o que é uma resposta bem mais curta de dar a um regulador do que um contrato de subcontratação.',
      outcomes: [
        'Segmentação YOLOv8 treinada sobre o conjunto MIDV-500',
        'Detetor de caixas orientadas para enquadramento móvel ao vivo',
        'Limiar de confiança: um fotograma incerto é rejeitado, não segue para o OCR',
        'Extração dos quatro cantos a alimentar a correção de perspetiva',
        'Saída fixa de 1024 × 646, endireitada e verificada contra reflexos',
        'Exportação ONNX e TFLite: inferência no aparelho, documentos nunca enviados',
      ],
      images: [
        { alt: 'As etapas do pipeline: deteção, segmentação e correção de perspetiva de um documento de identificação', caption: 'Detetar, segmentar, corrigir: da câmara a um recorte pronto para OCR' },
      ],
    },
    'tradevirtual': {
      tag: 'Fintech · Web',
      title: 'TradeVirtual: plataforma de negociação simulada de criptomoedas',
      metaTitle: 'TradeVirtual: negociação simulada de cripto',
      metaDescription: 'Uma plataforma com elementos de jogo para praticar negociação de criptomoedas com fundos simulados, sem dinheiro real.',
      summary: 'Uma plataforma com elementos de jogo para praticar a negociação de criptomoedas com fundos simulados: cotações em direto, XP e classificações, sem dinheiro real em risco.',
      metric: '6 ativos acompanhados · cotações em direto',
      challenge: 'Quem começa a negociar quer perceber como é mesmo negociar cripto sem arriscar dinheiro, e a maioria das ferramentas de simulação parece mais uma folha de cálculo do que um produto.',
      approach: 'Construímos um simulador de negociação completo sobre Next.js e Prisma: cotações em direto obtidas da Binance a cada cinco segundos para BTC, ETH, BNB, SOL, ADA e DOGE, um percurso real de compra e venda com histórico completo, e uma camada de jogo (XP por operação, níveis, classificação global e troca de XP por saldo) para manter o interesse. A entrada faz-se com autenticação do Telegram em vez de mais uma palavra-passe para esquecer.',
      result: 'Uma plataforma de negociação simulada em direto com cotações em tempo real e uma classificação competitiva, não uma demonstração estática.',
      outcomes: [
        'Cotações em direto de seis ativos, atualizadas a cada cinco segundos a partir da Binance',
        'Percurso completo de compra e venda com carteira e histórico de operações',
        'XP, níveis, classificação global e troca de XP por saldo',
        'Autenticação com Telegram em vez de mais uma palavra-passe',
      ],
    },
    'smart-hunter': {
      metaTitle: "SMART-HUNTER: scanner web guiado por ML",
      metaDescription: "Scanner de vulnerabilidades web guiado por ML para pentests autorizados: mapeia a app, prevê falhas e confirma SQLi, XSS e CSRF.",
      tag: "Cibersegurança · IA/ML",
      title: "SMART-HUNTER: scanner de vulnerabilidades web guiado por ML",
      summary: "Um scanner automatizado de vulnerabilidades web para testes de intrusão autorizados: mapeia a aplicação, prevê as fraquezas prováveis com um modelo treinado e depois confirma-as com scanners direcionados.",
      metric: "Do reconhecimento ao relatório com pontuação de risco numa só execução",
      before: "Uma auditoria significava executar uma dúzia de ferramentas à mão e juntar os resultados.",
      after: "Uma só execução mapeia o alvo, prevê as fraquezas, confirma as descobertas e pontua o risco.",
      challenge: "Uma auditoria web normalmente significa executar um crawler, um fuzzer, o sqlmap, um scanner de XSS e alguns scripts um após o outro, e depois conciliar os resultados à mão. A maior parte desse tempo vai para payloads enviados onde nunca poderiam funcionar. Queríamos uma ferramenta que olhe primeiro para a aplicação e concentre o esforço onde as evidências apontam.",
      approach: "O SMART-HUNTER rastreia páginas, formulários e parâmetros, deteta o framework e qualquer WAF e extrai 36 características do que observa. Um modelo de gradient boosting treinado com os nossos próprios dados de varredura prevê as classes de vulnerabilidade mais prováveis, e os scanners correm com essa orientação: injeção SQL (por erro, UNION, booleana, por tempo e fora de banda), XSS, injeção de comandos, CSRF com páginas de prova de conceito, IDOR, XXE, SSRF e path traversal. Uma segunda previsão após os testes combina as características ao vivo com os resultados confirmados. Ferramentas de referência como sqlmap, nmap, ffuf e Commix entram onde acrescentam profundidade.",
      result: "Um único fluxo de trabalho no terminal que vai de uma URL a descobertas confirmadas e a um relatório com pontuação de risco, com cada scanner também disponível sozinho. Cada execução alimenta os dados com que o modelo aprende. Foi feito apenas para testes autorizados.",
      outcomes: [
        "Reconhecimento: rastreamento, descoberta de parâmetros, deteção de framework e WAF",
        "Previsão de ML em duas fases a partir de 36 características ao vivo, antes e depois dos testes",
        "Scanners para SQLi, XSS, injeção de comandos, CSRF, IDOR, XXE, SSRF e path traversal",
        "Descobertas confirmadas e relatório de avaliação com pontuação de risco em cada execução",
        "Integra sqlmap, nmap, ffuf, Commix e Metasploit",
      ],
    },

    'thodz-builder': {
      tag: 'SaaS · Web',
      title: 'THODZ Builder: construtor de portefólios sem código',
      metaDescription: 'Um construtor de sites de arrastar e largar para montar um portefólio profissional a partir de modelos, sem código.',
      client: 'THODZ SOLUTIONS (produto interno)',
      summary: 'Um construtor de sites de arrastar e largar que permite a qualquer pessoa montar um portefólio profissional a partir de modelos personalizáveis, sem escrever código.',
      metric: '5 modelos · editor de arrastar e largar',
      before: 'Ter um site de portefólio profissional passava por contratar um programador.',
      after: 'Escolhe um modelo, arrasta os blocos para o lugar e publica, sem código.',
      challenge:
        'Os freelancers que precisam de um portefólio raramente querem programá-lo à mão, e muitas vezes não conseguem. As ferramentas pensadas para eles dividem-se em duas metades dececionantes: construtores tão genéricos que todos os resultados são iguais, e construtores tão fechados que a primeira coisa que se quer mudar é exatamente aquela que não se pode. Queríamos o meio: modelos a sério, genuinamente editáveis, sem pôr ninguém num editor de código. O difícil não é arrastar. É que «editável» e «substituível» puxam em sentidos opostos: quanto mais um modelo deixa alterar, mais o trabalho fica preso a esse modelo, e menos se consegue experimentar outro sem recomeçar.',
      approach:
        'Construímos o editor à volta da manipulação direta. As secções reordenam-se a arrastar (@dnd-kit), e qualquer elemento se edita no sítio: clicar no texto e escrever, clicar na imagem e trocá-la, abrir o painel de estilo e mudar cores, tipos de letra e espaçamentos. Cinco modelos vêm com pontos de vista reais e não variações de cor de uma mesma maqueta: Modern Minimal, Creative Bold, Developer Tech, Designer Elegant e Business Professional, e trocar entre eles mantém o conteúdo intacto. É para essa última propriedade que existe o modelo de dados: o conteúdo vive à parte da apresentação que o desenha, de modo que um modelo é uma maneira de mostrar o que se escreveu e não o sítio onde está guardado. Tudo guarda automaticamente. Contas, persistência e armazenamento de ficheiros correm em Supabase com Prisma sobre Postgres, por isso um site a meio ainda lá está amanhã.',
      result:
        'Um construtor sem código a funcionar, da escolha do modelo à edição por arrasto, à personalização do estilo e do registo até à gestão de conta, de ponta a ponta. «De ponta a ponta» é a afirmação que vale a pena verificar num construtor, porque a demonstração mostra sempre o editor e o que decide se alguém termina o site é tudo o resto: registar-se, voltar uma semana depois a um rascunho exatamente onde ficou, e mudar de ideias sobre o modelo sem perder uma noite de escrita.',
      outcomes: [
        'Reordenação de secções por arrasto, sobre @dnd-kit',
        'Cinco modelos distintos, substituíveis sem perder conteúdo',
        'Conteúdo guardado à parte da apresentação, que é o que torna a troca segura',
        'Edição no sítio de texto, imagens, cores, tipos de letra e espaçamentos',
        'Adicionar, remover, reordenar e ocultar secções',
        'Gravação automática com contas Supabase sobre Prisma + Postgres',
      ],
      images: [
        { alt: 'Editor com o modelo Developer Tech e o painel de estilo aberto', caption: 'Editor: o modelo Developer Tech com o painel de estilo aberto' },
        { alt: 'Seleção de modelos com cinco pontos de partida distintos', caption: 'Seleção de modelo: cinco pontos de partida distintos' },
        { alt: 'Ecrã de registo e criação de conta', caption: 'Registo e criação de conta' },
      ],
    },
    'chronic-disease-monitoring': {
      tag: 'Saúde · Web',
      title: 'Plataforma de monitorização de doenças crónicas',
      summary: 'Uma aplicação web por perfis onde os doentes registam as suas medições e recebem orientações de tratamento redigidas por IA e revistas por um médico.',
      metric: 'Perfis de doente e médico · saída aprovada por um médico',
      before: 'As medições dos doentes e as orientações de seguimento viviam em notas dispersas.',
      after: 'Os doentes registam medições; a IA redige orientações que um médico revê antes de serem enviadas.',
      challenge:
        'Quem gere uma doença crónica precisa de uma forma simples de registar medições e receber orientação em troca. Um modelo de IA consegue redigir essa orientação em segundos, e é precisamente aí que está o problema: sugestões médicas não revistas entregues diretamente ao doente são uma responsabilidade, não uma funcionalidade. O sistema tinha de ser útil o suficiente para que os doentes continuem a registar, e seguro o suficiente para que nada lhes chegue sem que um clínico o tenha lido. É o segundo requisito que decide a arquitetura, porque uma regra não chega. Uma norma a dizer que um médico deve aprovar antes do envio é uma norma que alguém salta numa noite cheia; a garantia só se mantém se saltar for algo que o sistema não consegue sequer exprimir.',
      approach: 'Integrámos o passo de revisão clínica no modelo de dados em vez de o acrescentarmos por cima. Os doentes submetem medições, recolhidas de sensores médicos, através de um percurso pensado primeiro para telemóvel, e veem todo o seu histórico. Cada submissão gera um relatório redigido por IA apenas no backend, nunca no navegador, e esse rascunho cai na fila de um médico, não na caixa de entrada do doente. A conta de médico revê, edita e aprova cada relatório e cada receita antes de o doente ver fosse o que fosse; um rascunho por rever não tem qualquer via até ao doente. A autenticação funciona sobre Firebase com verificação de e-mail por código único e entrada com Google, sobre uma Realtime Database que mantém os dois lados do histórico sincronizados.',
      result:
        'Um ciclo doente/médico a funcionar (registo, redação por IA, revisão clínica, envio), com histórico completo dos dois lados e nenhuma via por onde uma saída não revista chegue a um doente. Essa última frase é o desenho: a revisão clínica não é uma etapa de um fluxo que se possa reordenar ou saltar sob pressão, é a única aresta entre um rascunho e o ecrã do doente. A diferença conta precisamente quando o sistema está sobrecarregado e não quando está a ser demonstrado — que é o único momento em que uma propriedade de segurança é de facto posta à prova.',
      outcomes: [
        'Dois papéis num só sistema: registo do doente, revisão do médico',
        'Redação por IA confinada ao backend, atrás de aprovação clínica',
        'O médico edita e aprova cada relatório e receita antes do envio',
        'Revisão imposta pelo modelo de dados, não por um procedimento que se salta',
        'Histórico completo de medições e tratamentos para ambos os papéis',
        'Firebase Auth com verificação de email por código e entrada com Google',
        'Responsivo mobile-first em todos os ecrãs',
      ],
      images: [
        { alt: 'Painel do doente com as medições registadas e o histórico', caption: 'Painel do doente: medições e histórico' },
        { alt: 'Formulário onde o doente submete um novo conjunto de medições', caption: 'Submissão de um novo conjunto de medições' },
        { alt: 'Ecrã de revisão do médico para editar e aprovar um relatório redigido por IA', caption: 'Revisão médica: cada rascunho é editado e aprovado antes de ser publicado' },
      ],
    },
    'giftili': {
      tag: 'Design de produto · Web',
      title: 'Giftili: enviar um presente para casa, para a Argélia',
      summary: 'Um design de produto de 25 ecrãs para um serviço de presentes da diáspora: escolhe-se o presente a partir do estrangeiro, desenha-se o cartão que o acompanha e é entregue em mão na Argélia.',
      metric: '13 ecrãs de cliente · 12 de gestão',
      challenge: 'Alguém em Paris, Montreal ou no Dubai quer ser o primeiro a dar os parabéns à mãe em Batna. Cada parte é incómoda: pagar a partir do estrangeiro, escolher algo que chegue mesmo, escrever um cartão numa língua que a loja talvez não leia, e saber que foi entregue. Uma loja sozinha não resolve isto, porque metade do problema acontece depois da encomenda.',
      approach: 'Desenhado de ponta a ponta e não como uma loja. O lado do cliente cobre o catálogo de presentes e as fichas de produto, um editor de cartões onde a mensagem é composta sobre um cartão real que é impresso e colocado na encomenda, presentes de grupo para que várias pessoas contribuam, lembretes de ocasiões, acompanhamento da encomenda e um mural de reações para o momento da entrega. O lado das operações está desenhado com o mesmo peso: encomendas e entrega, estafetas, clientes, produtos e stock, zonas de entrega e códigos promocionais, marketing, conteúdo do site, perfis de equipa com entrada em dois passos, e análises. Cada ecrã está pensado em inglês, francês e árabe, porque quem envia e quem recebe raramente leem a mesma língua.',
      result: 'Um protótipo completo e navegável que cobre os dois lados do serviço, de quem envia a partir da diáspora à rota do estafeta na Argélia.',
      outcomes: [
        'Editor de cartões com frente e interior, autocolantes, fotografias e acabamentos de impressão',
        'Presentes de grupo para os quais várias pessoas contribuem',
        'Entrega em 67 wilayas com atribuição de estafeta por encomenda',
        'Gestão de encomendas, stock, estafetas, promoções, conteúdo e perfis',
        'Trilingue de ponta a ponta, incluindo o árabe da direita para a esquerda',
      ],
      images: [
        { alt: 'Início do Giftili: escolha um presente, escreva umas palavras, entregue na Argélia', caption: 'Início: destinatário, ocasião e orçamento' },
        { alt: 'Editor de cartões com modelos, ferramentas de texto e autocolantes, e acabamentos de impressão', caption: 'O editor de cartões: o que é impresso e acompanha o presente' },
        { alt: 'Ficha de produto de um ramo com tamanho, cor, extras e escolha da data de entrega', caption: 'Produto: tamanho, extras, wilaya e data de entrega' },
        { alt: 'Painel de encomendas e entrega com país de origem, wilaya do destinatário, estafeta e estado', caption: 'Operações: encomendas do estrangeiro, encaminhadas para estafetas na Argélia' },
      ],
    },
    'djalil-location': {
      before: 'Reservas anotadas num caderno, e uma reserva dupla só descoberta quando dois clientes vinham buscar o mesmo carro.',
      after: 'Uma aplicação desktop offline reúne frota, clientes e reservas, e recusa qualquer sobreposição antes de gravar.',
      tag: 'Aluguer · Desktop',
      title: 'Djalil Location: painel para um negócio de aluguer de automóveis',
      metaTitle: 'Djalil Location: painel para aluguer de automóveis',
      metaDescription: 'Aplicação de desktop para Windows que funciona offline: frota, clientes, reservas e disponibilidade numa base local.',
      summary:
        'Uma aplicação de desktop para Windows que funciona offline: frota, clientes, reservas e disponibilidade sobre uma base de dados local, para que o escritório continue a funcionar sem ligação.',
      metric: 'Offline primeiro · reserva dupla bloqueada duas vezes',
      challenge:
        'Um escritório de aluguer funciona sobre um balcão, não sobre a nuvem. O sistema tem de abrir instantaneamente, continuar a funcionar quando a ligação cai e guardar os dados de clientes e contratos numa máquina que o proprietário controla, e não no servidor de outra pessoa. O erro caro neste negócio é alugar o mesmo automóvel duas vezes para as mesmas horas, por isso as regras de reserva têm de aguentar mesmo quando duas reservas são introduzidas com minutos de diferença.',
      approach:
        'Construída como aplicação Electron com interface em Vue 3 e SQLite em disco, acedida por uma camada IPC tipada com um bloqueio, de modo que a interface nunca toca diretamente na base de dados. O acesso é controlado pelo proprietário: palavra-passe definida no primeiro arranque, hash com Argon2, um código de recuperação escrito, limite de cinco tentativas e bloqueio automático quando a máquina fica inativa ou o Windows bloqueia. A sobreposição é verificada duas vezes: ao vivo no formulário de reserva, que nomeia a reserva ou o período de manutenção em conflito e mantém Guardar desativado, e outra vez dentro da transação de escrita. A regra é semiaberta ao minuto, por isso um automóvel devolvido às 10:00 pode voltar a sair às 10:00. A disponibilidade é uma linha de tempo com barras colocadas ao minuto e um intervalo de datas guardado no URL. As cópias de segurança correm localmente todos os dias e para qualquer armazenamento compatível com S3, comprimidas e cifradas com AES-256-GCM antes de saírem da máquina.',
      result:
        'As seis fases estão no lugar: a estrutura e a base de dados, os automóveis e os clientes, as reservas com proteção contra sobreposições, a disponibilidade e o painel, as definições e as cópias de segurança, e um instalador por utilizador assinado com atualizações em segundo plano. O caminho de cópia para a nuvem está testado contra um servidor local que fala S3; ainda não correu contra uma conta real de um fornecedor.',
      outcomes: [
        'Funciona offline sobre uma base de dados SQLite local',
        'Reserva dupla bloqueada duas vezes: ao vivo no formulário e dentro da transação de escrita',
        'Linha de tempo de disponibilidade ao minuto, com a data em que cada automóvel fica livre',
        'Árabe, francês e inglês com uma disposição RTL a sério, mais tema claro e escuro',
        'Cópias locais diárias e cópias na nuvem cifradas compatíveis com S3, restauradas com um reinício protegido',
        'Instalador de Windows por utilizador com atualizações automáticas em segundo plano',
      ],
      images: [
        { alt: 'Painel do proprietário em francês: contadores da frota, próximas reservas, levantamentos e devoluções do dia e o estado da frota em direto', caption: 'O painel: frota, receita do mês e o que se move hoje' },
        { alt: 'Grelha da frota em francês com filtros por categoria e um selo de estado em cada automóvel', caption: 'A frota, filtrada por categoria, cada automóvel marcado como livre, alugado ou em manutenção' },
        { alt: 'O mesmo ecrã da frota em árabe, invertido da direita para a esquerda com a barra lateral à direita', caption: 'O mesmo ecrã em árabe, invertido da direita para a esquerda' },
        { alt: 'Ecrã de disponibilidade com períodos predefinidos e uma linha de tempo das reservas por automóvel ao longo de quatro dias', caption: 'Disponibilidade: períodos, linha de tempo por automóvel e quando cada um fica livre' },
        { alt: 'Janela de nova reserva com cliente, automóvel, datas e horas, uma confirmação verde de que o automóvel está livre e um total estimado', caption: 'O formulário de reserva: a verificação de conflitos corre à medida que as datas são escolhidas' },
        { alt: 'Página de detalhe de uma reserva com um percurso de estado em três passos, os cartões de cliente e automóvel, e as datas e o montante', caption: 'Uma reserva: percurso de estado, cliente, automóvel e montante' },
        { alt: 'O mesmo painel em modo escuro', caption: 'O mesmo painel em modo escuro' },
      ],
    },
    'onyxia-jewelry': {
      tag: 'Retalho · Web',
      title: 'Onyxia: loja de joalharia e balcão de encomendas',
      metaDescription: 'Uma loja em árabe para uma marca de joalharia, com carrinho, pagamento, entrega por wilaya e área de gestão.',
      summary: 'Uma loja em árabe para uma marca de joalharia, com carrinho, pagamento, entrega por wilaya e uma área de gestão a partir da qual a loja trata das encomendas.',
      metric: 'Loja, gestão e preços de entrega',
      challenge:
        'Vender joalharia online na Argélia significa resolver as partes que um carrinho alojado não resolve: entrega com preço por wilaya, encomendas confirmadas por telefone, e uma equipa de loja que tem de gerir stock e encomendas sem tocar em código. Uma plataforma alojada assume uma tarifa de envio, um pagamento com cartão e um cliente que não fala com ninguém. Nada disso se verifica aqui: o custo de entrega difere entre quarenta e oito wilayas, a maioria das encomendas é paga na entrega depois de uma chamada de confirmação, e quem gere a loja é joalheira, não operadora de software. Tudo o que exija um programador para mudar um preço ou uma tarifa de entrega é um sistema que a loja deixará de usar.',
      approach:
        'A montra é deliberadamente sem dependências no front-end: HTML, CSS e JavaScript escritos à mão para que as páginas se mantenham rápidas em ligações móveis, com uma disposição árabe da direita para a esquerda em todo o lado e um seletor de idioma no cabeçalho. Essa escolha não é estilística. A joalharia vende-se pela fotografia, por isso as páginas são construídas à volta de imagens grandes, e o orçamento que essas imagens consomem numa ligação móvel é orçamento que uma framework não pode ocupar também. Por trás está um serviço Express e MongoDB para produtos, encomendas, cidades e idioma, com o carregamento de imagens tratado no servidor. A administração faz parte da mesma build: criação e edição de produtos, lista de encomendas, e uma vista por encomenda com que a loja avança no seu dia, atrás de um início de sessão com sessão.',
      result:
        'Um ciclo de venda completo que a loja opera sozinha, do cliente que folheia o catálogo à equipa que marca uma encomenda como satisfeita. As partes que costumam exigir um programador — acrescentar um produto, trocar-lhe as fotografias, alterar quanto custa a entrega a uma wilaya, mover uma encomenda pelos seus estados — são todas coisas que a joalheira faz a partir da administração, e é essa a diferença entre uma montra que se mantém atual e uma que está certa um mês e depois discretamente errada. A loja não espera por ninguém para pôr algo novo à venda.',
      outcomes: [
        'Catálogo, páginas de produto, carrinho e pagamento em árabe',
        'Entrega tratada por cidade em vez de uma tarifa única',
        'Catálogo guiado pela imagem, sem framework de front-end a disputar largura de banda',
        'Árabe e inglês, com seletor no cabeçalho',
        'Administração de produtos, imagens e estado das encomendas',
        'Início de sessão com sessão para a equipa da loja',
      ],
      images: [
        { alt: 'Página inicial da Onyxia com o logótipo da marca sobre um céu estrelado escuro', caption: 'A página inicial' },
      ],
    },
    'sotex': {
      tag: 'Retalho · Web',
      title: 'Sotex: uma loja, qualquer produto, todas as encomendas controladas',
      metaTitle: 'Sotex: uma loja, qualquer produto',
      metaDescription: 'Loja em árabe de um só produto, relançada para o que houver para vender, com cada encomenda numa área de gestão.',
      summary: 'Uma loja em árabe de um só produto que é relançada para o que houver para vender, de um kit de beleza ao isolamento de viaturas, com cada encomenda a aterrar numa área de gestão.',
      metric: 'A mesma loja, qualquer produto · 58 wilayas',
      challenge:
        'Os pequenos vendedores na Argélia empurram muitas vezes um produto de cada vez e mudam quando chega o seguinte. Reconstruir uma loja a cada lançamento é lento, e as encomendas que chegam por mensagem ou email perdem-se antes de alguém ligar de volta ao cliente. O vendedor também não vai manter um catálogo: há um produto, é a página inteira, e quando o produto muda a página muda com ele. O que varia entre lançamentos não é a maquetação mas as condições comerciais — quanto custa a coisa, como esse custo é calculado e que entrega vai incluída — por isso são essas partes que têm de ser configuração e não código.',
      approach: 'A loja é construída à volta de um produto de cada vez: uma galeria, um bloco de preço e um formulário de encomenda que convivem no desktop e se empilham no telemóvel. O produto, a sua regra de preço e a oferta de entrega mudam a cada lançamento, de modo que a mesma página já vendeu um kit de beleza a 5.900 DA com entrega gratuita e isolamento de viaturas a 750 DA o metro quadrado, a descer para 700 DA acima de dez, com entrega em escritório ou ao domicílio acrescentada à parte. O passo da morada cobre as 58 wilayas e as suas baladiyat, e o telefone é validado contra os formatos argelinos antes de a encomenda ser aceite. As encomendas são escritas no Firestore, e uma página de gestão separada, protegida por Firebase Auth, lista-as com as contagens de pendentes e concluídas e o total de vendas.',
      result:
        'Uma loja que se pode apontar rapidamente a um produto novo, com todas as encomendas num só sítio em vez de espalhadas por mensagens. Como o preço é uma regra e não um número, a mesma página já vendeu algo à unidade e algo ao metro quadrado com um escalão de volume, sem que nenhum fosse um caso especial escrito para ele. Apontar a loja ao produto seguinte é uma alteração de conteúdo — e é essa a diferença entre um lançamento que acontece esta semana e um que espera que um programador fique livre.',
      outcomes: [
        'Uma montra reutilizada para produtos e regras de preço diferentes',
        'Preço fechado e preço ao metro quadrado, com um escalão de volume',
        'Preço expresso como regra: um lançamento novo é configuração, não código',
        'Seleção completa de wilaya e baladiya nas 58 wilayas',
        'Validação de números de telefone argelinos no envio',
        'Painel de administração com estado das encomendas e totais de vendas',
        'Maquetação mobile-first da direita para a esquerda',
      ],
      images: [
        { alt: 'Primeiro lançamento: um kit de beleza a preço fixo com entrega gratuita', caption: 'Lançamento um: um kit de beleza a preço fixo, com entrega gratuita' },
        { alt: 'A mesma página a vender isolamento por metro quadrado', caption: 'Lançamento dois: a mesma página a vender isolamento por metro quadrado' },
        { alt: 'Encomenda de 12 m² que entra no escalão de 700 DA, com a entrega somada ao total', caption: 'Encomenda: 12 m² entram no escalão de 700 DA, com a entrega somada ao total' },
        { alt: 'Área de gestão com cada encomenda, o seu estado e os totais de venda', caption: 'Gestão: cada encomenda com o seu estado, e os totais de venda' },
        { alt: 'Ecrã de entrada na gestão, sobre Firebase Auth', caption: 'Entrada na gestão, sobre Firebase Auth' },
      ],
    },
    'gensior': {
      tag: 'Saúde · Web',
      title: 'Gensior: um site alemão de serviços farmacêuticos',
      metaDescription: 'Um site em alemão para uma consultora farmacêutica de gestão de águas medicinais, com catálogo e pedido de informação.',
      summary: 'Um site em alemão para uma consultora farmacêutica especializada em gestão de águas medicinais, com catálogo de produtos e um percurso de pedido de informação.',
      metric: 'Catálogo e pedidos, sem servidor',
      challenge:
        'Uma consultora num setor regulado precisa de um site que soe credível a farmacêuticos e a municípios, apresente uma gama de produtos e receba pedidos, sem levantar um backend para manter. O público é estreito e especializado: engarrafadores, nascentes termais e serviços municipalizados de águas, que julgam a consultora logo no primeiro parágrafo pelo uso correto, em alemão, do vocabulário da pessoa qualificada e da auditoria GMP. Prosa genérica de agência chumba nesse teste de imediato. A segunda restrição é mais silenciosa: a consultora é uma pessoa só, portanto o que se construir tem de continuar a funcionar durante anos sem ninguém a operá-lo — o que exclui a resposta habitual, um CMS com uma administração para remendar e uma base de dados para salvaguardar.',
      approach:
        'Construído como aplicação React de página única sobre Vite, com as páginas de serviços, o catálogo de produtos e o carrinho como componentes separados e o Framer Motion a tratar das transições, de modo que mudar de secção não custa nenhuma ida e volta e se lê como um gesto deliberado e não como páginas a recarregar. O percurso de contacto e encomenda passa por uma função Netlify em vez de um servidor, e existe por uma única razão: a chave de API do fornecedor de email tem de viver algures que não o navegador, e uma função é a coisa mais pequena que serve. Tudo o resto são ficheiros estáticos numa CDN. O texto alemão está organizado à volta da promessa que a consultora faz de facto — segurança, conformidade e qualidade, da nascente até à libertação — e não à volta de uma lista de funcionalidades.',
      result:
        'Um site que apresenta a consultora e os seus produtos em alemão e encaminha os pedidos para a equipa, publicado sem infraestrutura para operar. Toda a superfície com que um responsável tem de se preocupar é um repositório Git e uma variável de ambiente. Não há servidor que possa ficar por remendar, nem administração para comprometer, nem base de dados para restaurar — o que, para uma prática de uma pessoa, não é tanto uma poupança como a diferença entre um site que ainda funciona daqui a três anos e um que parou sem avisar.',
      outcomes: [
        'Secções de serviços, sobre e produtos em alemão',
        'Catálogo de produtos com percurso de carrinho',
        'Aplicação de página única: mudar de secção não custa ida e volta',
        'Pedidos tratados por uma função serverless, o único sítio onde cabe uma chave de API',
        'Sem base de dados, sem administração, nada para remendar periodicamente',
        'Publicação estática, sem servidor para manter',
      ],
      images: [
        { alt: 'Início da Gensior: título de serviços farmacêuticos sobre uma imagem de água', caption: 'Início: posicionamento em gestão de águas medicinais' },
      ],
    },
    'focuslock': {
      tag: 'Produtividade · Desktop',
      title: 'Focus Lock: ganhe o seu tempo de jogo',
      metaDescription: 'Aplicação de desktop para Windows que mantém bloqueados jogos e aplicações até as tarefas do dia estarem feitas.',
      summary: 'Uma aplicação de desktop para Windows que mantém bloqueados os jogos e as aplicações que escolher até as tarefas do dia estarem feitas, com XP e níveis por as concluir.',
      metric: 'Bloqueio condicionado a tarefas, com XP e níveis',
      challenge:
        'Bloqueadores que apenas proíbem uma aplicação são desligados numa semana. O comportamento só se mantém se aquilo que é bloqueado for algo que se possa reconquistar. Todos os bloqueadores falham da mesma maneira: funcionam enquanto a novidade dura, depois o utilizador desliga-os, porque a única coisa entre ele e o jogo é a sua própria vontade e o software fez de si o adversário. Apertar a imposição não resolve: na sua própria máquina, acaba sempre por ganhar essa discussão. O que sobrevive é mudar o que é a recompensa: algo que se ganha em vez de algo que é retirado.',
      approach:
        'O Focus Lock inverte o bloqueador habitual: em vez de proibir os jogos, guarda-os atrás da lista de tarefas e liberta-os quando o trabalho está feito. O enquadramento está na primeira linha da interface — ganhe o seu tempo de jogo — e o modo de foco é um botão que se carrega, não um horário imposto, o que mantém o utilizador como autor da restrição e não como seu objeto. As tarefas têm prioridade e dão XP ao serem concluídas, o que alimenta níveis e conquistas. Acima da lista há três contadores: nível atual, progresso de XP e tarefas feitas das de hoje, de modo que o estado da barreira se vê antes de começar e não se descobre quando algo se recusa a abrir. É uma aplicação Electron com renderizador React e TypeScript, estado em Zustand e SQLite para armazenamento local duradouro: nada sai da máquina.',
      result:
        'Uma versão Windows funcional, publicada sob licença MIT com guia de contribuição e código de conduta. O código aberto é o padrão certo para esta ferramenta em concreto: software que decide o que pode correr no seu próprio computador é software que devia poder ler. Também não há conta, nem sincronização, nem servidor, portanto não há nada que possa estar inacessível no momento exato em que quer desbloquear algo — uma falha que terminaria para sempre a confiança numa ferramenta de produtividade.',
      outcomes: [
        'Lista de tarefas com prioridades e acompanhamento da conclusão',
        'XP, níveis e conquistas ligados ao trabalho terminado',
        'Modo de foco que tranca as aplicações escolhidas',
        'Três contadores acima da lista: nível, progresso de XP, tarefas de hoje',
        'Modo de foco iniciado de propósito, não imposto por horário',
        'Armazenamento local SQLite, sem conta e sem sincronização',
        'Código aberto sob licença MIT, com guia de contribuição',
      ],
      images: [
        { alt: 'Painel do Focus Lock com o nível, o progresso de XP, as tarefas concluídas e a lista de tarefas', caption: 'O painel: nível, XP e as tarefas do dia' },
      ],
    },
  },
};

export default pt;
