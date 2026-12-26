// Pages per audience (approved by Carlos on 2026-11-20): law firms and notary and registry offices (cartórios) of the
// Federal District, each with its own address, title and WhatsApp message. They only deepen what the homepage and
// llms.txt already state (pains, four fronts, three steps, entry price, OAB Provimento 205/2021, Código de Normas):
// no new case, figure or promise. The steps, the fronts and the price card are read from HOME, so they cannot drift.
// `label` and `intro` feed the Service structured data; `intro` must stay identical to the visible hero lead.

import { HOME } from "./home-content.mjs";

const NB = " "; // non-breaking space between "R$" and the amount

// Answers shared with the homepage FAQ are taken from it by their question.
function homeFaq(locale, question) {
  const item = HOME[locale].faqs.find(faq => faq.q === question);
  if (!item) throw new Error(`Homepage FAQ not found: ${question}`);
  return item;
}

const PT = {
  advocacia: {
    kind: "audience",
    path: "/advocacia/",
    label: "IA e automação para advocacia",
    serviceArea: "Distrito Federal",
    metaTitle: "IA e WhatsApp para escritórios de advocacia do DF | Tetelestai",
    metaDescription: "Atendimento inicial no WhatsApp e pedidos de retorno para escritórios de advocacia do DF. A equipe confirma o horário. Diagnóstico grátis.",
    eyebrow: "Advocacia · Distrito Federal",
    heading: "IA e WhatsApp para escritórios de advocacia do DF",
    intro: "No primeiro atendimento pelo WhatsApp, a pessoa pode pedir um retorno e dizer se prefere manhã ou tarde. O escritório confirma o horário. O agente não responde consulta jurídica.",
    ctaLabel: "Pedir diagnóstico grátis no WhatsApp",
    headerCta: "Pedir diagnóstico",
    secondaryLabel: "Ver como funciona",
    waMessage: "Olá! Quero o diagnóstico de IA e automação para o meu escritório.",
    facts: [
      ["Para quem", "Escritórios de advocacia do DF"],
      ["Primeiro passo", "Diagnóstico grátis, de 30 a 45 minutos"],
      ["Preço", `A partir de R$${NB}2.500 de implantação + R$${NB}500 por mês`],
      ["WhatsApp", "Só pela API oficial, sem disparo em massa"],
      ["Regra da OAB", "Provimento 205/2021"],
      ["Dados", "Acessos definidos no projeto"],
    ],
    pains: {
      eyebrow: "O que trava hoje", title: "Três situações que tomam tempo do escritório",
      items: [
        { k: "Atendimento", title: "O cliente chama à noite e fica sem resposta.", text: "A IA identifica o assunto. Se o cliente pedir um retorno e ainda não tiver indicado o turno, ela pergunta se ele prefere manhã ou tarde." },
        { k: "Agenda", title: "A agenda vive em mensagens soltas.", text: "A IA registra a preferência de turno. O escritório combina o horário com o cliente." },
        { k: "Dúvidas", title: "O cliente tem uma dúvida jurídica.", text: "O agente oferece atendimento pela equipe sem avaliar o caso." },
      ],
    },
    limits: {
      eyebrow: "Dentro da regra da OAB", title: "O que o agente faz e o que ele não faz",
      aside: "O Provimento 205/2021 permite o uso para facilitar a comunicação, sem afastar o atendimento pessoal nem a responsabilidade do advogado.",
      does: { badge: "Faz", title: "Organiza o pedido de retorno", items: ["Explica como o escritório funciona.", "Responde às primeiras dúvidas sobre o atendimento.", "Identifica o assunto a partir do que a pessoa já contou.", "Registra o turno de preferência para o retorno. Só pergunta se faltar essa informação. O escritório confirma o horário.", "Oferece atendimento pela equipe."] },
      doesNot: { badge: "Não faz", title: "O que continua com o advogado", items: ["Não responde consulta jurídica.", "Não fala de honorários.", "Não solicita documentos nem substitui o atendimento pessoal.", "Não faz disparo em massa."] },
    },
    how: { eyebrow: "Como funciona", title: "Do diagnóstico à operação, em três passos" },
    offer: { eyebrow: "O que entregamos", title: "Quatro frentes. O escritório escolhe por onde começar." },
    faqTitle: { eyebrow: "Dúvidas", title: "Perguntas de escritórios de advocacia" },
    faqs: [
      homeFaq("pt", "Escritório de advocacia pode usar atendimento automático?"),
      { q: "O agente responde dúvidas jurídicas?", a: "Não. Ele identifica o assunto geral e oferece atendimento pela equipe. Não responde consulta jurídica e não fala de honorários." },
      { q: "Onde ficam os dados dos clientes do escritório?", a: "Depende das ferramentas usadas no projeto. Antes de ativar, identificamos quais plataformas processam as mensagens, onde ficam salvas e quem pode acessá-las." },
      homeFaq("pt", "Quanto custa?"),
      homeFaq("pt", "Preciso trocar o número do WhatsApp?"),
      homeFaq("pt", "E se eu quiser cancelar?"),
      { q: "Vocês garantem mais clientes?", a: "Não. A proposta é facilitar o primeiro atendimento e reduzir tarefas repetitivas. Os resultados dependem também da rotina da sua equipe." },
    ],
    final: { title: "Peça o diagnóstico do seu escritório.", text: "Em 30 a 45 minutos, conversamos sobre o que sua equipe repete todos os dias e o que dá para automatizar." },
  },
  cartorios: {
    kind: "audience",
    path: "/cartorios/",
    label: "IA e automação para cartórios",
    serviceArea: "Distrito Federal",
    metaTitle: "IA e WhatsApp para cartórios do DF | Tetelestai",
    metaDescription: "Atendimento pelo WhatsApp para cartórios do DF. A IA indica a lista de documentos aprovada pelo cartório e oferece atendimento humano. Diagnóstico grátis.",
    eyebrow: "Cartórios · Distrito Federal",
    heading: "IA e WhatsApp para cartórios do DF",
    intro: "O atendimento inicial no WhatsApp informa o horário da equipe e indica o link da lista de documentos definida pelo cartório. Se a dúvida exigir análise, a IA pergunta se a pessoa quer falar com a equipe.",
    ctaLabel: "Pedir diagnóstico grátis no WhatsApp",
    headerCta: "Pedir diagnóstico",
    secondaryLabel: "Ver como funciona",
    waMessage: "Olá! Quero o diagnóstico de IA e automação para o meu cartório.",
    facts: [
      ["Para quem", "Cartórios do DF"],
      ["Primeiro passo", "Diagnóstico grátis, de 30 a 45 minutos"],
      ["Preço", `A partir de R$${NB}2.500 de implantação + R$${NB}500 por mês`],
      ["WhatsApp", "Só pela API oficial, sem disparo em massa"],
      ["Regras", "Código de Normas dos cartórios do DF"],
      ["Ferramentas", "Na conta da serventia"],
    ],
    pains: {
      eyebrow: "O que trava hoje", title: "Três situações que tomam tempo da serventia",
      items: [
        { k: "Balcão", title: "O balcão responde as mesmas perguntas o dia todo.", text: "O atendimento inicial informa o horário da equipe e indica o link da lista do cartório." },
        { k: "Ata notarial", title: "Transcrever conversa para ata notarial toma horas.", text: "Em um serviço separado, o Exato Teor organiza texto, áudio e mídia para o escrevente conferir." },
        { k: "Agenda", title: "Os atos são marcados por telefone.", text: "A IA oferece atendimento humano e aguarda a resposta. O cartório confirma a data e o horário." },
      ],
    },
    limits: {
      eyebrow: "Dentro das regras da serventia", title: "O que a automação faz e o que ela não faz",
      aside: "Seguimos o Código de Normas dos cartórios do DF no que a automação pode e não pode fazer.",
      does: { badge: "Faz", title: "Orienta e oferece atendimento", items: ["Informa o horário da equipe.", "Indica o link da lista aprovada pelo cartório, quando disponível.", "Explica que a equipe confirma o horário do ato.", "Só encaminha a conversa se a pessoa pedir ou aceitar falar com a equipe."] },
      doesNot: { badge: "Não faz", title: "O que continua com a serventia", items: ["Não substitui a conferência do escrevente.", "Não decide se um documento emitido no exterior pode ser usado.", "O cartório não cobra nada em nosso nome.", "Não faz disparo em massa."] },
    },
    product: {
      eyebrow: "Serviço separado", title: "Exato Teor",
      text: "Produto da TETELESTAI no ar. Transcreve conversas de WhatsApp para ata notarial, com texto, áudio e mídia organizados para conferência.",
      link: { label: "Conhecer o Exato Teor", href: "https://exatoteor.com.br/" },
    },
    how: { eyebrow: "Como funciona", title: "Do diagnóstico à operação, em três passos" },
    offer: { eyebrow: "O que entregamos", title: "Quatro frentes. A serventia escolhe por onde começar." },
    faqTitle: { eyebrow: "Dúvidas", title: "Perguntas de cartórios" },
    faqs: [
      { q: "O cartório cobra alguma coisa em nome da Tetelestai?", a: "Não. O cartório não cobra nada em nosso nome. As ferramentas ficam na conta da serventia, sob a responsabilidade do titular." },
      { q: "O que o atendimento inicial responde?", a: "Para uma procuração, indica o link da lista aprovada pelo cartório. Se a pessoa perguntar se pode usar um documento emitido no exterior, a IA oferece atendimento pela equipe e aguarda a resposta. O cartório confirma a data e o horário do ato." },
      { q: "Como o Exato Teor entra no trabalho do cartório?", a: "O Exato Teor é um produto separado da TETELESTAI que transcreve conversas de WhatsApp para ata notarial e entrega texto, áudio e mídia organizados para o escrevente conferir." },
      { q: "Quais regras a automação segue?", a: "Seguimos o Código de Normas dos cartórios do DF no que a automação pode e não pode fazer. O WhatsApp é automatizado só pela API oficial, sem disparo em massa." },
      { q: "Onde ficam os dados de quem procura o cartório?", a: "Depende das ferramentas usadas no projeto. Antes de ativar, identificamos quais plataformas processam as mensagens, onde ficam salvas e quem pode acessá-las." },
      homeFaq("pt", "Quanto custa?"),
      homeFaq("pt", "Preciso trocar o número do WhatsApp?"),
      homeFaq("pt", "E se eu quiser cancelar?"),
      { q: "Vocês garantem mais atos?", a: "Não. A proposta é facilitar o primeiro atendimento e reduzir tarefas repetitivas. Os resultados dependem também da rotina da sua equipe." },
    ],
    final: { title: "Peça o diagnóstico do seu cartório.", text: "Em 30 a 45 minutos, conversamos sobre o que sua equipe repete todos os dias e o que dá para automatizar." },
  },
};

const EN = {
  advocacia: {
    kind: "audience",
    path: "/en/law-firms/",
    label: "AI and automation for law firms",
    serviceArea: "Distrito Federal",
    metaTitle: "AI and WhatsApp for law firms in Brasília | Tetelestai",
    metaDescription: "WhatsApp inquiries and callback requests for law firms in the Federal District. The office confirms the time. Free diagnosis.",
    eyebrow: "Law firms · Federal District",
    heading: "AI and WhatsApp for law firms in the Federal District",
    intro: "People can request a callback on WhatsApp and say whether they prefer morning or afternoon. The firm confirms the time. The assistant does not give legal advice.",
    ctaLabel: "Request a free diagnosis on WhatsApp",
    headerCta: "Request a diagnosis",
    secondaryLabel: "See how it works",
    waMessage: "Hello! I'd like the AI and automation diagnosis for my law firm.",
    facts: [
      ["Who it's for", "Law firms in the Federal District"],
      ["First step", "Free diagnosis, 30 to 45 minutes"],
      ["Price", `From R$${NB}2,500 in setup + R$${NB}500 per month`],
      ["WhatsApp", "Official API only, no mass messaging"],
      ["Bar Association rule", "OAB Provimento 205/2021"],
      ["Data", "Access agreed for the project"],
    ],
    pains: {
      eyebrow: "What gets stuck today", title: "Three situations that take the firm's time",
      items: [
        { k: "Service", title: "The client messages at night and gets no answer.", text: "The assistant identifies the topic. If the client asks for a callback without giving a preference, it asks whether morning or afternoon works best." },
        { k: "Calendar", title: "The calendar lives in scattered messages.", text: "The assistant records the client’s preference. The firm agrees on a time with the client." },
        { k: "Questions", title: "The client has a legal question.", text: "The assistant offers to put the client in touch with the team without assessing the case." },
      ],
    },
    limits: {
      eyebrow: "Within the Bar Association rule", title: "What the agent does and what it does not do",
      aside: "The Brazilian Bar Association's (OAB) Provimento 205/2021 allows its use to ease communication, without replacing personal service or the lawyer's responsibility.",
      does: { badge: "It does", title: "Organizes callback requests", items: ["Explains how the firm works.", "Answers first questions about the service.", "Identifies the topic using what the client has already shared.", "For callbacks, it records the client’s preference and asks only if the client hasn’t given one. The firm confirms the time.", "Offers to connect the client with the team."] },
      doesNot: { badge: "It does not", title: "What stays with the lawyer", items: ["It does not answer legal consultations.", "It does not discuss fees.", "It does not request documents or replace personal service.", "It does not send mass messages."] },
    },
    how: { eyebrow: "How it works", title: "From diagnosis to operation, in three steps" },
    offer: { eyebrow: "What we deliver", title: "Four fronts. The firm chooses where to start." },
    faqTitle: { eyebrow: "FAQ", title: "Questions from law firms" },
    faqs: [
      homeFaq("en", "Can a law firm use automated customer service?"),
      { q: "Does the agent answer legal questions?", a: "No. It identifies the general topic and offers to connect the client with the team. It does not give legal advice or discuss fees." },
      { q: "Where is the data of the firm's clients kept?", a: "That depends on the tools used in the project. Before activation, we identify which platforms process messages, where they are stored and who can access them." },
      homeFaq("en", "How much does it cost?"),
      homeFaq("en", "Do I need to change my WhatsApp number?"),
      homeFaq("en", "What if I want to cancel?"),
      { q: "Do you guarantee more clients?", a: "No. The aim is to help with first contact and reduce repetitive tasks. Results also depend on how your team works." },
    ],
    final: { title: "Request the diagnosis for your firm.", text: "In 30 to 45 minutes, we discuss what your team does repeatedly and what could be automated." },
  },
  cartorios: {
    kind: "audience",
    path: "/en/notary-offices/",
    label: "AI and automation for notary offices",
    serviceArea: "Distrito Federal",
    metaTitle: "AI and WhatsApp for notary offices in Brasília | Tetelestai",
    metaDescription: "WhatsApp support for notary offices in the Federal District. The assistant shares the approved document checklist and offers help from staff. Free diagnosis.",
    eyebrow: "Notary offices · Federal District",
    heading: "AI and WhatsApp for notary offices in the Federal District",
    intro: "The WhatsApp assistant shares staff hours and a link to the checklist approved by the notary office. If a question requires review, the assistant asks whether the person wants to speak to the team.",
    ctaLabel: "Request a free diagnosis on WhatsApp",
    headerCta: "Request a diagnosis",
    secondaryLabel: "See how it works",
    waMessage: "Hello! I'd like the AI and automation diagnosis for my notary office.",
    facts: [
      ["Who it's for", "Notary and registry offices in the Federal District"],
      ["First step", "Free diagnosis, 30 to 45 minutes"],
      ["Price", `From R$${NB}2,500 in setup + R$${NB}500 per month`],
      ["WhatsApp", "Official API only, no mass messaging"],
      ["Rules", "Federal District notary offices' Code of Norms"],
      ["Tools", "In the office's own account"],
    ],
    pains: {
      eyebrow: "What gets stuck today", title: "Three situations that take the office's time",
      items: [
        { k: "Counter", title: "The counter answers the same questions all day.", text: "The assistant shares staff hours and a link to the checklist approved by the notary office." },
        { k: "Notarial record", title: "Transcribing a conversation for a notarial record takes hours.", text: "Exato Teor is a separate service that organizes text, audio and media for the clerk to check." },
        { k: "Calendar", title: "Notarial acts are booked by phone.", text: "The assistant offers to connect the person with staff and waits for a reply. The office confirms the date and time." },
      ],
    },
    limits: {
      eyebrow: "Within the office's rules", title: "What the automation does and what it does not do",
      aside: "We follow the Federal District notary offices' Code of Norms on what automation can and cannot do.",
      does: { badge: "It does", title: "Provides information and offers help", items: ["Shares staff hours.", "Shares a link to the approved checklist when available.", "Explains that the office handles appointment requests.", "Only refers a conversation to staff if the person asks or accepts the offer."] },
      doesNot: { badge: "It does not", title: "What stays with the office", items: ["It does not replace the clerk's check.", "It does not decide whether a document issued abroad is valid.", "The office charges nothing in our name.", "It does not send mass messages."] },
    },
    product: {
      eyebrow: "Separate service", title: "Exato Teor",
      text: "A TETELESTAI product that is live. It transcribes WhatsApp conversations for notarial records, with text, audio and media organized for checking.",
      link: { label: "Learn about Exato Teor (Portuguese)", href: "https://exatoteor.com.br/" },
    },
    how: { eyebrow: "How it works", title: "From diagnosis to operation, in three steps" },
    offer: { eyebrow: "What we deliver", title: "Four fronts. The office chooses where to start." },
    faqTitle: { eyebrow: "FAQ", title: "Questions from notary offices" },
    faqs: [
      { q: "Does the notary office charge anything in Tetelestai's name?", a: "No. The notary office charges nothing in our name. The tools stay in the account of the office (serventia), under the responsibility of its titular notary." },
      { q: "What does the first-contact service answer?", a: "For a power of attorney, it links to the checklist approved by the office. If a document was issued abroad, the assistant offers to put the person in touch with staff and waits for their answer. The office confirms the date and time." },
      { q: "Where does Exato Teor fit in the office's work?", a: "Exato Teor is a separate TETELESTAI product that transcribes WhatsApp conversations for notarial records and delivers text, audio and media organized for the clerk to check." },
      { q: "Which rules does the automation follow?", a: "We follow the Federal District notary offices' Code of Norms on what automation can and cannot do. WhatsApp is automated only through the official API, with no mass messaging." },
      { q: "Where is the data of the people who contact the office kept?", a: "That depends on the tools used in the project. Before activation, we identify which platforms process messages, where they are stored and who can access them." },
      homeFaq("en", "How much does it cost?"),
      homeFaq("en", "Do I need to change my WhatsApp number?"),
      homeFaq("en", "What if I want to cancel?"),
      { q: "Do you guarantee more notarial acts?", a: "No. The aim is to help with first contact and reduce repetitive tasks. Results also depend on how your team works." },
    ],
    final: { title: "Request the diagnosis for your notary office.", text: "In 30 to 45 minutes, we discuss what your team does repeatedly and what could be automated." },
  },
};

export const AUDIENCE_PAGES = { pt: PT, en: EN };
export const AUDIENCE_KEYS = Object.keys(PT);
