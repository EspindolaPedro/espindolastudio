# Roteiro 001 — Venda de site (15 s, AIDA)

**Status:** ⏳ aguardando aprovação do gancho + roteiro
**Objetivo do anúncio:** Mensagens no WhatsApp
**Público:** dono de pequena/média empresa que tem Instagram, mas não tem site (ou tem um site ruim)
**Formato:** 1080×1920 · 30 fps · 15 s (450 frames)

---

## 1. Análise do gancho (0–2,5 s)

O gancho precisa funcionar **sem som** (a maioria assiste mudo) e prender antes do 3º segundo.

| # | Gancho (falado + na tela) | Mecanismo | Força | Risco |
|---|---|---|---|---|
| **A** | **"Seu cliente decide em 3 segundos se confia na sua empresa."** | Urgência + número concreto; o próprio vídeo "está contando" os 3 segundos | ⭐⭐⭐⭐⭐ | Nenhum: é uma afirmação de comportamento, não um dado inventado |
| B | "Seu Instagram é bonito. Mas cadê o seu site?" | Contraste + cutucada direta | ⭐⭐⭐⭐ | Fala só com quem não tem site |
| C | "Seu site está espantando clientes." | Dor direta | ⭐⭐⭐ | Genérico, muita gente usa |

| D | "Você abriu um negócio… e virou atendente, vendedor e suporte ao mesmo tempo." *(veio da pesquisa `../../pesquisa/2026-11.md`)* | Dor da sobrecarga, o tema nº 1 do público dono | ⭐⭐⭐⭐⭐ | Puxa mais para automação do que para site: guardar para o anúncio de IA |

**Recomendo o A.** Ele cria um *loop* visual: um contador 3D **3 → 2 → 1** roda enquanto a frase é dita, e quem assiste sente os 3 segundos passando. Isso segura a retenção, porque a pessoa quer saber o que acontece no "1". E ele serve tanto para quem não tem site quanto para quem tem um site ruim.

---

## 2. Roteiro falado (≈ 36 palavras, ritmo de ~2,4 palavras/s)

| AIDA | Tempo | Narração |
|---|---|---|
| **Atenção** | 0,0–3,0 s | "Seu cliente decide em **três segundos** se confia na sua empresa." |
| **Interesse** | 3,0–7,0 s | "Site lento, confuso, sem prova… e ele fecha com o **concorrente**." |
| **Desejo** | 7,0–12,0 s | "Eu crio sites **rápidos**, bonitos e feitos pra **vender**: do clique direto pro seu WhatsApp." |
| **Ação** | 12,0–15,0 s | "Chama agora e peça seu **diagnóstico gratuito**." |

> Tom da voz: confiante, próximo, sem cara de locutor de rádio. Velocidade média-rápida.
> Se a voz ficar mais longa que 15 s, corto "bonitos" e "direto".

---

## 3. Storyboard (cena a cena)

### CENA 1 — Atenção · 0–90 frames (0–3 s)
- **Fundo:** preto, grid de 88 px surgindo do centro, glow roxo (`#7C06DD`) respirando atrás.
- **3D:** número **"3"** extrudado, de vidro escuro com aresta roxa iluminada, girando devagar no eixo Y. Ele vira **2** e depois **1** no ritmo da fala, com um flash de bloom a cada troca.
- **Tipografia (topo, y≈420):** "Seu cliente decide em" (branco, Inter Medium, 56 px), com entrada em blur palavra a palavra. Logo abaixo, **"3 segundos"** em Metropolis ExtraBold 140 px, gradiente roxo.
- **Câmera:** dolly-in lento em direção ao número.
- **Saída:** no "1", a câmera atravessa o número (zoom through), transição em blur.

### CENA 2 — Interesse · 90–210 frames (3–7 s)
- **Kicker (pequeno, muted, caixa alta):** "VOCÊ SE IDENTIFICA?"
- **3 palavras de dor** entram uma por vez, no centro, 120 px: **"Lento." → "Confuso." → "Sem prova."**
  Cada uma, ao sair, **se desfaz em partículas/blur** (`StrikeDissolve`).
- Ao fundo: um **mockup 3D de celular** com uma barra de carregamento travada e um ícone girando (site lento), meio desfocado.
- **Fecho (≈190 f):** "…e ele fecha com o **concorrente**", com "concorrente" deslizando para fora da tela pela direita, como um cliente indo embora.

### CENA 3 — Desejo · 210–360 frames (7–12 s)
- **Virada visual:** flash suave de roxo, o grid acende, a energia muda.
- **3D:** o **celular 3D** vem para o centro, nítido, girando ~25°. Na tela, um **scroll real de kfbarbershop.com.br** (negócio local), alternando com vitoriahumana.com.br. Ver `../portfolio.md`.
- Ao redor do celular, **3 cards de vidro** orbitando e entrando com mola:
  - ⚡ **Rápido**: "abre em menos de 2 s" *(confirmar o número real do PageSpeed)*
  - 🎯 **Feito pra vender**: "cada seção leva ao WhatsApp"
  - 📱 **Perfeito no celular**
- **Fecho (≈330 f):** um ícone de WhatsApp sai do botão do site no celular e "voa" para a frente da tela (é a ponte para o CTA).

### CENA 4 — Ação · 360–450 frames (12–15 s)
- **Título (y≈520):** "Seu próximo cliente" / "**tá procurando você agora.**" (linha 2 em gradiente roxo). *Texto na tela diferente da fala, como reforço.*
- **CTA:** botão de vidro roxo **"Quero meu diagnóstico gratuito →"**; o cursor entra, clica e dispara um ripple.
- **Outro (≈420–450 f):** o logo **Espindola Studio** surge com o arco de luz roxo por baixo. Subtítulo: "Sites · IA · Automação · Tráfego".

---

## 4. Assets necessários

| Asset | Origem | Status |
|---|---|---|
| Número 3D 3-2-1 | Eu crio (three.js TextGeometry) | a criar |
| Mockup de celular 3D | Eu crio (geometria + tela com textura de vídeo) | a criar |
| Gravação de scroll do site | Eu gravo https://espindolastudio.vercel.app no navegador em 1080 px de largura; os projetos de clientes vêm de `public/projetos-realizados/` | ✅ fonte definida (projetos de clientes: ❓ pergunta 3) |
| Logo | `public/svg/logo.svg` | ✅ existe |
| Fontes Metropolis + Inter | gratuitas | ✅ |
| Narração MP3 | Você me manda | ⏳ após aprovação |
| Trilha | ❓ ver pergunta 4 | — |

---

## 5. Texto do anúncio (para o Gerenciador)

**Texto principal:**
```
Seu cliente entra no seu site, espera 3 segundos… e vai pro concorrente.

Eu crio sites rápidos, bonitos e feitos pra vender, com cada botão levando direto pro seu WhatsApp.

👉 Chama agora e peça seu diagnóstico gratuito.
```
**Título:** Site que transforma visita em cliente
**CTA do botão:** Enviar mensagem
