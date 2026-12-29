/**
 * Privacidade e termos de uso (PORTUGUÊS, fonte da verdade). Descreve o que a plataforma FAZ de fato:
 * ao mudar o que se guarda ou para quem se envia, atualize este texto e a data `updated`.
 */
export type LegalSection = { heading: string; paragraphs: string[] };

const ptLegal = {
  legal: {
    updatedLabel: "Atualizado em",
    updated: "2026-12-23",
    footerPrivacy: "Privacidade",
    footerTerms: "Termos de uso",
    consentBefore: "Ao criar a conta, você aceita os ",
    consentMiddle: " e a ",
    ownerLabel: "Responsável pelo serviço e pelos dados",
    contactLabel: "Contato",
    contactFallback: "Para exercer os seus direitos, use a página Conta (baixar ou excluir os seus dados).",
    privacyTitle: "Política de privacidade",
    privacyIntro:
      "O ZarpaScholar ajuda estudantes a encontrar bolsas de estudo e a preparar candidaturas. Aqui explicamos, em linguagem simples, que dados guardamos, para quê e o que você pode fazer com eles.",
    privacy: [
      {
        heading: "Que dados guardamos",
        paragraphs: [
          "Conta: nome, e-mail e a senha (guardada só como resumo criptográfico com scrypt; ninguém consegue lê-la).",
          "Perfil acadêmico, se você o preencher: nacionalidade, país onde mora, nível e área de estudo, notas, idiomas e testes, experiência, destinos preferidos e necessidade de financiamento.",
          "Candidaturas: as bolsas que você salva, o estado de cada uma, as listas de documentos, os rascunhos de cartas e os ficheiros que você anexa.",
          "Relatos de erro que você envia sobre uma bolsa.",
          "Dados técnicos: endereço IP e navegador, usados só para segurança (limitar tentativas de login e abuso) e nos registos do servidor."
        ]
      },
      {
        heading: "Para que usamos",
        paragraphs: [
          "Para criar e proteger a sua conta, mostrar as bolsas que mais combinam com o seu perfil, explicar porque você é ou não elegível e guardar o andamento das suas candidaturas.",
          "Não vendemos dados, não mostramos publicidade e não usamos ferramentas de análise ou rastreamento de terceiros."
        ]
      },
      {
        heading: "Busca de bolsas com inteligência artificial",
        paragraphs: [
          "Quando você pede \"Procurar novas bolsas para mim\", enviamos ao Gemini (Google) um resumo do seu perfil: nacionalidade, país onde mora, nível, áreas, destinos, idiomas e necessidade de financiamento. Não enviamos o seu nome, e-mail, notas, documentos nem cartas.",
          "As bolsas encontradas ficam disponíveis para todos os estudantes, sem qualquer ligação a você."
        ]
      },
      {
        heading: "Onde ficam os dados e quem os trata",
        paragraphs: [
          "Base de dados e ficheiros: Supabase (PostgreSQL), na União Europeia (Irlanda).",
          "Servidores do site e da API: Render, na União Europeia (Frankfurt).",
          "E-mail de redefinição de senha: enviado por um serviço de e-mail transacional, só com o seu endereço e o link.",
          "Estes fornecedores tratam os dados apenas para prestar o serviço ao ZarpaScholar."
        ]
      },
      {
        heading: "Cookies e armazenamento no navegador",
        paragraphs: [
          "Usamos um cookie de sessão (para você continuar ligado, válido por até 30 dias) e um cookie com o idioma escolhido. Ambos são necessários ao funcionamento e não servem para rastrear.",
          "Edições ainda não salvas de formulários ficam temporariamente no armazenamento da aba do navegador e desaparecem quando a aba é fechada."
        ]
      },
      {
        heading: "Quanto tempo guardamos",
        paragraphs: [
          "Enquanto a sua conta existir. Ao excluir a conta, apagamos de imediato o perfil, as candidaturas, os documentos, os rascunhos e as sessões.",
          "Sessões expiram sozinhas; links de redefinição de senha valem 1 hora e só uma vez."
        ]
      },
      {
        heading: "Os seus direitos",
        paragraphs: [
          "Você pode ver e corrigir os seus dados a qualquer momento, baixar uma cópia completa (Conta → Baixar meus dados) e excluir a conta e tudo o que ela contém (Conta → Excluir conta).",
          "Estes direitos seguem as leis de proteção de dados aplicáveis, como o RGPD (Portugal e União Europeia), a LGPD (Brasil) e as leis de Angola, Moçambique, Cabo Verde e dos demais países lusófonos."
        ]
      },
      {
        heading: "Menores de idade",
        paragraphs: ["A plataforma destina-se a quem tem 16 anos ou mais. Abaixo dessa idade, use-a com a autorização de um responsável."]
      },
      {
        heading: "Mudanças nesta política",
        paragraphs: ["Se mudarmos o que fazemos com os dados, atualizamos esta página e a data no topo. Mudanças importantes serão avisadas no site."]
      }
    ] as LegalSection[],
    termsTitle: "Termos de uso",
    termsIntro: "Ao criar uma conta ou usar o ZarpaScholar, você concorda com estes termos.",
    terms: [
      {
        heading: "O que o serviço oferece",
        paragraphs: [
          "Uma lista de bolsas de estudo, recomendações de acordo com o seu perfil, verificação de elegibilidade e ferramentas para organizar candidaturas. O uso é gratuito para estudantes."
        ]
      },
      {
        heading: "Informação sobre bolsas",
        paragraphs: [
          "Reunimos informação de fontes oficiais, em parte com ajuda de inteligência artificial. Bolsas marcadas como \"não verificadas\" ainda não foram conferidas por uma pessoa.",
          "Prazos, valores e requisitos podem mudar sem aviso. Confirme sempre no site oficial da bolsa antes de se candidatar. A compatibilidade e a elegibilidade mostradas são uma orientação, não uma garantia de aprovação.",
          "O ZarpaScholar não concede bolsas nem decide candidaturas: quem decide é a entidade que oferece cada bolsa."
        ]
      },
      {
        heading: "A sua conta",
        paragraphs: [
          "Use informação verdadeira, mantenha a senha em segredo e não partilhe a conta. Você é responsável pelo que envia (documentos, cartas e relatos).",
          "Não envie conteúdo ilegal, de outra pessoa sem autorização, ou que tente prejudicar o serviço."
        ]
      },
      {
        heading: "Uso aceitável",
        paragraphs: [
          "Não é permitido tentar aceder a dados de outras pessoas, sobrecarregar o serviço com pedidos automáticos ou copiar o conteúdo em massa."
        ]
      },
      {
        heading: "Disponibilidade",
        paragraphs: [
          "Fazemos o possível para manter o serviço disponível e os seus dados seguros, mas não garantimos funcionamento sem interrupções. Guarde cópias dos documentos importantes."
        ]
      },
      {
        heading: "Encerramento",
        paragraphs: [
          "Você pode excluir a sua conta a qualquer momento. Podemos suspender contas que violem estes termos."
        ]
      },
      {
        heading: "Mudanças nestes termos",
        paragraphs: ["Podemos atualizar estes termos; a data no topo indica a versão em vigor. Continuar a usar o serviço depois de uma mudança significa aceitar a nova versão."]
      }
    ] as LegalSection[]
  }
};

export default ptLegal;
