# Guia de estilo — Anúncios Motion (Espindola Studio)

> Base para todos os vídeos motion. Formato **1080×1920 (9:16), 30 fps, 15 s = 450 frames**.
> Stack: **Remotion + @remotion/three (three.js)**. Os assets ficam em `instagram/motion/` para reutilização.

---

## 1. O que aprendemos com a referência (anúncio "Vantage")

Resultado do post: **6.211 salvamentos, 5.205 envios, 222 reposts, 157 comentários.**
Não vamos copiar o visual. O que interessa são os **mecanismos** que funcionaram:

| Mecanismo | Como aparece na referência | Como vamos usar (do nosso jeito) |
|---|---|---|
| **Palavra-chave destacada** | "Todo cliente começa com uma **[mensagem]**" em pílula com clique de cursor | 1 palavra por cena ganha destaque roxo **em 3D com profundidade**, nunca uma pílula chapada |
| **Dor riscada** | "Você se identifica?" + frase riscada | A frase de dor se **desfaz em blur/partículas**, em vez de só ser riscada |
| **Contraste em 2 linhas** | "O problema não é anunciar. / É anunciar sem estratégia." | Linha 1 em branco, linha 2 em gradiente roxo com tracking que se abre |
| **Prova visual de UI** | Cards de notificação de WhatsApp empilhando | Cards de vidro (glassmorphism) com **prints reais** dos nossos projetos |
| **Números** | +83 marcas · +R$10M | Contador com fonte mono, **só com números reais** |
| **Processo em 3 passos** | Linha do tempo 1-2-3 | Trilho 3D com câmera percorrendo os passos |
| **CTA claro** | Botão "Quero meu diagnóstico gratuito →" | Botão de vidro roxo + clique + ripple |
| **Assinatura** | Logo com arco de luz | Logo Espindola Studio com **arco roxo** e grid ao fundo |

**O que mais gerou envios no post foi o gancho meta:** *"Esse anúncio foi 100% criado pelo Opus 5.5"*, filmado na tela do notebook.
👉 Cada anúncio que fizermos rende **2 conteúdos**: (1) o anúncio em si, para tráfego pago; (2) um Reel orgânico do bastidor ("criei esse anúncio com IA"), que gera curiosidade, envios e mostra que você domina IA. Isso também vende o seu serviço.

---

## 2. IDV (tirada do site)

### Cores
| Token | Hex | Uso |
|---|---|---|
| `bg` | `#000000` | Fundo base |
| `surface` | `#0A0B0F` | Cards, planos 3D |
| `surfaceSoft` | `#101116` | Camadas secundárias |
| `purpleDeep` | `#430377` | Sombra do gradiente, vinheta |
| `purple` | `#7C06DD` | **Cor principal de destaque** |
| `purpleMid` | `#8012DA` | Logo, ícones |
| `purpleGlow` | `#9616FF` | Brilhos, arco de luz, bloom |
| `text` | `#F5F7FB` | Texto principal |
| `muted` | `#9EA6B3` | Texto de apoio |
| `border` | `rgba(255,255,255,0.08)` | Bordas de vidro |

Gradiente assinatura: `linear-gradient(135deg, #430377 0%, #7C06DD 55%, #9616FF 100%)`
Fundo assinatura: preto + **grid de 88 px** em branco 3% com máscara radial (igual ao site) + um glow roxo desfocado se movendo devagar.

### Tipografia
- **Títulos:** Metropolis (Bold/ExtraBold), tracking -2%, peso alto
- **Apoio:** Inter (Regular/Medium)
- **Números:** Inter Tight ou JetBrains Mono (tabular)
- No 3D: texto extrudado (TextGeometry) com material escuro + aresta roxa iluminada

### Logo
`public/svg/logo.svg` (Espindola Studio) e o favicon como ícone em cenas pequenas.

### Restrições
- ❌ **Não usar** as fotos do hero (`public/hero-mobile.jpg`, `public/hero-desktop.jpg`).
- Site em produção: **https://espindolastudio.vercel.app**. Gravações de tela e demonstrações do site saem daqui.

---

## 3. Regras de composição (1080×1920)

- **Área segura:** 120 px no topo e **380 px embaixo** (a interface do Instagram cobre o rodapé). Texto importante entre y=260 e y=1500.
- **Margem lateral:** 96 px.
- **Grid:** 6 colunas de 148 px com gutter de 24 px. Títulos ocupam 4 a 6 colunas.
- **Hierarquia por cena:** no máximo **1 mensagem principal + 1 apoio**. Título de 110–150 px, apoio de 40–48 px.
- **Contraste:** texto branco sobre fundo escuro com contraste ≥ 7:1. Roxo só em palavra-chave ou elemento de destaque (nunca em parágrafo).
- **Profundidade:** 3 planos sempre: fundo (grid + glow), meio (objeto 3D / cards), frente (tipografia).
- **Leitura:** cada frase fica **pelo menos 1,2 s** parada e legível antes de sair.

## 4. Linguagem de movimento

| Elemento | Entrada | Saída | Duração |
|---|---|---|---|
| Texto (por palavra) | blur 24→0 px + y +40→0 + opacity, stagger de 3 frames | blur 0→16 px + escala 1→1,04 + opacity | 12–18 frames |
| Palavra-chave | entra extrudada em 3D, rotateX 35°→0, glow pulsando | puxada pela câmera (dolly) | 20 frames |
| Cards de vidro | sobem com mola (`spring`, damping 18) + leve rotação Y | deslizam para fora com blur | 15 frames |
| Transição entre cenas | **blur cruzado + zoom da câmera** (sem cortes secos) | — | 10–14 frames |
| Câmera 3D | sempre em movimento lento (drift/dolly), nunca parada | — | contínuo |

Easing padrão: `Easing.bezier(0.16, 1, 0.3, 1)` (expo out) para entrar e `Easing.bezier(0.7, 0, 0.84, 0)` para sair.

## 5. Biblioteca de componentes reutilizáveis (a criar no projeto Remotion)

- `GridBackground`: grid 88 px + glow roxo animado
- `KineticTitle`: texto palavra a palavra com blur in/out
- `Keyword3D`: palavra extrudada em three.js com material e luz da marca
- `StrikeDissolve`: frase de dor que se desfaz em partículas/blur
- `GlassCard`: card de vidro com print, borda 8% e reflexo
- `PhoneMockup3D`: celular 3D girando com um vídeo ou print de site na tela
- `Counter`: contador numérico
- `StepsRail3D`: trilho de 3 passos com câmera
- `CTAButton`: botão de vidro roxo com cursor, clique e ripple
- `LogoOutro`: logo + arco de luz + texto do CTA

## 6. Fluxo de trabalho de cada anúncio

1. **Roteiro AIDA + análise do gancho**: você aprova (ou ajusta)
2. Você grava/gera a **narração em MP3** e me manda
3. Eu sincronizo as cenas com a voz (marco os tempos de cada palavra)
4. Renderizo o **preview**, você revisa, eu ajusto e faço o render final em 1080×1920
5. Opcional: Reel de bastidor "criei esse anúncio com IA"
