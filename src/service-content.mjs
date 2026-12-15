import { AUDIENCE_PAGES } from "./audience-content.mjs";

// Portuguese service pages (redesign 2026-10). `label` and `intro` also feed the
// Service structured data; `intro` must stay identical to the visible hero lead.
export const SERVICE_PAGES = {
  // Pages per audience (20/11): law firms and notary offices of the Federal District.
  ...AUDIENCE_PAGES.pt,
  sites: {
    path: "/criacao-de-sites/",
    label: "Criação de sites",
    metaTitle: "Criação de sites para empresas | Tetelestai",
    metaDescription: "Site profissional para empresas: várias páginas, versão para celular, SEO e GEO e contato direto. Proposta por escrito, atendimento online em todo o Brasil.",
    eyebrow: "Criação de sites · todo o Brasil",
    heading: "Criação de sites para empresas de todo o Brasil",
    intro: "Um site com várias páginas para apresentar a empresa, explicar cada serviço e transformar visitas em contatos, pedidos e vendas. Preço e prazo vêm por escrito, depois de uma conversa.",
    ctaLabel: "Pedir orçamento do site",
    secondaryLabel: "Ver um site que fizemos",
    waMessage: "Olá! Quero um orçamento de site para o meu negócio.",
    facts: [["O que é", "Site institucional com várias páginas"], ["Para quem", "Empresas de qualquer porte e profissionais"], ["Inclui", "Celular, SEO, GEO e WhatsApp"], ["Preço", "Sob orçamento, por escrito"], ["Prazo", "Combinado na proposta"], ["Onde", "Online, no Brasil e no exterior"]],
    compare: {
      eyebrow: "Site ou landing page?", title: "Escolha pelo que o seu cliente precisa ver",
      options: [
        { badge: "Várias páginas", title: "Site completo", items: ["Uma página para cada serviço", "Galeria, sobre, perguntas e contato", "Mais chances de aparecer no Google para cada serviço", "Pode crescer com blog, agendamento ou versão em inglês"], price: "Sob orçamento", cta: "Pedir orçamento do site" },
        { badge: "Uma página", title: "Landing page", items: ["Uma oferta e uma ação", "Pronta em até 2 dias úteis", "Ideal para mandar no WhatsApp e na bio", "Pode virar um site completo depois"], price: "R$ 297 + R$ 97/mês", cta: "Ver a landing page" },
      ],
    },
    features: {
      eyebrow: "O que entra no site", title: "Feito para vender, não só para existir",
      items: [
        { k: "Páginas", title: "Uma página para cada serviço", text: "Texto claro sobre o que você faz, para quem e quanto custa, com chamada para o WhatsApp em cada página." },
        { k: "Google e IA", title: "SEO e GEO desde o início", text: "Títulos, descrições, dados estruturados e mapa do site para o Google e os assistentes de IA entenderem o que você faz e onde atende." },
        { k: "Celular", title: "Pensado para a tela pequena", text: "Rápido para abrir, fácil de ler e com botões grandes. É no celular que o seu cliente vai ver." },
        { k: "Fotos", title: "Seus trabalhos em destaque", text: "Galeria com fotos e vídeos reais, que mostram o resultado melhor do que qualquer texto." },
        { k: "Contato", title: "WhatsApp com mensagem pronta", text: "O cliente toca no botão e a conversa já começa dizendo de onde ele veio." },
        { k: "Sob medida", title: "Recursos combinados na proposta", text: "Formulários, agendamento, integrações, versão em inglês e até um app iOS ou Android entram quando fazem sentido para o seu negócio." },
      ],
    },
    caseStudy: {
      key: "infinityProject", eyebrow: "Projeto em destaque", title: "Infinity Car Studio: estética automotiva no Guará II",
      items: ["Serviços de lavagem, higienização, polimento, vitrificação e PPF organizados logo no topo.", "Galeria com fotos e vídeos dos carros atendidos.", "Botões de WhatsApp, endereço e respostas para as dúvidas sobre agendamento."],
    },
    how: { eyebrow: "Como funciona", title: "Do primeiro contato ao site no ar" },
    faqTitle: { eyebrow: "Dúvidas", title: "Perguntas sobre criação de sites" },
    faqs: [
      { q: "Quanto custa um site completo?", a: "Depende do número de páginas e dos recursos. O preço sai por escrito depois de uma conversa pelo WhatsApp, junto com o prazo e o que está incluso. Para começar com algo mais simples, a landing page custa R$ 297 de entrada + R$ 97 por mês." },
      { q: "Quanto tempo leva para o site ficar pronto?", a: "O prazo vem na proposta e conta a partir do envio dos textos e das fotos. Uma landing page fica pronta em até 2 dias úteis." },
      { q: "O site aparece no Google e nos assistentes de IA?", a: "O site sai otimizado para SEO e GEO: títulos, descrições, dados estruturados, mapa do site e textos claros, que o Google e assistentes como ChatGPT, Gemini e Perplexity conseguem entender e citar. A posição nos resultados depende também da concorrência e do conteúdo ao longo do tempo." },
      { q: "Preciso ter textos e fotos prontos?", a: "Ajuda juntar o que você já tem. A proposta deixa combinado o que será usado, o que falta preparar e quem cuida de cada parte." },
      { q: "Domínio, hospedagem e manutenção estão inclusos?", a: "No site completo, domínio e hospedagem são pagos à parte. Na landing page, a mensalidade de R$ 97 inclui hospedagem, SSL, backup, uma atualização por mês, relatório mensal e SEO local básico, e o domínio .com.br fica incluso nos primeiros 12 meses, registrado no nome da empresa. Outras mudanças depois da entrega são combinadas conforme a necessidade." },
      { q: "Vocês atendem em todo o Brasil?", a: "Sim. O atendimento é online, para negócios de todo o Brasil e de outros países. A Tetelestai fica em Brasília." },
    ],
    final: { title: "Vamos conversar sobre o seu site?", text: "Conte quais serviços você oferece e para quem. A proposta vem com preço e prazo." },
  },
  landingPages: {
    path: "/criacao-de-landing-pages/",
    label: "Criação de landing pages",
    metaTitle: "Criação de landing page: R$ 297 + R$ 97/mês | Tetelestai",
    metaDescription: "Landing page sob medida: oferta, SEO e GEO, versão para celular e botão de WhatsApp. R$ 297 de entrada + R$ 97/mês, no ar em até 2 dias úteis.",
    eyebrow: "Landing page · R$ 297 + R$ 97/mês",
    heading: "Landing page sob medida: R$ 297 de entrada + R$ 97/mês, no ar em até 2 dias úteis",
    intro: "Uma página com tudo o que o cliente precisa saber antes de chamar no WhatsApp: o que você faz, como funciona e quanto custa.",
    ctaLabel: "Quero minha landing page",
    secondaryLabel: "Ver um exemplo no ar",
    waMessage: "Olá! Quero a landing page de R$ 297 + R$ 97/mês.",
    price: "297.00",
    facts: [["Preço", "R$ 297 na contratação + R$ 97/mês desde o 1º mês"], ["Inclui", "1 página com até 5 seções"], ["Oferta e textos", "Sob medida para o seu negócio"], ["SEO e GEO", "Incluso"], ["Celular e WhatsApp", "Incluso"], ["Prazo", "Até 2 dias úteis após os materiais"], ["Mensalidade", "Hospedagem, SSL, backup e 1 atualização/mês"], ["Domínio .com.br", "12 meses inclusos, no seu nome"]],
    audience: {
      eyebrow: "Para quem é", title: "Para negócios que vendem pela conversa",
      items: [
        { k: "01", title: "Você vende pelo WhatsApp", text: "E precisa de um link para mandar quando o cliente pergunta “como funciona?” ou “quanto custa?”." },
        { k: "02", title: "Você tem uma oferta específica", text: "Um serviço, um produto ou uma campanha que merece uma página só dela." },
        { k: "03", title: "Você ainda não tem site", text: "Comece com uma página bem feita e transforme em site completo quando fizer sentido." },
      ],
    },
    anatomy: {
      eyebrow: "Exemplo de estrutura", title: "As 5 seções que mais ajudam a vender",
      aside: "A estrutura muda conforme o negócio e fica definida na proposta.",
      items: [
        { title: "Abertura", text: "O que você faz, para quem e o botão do WhatsApp." },
        { title: "Serviços ou produto", text: "O que o cliente pode contratar, com preço quando fizer sentido." },
        { title: "Como funciona", text: "Os passos, do primeiro contato à entrega." },
        { title: "Provas", text: "Fotos de trabalhos reais e avaliações de clientes." },
        { title: "Dúvidas e contato", text: "As perguntas que você mais responde no WhatsApp." },
      ],
    },
    caseStudy: {
      // Since 28/10 the live example is Respeitável Feijuca (Carlos); Juju stays in the portfolio.
      key: "feijucaProject", eyebrow: "Exemplo no ar", title: "Respeitável Feijuca",
      text: "A feijoada em vídeo na abertura, um vídeo curto em cada item do combo e a encomenda pelo WhatsApp com a mensagem pronta.",
    },
    how: { eyebrow: "Como funciona", title: "Três passos até a página no ar" },
    faqTitle: { eyebrow: "Dúvidas", title: "Perguntas sobre landing pages" },
    faqs: [
      { q: "A landing page substitui o site da empresa?", a: "Não necessariamente. Ela apresenta uma oferta específica, enquanto o site apresenta o negócio inteiro. As duas podem funcionar juntas, e a landing page pode virar um site depois." },
      { q: "Preciso fazer anúncio?", a: "Não. Você pode mandar o link no WhatsApp, colocar na bio do Instagram e divulgar onde quiser. Se fizer anúncio, a página recebe esse visitante." },
      { q: "O que está incluso na entrada e na mensalidade?", a: "Uma página com até 5 seções, com oferta e textos pensados para o seu negócio, otimizada para SEO e GEO, com versão para celular, botão de WhatsApp e uma rodada de ajustes. Depois, a mensalidade de R$ 97 inclui hospedagem, SSL, backup, uma atualização por mês, relatório mensal e SEO local básico, e o domínio .com.br fica incluso nos primeiros 12 meses, registrado no nome da empresa." },
      { q: "O que é GEO?", a: "É preparar a página para ser entendida e citada por assistentes de IA, como ChatGPT, Gemini e Perplexity: informações objetivas, perguntas respondidas na própria página e dados estruturados. Funciona junto com o SEO do Google." },
      { q: "Formulários e integrações estão inclusos?", a: "Dependem do escopo. Se você precisar coletar dados ou integrar com outro sistema, isso entra na proposta com o preço combinado." },
      { q: "O que eu mando para pedir a proposta?", a: "O que você vende, para quem, de onde vêm os visitantes, o que eles devem fazer na página e se você já tem domínio ou hospedagem." },
      { q: "Como funciona o pagamento?", a: "Na assinatura, você paga R$ 297 (site) + R$ 97 (primeira mensalidade) = R$ 394. Depois, são R$ 97 por mês." },
      { q: "Posso cancelar a mensalidade quando quiser?", a: "Sim. Não há prazo mínimo nem multa: basta avisar com 30 dias de antecedência, e a página fica no ar até o fim do mês pago. Os arquivos do site são da Tetelestai desde o início; se você cancelar, pode comprá-los por 6 mensalidades (R$ 582). O domínio, que já está registrado no nome da empresa, continua com você." },
    ],
    final: { title: "Quer a sua landing page?", text: "Mande uma mensagem contando o que você vende. A proposta vem com preço e prazo." },
  },
};
