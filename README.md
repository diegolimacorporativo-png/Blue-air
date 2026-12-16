# Site Blue Air Systems Brasil

No ar (prévia na Vercel): https://blue-airr.vercel.app

Site institucional com a história animada em fibras de ar, os equipamentos em 3D, a linha de produtos, as perguntas frequentes, a galeria do Instagram e a cotação pelo WhatsApp.

O projeto foi feito para ser fácil de manter. **Quase tudo o que muda no dia a dia está na pasta `conteudo/`, em arquivos de texto simples.** Não é preciso mexer no código para trocar um texto, um produto, um telefone ou uma foto.

---

## Mapa do projeto

```
blueair-site/
├── conteudo/                  ← TEXTOS E DADOS (é aqui que você mexe)
│   ├── site.json              contatos, endereço, redes, SEO e textos das seções
│   ├── produtos.json          os 4 produtos: nome, foto, especificações, vantagens
│   ├── perguntas.json         perguntas frequentes (também vão para o Google)
│   ├── instagram.json         posts da galeria do Instagram
│   ├── representantes.json    representantes comerciais
│   ├── empresa.json           linha do tempo e feiras
│   └── pecas-secador.json     nomes das peças do secador 3D
│
├── public/                    ← ARQUIVOS PRONTOS (copiados como estão)
│   ├── assets/                fotos dos produtos (p-*.webp) e do Instagram (ig*.webp)
│   ├── fonts/                 fonte Geist (hospedada no próprio site, sem Google Fonts)
│   ├── vendor/                three.js, a biblioteca do 3D (hospedada no próprio site)
│   └── og.jpg                 imagem que aparece ao compartilhar o link
│
├── src/                       ← VISUAL E CÓDIGO (só para quem programa)
│   ├── templates/             estrutura das páginas (index.html e privacidade.html)
│   ├── css/site.css           cores, fontes e layout
│   ├── css/privacidade.css    visual da página de privacidade
│   └── js/
│       ├── fibras.js          animação de fibras e história no scroll
│       ├── equipamento3d.js   secador 3D desmontável e 3D de cada produto
│       └── interface.js       abas do painel, formulário e fluxo de ar
│
├── build.mjs                  junta tudo e gera o site pronto em dist/
├── servidor.mjs               abre o site no seu computador para testar
├── vercel.json                configuração de publicação na Vercel
├── materiais/                 PDFs de diagnóstico e comparativo
└── dist/                      SITE PRONTO (gerado automaticamente, não edite)
```

**Regra de ouro:** nunca edite a pasta `dist/`. Ela é apagada e recriada a cada build.

---

## Como ver o site no seu computador

Você precisa do [Node.js](https://nodejs.org) versão 18 ou mais nova. Nenhum outro pacote é necessário.

```bash
npm run dev
```

Depois abra **http://localhost:3000**. Sempre que mudar um arquivo, pare com `Ctrl+C` e rode `npm run dev` de novo.

Para só gerar o site, sem abrir:

```bash
npm run build
```

---

## Tarefas comuns

### Trocar telefone, WhatsApp, e-mail ou endereço
Abra `conteudo/site.json` e edite o bloco `"empresa"`.
- `whatsapp` é o número que aparece na tela.
- `whatsapp_numero` é o número usado no link: só dígitos, com 55 e o DDD, por exemplo `5511941497461`.
- `whatsapp_mensagem` é a mensagem que já vem escrita quando o visitante clica no botão flutuante do WhatsApp.

Os novos dados aparecem automaticamente no site, no rodapé, no formulário, na Política de Privacidade e nos dados para o Google.

### Mudar um texto de seção
Em `conteudo/site.json`:
- `abertura`, `tecnologia` e `solucao` são os textos da história animada. O `titulo` é uma lista: cada item vira uma linha.
- `secoes` tem o selo, o título e o texto de cada seção da página.

### Editar um produto
Abra `conteudo/produtos.json`. Cada produto tem:

| Campo | O que é |
|---|---|
| `aba` / `subtitulo` | nome curto na aba do painel |
| `nome` | título do produto |
| `nome_seo` | nome completo, usado no Google e no formulário |
| `selo` | etiqueta pequena acima do título |
| `descricao` | texto principal |
| `imagem` / `imagem_alt` | arquivo da foto e a descrição dela, importante para o Google |
| `especificacoes` | lista de pares `["Rótulo", "Valor"]`. Os 4 primeiros viram os números grandes |
| `vantagens` | lista de frases curtas |
| `comparativo` | barras: `["Rótulo", porcentagem de 0 a 100, "texto do valor"]`. Deixe `[]` para esconder |
| `modelo3d` | qual 3D abrir: `rdl`, `dms`, `cac` ou `ac` |
| `nota_3d` | aviso que aparece sobre o 3D |

### Trocar a foto de um produto
1. Salve a foto nova em `public/assets/`, de preferência em `.webp` com fundo transparente e até 1000 px.
2. Em `produtos.json`, mude o campo `imagem` para o nome do arquivo novo.

### Adicionar ou trocar posts do Instagram
1. Salve a imagem quadrada (640×640) em `public/assets/`, por exemplo `ig13.webp`.
2. Em `conteudo/instagram.json`, copie um item e ajuste `imagem`, `link`, `legenda`, `data` e `video` (`true` ou `false`).

A galeria mostra os itens na ordem do arquivo.

### Perguntas frequentes, representantes, linha do tempo e feiras
Edite `perguntas.json`, `representantes.json` e `empresa.json`. Para adicionar um item, copie um bloco existente e mude os textos. Cuidado com as vírgulas entre os blocos.

### Preencher os dados da Política de Privacidade (LGPD)
Em `conteudo/site.json`:
- `empresa.razao_social` e `empresa.cnpj`
- `privacidade.encarregado_nome` e `privacidade.encarregado_email` (o DPO ou canal de privacidade)
- `privacidade.prazo_cotacoes`, por exemplo `"2 anos"`
- `privacidade.atualizada_em`: atualize a data sempre que mudar a política

Enquanto um campo estiver vazio, a página mostra um aviso amarelo "preencher".

### Mudar cores
Em `src/css/site.css`, no início, edite as variáveis de `:root`:
- `--stage` é o fundo;
- `--air` é o azul de destaque;
- `--ink` é o texto.

As cores das fibras animadas ficam em `src/js/fibras.js`, nas linhas `C_HI`, `C_MAIN` e `C_DEEP`.

---

## Se o build der erro

O build avisa exatamente o que falta, por exemplo: `texto "secoes.contato.titulo" não existe em conteudo/`. As causas mais comuns são:
- **Vírgula faltando ou sobrando** num arquivo `.json`. Cole o conteúdo em [jsonlint.com](https://jsonlint.com) para achar o erro.
- **Aspas dentro de um texto.** Use `\"` ou troque por aspas tipográficas (“ ”).
- **Um campo renomeado ou apagado** que a página ainda usa.

---

## Publicar na Vercel

1. Suba esta pasta para um repositório no GitHub.
2. Na Vercel, clique em *Add New → Project*, escolha o repositório e confirme. O `vercel.json` já define o build (`node build.mjs`) e a pasta de saída (`dist`).
3. Em *Settings → Domains*, adicione `blueairsystems.com.br`.

A cada mudança enviada ao GitHub, a Vercel gera e publica o site sozinha.

### Depois de publicar no domínio
1. Cadastre o site no [Google Search Console](https://search.google.com/search-console) e envie `https://blueairsystems.com.br/sitemap.xml`.
2. Teste os dados para o Google em [Resultados avançados](https://search.google.com/test/rich-results).
3. Se o domínio mudar, troque `dominio` em `site.json`. O canônico, o sitemap e os dados do Google se atualizam sozinhos.

---

## O que o build faz automaticamente

- Coloca todo o conteúdo direto no HTML, então o Google lê tudo sem depender do JavaScript.
- Gera título, descrição, Open Graph, Twitter Card e canônico.
- Gera os dados estruturados (schema.org): empresa, site, os 4 produtos e as perguntas frequentes.
- Gera `sitemap.xml`, com as imagens dos produtos, e `robots.txt`.
- Mantém o site sem chamadas a serviços de outras empresas: fontes e 3D ficam no próprio domínio, o que é bom para a LGPD e para a velocidade.

## Ao adicionar ferramentas de análise
Se um dia entrar Google Analytics, Meta Pixel ou algo parecido, o site passa a precisar de um aviso de cookies com as opções aceitar, recusar e configurar, conforme o guia da ANPD. A seção 5 da Política de Privacidade também precisa ser atualizada.
