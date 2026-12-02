(function(){
"use strict";
/* Loja de Colchões — loja demonstrativa independente */
const SITE_NAV={
 whatsapp:"",
 endereco:"Informações fictícias — nenhum endereço comercial real.",
 horario:"Horários e canais de atendimento configuráveis em um projeto real.",
 instagram:"perfil-demonstrativo"
};
const SITE_PAGE=document.body.dataset.page||"loja";
const KEY="loja_colchoes_demo_v1";
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const brl=v=>Number(v||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const siteFallbackImage=p=>{const c=(p.categoria||"").toLowerCase();if(c.includes("sof"))return "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85";if(c.includes("cama")||c.includes("banho"))return "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=85";if(c.includes("tapete"))return "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85";return "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85"};
const wa=t=>"#demo-contact";

function nomesDemoProdutos(lista){
 const contadores={};
 return lista.map(p=>{
  const categoria=String(p.categoria||"").toLocaleLowerCase("pt-BR");
  let base="Produto";
  if(categoria.includes("colch"))base="Colchão Modelo";
  else if(categoria.includes("sof"))base="Sofá Modelo";
  else if(categoria.includes("cabece"))base="Cabeceira Modelo";
  else if(categoria.includes("cama")||categoria.includes("banho"))base="Jogo de Cama Modelo";
  else if(categoria.includes("tapete"))base="Tapete Decorativo Modelo";
  const numero=(contadores[base]||0)+1;contadores[base]=numero;
  return {...p,nome:base+" "+String(numero).padStart(2,"0")};
 });
}

const seed={
 produtos:[
  {id:"1",nome:"Colchão Ortopédico Queen",categoria:"Colchões",descricao:"Molas ensacadas e conforto para o dia a dia.",preco:1290,preco_promo:990,foto:"",disponivel:true,destaque_bf:true},
  {id:"2",nome:"Sofá Retrátil 3 Lugares",categoria:"Sofás",descricao:"Tecido suede, assento retrátil e reclinável.",preco:2490,preco_promo:1990,foto:"",disponivel:true,destaque_bf:true},
  {id:"3",nome:"Cabeceira Estofada Casal",categoria:"Cabeceiras",descricao:"Acabamento sofisticado para o quarto.",preco:690,preco_promo:null,foto:"",disponivel:true,destaque_bf:false},
  {id:"4",nome:"Jogo de Cama Algodão",categoria:"Cama e banho",descricao:"Kit completo para deixar o quarto mais confortável.",preco:249,preco_promo:179,foto:"",disponivel:false,destaque_bf:false},
  {id:"5",nome:"Tapete Felpudo 2x1,5m",categoria:"Tapetes",descricao:"Maciez e acabamento para a sala.",preco:159,preco_promo:null,foto:"",disponivel:true,destaque_bf:false}
 ],
 cfg:{bf:true,banner:"Ofertas especiais Loja de Colchões"}
};
let state={...seed};
try{state=JSON.parse(localStorage.getItem(KEY)||"null")||seed}catch(e){}

const products=()=>Array.isArray(state.produtos)?state.produtos:seed.produtos;
const categories=()=>[...new Set(products().map(p=>p.categoria).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
const currentCategory=()=>new URLSearchParams(location.search).get("categoria")||"Todas";

function header(){
 const active=SITE_PAGE==="loja"?"inicio":SITE_PAGE;
 return `<header class="site-header"><div class="header-main wrap">
  <a class="brand" href="index.html" aria-label="Loja de Colchões"><b>COLCHÕES</b><small>DEMONSTRAÇÃO</small></a>
  <div class="header-search"><span>⌕</span><input id="siteSearch" type="search" placeholder="O que você está procurando?"></div>
  <a class="header-whatsapp" href="contato.html"><span>Atendimento</span><b>Fale conosco</b></a>
 </div>
 <nav class="category-nav"><div class="wrap">
  <a href="index.html" class="${active==="inicio"?"selected":""}">Início</a>
  <a href="catalogo.html" class="${active==="catalogo"?"selected":""}">Produtos</a>
  <a href="ofertas.html" class="${active==="ofertas"?"selected":""}">Ofertas</a>
  <a href="sobre.html" class="${active==="sobre"?"selected":""}">A Loja de Colchões</a>
  <a href="atendimento.html" class="${active==="atendimento"?"selected":""}">Nossas lojas</a>
  <a href="fabrica.html" class="${active==="fabrica"?"selected":""}">Fabricação</a>
  <a href="lojas.html" class="${active==="lojas"?"selected":""}">Localização</a>
  <a href="contato.html" class="${active==="contato"?"selected":""}">Fale conosco</a>
 </div></nav></header>`;
}
function footer(){
 return `<footer class="footer"><div class="wrap footer-grid">
  <div><a class="brand footer-brand" href="index.html"><b>COLCHÕES</b><small>DEMONSTRAÇÃO</small></a><p>Conforto, qualidade e atendimento próximo para transformar sua casa.</p></div>
  <div><h4>Atendimento</h4><p>${esc(SITE_NAV.endereco)}</p><p>${esc(SITE_NAV.horario)}</p></div>
  <div><h4>Fale conosco</h4><p><a href="contato.html">Contato</a></p><p><a href="#demo-contact" target="_blank" rel="noopener">@${esc(SITE_NAV.instagram)}</a></p></div>
 </div><div class="wrap footer-bottom"><span>© ${new Date().getFullYear()} Loja de Colchões</span></div></footer>`;
}
function showProductDetails(p){
 const promo=p.preco_promo&&p.preco_promo<p.preco,value=promo?p.preco_promo:p.preco;
 const media=p.video?("<div class=\"product-detail-video\"><video src=\""+esc(p.video)+"\" controls playsinline preload=\"metadata\"></video></div>"):"";
 const image=p.foto?("<img class=\"product-detail-image\" src=\""+esc(p.foto)+"\" alt=\""+esc(p.nome)+"\">"):"";
 $("productDetailOverlay")?.remove();
 document.body.insertAdjacentHTML("beforeend","<div class=\"modal-layer product-detail-overlay\" id=\"productDetailOverlay\"><section class=\"product-detail-modal\"><div class=\"product-detail-head\"><div><span>"+esc(p.categoria||"Produto")+"</span><h2>"+esc(p.nome)+"</h2></div><button class=\"close-btn\" type=\"button\" data-close-product-detail>×</button></div>"+media+image+"<p>"+esc(p.descricao||"")+"</p><strong>"+brl(value)+"</strong><p><a class=\"primary-btn\" href=\""+wa("Olá! Tenho interesse no produto "+p.nome+", no valor de "+brl(value)+".")+" \" target=\"_blank\">Consultar pelo WhatsApp →</a></p></section></div>");
}
function card(p,i=0){
 const promo=p.preco_promo&&p.preco_promo<p.preco;
 const value=promo?p.preco_promo:p.preco;
 const pct=promo?Math.round((1-p.preco_promo/p.preco)*100):0;
 const image=`<img class="${p.foto?"":"editorial-fallback"}" src="${esc(p.foto||siteFallbackImage(p))}" alt="${esc(p.nome)}" loading="lazy">`;
 return `<article class="product-card" style="--delay:${Math.min(i*45,220)}ms"><div class="product-image">${promo?`<span class="discount">-${pct}%</span>`:""}${image}</div><div class="product-body"><span class="product-category">${esc(p.categoria||"Produto")}</span><h3>${esc(p.nome)}</h3><p>${esc(p.descricao||"")}</p><div class="product-price">${promo?`<del>${brl(p.preco)}</del>`:""}<strong>${brl(value)}</strong></div><button class="product-details-btn" type="button" data-product-detail-id="${esc(p.id)}">Ver mais informações ↗</button>${p.disponivel?`<a class="product-cta" href="${wa(`Olá! Tenho interesse no produto ${p.nome}, no valor de ${brl(value)}.`)}" target="_blank" rel="noopener">Consultar pelo WhatsApp <span>→</span></a>`:'<span class="product-unavailable">Indisponível no momento</span>'}</div></article>`;
}
function catalogMarkup(list){
 return list.length?list.map(card).join(""):'<div class="empty-state">Não encontramos produtos para sua busca.</div>';
}
async function loadPageContent(){
  // Catálogo e conteúdo locais: esta versão não consulta banco de dados.
  state.produtos=nomesDemoProdutos(state.produtos||[]);
}
function renderAtendimento(){
 renderHeaderFooter();
 $("conteudo").innerHTML=`<main><section class="page-hero"><div class="wrap"><span class="eyebrow dark">Atendimento demonstrativo</span><h1>Uma experiência de compra simples e próxima.</h1><p>Esta página apresenta como uma loja pode organizar seus canais de atendimento, horários e informações para os clientes.</p></div></section><section class="section wrap"><div class="location-grid"><article class="location-card"><div class="location-card-icon"><i data-lucide="message-circle"></i></div><div><span class="eyebrow dark">Canal de atendimento</span><h2>Fale com a equipe</h2><p>Em um projeto real, este espaço pode receber WhatsApp, telefone e outros canais oficiais.</p><a class="primary-btn" href="#demo-contact">Ver interação demonstrativa <span>→</span></a></div></article><article class="location-card"><div class="location-card-icon"><i data-lucide="clock"></i></div><div><span class="eyebrow dark">Informações</span><h2>Horários e disponibilidade</h2><p>Horários, disponibilidade e dados de contato podem ser configurados conforme a necessidade da loja.</p></div></article></div></section></main>`;
 window.lucide?.createIcons?.();
}
function renderFabrica(){
 renderHeaderFooter();
 $("conteudo").innerHTML=`<main><section class="page-hero"><div class="wrap"><span class="eyebrow dark">Qualidade e conforto</span><h1>Detalhes que fazem a diferença.</h1><p>Uma página institucional para apresentar diferenciais, materiais, cuidados e informações sobre os produtos de uma loja.</p></div></section><section class="section wrap"><div class="factory-gallery"><div class="factory-empty"><i data-lucide="layers"></i><h2>Conteúdo institucional demonstrativo</h2><p>Fotos, vídeos e informações da empresa podem ser adicionados em uma versão personalizada.</p></div></div><div class="institutional-cta"><h2>Uma vitrine que apresenta mais do que produtos</h2><p>Conteúdo organizado para ajudar os visitantes a conhecer a loja e seus diferenciais.</p><a class="primary-btn" href="catalogo.html">Explorar catálogo <span>→</span></a></div></section></main>`;
 window.lucide?.createIcons?.();
}
function renderLojas(){
 renderHeaderFooter();
 $("conteudo").innerHTML=`<main><section class="page-hero"><div class="wrap"><span class="eyebrow dark">Experiência da loja</span><h1>Informações organizadas em um só lugar.</h1><p>Uma página demonstrativa para apresentar unidades, regiões atendidas e informações úteis — sem divulgar endereços de empresas reais.</p></div></section><section class="section wrap"><div class="location-grid"><article class="location-card"><div class="location-card-icon"><i data-lucide="map-pin"></i></div><div><span class="eyebrow dark">Exemplo de unidade</span><h2>Unidade demonstrativa 01</h2><p>Endereço fictício a ser substituído pelos dados do cliente na versão comercial.</p></div></article><article class="location-card"><div class="location-card-icon"><i data-lucide="map-pin"></i></div><div><span class="eyebrow dark">Exemplo de unidade</span><h2>Unidade demonstrativa 02</h2><p>Informações de localização podem ser apresentadas em cartões e mapas personalizados.</p></div></article></div></section></main>`;
 window.lucide?.createIcons?.();
}
function renderHeaderFooter(){ $("cabecalho").innerHTML=header(); $("rodape").innerHTML=footer(); }
function renderCatalogo(){
 renderHeaderFooter();
 const cat=currentCategory();
 $("conteudo").innerHTML=`<main><section class="page-hero"><div class="wrap"><span class="eyebrow dark">Catálogo</span><h1>Produtos para sua casa</h1><p>Explore a coleção da Loja de Colchões e encontre a opção certa para cada ambiente.</p></div></section><section class="section wrap"><div class="catalog-toolbar"><div><span class="eyebrow dark">Encontre o que procura</span><h2>Nosso catálogo</h2></div><div class="catalog-search"><span>⌕</span><input id="catalogSearch" type="search" placeholder="Buscar produto..."></div></div><div class="mobile-filter"><button class="mobile-filter-toggle" id="mobileFilterToggle" type="button" aria-expanded="false" aria-controls="catalogFilters"><span>Filtrar por categoria</span><span class="mobile-filter-icon">＋</span></button><div class="filter-row" id="catalogFilters"><a class="filter-chip ${cat==="Todas"?"active":""}" href="catalogo.html">Todos</a>${categories().map(c=>`<a class="filter-chip ${cat===c?"active":""}" href="catalogo.html?categoria=${encodeURIComponent(c)}">${esc(c)}</a>`).join("")}</div></div><div class="product-grid" id="catalogGrid"></div></section></main>`;
 const draw=()=>{const q=($("catalogSearch")?.value||"").toLowerCase().trim();const list=products().filter(p=>p.disponivel&&(cat==="Todas"||p.categoria===cat)&&(!q||`${p.nome} ${p.descricao||""} ${p.categoria||""}`.toLowerCase().includes(q)));$("catalogGrid").innerHTML=catalogMarkup(list)};
 $("catalogSearch").addEventListener("input",draw);draw();
}
function renderOfertas(){
 renderHeaderFooter();
 const list=state.cfg?.bf===false?[]:products().filter(p=>p.destaque_bf&&p.disponivel);
 $("conteudo").innerHTML=`<main><section class="page-hero"><div class="wrap"><span class="eyebrow dark">Seleção especial</span><h1>Ofertas da Loja de Colchões</h1><p>${esc(state.cfg?.banner||"Condições especiais em produtos selecionados.")}</p></div></section><section class="section wrap"><div class="product-grid" id="offersGrid">${catalogMarkup(list)}</div></section></main>`;
}
function renderSobre(){
 renderHeaderFooter();
 $("conteudo").innerHTML=`<main><section class="page-hero"><div class="wrap"><span class="eyebrow dark">Sobre a loja</span><h1>Conforto para todos os ambientes.</h1><p>Uma apresentação institucional fictícia para demonstrar como uma loja pode contar sua história, apresentar sua proposta e aproximar clientes.</p></div></section><section class="about-section"><div class="wrap about-grid"><div><span class="eyebrow dark">Nossa proposta</span><h2>Escolha com calma. Compre com confiança.</h2><p>Uma vitrine digital organizada, com informações claras, catálogo por categorias e detalhes de cada produto.</p><a class="primary-btn" href="contato.html">Conheça o atendimento <span>→</span></a></div><div class="about-card"><b>Projeto demonstrativo</b><span>Marca, produtos e informações fictícias.<br><br>Layout adaptável para diferentes lojas e necessidades.</span></div></div></section></main>`;
}
function renderContato(){
 renderHeaderFooter();
 $("conteudo").innerHTML=`<main><section class="page-hero"><div class="wrap"><span class="eyebrow dark">Atendimento</span><h1>Fale com a loja.</h1><p>Os canais abaixo são exemplos visuais. Nenhuma mensagem será enviada a uma empresa real.</p></div></section><section class="section wrap contact-page"><div class="contact-grid"><a class="contact-card contact-whatsapp" href="#demo-contact"><span class="contact-icon">WA</span><div><small>Canal demonstrativo</small><h2>Converse com a loja</h2><p>Em uma implantação real, este botão pode abrir o WhatsApp oficial do estabelecimento.</p><strong>Testar interação →</strong></div></a><a class="contact-card" href="#demo-contact"><span class="contact-icon">@</span><div><small>Rede social</small><h2>Perfil demonstrativo</h2><p>O endereço das redes sociais seria configurado pelo responsável pela loja.</p><strong>Ver exemplo →</strong></div></a></div><div class="contact-info"><div><span>Identificação</span><strong>Projeto demonstrativo — marca fictícia</strong></div><div><span>Atendimento</span><strong>Não há canal comercial conectado nesta versão.</strong></div></div></section></main>`;
}
function renderHome(){
 const available=products().filter(p=>p.disponivel);
 const offers=available.filter(p=>p.destaque_bf);
 renderHeaderFooter();
 $("conteudo").innerHTML=`
 <main>
  <section class="hero"><div class="wrap hero-grid"><div><span class="eyebrow">Loja de Colchões • Demonstração</span><h1>Seu descanso merece o melhor.</h1><p>Colchões, sofás, cabeceiras e produtos para deixar sua casa mais confortável.</p><div class="hero-actions"><a class="primary-btn" href="catalogo.html">Ver produtos <span>→</span></a><a class="text-btn" href="contato.html">Conhecer atendimento</a></div></div><div class="hero-visual"><img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=90" alt="Quarto aconchegante com cama e decoração contemporânea"><div class="hero-visual-caption"><span>CONFORTO PARA SUA CASA</span><strong>Escolha com calma.</strong></div></div></div></section>
  <section class="trust-section"><div class="wrap trust-grid"><a class="trust-card" href="atendimento.html"><span class="trust-icon"><i data-lucide="messages-square"></i></span><div><strong>Atendimento demonstrativo</strong><small>Veja como os canais de contato podem ser apresentados.</small></div><span class="trust-arrow">↗</span></a><a class="trust-card" href="fabrica.html"><span class="trust-icon"><i data-lucide="layers"></i></span><div><strong>Detalhes dos produtos</strong><small>Conheça os recursos de uma vitrine digital.</small></div><span class="trust-arrow">↗</span></a><a class="trust-card" href="lojas.html"><span class="trust-icon"><i data-lucide="map-pinned"></i></span><div><strong>Informações organizadas</strong><small>Veja exemplos de páginas institucionais.</small></div><span class="trust-arrow">↗</span></a></div></section>
  <section class="section wrap" id="produtos"><div class="section-heading"><div><span class="eyebrow dark">Conheça a coleção</span><h2>Nossos produtos</h2><p>Explore exemplos de produtos e categorias.</p></div><a href="catalogo.html" class="outline-btn">Ver catálogo</a></div>
   <div class="filter-row">${categories().map(c=>`<a class="filter-chip" href="catalogo.html?categoria=${encodeURIComponent(c)}">${esc(c)}</a>`).join("")}</div>
   <div class="product-grid">${catalogMarkup(available.slice(0,4))}</div>
  </section>
  ${offers.length?`<section class="offer-section" id="ofertas"><div class="wrap"><div class="offer-heading"><div><span class="eyebrow dark">Seleção especial</span><h2>Ofertas em destaque</h2><p>Alguns produtos com condições especiais.</p></div><a href="ofertas.html" class="outline-btn">Ver ofertas</a></div><div class="product-grid">${catalogMarkup(offers)}</div></div></section>`:""}
  <section class="about-section" id="sobre"><div class="wrap about-grid"><div><span class="eyebrow dark">Sobre o projeto</span><h2>Uma vitrine digital completa.</h2><p>Este projeto demonstra como uma loja pode apresentar seus produtos, organizar categorias e destacar ofertas em uma experiência simples e responsiva.</p><a class="primary-btn" href="contato.html">Conheça o atendimento <span>→</span></a></div><div class="about-card"><b>Projeto demonstrativo</b><span>Marca, produtos e informações fictícias. Estrutura adaptável para diferentes lojas e necessidades.</span></div></div></section>
 </main>`;
 window.lucide?.createIcons?.();
}
function loaderDone(){const x=$("pageLoader");if(!x)return;requestAnimationFrame(()=>setTimeout(()=>{x.classList.add("hidden");setTimeout(()=>x.remove(),260)},430));}
document.addEventListener("keydown",e=>{
 if(e.key==="Escape")document.querySelector("#productDetailOverlay")?.remove();
});
document.addEventListener("click",e=>{if(e.target.closest('a[href="#demo-contact"]')){e.preventDefault();window.alert("Esta é uma interação demonstrativa. Nenhum contato real está conectado.");return;}const filterToggle=e.target.closest("#mobileFilterToggle");if(filterToggle){const panel=$("catalogFilters"),expanded=filterToggle.getAttribute("aria-expanded")==="true";filterToggle.setAttribute("aria-expanded",String(!expanded));panel?.classList.toggle("is-open",!expanded);filterToggle.querySelector(".mobile-filter-icon").textContent=expanded?"＋":"−";return}const d=e.target.closest("[data-product-detail-id]");if(d){const p=products().find(x=>String(x.id)===String(d.dataset.productDetailId));if(p)showProductDetails(p);return}if(e.target.closest("[data-close-product-detail]")||e.target.id==="productDetailOverlay")$("productDetailOverlay")?.remove()});
function initSite(){
 if(SITE_PAGE==="catalogo")renderCatalogo();
 else if(SITE_PAGE==="ofertas")renderOfertas();
 else if(SITE_PAGE==="sobre")renderSobre();
 else if(SITE_PAGE==="contato")renderContato();
 else if(SITE_PAGE==="atendimento")renderAtendimento();
 else if(SITE_PAGE==="fabrica")renderFabrica();
 else if(SITE_PAGE==="lojas")renderLojas();
 else renderHome();
 loaderDone();
}
setTimeout(async()=>{try{await loadPageContent();initSite()}catch(error){console.error('Falha ao iniciar a navegação:',error);loaderDone()}},0);

})();
