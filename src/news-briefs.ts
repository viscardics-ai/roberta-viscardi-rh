type NewsBrief = { summary: string; text: string }

// Editorial summaries of the original publications, keyed by their portal IDs.
export const newsBriefs: Readonly<Partial<Record<string, NewsBrief>>> = {
  'noticia-1db836076e50f71bd70f35ff': {
    summary: 'Representantes da construção civil levaram ao Ministério do Trabalho dúvidas sobre a transição para a escala 5×2.',
    text: 'Em reunião em Brasília, três comissões da CBIC apresentaram ao Ministério do Trabalho e Emprego um documento com dúvidas técnicas e jurídicas sobre a implantação da nova jornada. A entidade apontou 11 pontos de divergência na interpretação e na aplicação das regras. Paula Montagner, subsecretária do ministério, disse que encaminharia as questões às áreas responsáveis.\n\nO encontro também serviu para apresentar o apoio que a CBIC está preparando para sindicatos e empresas durante a transição. A entidade citou orientações jurídicas, capacitações para negociação coletiva, um checklist e uma calculadora de encargos ainda em desenvolvimento.',
  },
  'noticia-bd4da3abc16f6efe95f62322': {
    summary: 'A construção registrou saldo de 193.494 empregos formais de janeiro a outubro de 2026, segundo dados do Novo Caged analisados pela CBIC.',
    text: 'As obras de infraestrutura registraram o maior saldo entre os segmentos, com 77.415 postos. A construção de edifícios somou 58.272 e os serviços especializados, 57.807. Na comparação com os primeiros dez meses de 2025, somente a infraestrutura ampliou o saldo de vagas entre os três segmentos.\n\nO mês de outubro teve um resultado diferente do acumulado. O setor perdeu 15.486 postos em termos líquidos no mês. Ainda assim, a construção terminou outubro com cerca de 3,14 milhões de vínculos formais, um estoque 2,03% maior que o registrado um ano antes.',
  },
  'noticia-e172ca64730f35ebf1b0cd0f': {
    summary: 'Nas campanhas de dezembro, o Seconci-Rio destacou a prevenção de ISTs e a proteção contra a exposição solar nos canteiros de obras.',
    text: 'O Dezembro Vermelho é dedicado à conscientização sobre o HIV e outras infecções sexualmente transmissíveis. Na reportagem da CBIC, a consultora de saúde Gilda Araújo, do Seconci-Rio, destaca que informação acessível e conversas sem preconceito ajudam a aproximar os trabalhadores dos serviços de orientação e testagem.\n\nO Dezembro Laranja trata da prevenção ao câncer de pele. Para quem passa parte da jornada a céu aberto, a reportagem chama atenção para a exposição solar acumulada. A consultora aponta medidas que envolvem a organização do trabalho, como planejar atividades externas para períodos de menor exposição quando possível e orientar sobre as proteções adequadas à tarefa.',
  },
  'noticia-2b3a5e88fecab5eba25038be': {
    summary: 'A CBIC apresentou materiais para ajudar empresas e sindicatos da construção a preparar a mudança de jornada.',
    text: 'A comissão de relações trabalhistas da CBIC apresentou um checklist para a revisão de acordos e convenções coletivas. A entidade também divulgou uma circular de orientação e informou que mantém uma lista de perguntas frequentes. Uma calculadora para estimar o efeito da mudança nos custos de pessoal ainda estava em desenvolvimento na data da publicação.\n\nNa reunião, a comissão informou que foram registrados 8.753 instrumentos coletivos da construção no Sistema Mediador entre 2023 e 2026. Quase 80% eram acordos coletivos. O levantamento ajuda a entender por que a entidade colocou a negociação com empresas e sindicatos no centro dos preparativos.',
  },
  'noticia-1cae738e0973a96abb37af85': {
    summary: 'O método usado pelo Seconci-Rio na seleção do Elas Constroem será adotado pelas entidades que executam o programa no país a partir de 2027, segundo a CBIC.',
    text: 'O Elas Constroem oferece formação para aproximar mulheres das oportunidades de trabalho na construção. A equipe do Rio desenvolveu seu método após receber mais de 200 inscrições. O processo organiza três etapas, da verificação dos requisitos à análise das condições de participação e à classificação das candidatas elegíveis.\n\nA triagem considera questões como deslocamento, disponibilidade para o curso e rede de apoio. Quando há necessidade de acessibilidade ou outra condição que demande atenção, o caso segue para avaliação da equipe. A decisão final fica com os profissionais responsáveis. A CBIC pretende acompanhar como o método funciona nas diferentes regiões e o que ele revela sobre a permanência das alunas.',
  },
  'noticia-871aee477e72675da74b19b7': {
    summary: 'A CBIC defende que a prevenção de acidentes entre no planejamento das obras e faça parte da estratégia de qualificação do setor.',
    text: 'Em reportagem da entidade, David Fratel, vice-presidente da área de relações trabalhistas, associa melhores condições nos canteiros à redução de afastamentos e interrupções. Ele defende que a organização dos espaços, a prevenção e o treinamento contínuo sejam incorporados à gestão da obra.\n\nA matéria também cita a possibilidade de executar etapas da construção em ambientes industriais, com menor exposição a determinados riscos. Entre as ações de formação e prevenção mencionadas pela CBIC estão as Trilhas Profissionais e a campanha CANPAT Construção, realizada em parceria com o Sesi.',
  },
  'noticia-c3770a815b2e4fd4ab180107': {
    summary: 'O governo anunciou que prepara um decreto sobre a incidência de IOF em novas aplicações em títulos incentivados, entre eles LCI e LCA.',
    text: 'Segundo a Agência Brasil, a equipe econômica informou no anúncio de 7 de dezembro que a medida em preparação se destinava às novas operações. Títulos já comprados pelos investidores ficariam fora da mudança anunciada.\n\nO ministro da Fazenda, Dario Durigan, apresentou uma referência para o cálculo da cobrança, mas a alíquota exata e a lista final de títulos ainda não tinham sido divulgadas. A reportagem distingue o anúncio do governo das condições que o decreto ainda precisaria estabelecer.',
  },
  'noticia-e32e21ed5e1b3426c590be7a': {
    summary: 'Uma portaria do Ministério do Trabalho e Emprego detalha como categorias com jornadas especiais podem organizar compensações e repousos, informa a Agência Brasil.',
    text: 'A reportagem descreve regras para atividades com regimes especiais e para trabalhadores que permanecem fora da base ou do domicílio por mais de sete dias seguidos em razão da operação. A portaria trata da duração do ciclo de trabalho e das condições em que acordos ou convenções coletivas podem definir a compensação de horários e repousos.\n\nA publicação também aborda regras de transição para o teleatendimento e o telemarketing. Nas situações de permanência fora da base, a Agência Brasil relata que o repouso adiado deve ser usufruído após o retorno. A matéria original detalha quais categorias estão abrangidas pelo texto.',
  },
}
