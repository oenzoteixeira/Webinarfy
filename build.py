from pathlib import Path
from html import escape

DIST = Path(__file__).resolve().parent / "dist"
DEMO = "https://webinarfy-studio-enzog.autumnorangutan8.chatgpt.site/"
PAGES = [
    ("plataforma", "Plataforma"),
    ("recursos", "Recursos"),
    ("solucoes", "Soluções"),
    ("sobre", "Sobre"),
    ("integracoes", "Integrações"),
    ("faq", "FAQ"),
]

def icon(name):
    return f'<i data-lucide="{name}" aria-hidden="true"></i>'

def link(label, url, style="button"):
    return f'<a class="{style}" href="{url}">{label}{icon("arrow-up-right" if url == DEMO else "arrow-right")}</a>'

def nav(current):
    return "".join(f'<a href="{slug}.html"{" aria-current=page" if slug == current else ""}>{label}</a>' for slug, label in PAGES)

def cta():
    return f'''<section class="closing wrap"><div class="closing-inner">
    <h2>Veja como é por dentro.</h2><p>Navegue por um painel de exemplo e explore o funil, os filtros e os indicadores de um webinar.</p>
    {link("Abrir dashboard de teste", DEMO)}</div></section>'''

def layout(slug, title, description, body):
    logo = '<span class="wordmark"><img src="assets/brand.png" alt="Webinarfy"></span>'
    return f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#07100f">
<title>{escape(title)} · Webinarfy</title>
<meta name="description" content="{escape(description, quote=True)}">
<link rel="stylesheet" href="style.css">
<script defer src="assets/lucide.js"></script><script defer src="site.js"></script>
</head>
<body class="{'agent-layout' if slug == 'index' else ''}">
<a class="skip" href="#main">Pular para o conteúdo</a>
{'<a class="announcement" href="#por-dentro">Conheça a Webinarfy por dentro →</a>' if slug == 'index' else ''}<header class="masthead"><div class="navbar">
<a href="./" class="logo" aria-label="Webinarfy — Início">{logo}</a>
<button class="menu" type="button" aria-label="Abrir menu" aria-controls="navigation" aria-expanded="false">{icon("menu")}</button>
<nav id="navigation" aria-label="Principal">{nav(slug)}<a href="./#precos">Preços</a></nav>
{link("Ver demo", DEMO, "button nav-cta")}
</div></header>
<main id="main">{body}</main>
<footer><div class="wrap footer-grid"><div><a href="./" class="logo" aria-label="Webinarfy — Início">{logo}</a>
<p>Uma plataforma para planejar webinars e acompanhar resultados.</p></div>
<nav aria-label="Rodapé">{nav(slug)}<a href="./#precos">Preços</a></nav><div>{link("Dashboard de teste", DEMO, "text-link")}</div>
</div><div class="wrap footer-base">© 2026 Webinarfy</div></footer>
</body></html>'''

def subhero(label, title, copy):
    return f'''<section class="subhero"><div class="wrap"><a class="crumb" href="./">Início</a><span class="crumb-divider">/</span><span class="crumb">{label}</span>
      <h1>{title}</h1><p>{copy}</p></div></section>'''

def cards(items):
    return '<div class="cards">'+''.join(f'''<article><div class="feature-icon {tone}">{icon(symbol)}</div>
    <h3>{title}</h3><p>{copy}</p>{link("Explorar", href, "text-link") if href else ""}</article>'''
    for symbol, tone, title, copy, href in items)+'</div>'

steps = [
    ("01", "Prepare o webinar", "Defina o formato, organize o conteúdo e monte a página de inscrição.", "panels-top-left"),
    ("02", "Organize a campanha", "Planeje os pontos de contato com o público e organize os fluxos da campanha.", "workflow"),
    ("03", "Leia os resultados", "Compare visitas, inscrições, presença e vendas para entender como o público avançou.", "chart-no-axes-combined"),
]

features = [
    ("clapperboard", "mint", "Webinars e vídeos", "Organize o conteúdo e acompanhe seus eventos de um só lugar.", "recursos.html#webinars"),
    ("workflow", "lavender", "Páginas e automações", "Estruture inscrições, campanhas e fluxos de comunicação em torno do evento.", "recursos.html#automacoes"),
    ("chart-no-axes-combined", "gold", "Relatórios e conversão", "Acompanhe a jornada do público e compare os resultados entre períodos.", "recursos.html#relatorios"),
]

def step_list():
    return '<div class="steps">'+''.join(f'<article><span class="step-index">{n}</span><div class="step-copy"><h3>{title}</h3><p>{desc}</p></div>{icon(symbol)}</article>' for n, title, desc, symbol in steps)+'</div>'

def dashboard_preview():
    kpis = [("Faturamento","R$ 48.750","wallet"),("Inscritos","1.250","users-round"),("Participantes","900","play"),("Vendas","125","shopping-bag")]
    return f'''<div class="preview" aria-label="Prévia ilustrativa do painel">
    <div class="preview-top"><div class="window-dots"><b></b><b></b><b></b></div><div>{icon("layout-dashboard")} Visão geral</div><span>Dados de exemplo</span></div>
    <div class="preview-body"><aside aria-hidden="true"><strong>Workspace</strong><span class="active">{icon("layout-dashboard")} Dashboard</span><span>{icon("clapperboard")} Webinars</span><span>{icon("workflow")} Automações</span><span>{icon("chart-no-axes-combined")} Relatórios</span></aside>
    <div class="preview-content"><div class="preview-heading"><strong>Resultados dos seus webinars</strong><span>{icon("calendar-days")} Este mês</span></div>
    <div class="preview-kpis">{"".join(f'<div><span>{icon(symbol)} {label}</span><strong>{value}</strong></div>' for label, value, symbol in kpis)}</div>
    <div class="preview-panels"><div class="preview-revenue"><strong>Receita ao longo do tempo</strong><div class="bars" aria-hidden="true">{"".join(f'<b style="--size:{height}%"></b>' for height in [24,31,27,45,39,51,48,63,57,74,68,83,77,97])}</div></div>
    <div class="preview-attendance"><strong>Presença</strong><div class="ring"><span>72%</span></div></div></div></div></div></div>'''

def journey_demo():
    stages = [
        ("Inscrições", "user-round-plus", "Página de inscrição", "Quem visita a página pode se inscrever para receber os detalhes do webinar.", ["Página publicada", "Formulário enviado", "Inscrição confirmada"]),
        ("Campanha", "workflow", "Fluxo de comunicação", "Organize os pontos de contato entre a inscrição e a apresentação.", ["Inscrição recebida", "Confirmação preparada", "Lembrete programado"]),
        ("Resultados", "chart-no-axes-combined", "Funil do webinar", "Compare as etapas para descobrir onde os participantes avançaram.", ["1.250 inscritos", "900 participantes", "125 vendas"]),
    ]
    tabs, panels = [], []
    for index, (label, symbol, title, copy, events) in enumerate(stages):
        tabs.append(f'<button type="button" role="tab" id="journey-tab-{index}" aria-controls="journey-panel-{index}" aria-selected="{str(index == 0).lower()}" tabindex="{0 if index == 0 else -1}">{icon(symbol)} {label}</button>')
        rows = "".join(f'<li style="--step:{i}">{icon("check")} {event}</li>' for i, event in enumerate(events))
        panels.append(f'<div class="journey-panel" role="tabpanel" id="journey-panel-{index}" aria-labelledby="journey-tab-{index}" tabindex="0"{" hidden" if index else ""}><h2>{title}</h2><p>{copy}</p><ol>{rows}</ol></div>')
    return f'<div class="journey"><div class="journey-head"><span>{icon("radio")} Fluxo do webinar</span><small>DEMONSTRAÇÃO</small></div><div class="journey-tabs" role="tablist" aria-label="Etapas do webinar">{"".join(tabs)}</div>{"".join(panels)}</div>'

def product_screens():
    return f"""
<section class="section product-band" id="por-dentro"><div class="wrap product-screens">
  <div class="section-heading"><h2>Organize o webinar, automatize o fluxo e acompanhe os resultados.</h2></div>
  <div class="product-grid">
  <article class="screen-showcase">
    <div class="screen-copy"><h3>Monte a página do evento.</h3><p>Apresente o tema, a data e o conteúdo do seu webinar em uma página de inscrição.</p><ul class="product-points"><li>Página do evento</li><li>Formulário de inscrição</li><li>Prévia para celular</li></ul>{link("Conhecer páginas", "recursos.html#paginas", "text-link")}</div>
    <div class="screen-stage signup-stage"><div class="screen-window">
      <div class="screen-toolbar"><span>{icon("panels-top-left")} Prévia da inscrição</span><button type="button" data-device aria-pressed="false">Ver no celular {icon("smartphone")}</button></div>
      <div class="signup-preview"><span>AULA ONLINE · EXEMPLO</span><strong>Planeje seu próximo lançamento.</strong><p>Quinta-feira · 19h</p><a href="recursos.html#paginas">Conhecer páginas {icon("arrow-right")}</a></div>
    </div>
    </div>
  </article>
  <article class="screen-showcase">
    <div class="screen-copy"><h3>Acompanhe cada ação do fluxo.</h3><p>Conecte as etapas de confirmação e lembrete em uma sequência de comunicação.</p><ul class="product-points"><li>Confirmação de inscrição</li><li>Fluxos de comunicação</li><li>Lembretes do webinar</li></ul>{link("Conhecer automações", "recursos.html#automacoes", "text-link")}</div>
    <div class="screen-stage flow-stage"><div class="screen-window">
      <div class="screen-toolbar"><span>{icon("workflow")} Fluxo de confirmação</span><button type="button" data-run>Simular fluxo {icon("play")}</button></div>
      <ol class="flow-nodes"><li>{icon("user-round-plus")} Inscrição recebida</li><li>{icon("mail")} Confirmação preparada</li><li>{icon("bell")} Lembrete programado</li></ol>
      <progress max="3" value="0" aria-label="Progresso da simulação"></progress><p class="flow-status" role="status">Pronto para simular</p>
    </div>
    </div>
  </article>
  <article class="screen-showcase">
    <div class="screen-copy"><h3>Veja onde o público avançou.</h3><p>Acompanhe inscrições, presença e vendas. Os dados da prévia são ilustrativos.</p><ul class="product-points"><li>Indicadores de audiência</li><li>Funil de conversão</li><li>Comparação entre períodos</li></ul>{link("Abrir dashboard de teste", DEMO, "text-link")}</div>
    <div class="screen-stage results-stage"><div class="screen-window">
      <div class="screen-toolbar"><span>{icon("chart-no-axes-combined")} Conversão por etapa</span><label><span class="visually-hidden">Métrica</span><select data-metric><option value="audience">Audiência</option><option value="sales">Vendas</option></select></label></div>
      <div class="demo-bars" aria-live="polite"></div>
    </div>
    </div>
  </article>
</div></div></section>
"""

def example_carousel():
    examples = [
        ("Lançamento de curso", "Apresente a oferta ao final do webinar e acompanhe quem chegou até ela.", "rocket", "solucoes.html#lancamentos"),
        ("Masterclass", "Use inscrições e taxa de presença para avaliar o interesse em um tema.", "graduation-cap", "solucoes.html#aulas"),
        ("Demonstração de produto", "Mostre o produto em ação e compare o engajamento das edições.", "presentation", "solucoes.html#demonstracoes"),
    ]
    slides = "".join(f'<article class="example-slide"{" hidden" if i else ""}><div class="example-image">{icon(symbol)}</div><div class="example-content"><h3>{title}</h3><p>{copy}</p>{link("Ver aplicação", href, "text-link")}</div></article>' for i,(title,copy,symbol,href) in enumerate(examples))
    return f'<section class="section wrap examples"><div class="section-heading"><h2>Webinars na prática.</h2></div>{slides}<div class="slide-controls"><button type="button" data-slide="-1" aria-label="Exemplo anterior">{icon("arrow-left")}</button><span role="status" class="slide-position">1 / 3</span><button type="button" data-slide="1" aria-label="Próximo exemplo">{icon("arrow-right")}</button></div></section>'

integration_columns = [
    [("TikTok Pixel","chart-no-axes-column","#69dfdc"), ("Webhook","webhook","#fa776e"), ("Hotmart","flame","#ff855b"), ("Hubla","boxes","#e4e9ee"), ("ManyChat","messages-square","#bdabf8"), ("Google Tag Manager","tag","#6baaff")],
    [("Sellflux","flask-conical","#d2b3fa"), ("Keap","sprout","#92db8f"), ("WhatsApp","message-circle","#6cdd9a"), ("Script personalizado","code-xml","#c7d7dd"), ("Kiwify","circle-dollar-sign","#6bdca2"), ("FirePay","wallet","#6bc9ea")],
    [("Kommo","contact-round","#c2a3ff"), ("ActiveCampaign","send","#8aa8ff"), ("VK Metrics","activity","#cbd4dc"), ("Eduzz","layers","#eaca70"), ("The Members","users-round","#98acff"), ("Facebook Pixel","scan-line","#7ca6ff")],
]

def integration_cards(columns):
    groups = []
    for column in columns:
        cards = "".join(
            f'<li class="integration-card" style="--tool-color:{color}"><span class="integration-icon">{icon(symbol)}</span><span>{name}</span></li>'
            for name, symbol, color in column
        )
        groups.append(f'<ul class="integration-stack">{cards}</ul>')
    return '<div class="integration-cards">' + "".join(groups) + '</div>'

def capability_card(title, copy, visual, extra=""):
    return f"""<article class="capability-card" {extra}>
<div class="capability-visual" aria-hidden="true">{visual}</div>
<div class="capability-copy"><h3>{title}</h3><p>{copy}</p></div></article>"""

def capability_nodes(items, variant):
    return f'<div class="capability-nodes {variant}">' + "".join(
        f'<span>{icon(symbol)}{label}</span>' for symbol, label in items
    ) + '</div>'

def registration_motion():
    return f"""<div class="registration-motion">
      <div class="registration-scene registration-page">
        <div class="registration-heading">{icon("panels-top-left")} Página do evento<span></span></div>
        <div class="registration-page-body"><div class="registration-cover">{icon("play")}</div>
        <div class="registration-lines"><b></b><b></b><b></b></div></div>
        <div class="registration-cta">Reservar meu lugar {icon("arrow-right")}</div>
      </div>
      <div class="registration-scene registration-form">
        <div class="registration-heading">{icon("list")} Formulário</div>
        <div class="registration-field"><small>Nome</small><div><span class="registration-typed">Ana Silva</span></div></div>
        <div class="registration-field"><small>E-mail</small><div><span class="registration-typed">ana@exemplo.com</span></div></div>
        <div class="registration-submit">{icon("check")} Inscrição enviada</div>
      </div>
      <div class="registration-scene registration-contacts">
        <div class="registration-heading">{icon("users-round")} Inscritos <span class="registration-count">+1</span></div>
        <div class="registration-contact"><span class="registration-avatar">JP</span><div><b>João Pedro</b><small>Inscrição confirmada</small></div>{icon("check")}</div>
        <div class="registration-contact registration-new"><span class="registration-avatar">AS</span><div><b>Ana Silva</b><small>Acabou de se inscrever</small></div>{icon("check")}</div>
        <div class="registration-contact"><span class="registration-avatar">MC</span><div><b>Maria Costa</b><small>Inscrição confirmada</small></div>{icon("check")}</div>
      </div>
      <div class="registration-cursor">{icon("mouse-pointer-2")}</div>
      <div class="registration-steps"><span>Página</span><i></i><span>Formulário</span><i></i><span>Inscritos</span></div>
    </div>"""

integrations_home = f"""<section class="section capability-section" aria-labelledby="capabilities-title">
<div class="wrap capability-wrap">
  <h2 id="capabilities-title">Recursos para seus webinars</h2>
  <div class="capability-grid">
    {capability_card("Páginas de inscrição", "Apresente seu evento e reúna as inscrições em um só lugar.", registration_motion())}
    {capability_card("Fluxos de campanha", "Estruture a comunicação da confirmação ao lembrete.", capability_nodes([("user-round-plus", "Inscrição recebida"), ("mail", "Confirmação"), ("bell", "Lembrete")], "node-flow"))}
    {capability_card("Gestão de webinars", "Organize o conteúdo e acompanhe o andamento de cada edição.", capability_nodes([("clapperboard", "Webinar"), ("video", "Conteúdo"), ("calendar-days", "Programação")], "node-list"))}
    {capability_card("Relatórios e conversão", "Compare inscrições, presença e vendas para entender onde o público avançou.", capability_nodes([("users-round", "Inscrições"), ("play", "Presença"), ("shopping-bag", "Vendas")], "node-report"))}
    {capability_card("Integrações", "Explore ferramentas de rastreamento, pagamentos, marketing e automação.", '<div class="integration-motion-slot"></div>', 'id="integracoes"')}
  </div>
  <div class="capability-link">{link("Ver todas as integrações", "integracoes.html", "text-link")}</div>
</div></section>"""

integrations = subhero("Integrações", "Integrações da Webinarfy.", "Catálogo de referência para planejar as conexões do seu webinar.") + f"""
<section class="section wrap integrations-directory">
<p class="integration-note">A disponibilidade de cada conexão na Webinarfy ainda precisa ser confirmada.</p>
{integration_cards(integration_columns)}
</section>
{cta()}"""

def pricing_section():
    plans = [
        ("Essencial", 99, "Para quem está organizando os primeiros webinars.", ["Páginas de inscrição", "Gestão de webinars", "Indicadores de audiência"]),
        ("Profissional", 249, "Para quem realiza webinars com frequência.", ["Recursos do Essencial", "Fluxos de campanha", "Relatórios de conversão"]),
        ("Equipe", 499, "Para operações com vários eventos.", ["Recursos do Profissional", "Organização de múltiplos eventos", "Visão geral dos resultados"]),
    ]
    cards_html = "".join(f"""<article class="price-card{' featured' if name == 'Profissional' else ''}">
      <h3>{name}</h3><p>{description}</p>
      <div class="price-value"><strong>R$ {price}</strong><span> / mês</span></div>
      <ul>{"".join(f'<li>{icon("check")}{feature}</li>' for feature in features)}</ul>
      {link("Explorar demonstração", DEMO, "button price-button")}
    </article>""" for name, price, description, features in plans)
    return f"""<section class="section pricing-section" id="precos" aria-labelledby="pricing-title"><div class="wrap">
      <div class="section-heading"><h2 id="pricing-title">Planos e preços</h2><p>Valores e recursos ilustrativos para esta demonstração.</p></div>
      <div class="price-grid">{cards_html}</div>
    </div></section>"""

def problem_cards():
    items = [
        ("panels-top-left", "Inscrições dispersas", "Páginas, formulários e contatos acabam em lugares diferentes."),
        ("repeat-2", "Tarefas repetidas", "Cada edição traz confirmações, lembretes e etapas para acompanhar."),
        ("chart-no-axes-combined", "Pouca visibilidade", "Sem acompanhar o funil, fica difícil saber onde o público deixou de avançar."),
    ]
    return '<div class="problem-cards">' + ''.join(
        f'<article class="problem-card"><button class="problem-toggle" type="button" aria-expanded="false" aria-controls="problem-copy-{symbol}"><span class="problem-icon">{icon(symbol)}</span><span class="problem-title">{title}{icon("plus")}</span></button><div class="problem-description" id="problem-copy-{symbol}" aria-hidden="true"><div><p>{copy}</p></div></div></article>'
        for symbol, title, copy in items
    ) + '</div>'

problem_title = "Organizar um webinar envolve mais do que preparar a apresentação."
problem_words = " ".join(f'<span>{word}</span>' for word in problem_title.split())

home = f'''<section class="reference-hero" data-layout="0">
<div class="reference-intro"><h1>Transforme seus webinars em<br>novas oportunidades</h1>
<p>Organize inscrições, campanhas e resultados em um só lugar.<br>Acompanhe a jornada do público da primeira visita à venda.</p>
<div class="actions">{link("Conhecer a plataforma","plataforma.html","button ghost")}{link("Abrir demonstração",DEMO)}</div></div>
<div class="reference-visuals"><div class="hero-demo">{journey_demo()}</div><div class="hero-photo" role="img" aria-label="Vales montanhosos ao amanhecer"></div></div>
<button type="button" class="layout-switch" data-layout-switch>{icon("refresh-cw")} Alternar layout</button>
</section>
<section class="reference-ticker" aria-label="Etapas da operação">
<div class="ticker-track"><div>✦ Páginas de inscrição　　✦ Webinars　　✦ Campanhas　　✦ Automações　　✦ Relatórios　　</div><div aria-hidden="true">✦ Páginas de inscrição　　✦ Webinars　　✦ Campanhas　　✦ Automações　　✦ Relatórios　　</div></div></section>
<section class="section wrap reference-problem"><h2 class="scroll-headline">{problem_words}</h2>{problem_cards()}</section>
{product_screens()}
<section class="section wrap reference-impact"><div class="section-heading"><h2>Resultados que você pode medir.</h2><p>Dados de exemplo de um webinar.</p></div>
<div class="impact-grid"><article><strong data-count="1250">1.250</strong><span>Inscrições</span></article><article><strong data-count="900">900</strong><span>Participantes</span></article><article><strong data-count="125">125</strong><span>Vendas</span></article></div></section>
{integrations_home}
<section class="section wrap home-solutions"><div class="section-heading"><h2>Uma plataforma. Vários tipos de webinar.</h2></div>{cards([
("rocket","gold","Lançamentos","Apresente uma oferta e acompanhe quantas pessoas avançam até a venda.","solucoes.html#lancamentos"),
("graduation-cap","mint","Aulas e masterclasses","Organize inscrições e avalie o comparecimento nas suas aulas online.","solucoes.html#aulas"),
("presentation","lavender","Demonstrações de produto","Mostre seu produto na prática e acompanhe o interesse do público.","solucoes.html#demonstracoes")])}</section>
<section class="section wrap"><div class="section-heading"><h2>O webinar é só<br>uma parte da jornada.</h2><p>Da inscrição à análise, veja o que você pode organizar na Webinarfy.</p></div>{cards(features)}</section>
{example_carousel()}{pricing_section()}<section class="section wrap home-faq" id="perguntas"><div class="section-heading"><h2>Antes do primeiro webinar.</h2></div><div class="faq-list"><details><summary>O que posso explorar na demo? {icon("plus")}</summary><p>O funil de conversão, os indicadores de audiência e os filtros de período, com dados de exemplo.</p></details><details><summary>Para quem é a Webinarfy? {icon("plus")}</summary><p>Para quem organiza lançamentos, aulas e demonstrações de produto pela internet.</p></details></div>{link("Ver todas as perguntas","faq.html","text-link")}</section>{cta()}'''

platform = subhero("Plataforma","Uma plataforma para<br><em>o ciclo do webinar.</em>","Centralize o trabalho de preparar a página de inscrição, organizar a comunicação e acompanhar os resultados.") + f'''
<section class="section wrap">{dashboard_preview()}</section>
<section class="section process"><div class="wrap process-grid"><div class="section-heading"><h2>Como funciona</h2><p>Veja o que você organiza antes, durante e depois do evento.</p></div>{step_list()}</div></section>
<section class="section wrap"><div class="section-heading"><h2>Explore os recursos</h2></div>{cards(features)}</section>{cta()}'''

def detail_sections(items):
    return '<section class="section wrap details-list">'+''.join(f'''<article id="{slug}"><div class="feature-icon {tone}">{icon(symbol)}</div><div><h2>{title}</h2><p>{copy}</p><ul>{"".join(f"<li>{item}</li>" for item in bullets)}</ul></div></article>''' for slug, symbol, tone, title, copy, bullets in items)+'</section>'

resources = subhero("Recursos","Do link de inscrição<br><em>ao funil de vendas.</em>","Conheça os recursos que ajudam a organizar o webinar e entender o comportamento do público.") + detail_sections([
    ("webinars","clapperboard","mint","Webinars e vídeos","Reúna o conteúdo do evento e acompanhe o status dos seus webinars.",["Organize vídeos e informações do evento.","Consulte seus webinars e os dados de cada edição."]),
    ("paginas","panels-top-left","lavender","Páginas e testes A/B","Apresente o evento, compartilhe o link e avalie versões diferentes da página.",["Dê destaque ao tema, à data e ao formulário de inscrição.","Compare versões de páginas para orientar melhorias."]),
    ("automacoes","workflow","gold","Fluxos e campanhas","Organize as etapas de comunicação que acompanham o evento.",["Desenhe fluxos para diferentes etapas da jornada.","Gerencie campanhas recorrentes e grupos de WhatsApp no painel."]),
    ("relatorios","chart-no-axes-combined","mint","Relatórios e conversão","Acompanhe as etapas do funil e identifique onde o público mais avança ou sai.",["Veja visitas, inscrições, presença, ofertas e vendas.","Compare períodos e acompanhe o tempo médio por sessão."]),
]) + cta()

solutions = subhero("Soluções","Webinars para<br><em>objetivos diferentes.</em>","Explore três formas de usar webinars para apresentar, ensinar e conversar com o seu público.") + detail_sections([
    ("lancamentos","rocket","gold","Lançamentos","Apresente a oferta em um evento e acompanhe o caminho até a compra.",["Antes: crie a inscrição e organize a divulgação.","Depois: compare presença, visualizações da oferta e vendas."]),
    ("aulas","graduation-cap","mint","Aulas e masterclasses","Reúna o público para uma aula, workshop ou apresentação de conteúdo.",["Antes: confirme o tema, a agenda e a página da aula.","Depois: use a taxa de presença para avaliar o comparecimento."]),
    ("demonstracoes","presentation","lavender","Demonstrações de produto","Mostre como o produto resolve uma tarefa real e acompanhe a participação.",["Antes: prepare um roteiro com os casos mais relevantes.","Depois: compare dados de inscrição e audiência para ajustar o próximo encontro."]),
]) + cta()

about = subhero("Sobre","Sobre a <em>Webinarfy.</em>","A Webinarfy é uma plataforma para quem usa webinars para ensinar, apresentar produtos ou lançar ofertas.") + '''
<section class="section wrap editorial"><div><h2>Reúne as etapas do webinar em um só lugar.</h2></div><div><p>Um webinar começa no momento em que alguém encontra a página de inscrição. O trabalho continua com a preparação do conteúdo, a comunicação da campanha e a análise de quem realmente participou.</p><p>A Webinarfy reúne esses pontos em um painel para facilitar a organização de cada edição e a leitura dos resultados.</p><p>A plataforma foi pensada para criadores, empresas, especialistas e equipes que organizam apresentações online.</p></div></section>''' + cta()

questions = [
    ("O que é a Webinarfy?","É uma plataforma para organizar webinars, páginas de inscrição, campanhas e relatórios de desempenho."),
    ("Para quem a plataforma é indicada?","Para pessoas e equipes que fazem lançamentos, aulas, masterclasses ou apresentações de produto pela internet."),
    ("Quais indicadores posso explorar?","O painel de demonstração apresenta visitas, inscrições, participantes, visualizações da oferta, vendas e tempo médio por sessão."),
    ("Como posso conhecer a plataforma?",f'Abra a <a href="{DEMO}">dashboard de teste</a> e explore o funil, os relatórios e os filtros de período.'),
    ("Os dados da demo são reais?","A dashboard de teste usa dados ilustrativos para mostrar como os números e os gráficos aparecem na interface."),
]
faq = subhero("FAQ","Perguntas <em>frequentes.</em>","Respostas sobre a plataforma e o painel de demonstração.") + '<section class="section wrap faq-list">' + ''.join(f'<details><summary>{q}{icon("plus")}</summary><p>{a}</p></details>' for q,a in questions)+'</section>'+cta()

content = {
    "index": ("Webinars do início ao resultado", "Conheça a Webinarfy, plataforma para organizar seus webinars e acompanhar os resultados de cada evento.", home),
    "plataforma": ("Plataforma", "Veja como funciona a Webinarfy antes, durante e depois de um webinar.", platform),
    "recursos": ("Recursos", "Explore webinars, páginas, testes A/B, automações e relatórios na Webinarfy.", resources),
    "solucoes": ("Soluções", "Conheça aplicações da Webinarfy para lançamentos, aulas e demonstrações de produtos.", solutions),
    "sobre": ("Sobre", "Conheça a Webinarfy e a proposta por trás da sua plataforma de webinars.", about),
    "integracoes": ("Integrações", "Explore o catálogo de plataformas de referência para a Webinarfy.", integrations),
    "faq": ("Perguntas frequentes", "Tire dúvidas sobre a Webinarfy e explore a dashboard de demonstração.", faq),
}
for slug, (title, description, body) in content.items():
    (DIST / f"{slug}.html").write_text(layout(slug, title, description, body), encoding="utf-8")
