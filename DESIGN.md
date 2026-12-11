# Orter: direção de design (versão final do fragment)

Este documento explica tudo o que foi decidido no canvas "Orter, nova direção". Ele substitui o DESIGN.md e o PRODUCT.md anteriores, que descreviam a primeira versão (Syncopate, verde neon e fundo azul-marinho).

O canvas tem quatro quadros: Landing page (desktop, 1440px), Landing page mobile (390px), Sistema de design e este documento como referência de texto.

---

## 1. Ponto de partida

A primeira versão era um site synthwave com um olho cromado que seguia o cursor. A avaliação externa foi que ele não era "AI slop clássico", mas tinha dois problemas:
- **Ornamento demais:** brilho, rótulos monoespaçados, adereços retrô.
- **Público errado:** parecia feito para quem gosta de estética, não para quem contrata software.

A mudança de rumo foi de "disruptivo" para "profissional e simples", sem perder o que já era a cara da Orter.

**O que foi mantido:**
- o olho como protagonista do hero;
- o modo escuro como padrão (com uma chave claro/escuro prevista para depois);
- a ilha de navegação fixa e flutuante;
- o verde de destaque.

**O que saiu:**
- a fonte Syncopate;
- o brilho neon;
- os rótulos em caixa-alta monoespaçada;
- os elementos decorativos retrô.

---

## 2. Posicionamento e voz

**Quem é o público:** donos de pequenos negócios, startups e times de tecnologia.

**O que o site deve passar:**
- São técnicos de verdade.
- Entendem o meu negócio.
- Vão agregar valor à empresa.

**O que o site NÃO pode parecer:**
- vendedor de chatbot de WhatsApp;
- startup de IA genérica.

A Orter faz de tudo, de automação no WhatsApp a software de baixo nível em Rust. O site mostra essa amplitude sem virar um catálogo.

**Voz: simples na frente, técnica quando precisa.**
- **Clara:** português direto, sem jargão. "Rust" é explicado em uma frase.
- **Concreta:** cada serviço vem com número e título, não com adjetivo.
- **Humana:** "Quem responde é uma pessoa, não um robô." O humor é pontual, no máximo uma vez por seção.

**Ação principal:** "Chamar no WhatsApp". Só existe uma ação em verde por tela.

**Idioma:** só português por enquanto.

---

## 3. Cor e a regra 60-30-10

O tema é escuro desde o início, e o fundo nunca é cinza neutro: é um roxo tão escuro que chega perto do preto.

| Papel | Nome | Valor | Uso |
|---|---|---|---|
| Fundo (60%) | Void | #07050C | Fundo de todas as seções |
| Painel (30%) | Deep | #0D0A14 | Cards, chips e caixas de apoio |
| Ilha | Island | #110E19 | Base da ilha de navegação |
| Texto principal (30%) | Starlight | #F4F3FA | Títulos e texto de leitura |
| Texto secundário | Moon Gray | #ABA8BD | Descrições. Não usar cinza mais escuro em texto |
| Ação (10%) | Verde de ação | #C4FF3D | Botões, números, passos, marcadores, links |
| Hover do verde | Verde claro | #D4FF6B | Só no botão ao passar o mouse |
| Olho | Aqua, Violet, Magenta | #3FE0FF, #7A5CFF, #FF3DA8 | Só no halo do olho |

**Como a regra 60-30-10 aparece na prática:**
- **60%:** o fundo Void ocupa quase toda a página.
- **30%:** painéis, bordas finas (branco a 12% e 15% de opacidade) e o texto claro.
- **10%:** o verde, mas espalhado em vários pontos pequenos, não concentrado em um só. Ele aparece em:
  - os botões "Chamar no WhatsApp";
  - os números grandes de cada serviço e da seção Rust;
  - os números dos passos e a linha de 2px no topo de cada passo;
  - o "+" das dúvidas;
  - o link "Contato" da ilha;
  - a bolinha do chip do olho;
  - os rótulos "Resultado:" dos cards;
  - a linha lateral dos itens de Rust;
  - o sublinhado de links e a borda de cards no hover;
  - os ícones.

**Histórico do verde:** a primeira versão usava #C4FF3D com brilho. Depois foi testado #B9D85A (menos saturado), que ficou escuro demais. A versão final volta ao tom original, #C4FF3D, e a diferença está em tirar o brilho (glow) do botão. O texto sobre o verde é sempre Void.

---

## 4. Tipografia

- **Títulos:** Manrope, pesos 700 e 800. Substituiu a Syncopate, que era "high tech gamer" demais. Espaçamento entre letras levemente negativo (-0.02em nos títulos, -0.03em no título do hero e do contato).
- **Texto:** Inter, pesos 400 a 600.
- Sem rótulos em caixa-alta monoespaçada. As tags de placeholder (ver seção 9) são a única exceção, e são pequenas.

| Elemento | Desktop | Mobile |
|---|---|---|
| Título do hero (H1) | de 34 a 60px, peso 800 | 38px |
| Título de seção (H2) | de 28 a 44px | 30px |
| Título do contato | de 30 a 52px | 32px |
| Número de métrica (serviços) | 40px | 36px |
| Número de métrica (Rust) | 44px | 38px |
| Título de serviço (H3) | 22px | 22px |
| Texto de apoio | 18 a 20px | 16 a 17px |
| Nome do cliente / rótulos | 13 a 15px | igual |

Limite de linha: o texto corrido não passa de cerca de 560 a 620px de largura (menos de 80 caracteres por linha).

---

## 5. Layout

- Largura máxima do conteúdo: 1200px, centralizado, com 24px de margem lateral (20px no mobile).
- As seções são separadas por uma linha de 1px (branco a 12%), sem mudança de cor de fundo. O fundo é sólido em todo o site, exceto no hero (ver seção 7).
- Espaçamento vertical entre seções: de 96 a 104px no desktop e 56 a 64px no mobile.
- As colunas quebram sozinhas: duas colunas no desktop viram uma no mobile.

**Ordem das seções:**
1. Hero
2. O que a gente constrói (serviços, com números)
3. Software de baixo nível em Rust
4. Trabalhos
5. Como trabalhamos (4 passos)
6. Dúvidas comuns
7. Contato e rodapé

---

## 6. Componentes

### Ilha de navegação
Fixa, flutuante, a 16px do topo, com 48px de altura. Contém logo (mini olho + "ORTER"), os links Serviços, Rust, Trabalhos e Como trabalhamos, e a pastilha "Contato" em verde. No mobile ficam só a logo, o "Contato" e um botão de menu.

### Botão principal
- Preenchimento sólido no verde de ação, texto Void, cantos de 4px, sem brilho.
- Um círculo escuro com uma seta pequena em verde no lado direito.
- No hover: sobe 2px e o verde fica um pouco mais claro. No clique: reduz levemente (97%).
- Há no máximo um por tela. No mobile ocupa a largura toda.

### Vidro fosco (estilo Apple)
Usado na ilha, no chip do olho, nos cards de Trabalhos e nos quadradinhos dos ícones. As quatro camadas:
- **Base escura:** roxo #141020 com 80% de opacidade. Ela dá corpo ao vidro mesmo sem nada atrás.
- **Desfoque:** 28px, com saturação de 170%.
- **Ruído:** uma textura de grão fino (ladrilho de 180px) misturada à base, que dá o aspecto de vidro fosco.
- **Luz na borda:** um brilho de 1px no topo (branco a 22%), uma sombra suave embaixo e uma sombra externa escura.

Cantos arredondados: ilha 20px, cards 18px, ícones 12px, chip em pílula. Os botões continuam com cantos quase retos (4px) de propósito, para o vidro não competir com a ação.

O vidro aparece mais na ilha, porque o conteúdo desfocado passa por baixo dela. Nos cards o fundo é sólido, então o efeito é mais discreto.

### Linhas de serviço
Cada serviço é uma linha com: ícone em quadradinho de vidro, título, descrição curta e, do outro lado, o número grande em verde com legenda e tag.

### Cards de trabalhos
Grade com um card largo em destaque (Software em Rust) e três menores (Atendimento, Gestão e agenda, IA e dispositivos). Cada um tem uma caixa tracejada com ícone de imagem ("Tela ou foto do projeto"), uma tag, o nome do projeto, uma frase e "Resultado:" em verde. No hover a borda fica verde.

### Passos
Quatro colunas com linha de 2px em verde no topo, número em verde e um ícone discreto (70% de opacidade) no canto.

### Dúvidas
Lista de itens que abrem e fecham, com "+" em verde. As perguntas são: "Vocês só fazem chatbot de WhatsApp?", "Por que Rust?", "Quanto custa?", "Preciso entender de tecnologia?" e "Vocês trabalham com times de tecnologia?".

### Ícones
Estilo de linha fina (traço de 1,7px, 22px de tamanho), sempre em verde, sem preenchimento. Usados em serviços (globo, balão de conversa, camadas, câmera, chip), passos (conversa, documento, ferramenta, check), contatos (conversa, e-mail, câmera) e nas caixas de imagem (em cinza). O hero não leva ícones, porque o olho já é o destaque.

---

## 7. Hero

**O olho.** É o protagonista. No canvas ele é um SVG de referência com halo em gradiente (aqua, violeta e magenta), esfera cromada e uma íris verde cuja posição acompanha o cursor (até 26px na horizontal e 18px na vertical). O olho real é 3D e vem do design original em Pencil, com o shader `hero-orb.glsl`. No Next, ele substitui o SVG, mantendo posição e tamanho.

**Chip.** Uma pílula de vidro abaixo do olho com a bolinha verde e o texto "Ele está de olho no seu cursor" (no mobile: "Ele acompanha o seu dedo").

**Fundo em 1-bit dithering (só no hero).**
- Técnica: dithering ordenado com matriz de Bayer 8x8. Cada célula fica ligada ou desligada, sem meio-tom.
- Célula de 4px, cor verde de ação com 11% de opacidade.
- Mais denso atrás do olho (lado direito no desktop, centro-baixo no mobile) e some na direção do texto e na borda inferior, para a transição com a próxima seção ser suave.
- Sem animação e sem gradiente suave. Quando passou de 6px e 20% de opacidade para 4px e 11%, ficou sutil o bastante para não roubar atenção do título.

---

## 8. Mobile

O quadro mobile tem 390px de largura. Decisões:
- A ilha vira logo, "Contato" e botão de menu.
- O texto do hero vem primeiro (título de 38px, botão em largura total) e o olho fica abaixo, grande e centralizado, com o dithering concentrado atrás dele.
- Tudo empilha em uma coluna: serviços (número abaixo do título), Rust, cards, passos, dúvidas e contatos.
- Espaçamento vertical e títulos menores.
- No Next, a íris pode seguir o toque ou o giroscópio e, se o usuário preferir menos movimento, cair para uma animação leve.

---

## 9. Prova honesta

O site só mostra o que é verdadeiro. Tudo que ainda não é real tem uma tag (fundo claro, texto escuro, 10px):
- **A CONFIRMAR:** o único número fornecido, "~100 mil novas visitas, somando todos os sites que entregamos".
- **PLACEHOLDER:** todo o resto. Os números aparecem como `[N]`, `[N]x`, `[N]%` e `[N] dias`, e os projetos aparecem como `[Nome do projeto]` com "Resultado: [número real]".

As métricas planejadas por serviço:
- **Sites e landing pages:** novas visitas, somadas.
- **Agenda e atendimento:** atendimentos e agendamentos feitos sem ninguém atender o telefone.
- **Sistemas e apps sob medida:** horas de trabalho manual poupadas por mês.
- **Câmeras e dispositivos com IA:** dispositivos monitorados.
- **Rust:** "[N]x" mais rápido, "[N]%" menos memória e "[N] dias" seguidos em produção sem queda.

**Antes de publicar, confirme:**
- se o ~100 mil é real e como foi medido;
- se os quatro itens da seção Rust são o que vocês fazem de fato (ferramentas de linha de comando, APIs de alto desempenho, processamento de dados, programas que conversam com equipamentos). Eles foram propostos, não confirmados;
- quais projetos podem aparecer com a permissão dos clientes.

---

## 10. Faça e não faça

**Faça**
- Use o verde em pequenas doses espalhadas, com no máximo um botão verde por tela.
- Dê número e título a cada promessa.
- Use palavras que um dono de padaria entende.
- Marque como placeholder tudo que ainda não é real.

**Não faça**
- Não use brilho, neon, sparkles ou adereços retrô.
- Não use rótulos em caixa-alta monoespaçada.
- Não coloque gradientes genéricos de fundo. O dithering do hero é a exceção, e só ali.
- Não use cinza mais escuro que Moon Gray em texto.
- Não fale como vendedor de chatbot ("compre já", "revolucione").
- Não invente número, depoimento nem logo de cliente.

---

## 11. Próximos passos para o Next

1. Trocar o SVG do olho pelo olho 3D (`hero-orb.glsl`).
2. Gerar o dithering em canvas ou shader, para poder reagir de leve ao cursor, se quiser.
3. Implementar a chave claro/escuro (o tema escuro continua sendo o padrão).
4. Substituir os placeholders por números e projetos reais.
5. Respeitar "reduzir movimento" no olho e no dithering.
