// Gera o site pronto na pasta dist/ a partir de conteudo/ (textos), src/ (visual e código) e public/ (imagens, fontes).
// Uso: node build.mjs        (ou: npm run build)
import fs from 'node:fs';
import path from 'node:path';

const raiz = path.dirname(new URL(import.meta.url).pathname);
const ler = f => JSON.parse(fs.readFileSync(path.join(raiz, 'conteudo', f), 'utf8'));
const site = ler('site.json');
const produtos = ler('produtos.json');
const pecas = ler('pecas-secador.json');
const empresa = ler('empresa.json');
const representantes = ler('representantes.json');
const instagram = ler('instagram.json');
const perguntas = ler('perguntas.json');

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const linhas = arr => arr.map(t => `<span class="ln">${esc(t)}</span>`).join('');
const preencher = (v, dica = 'preencher') => v ? esc(v) : `<span class="fill">${esc(dica)}</span>`;
const url = site.dominio.replace(/\/$/, '') + '/';
const E = site.empresa;

// ---------- blocos de HTML gerados a partir do conteúdo ----------
const painelAbas = produtos.map((p, i) =>
  `<button class="tab${i ? '' : ' on'}" data-i="${i}" type="button" role="tab" aria-selected="${!i}"><b>${esc(p.aba)}</b><small>${esc(p.subtitulo)}</small></button>`).join('');

const painelConteudo = produtos.map((p, i) => `<div class="pane"${i ? ' hidden' : ''}>
 <div class="mh"><div><span class="chip">${esc(p.selo)}</span><h3 style="margin-top:12px">${esc(p.nome)}</h3><p>${esc(p.descricao)}</p></div><img class="pimg" src="${esc(p.imagem)}" alt="${esc(p.imagem_alt)}"></div>
 <div class="kpis">${p.especificacoes.map(([k, v]) => `<div class="kpi"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
 <div class="low"><div class="card"><h4>Vantagens</h4><ul class="adv">${p.vantagens.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>
 <div class="card"><h4>${p.comparativo.length ? 'Comparativo' : 'Atendimento'}</h4>${p.comparativo.length
    ? `<div class="bars">${p.comparativo.map(([r, w, v]) => `<div class="bar"><span>${esc(r)}</span><span>${esc(v)}</span><i style="--w:${Number(w)}%"></i></div>`).join('')}</div>`
    : `<p class="para" style="font-size:14px">Projeto, instalação e assistência técnica no Brasil, a partir de ${esc(E.cidade)}.</p>`}<p class="note">${esc(p.nota_comparativo)}</p><a class="pill dark" style="margin-top:14px" href="#contato">Pedir cotação</a></div></div>
</div>`).join('\n');

const produtosLista = produtos.map(p => `<article class="prow"><div class="ph" data-model="${esc(p.modelo3d)}"><div class="seg"><button type="button" class="on" data-v="foto">Foto</button><button type="button" data-v="3d">3D</button></div><img src="${esc(p.imagem)}" alt="${esc(p.imagem_alt)}" decoding="async"><div class="v3d"><span class="h3d">Passe o mouse para desmontar</span><p class="n3d">${p.nota_3d}</p></div></div>
<div><span class="code">${esc(p.aba)}</span><h3>${esc(p.nome)}</h3><p>${esc(p.descricao)}</p><div class="specs">${p.especificacoes.map(([k, v]) => `<span>${esc(k)}: ${esc(v)}</span>`).join('')}</div><a class="pill white" href="#contato">Pedir cotação</a></div></article>`).join('\n');


// ---------- ícones das redes sociais (inclui WhatsApp) ----------
const ICONES = {
  facebook: ['Facebook', '<path fill="currentColor" d="M9.1 23.69v-7.98H6.63v-3.67H9.1v-1.58c0-4.09 1.85-5.98 5.86-5.98.4 0 .96.04 1.47.1.39.04.78.11 1.14.2v3.32a8.6 8.6 0 0 0-1.39-.05c-.7 0-1.26.1-1.67.31-.29.15-.52.36-.68.62-.26.42-.38 1-.38 1.75v1.3h3.92l-.39 2.1-.28 1.57h-3.25v8.24C19.4 23.24 24 18.18 24 12.04 24 5.42 18.63.04 12 .04S0 5.42 0 12.04c0 5.63 3.87 10.35 9.1 11.65Z"/>'],
  linkedin: ['LinkedIn', '<path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/>'],
  instagram: ['Instagram', '<g fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.6"/><circle cx="12" cy="12" r="4.6"/></g><circle cx="17.6" cy="6.4" r="1.4" fill="currentColor"/>'],
};
const redesIcones = (classe) => `<div class="redes ${classe}">` +
  Object.entries(E.redes).filter(([k, v]) => v && ICONES[k]).map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener" aria-label="${E.nome} no ${ICONES[k][0]}" title="${ICONES[k][0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[k][1]}</svg></a>`).join('') +
  `<a href="https://wa.me/${esc(E.whatsapp_numero)}?text=${encodeURIComponent(E.whatsapp_mensagem || '')}" target="_blank" rel="noopener" aria-label="${E.nome} no WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.34m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z"/></svg></a></div>`;

const blocos = {
  cabecalho_seo: '',
  abertura_titulo: linhas(site.abertura.titulo),
  tecnologia_titulo: linhas(site.tecnologia.titulo),
  solucao_titulo: linhas(site.solucao.titulo),
  painel_abas: painelAbas,
  painel_conteudo: painelConteudo,
  produtos_lista: produtosLista,
  pecas: pecas.map(p => `<li data-id="${esc(p.id)}"><b>${esc(p.nome)}</b><span>${esc(p.texto)}</span></li>`).join(''),
  linha_do_tempo: empresa.linha_do_tempo.map(l => `<li><b>${esc(l.ano)}</b><span>${esc(l.texto)}</span></li>`).join(''),
  feiras: empresa.feiras.map(f => `<div class="fair"><small>${esc(f.data)}</small><b>${esc(f.nome)}</b></div>`).join(''),
  representantes: representantes.map(r => `<div class="rep"><small>${esc(r.regiao)}</small><b>${esc(r.nome)}</b><span>${esc(r.telefone)}</span><span>${esc(r.email)}</span></div>`).join(''),
  instagram: instagram.map(g => `<a class="ig" href="${esc(g.link)}" target="_blank" rel="noopener"><img src="${esc(g.imagem)}" alt="${esc(g.legenda)}, post da ${esc(E.nome)} no Instagram" width="640" height="640" decoding="async">${g.video ? '<i>Vídeo</i>' : ''}<span>${esc(g.legenda)}<small>${esc(g.data)}</small></span></a>`).join(''),
  perguntas: perguntas.map(q => `<details><summary><h3 style="font-size:inherit;font-weight:400;letter-spacing:-.01em">${esc(q.pergunta)}</h3></summary><p>${esc(q.resposta)}</p></details>`).join(''),
  wa_link: `https://wa.me/${E.whatsapp_numero}?text=${encodeURIComponent(E.whatsapp_mensagem || '')}`,
  wa_icone: '<svg class="wa-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.34m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z"/></svg>',
  redes_topo: redesIcones('topo'), redes_contato: redesIcones('contato-redes'), redes_rodape: redesIcones('rodape'),
  opcoes_equipamento: produtos.map(p => `<option>${esc(p.nome_seo)}</option>`).join(''),
  f_razao: preencher(E.razao_social), f_cnpj: preencher(E.cnpj),
  f_prazo: preencher(site.privacidade.prazo_cotacoes, 'definir prazo, ex.: 2 anos'),
  f_dpo: preencher(site.privacidade.encarregado_nome, 'preencher nome'),
  f_dpo_email: preencher(site.privacidade.encarregado_email, 'preencher e-mail'),
};

// ---------- SEO: metatags e dados estruturados (schema.org) ----------
const org = {
  '@type': ['Organization', 'LocalBusiness'], '@id': url + '#empresa', name: E.nome, url, logo: url + 'assets/logo-blue-air.webp', image: url + site.seo.imagem_compartilhar,
  description: site.seo.descricao, email: E.email, telephone: E.telefone_intl,
  address: { '@type': 'PostalAddress', streetAddress: E.endereco, addressLocality: E.cidade, addressRegion: E.uf, addressCountry: 'BR' },
  areaServed: [{ '@type': 'Country', name: 'Brasil' }, { '@type': 'Place', name: 'América Latina' }], foundingDate: E.fundacao_brasil,
  parentOrganization: { '@type': 'Organization', name: 'Blue Air Systems GmbH', foundingDate: '2010', address: { '@type': 'PostalAddress', addressLocality: 'Kundl', addressCountry: 'AT' } },
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', telephone: '+' + E.whatsapp_numero, areaServed: 'BR', availableLanguage: ['Portuguese', 'Spanish', 'German'] }],
  sameAs: Object.values(E.redes),
};
if (E.razao_social) org.legalName = E.razao_social;
if (E.cnpj) org.taxID = E.cnpj;
const grafo = [org,
  { '@type': 'WebSite', '@id': url + '#site', url, name: E.nome, inLanguage: 'pt-BR', publisher: { '@id': url + '#empresa' } },
  { '@type': 'WebPage', '@id': url + '#pagina', url, name: site.seo.titulo, isPartOf: { '@id': url + '#site' }, about: { '@id': url + '#empresa' }, inLanguage: 'pt-BR', primaryImageOfPage: url + site.seo.imagem_compartilhar },
  ...produtos.map(p => ({ '@type': 'Product', name: p.nome_seo, image: url + p.imagem, description: p.descricao, category: p.categoria, brand: { '@type': 'Brand', name: 'Blue Air Systems' }, manufacturer: { '@id': url + '#empresa' },
    additionalProperty: p.especificacoes.map(([k, v]) => ({ '@type': 'PropertyValue', name: k.replace('*', ''), value: v })) })),
  { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: perguntas.map(q => ({ '@type': 'Question', name: q.pergunta, acceptedAnswer: { '@type': 'Answer', text: q.resposta } })) },
];
const S = site.seo, img = url + S.imagem_compartilhar;
blocos.cabecalho_seo = `<title>${esc(S.titulo)}</title>
<meta name="description" content="${esc(S.descricao)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="pt-BR" href="${url}"><link rel="alternate" hreflang="x-default" href="${url}">
<meta name="theme-color" content="#061a3a"><meta name="author" content="${esc(E.nome)}">
<meta name="geo.region" content="BR-${esc(E.uf)}"><meta name="geo.placename" content="${esc(E.cidade)}">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="${esc(E.nome)}">
<meta property="og:title" content="${esc(S.titulo_compartilhar)}"><meta property="og:description" content="${esc(S.descricao_compartilhar)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(S.titulo_compartilhar)}"><meta name="twitter:description" content="${esc(S.descricao_compartilhar)}"><meta name="twitter:image" content="${img}">
<link rel="artifact-thumbnail" href="${esc(S.imagem_compartilhar)}">
<link rel="preload" as="image" href="${esc(produtos[0].imagem)}" type="image/webp">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replace(/</g, '\\u003c')}</script>`;

// ---------- motor de modelos: {{texto}} é escapado, {{{bloco}}} entra como HTML ----------
const pegar = (obj, chave) => chave.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
const dados = { ...site, ...blocos, empresa: E };
function render(modelo, nome) {
  return modelo
    .replace(/\{\{\{\s*([\w.]+)\s*\}\}\}/g, (_, k) => { const v = pegar(dados, k); if (v === undefined) throw new Error(`${nome}: bloco "${k}" não existe`); return v; })
    .replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, k) => { const v = pegar(dados, k); if (v === undefined) throw new Error(`${nome}: texto "${k}" não existe em conteudo/`); return esc(v); });
}

// ---------- gerar dist/ ----------
const dist = path.join(raiz, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(path.join(raiz, 'public'), dist, { recursive: true });
fs.cpSync(path.join(raiz, 'src', 'css'), path.join(dist, 'css'), { recursive: true });
fs.cpSync(path.join(raiz, 'src', 'js'), path.join(dist, 'js'), { recursive: true });
for (const f of fs.readdirSync(path.join(raiz, 'src', 'templates'))) {
  const html = render(fs.readFileSync(path.join(raiz, 'src', 'templates', f), 'utf8'), f);
  fs.writeFileSync(path.join(dist, f), html);
}
const hoje = new Date().toLocaleDateString('sv-SE');
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${url}sitemap.xml\n`);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url><loc>${url}</loc><lastmod>${hoje}</lastmod><priority>1.0</priority>
${produtos.map(p => `    <image:image><image:loc>${url}${p.imagem}</image:loc><image:title>${esc(p.nome_seo)}</image:title></image:image>`).join('\n')}
  </url>
  <url><loc>${url}privacidade</loc><lastmod>${hoje}</lastmod><priority>0.3</priority></url>
</urlset>\n`);
console.log('Site gerado em dist/ com', produtos.length, 'produtos,', perguntas.length, 'perguntas e', instagram.length, 'posts do Instagram.');
