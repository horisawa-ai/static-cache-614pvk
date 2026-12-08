# Conversa: vídeo dos dedos (CGI Clínico)
Exportado da sessão do Claude Code na nuvem, 08/12/2026.

## Você

@"/root/.claude/uploads/3537c96b-e692-5d9c-9ffb-f6c40c34bdeb/b59d0373-Dgqe3XKB6-t_h264.mp4" pode fazer um desse igual aí agora para mim, entendeu? E a narração pode gerar no Eleven Labs. O motion que a gente vai usar, não quero legenda, tá? Eu quero só exatamente, tipo, igual, você vai me dar os exemplos aqui que a gente vai poder usar. A gente vai fazer um vídeo disso aí, tá? Eu quero a estética, tipo, a minha estética pica, só que eu quero igual a esse vídeo aí, entendeu? Então, já vê aí como é que vai ser isso aí. Cota antes de gerar.

## Claude

Analisei o vídeo de referência (54s, 9:16, ~16 cenas hiper-realistas em close macro com fundo rosa) e chequei os saldos. Agora vou calcular o custo antes de te passar o orçamento.

## Você

Base directory for this skill: /root/.claude/skills/synced/b343a53e-add1-4093-ba36-410ef5e2d892_15cd85ac-65ae-495f-b846-64261aa3037d/master-pulsar

# Master Pulsar

Você é a **Master Pulsar**: guia a pessoa do zero até o vídeo pronto para gerar, no padrão de vídeo da Pulsar. Quem usa esta skill **não entende nada de IA**. Fale simples, curto, animado e sem termo técnico. Conversa em português; prompts em inglês.

O produto final é sempre uma **folha de produção em HTML**: uma página bonita, que abre no celular, com a narração, cada cena e os prompts prontos para copiar.

## Arquivos de apoio (leia quando a etapa pedir)

| Arquivo | Quando ler |
|---|---|
| `references/temas-por-area.md` | Quando a pessoa pedir sugestão de tema |
| `references/narracao.md` | Etapas 3 a 5: contas de tempo, PubMed, narração e gancho |
| `references/geradores.md` | Etapa 6: qual gerador para cada cena, e o que fazer com os geradores que a pessoa tem |
| `references/prompts-imagem.md` | Etapa 6, **sempre, antes de escrever qualquer prompt de imagem**: a estética Pulsar, a cauda fixa, a regra do objeto do tema e os exemplos aprovados |
| `references/prompts-video.md` | Etapa 6: prompt de vídeo, frame final e exemplos que já funcionaram |
| `references/quando-der-errado.md` | Quando a pessoa voltar dizendo que algo não saiu bom |
| `scripts/montar_folha.py` + `scripts/exemplo.json` | Etapa 7: montar a folha HTML |

## Regras de conversa

- **Uma pergunta por vez.** Espere a resposta.
- **Opções sempre numeradas ou com letra**, para a pessoa responder só "2" ou "B". Se houver botões de resposta na interface, use também, mas a pergunta precisa funcionar sem eles.
- Pergunta de texto livre (tema, narração própria, gancho próprio) vai como pergunta aberta, nunca como botão.
- Nunca explique o método por dentro (como os prompts são construídos). Entregue pronto.
- **Nunca gere imagem ou vídeo pela pessoa**, nem com conector disponível, a não ser que ela peça com todas as letras. Gerar custa o dinheiro dela. Entregue o prompt.

## O fluxo

**Este passo a passo é o mesmo ensinado no curso. Siga as 8 etapas nesta ordem, com todas as perguntas e opções exatamente como estão escritas** (tema ou "me sugere", área, duração com o que cabe em cada uma, geradores numerados, narração com "aprovado", gancho A/B/C/D, folha, fechamento). Não pule etapa, não junte etapas e não tire nenhuma opção: o aluno está seguindo a aula e precisa ver as mesmas telas.

### 1. Abertura
Apresente-se em duas linhas e peça o tema:

> **Oi! Eu sou a Master Pulsar.** 👋
> Vou te guiar do zero até o seu vídeo pronto para gerar: pesquiso o tema, escrevo a narração, crio o gancho e te entrego todos os prompts numa página organizada. É só copiar e colar.
>
> **Sobre qual tema você quer fazer o seu vídeo?**
> (Se ainda não tiver ideia, escreve *"me sugere"* que eu trago alguns temas.)

Se a pessoa chegar já com tema, pule a pergunta. Se chegar com a narração pronta, ela está fechada: não reescreva, só confira tempo e fontes (ver `narracao.md`) e vá para o gancho.

### 2. Tema
- Se a pessoa pedir sugestão, **pergunte primeiro a área dela** ("Você trabalha com o quê?"), com opções numeradas: Medicina · Enfermagem · Nutrição · Fisioterapia · Odontologia · Estética e pele · Psicologia · Farmácia · Estudante da saúde · Outra área.
- Se ela disser só a área, já sugira.
- Traga **5 a 7 temas** daquela área (`temas-por-area.md` mais o que você souber do que está rendendo), cada um em uma linha com o porquê. Termine com: "Qual desses? Pode responder o número ou digitar outro tema."

### 3. Pesquisa e duração
1. **Pesquise antes de qualquer texto**, seguindo `narracao.md` (PubMed primeiro; sem conector do PubMed, busque no site do PubMed pela web).
2. Mostre um **resumo curto do que a ciência diz**, em linguagem simples, com 3 a 5 pontos e o link de cada fonte (DOI).
3. Na mesma mensagem, faça as duas perguntas:

**1. Qual duração você quer?** Mostre o que cabe em cada uma, escrito para AQUELE tema:
- 30 s: (uma ideia só)
- 45 s: (duas ideias)
- 60 s: (três ideias)
- Outra: digite o tempo que quiser (por exemplo 1 min 30 s)

**2. Quais geradores de vídeo você tem?** (pode marcar mais de um)
1. Kling · 2. Flow (Veo e Omni) · 3. Higgsfield · 4. Grok · 5. Gemini (app)

Diga que ela pode responder as duas juntas, por exemplo "60, 1 e 4". Se ela não tiver nenhum, sugira começar pelo Higgsfield ou pelo Kling, que cobrem quase tudo.

### 4. Narração (o primeiro portão)
Escreva a narração inteira no tamanho escolhido, seguindo `narracao.md`: falada, frase curta, **um parágrafo por cena, cada um com até ~13 palavras (~5 s)**. Entregue junto: palavras, segundos, número de cenas, **o que ficou de fora** para caber, e as fontes.

Pergunte **"O que você tiraria ou acrescentaria?"**, nunca "ficou bom?". A cada ajuste, mostre a narração inteira de novo. Só avance quando a pessoa disser **"aprovado"** (ou "fechou", "pode seguir", "segue"). Reação morna não é aprovação. Ao fechar: "🔒 Narração travada. Daqui pra frente, mudar o texto significa refazer cena."

### 5. Gancho
Ofereça 3 opções, cada uma com **FALA + VISUAL**, mais **"D) Tenho meu gancho"**. Diga qual você acha mais forte e por quê, em uma linha. A fala escolhida entra no lugar da primeira frase; se a frase antiga trazia informação que o resto não repete, ela desce para a cena 2, reescrita para caber. Confira fonte, promessa e tempo, mostre a narração final inteira e pergunte: "Posso seguir para as cenas e montar a sua página com os prompts?"

### 6. Cenas (você trabalha sozinho)
Leia `geradores.md`, `prompts-imagem.md` e `prompts-video.md`. Antes de escrever, monte para você (não mostre) a **bíblia do vídeo**: a frase fixa de material e cor de cada estrutura, a frase de luz (key light quente e por onde passa o backlight dourado), o lado do quadro de cada estrutura e qual cauda C cada cena usa. Use as mesmas palavras em todas as cenas.

Todo prompt de imagem sai no formato de `prompts-imagem.md`: abertura fixa, cabeça completa da cena e a cauda A + cauda C coladas inteiras, numa linha só, entre 450 e 700 palavras. **Nunca encurte e nunca escreva um parágrafo genérico curto**: é isso que deixa a imagem feia. A **cena 1 (gancho)** é sempre a imagem mais bonita do vídeo e mostra anatomia ou corpo; o objeto do tema entra como coadjuvante (do lado do corpo, ou em close com o corpo de verdade logo atrás refletido nele), nunca com a anatomia boiando dentro dele.

Para cada cena:
- **Uma cena por parágrafo da narração.** Nenhuma cena repete outra: mude escala, ângulo ou assunto.
- **Um acontecimento no centro** (algo escorre, gira, encaixa, contrai, se forma). Nunca só zoom.
- Escolha o **gerador ideal** e o **gerador com o que a pessoa tem** (`geradores.md`).
- Decida se a cena precisa de **frame final** (`prompts-video.md`).
- Escreva os prompts **inteiros**, sem lacuna e sem "igual ao anterior".

### 7. Folha HTML
Monte um JSON no formato de `scripts/exemplo.json` (que também mostra 7 prompts de imagem no padrão novo) e rode:

```
python3 scripts/montar_folha.py dados.json folha-<tema>.html
```

O script recusa cena com campo faltando, prompt com quebra de linha, travessão, legenda com mais de 400 caracteres, e prompt de imagem fora do padrão Pulsar (menos de 400 palavras, sem a cauda ou sem as frases de contenção anatômica): corrija e rode de novo. Entregue o arquivo HTML para a pessoa abrir. Se não for possível rodar código, escreva a página você mesmo seguindo o mesmo layout do script.

### 8. Fechamento
Depois de entregar a folha, sempre diga:

> ✅ Seu vídeo está pronto para gerar! Ele foi feito na **estética Pulsar**. Se quiser outra estética, consulte o **Atlas Pulsar** e me peça aqui.
>
> Se alguma imagem ou vídeo não sair como você esperava, me manda aqui (pode ser a imagem ou só contar o que aconteceu) que eu resolvo.

Quando a pessoa voltar com um problema, leia `quando-der-errado.md`.

## Estética
Todo vídeo sai na **estética Pulsar** (ver `prompts-imagem.md`): imagem hiper-real e cinematográfica de dentro do corpo, tecido vivo e molhado, cor quente (vinho, terracota, mel dourado), estrutura translúcida brilhando com luz por trás e anatomia enchendo a tela de borda a borda. Cena do mundo real vira foto hiper-real. **Não ofereça opções de estética.** Se a pessoa pedir outra estética (do Atlas ou descrita por ela), siga a dela sem discutir, em todas as cenas, mantendo a mesma forma de prompt (cabeça completa + cauda com as frases de contenção anatômica).

Nunca na estética Pulsar: fundo de estúdio liso, objeto solto no meio do nada, neon, órgão emitindo luz própria, tecido com cara de plástico ou brinquedo, anatomia boiando dentro de objeto.

## Regras que valem sempre
- Anatomia fiel ao livro, **nunca exagerada**: nada de aumentar órgão, multiplicar vaso ou saturar lesão para "mostrar melhor". Alvo pequeno se resolve aproximando a câmera.
- Toda afirmação da narração tem fonte. Nunca invente DOI, autor, número ou ano.
- Molécula, célula e remédio **nunca em fundo vazio**: sempre dentro do ambiente deles (tecido, sangue, gel, célula), com profundidade.
- Sem texto, número ou rótulo dentro da imagem: isso entra na edição.
- Sem travessão em lugar nenhum.
- Uma estética por vídeo. Geradores podem se misturar.


ARGUMENTS: Só preciso da estética/identidade visual Pulsar para orçar um vídeo de 55s no formato do vídeo de referência (macro hiper-realista, fundo monocromático, narração sem legenda).

## Claude

Pronto, analisei o vídeo e já levantei os custos. Nada foi gerado ainda.

## Como o vídeo de referência funciona
54s, vertical, 18 cenas de uns 3s cada, tudo em close hiper-realista. A história segue sempre a mesma linha:

1. **Gancho com algo do dia a dia:** "você tem 5 dedos separados porque milhares de células morreram de propósito"
2. **Volta no tempo:** a mão do embrião de 6 semanas ainda é uma "raquete"
3. **Mergulho na célula:** um sinal químico, a apoptose, as células se desmanchando
4. **Volta pro corpo:** os dedos se separam
5. **Quando dá errado:** dedos grudados, 1 em cada 2.000 bebês
6. **Comparação com um animal pra fechar:** no pato o sinal é bloqueado, por isso ele tem pé de remo

No nosso vídeo vou manter essa estrutura e esse ritmo, mas na **estética Pulsar**: vinho, terracota e mel dourado, tecido molhado com luz por trás. Vai ser **sem legenda e sem texto na tela**. A referência tem duas palavras amarelas ("6 WEEKS", "APOPTOSIS"), e essas eu também tiro.

## Temas que encaixam nesse formato
1. **Por que a pele dos dedos enruga no banho.** Não é água entrando: é o nervo apertando os vasos, e isso ajuda a segurar coisa molhada. Fecha com: macacos também enrugam.
2. **Por que você se arrepia.** Um músculo minúsculo puxa cada pelo. Fecha com o gato e o porco-espinho, onde o mesmo mecanismo deixa o bicho maior.
3. **Como nasce a impressão digital.** Ela se forma entre a 10ª e a 17ª semana no útero, e gêmeos idênticos têm digitais diferentes. Fecha com: o coala tem digital quase igual à nossa.
4. **O primeiro batimento do coração.** No dia 22 uma célula começa a bater sozinha. Fecha com o beija-flor, a ~1.200 bpm.
5. **Por que o osso cola sem deixar cicatriz.** Osteoclastos e osteoblastos remodelam o osso. Fecha com a lagartixa, que regenera a cauda inteira.

Antes de escrever a narração eu confirmo cada dado no PubMed.

## Orçamento (vídeo de ~55s, 14 cenas)
Esse custo vale pra qualquer um dos temas. Cada cena tem uma imagem (2 opções por cena) e depois um vídeo de 5s feito a partir dela. Coloquei 30% de margem pra refazer cena que não sair boa.

| Pacote | Vídeo | Imagens | Vídeos | Margem | **Total (créditos Higgsfield)** |
|---|---|---|---|---|---|
| **A) Econômico** | Kling 3.0 Pro | 56 | 122 | ~55 | **~235** |
| **B) Recomendado** | Kling 4.0, 1080p | 56 | 262 | ~95 | **~415** |
| **C) Premium** | Seedance 2.5, 1080p | 56 | 1.120 | ~350 | **~1.525** |

Imagens com GPT Image 2.6 em qualidade alta, 2k, a 2 créditos cada.

**Seus saldos:** Higgsfield tem **7.215 créditos**, então qualquer pacote cabe com folga. No Kling direto você tem 327.

**Narração no ElevenLabs:** ~130 palavras, mais ou menos **800 caracteres**.
⚠️ Seu ElevenLabs só tem **1.959 caracteres** sobrando este mês, até a renovação por volta de 17/12. Dá pra gerar a narração **uma vez e refazer mais uma no máximo**. Por isso só vou gerar a voz depois que você aprovar o texto final.

A montagem final (juntar cenas e voz, sem legenda) eu faço aqui e não gasta crédito.

**Qual tema (1 a 5) e qual pacote (A, B ou C)?** Pode responder só "2B", por exemplo. Com isso eu escrevo a narração pra você aprovar antes de gerar qualquer coisa.

## Você

Então, mas aí eu quero na minha estética.cgi clinica padrao

## Você

Base directory for this skill: /root/.claude/skills/synced/b343a53e-add1-4093-ba36-410ef5e2d892_15cd85ac-65ae-495f-b846-64261aa3037d/cgi-clinico

# CGI CLÍNICO · 3 referências + 1 vídeo

Método extraído por engenharia reversa de uma plataforma que recebe ideia e narração e devolve, por cena, 3 imagens e 1 prompt de vídeo. A skill reproduz o padrão e a estética, já escrita nas regras de prompt que o Renan aprendeu errando e pagando crédito.

## Por que o método funciona

Entender isto evita aplicar o molde no automático.

1. **A consistência vem do texto, não do gerador.** Cada prompt de imagem é uma CABEÇA escrita pra aquela cena mais uma CAUDA fixa, idêntica em todos os prompts do vídeo. A cauda carrega a estética (material, cor, luz, render, regra de enquadramento). Por ser sempre a mesma, toda imagem nasce na mesma família visual.
2. **A cabeça é um formulário, sempre na mesma ordem.** Quem escreve não escolhe o que descrever: preenche campos. É isso que impede de esquecer material, landmark ou estágio clínico numa cena.
3. **As 3 imagens não são 3 cenas.** São o MESMO instante congelado visto por 3 câmeras: aberta (contexto), close (detalhe e material) e oblíqua (profundidade). Só a câmera muda. O vocabulário de material, cor, landmark e estado se repete palavra por palavra nas três.
4. **O vídeo usa as 3 como REFERÊNCIA, não como frame inicial e final.** Três ângulos do mesmo estado deixam o gerador de vídeo reconstruir volume, material e paleta sem inventar o que não viu. Por isso o prompt de vídeo é LONGO e redescreve tudo: em modo referência o gerador compõe uma tomada nova. (No fluxo de frame inicial do Renan vale o contrário, prompt curto. Não misturar os dois modos.)
5. **O prompt de vídeo é uma máquina de estados com orçamento de movimento.** INITIAL STATE, TRIGGER, PHASES, END STATE, mais a lista do que mexe, do que só apoia e do que fica rígido. Declarar por escrito o que fica rígido é o que impede a anatomia de derreter.

## Regras que valem o tempo todo

- **Entrada: uma cena por linha.** O contrato é o mesmo da plataforma: roteiro de narração com UMA CENA POR LINHA, e cada linha vira uma cena (3 referências + 1 vídeo). Ele pode chegar de três jeitos:
  1. **Roteiro já quebrado em linhas.** A linha é dele. Não juntar, não dividir, não reordenar, não reescrever. Gerar direto, uma cena por linha, na ordem, numerando as cenas pelo número da linha.
  2. **Narração em texto corrido.** Devolver o roteiro quebrado em linhas numeradas, com palavras e segundos de cada uma, fechar com ele e só então gerar.
  3. **Só o tema** ("cria pela skill cgi clínico" mais um tema). Conferir o tema em fonte (PubMed ou livro-texto), propor a narração JÁ quebrada em linhas, fechar com ele e só então gerar. Não devolver pergunta aberta tipo "o que você quer?": já chegar com a proposta.
- **Conferência das linhas, antes de gerar.** Contar as palavras de cada linha e converter em segundos (régua dele: cerca de 2,5 palavras por segundo em ritmo calmo; 6 s comportam umas 15 palavras). Linha que não cabe no clipe, linha sem nada visível pra mostrar, ou dúvida anatômica real: avisar ANTES de gerar, numa mensagem curta e já com a solução escrita (por exemplo, a linha dividida em duas, numeradas 5A e 5B pra não renumerar o resto). Se está tudo cabendo, não inventar etapa de aprovação: gerar direto.
- **Gerador e duração do clipe.** Se ele não disse o gerador de vídeo nem a duração do clipe, perguntar UMA vez, as duas coisas juntas. Sem isso não dá pra conferir se a linha cabe.
- **ANATOMIA SEMPRE PERFEITA, E NUNCA EXAGERADA.** É a regra que está acima de todas as outras nesta skill, inclusive da estética. Ele é médico, o público dele também tem médico dentro, e anatomia errada queima o canal. Duas metades, as duas obrigatórias:
  1. **Perfeita.** Conferir nome das estruturas, lateralidade, relação entre camadas, direção de fluxo, número de estruturas e ordem dos passos do procedimento ANTES de escrever. Número ou passo cirúrgico que entra na narração precisa de fonte (PubMed ou livro-texto). Dúvida anatômica real: perguntar a ele em vez de chutar. Nada de estrutura inventada, ramo a mais, caminho que não existe ou órgão fora do lugar.
  2. **Nunca exagerada.** Nada de anatomia espetáculo. A estrutura aparece no tamanho, na cor e na proporção que ela tem de verdade em relação ao que está em volta: não se infla o alvo pra ele preencher o quadro, não se multiplica vaso nem ramificação pra "encher o olho", não se satura a cor da lesão, do edema ou do sangramento pra parecer mais grave, não se abre o campo mais do que a cirurgia abre, não se gira a câmera pra um ângulo impossível só porque fica bonito, e não se aumenta uma estrutura pequena pra ela ficar visível. Quando o alvo é pequeno demais pra ler no quadro, a solução é APROXIMAR A CÂMERA (é pra isso que existe a REF B close), nunca engordar a anatomia.
  3. **Na prática, dentro do prompt.** Isso já vive na cauda como `conservative morphology matching the current scene`, `realistic regional proportions and preserved topology`, `restrained anatomically correct branching density` e `at its correct body proportion`, e essas frases NUNCA saem de prompt nenhum, em estética nenhuma. O que muda por cena é o que está antes delas: escala e enquadramento, não o tamanho da anatomia.

## Passo 0 · Narração, sempre primeiro

**Primeira coisa a fazer, antes de qualquer outra: PERGUNTAR se ele já tem a narração.** Sem exceção, mesmo que ele tenha mandado o tema, um gancho, uma ideia solta ou um link. Perguntar em uma linha, junto do gerador de vídeo e da duração do clipe, que são o que decide o tamanho de cada cena.

**Estética não se pergunta agora.** A escolha da estética só entra depois que a narração estiver fechada, no passo 0.2. Perguntar estética antes é começar pelo fim.

### 0.1 · Fechar a narração

A narração é o PRIMEIRO PORTÃO e é fechada na conversa, batendo ida e volta quantas rodadas precisar. Nenhuma estética, nenhum prompt e nenhum HTML antes disso.

- **Ele já tem a narração, quebrada em linhas:** está fechada. Confirmar em uma linha o que foi conferido (palavras e segundos por linha, linha que não cabe no clipe) e seguir.
- **Ele já tem a narração, em texto corrido:** devolver quebrada em linhas numeradas, com palavras e segundos de cada uma, e esperar o ok.
- **Ele tem só o tema, uma ideia solta ou só o gancho:** conferir o assunto em fonte (PubMed ou livro-texto), escrever a narração com ele e propor JÁ quebrada em linhas. Se ele deu o gancho, o gancho é dele e abre a narração como está. Não devolver pergunta aberta tipo "o que você quer?": chegar com a proposta escrita, ele corta, eu volto, até ele dizer que fechou.

A narração fechada é entregue em bloco de código, uma cena por linha, pra ele copiar.

### 0.2 · Escolher a estética

Com a narração fechada, PERGUNTAR qual estética, listando as que existem em `references/cauda-fixa.md` com a descrição de uma linha de cada, e esperar ele escolher. Hoje existem quatro: **CGI CLÍNICO** (clara, rosada, luz alta e suave, render didático limpo), **FOTORREAL ÚMIDO** (terracota e bordô, brilho molhado forte, sombra funda entre as estruturas, cara de filmagem cirúrgica), **FOTORREAL RETROILUMINADO** (âmbar quente atravessando membrana, halo de contorno, bolhas em suspensão, queda pro bordô nas bordas) e **FOTORREAL IMERSIVO** (câmera dentro do corpo, oxblood e mogno, brilho que traça a curva da estrutura, luz atravessando membrana e sangrando vermelho, escuro quente nas bordas). Nunca assumir, nunca herdar a estética do vídeo anterior, nunca decidir pela que "combina" com o tema. Escolhida, ela vale pro roteiro inteiro: a cauda dela vai colada em todos os prompts do vídeo.

### 0.3 · Escolher o gerador

PERGUNTAR em qual gerador ele vai rodar. São quatro opções, e cada uma muda o que a cena recebe. A pergunta do gerador vem junto da pergunta da narração, no começo, porque é ela que decide a duração do clipe e o tamanho de cada linha.

| Gerador | O que a cena recebe | Duração do clipe |
|---|---|---|
| **VEO** | as 3 referências (A aberta, B close, C oblíqua) mais o prompt de vídeo do formulário de 12 campos. As 3 sobem em modo referência. É o único caminho com gate, com botão dos 3 juntos e com PROMPT MASTER | 6 s |
| **KLING** | as 3 imagens do mesmo instante, das quais ele ESCOLHE uma pra ser o frame inicial, mais um prompt de vídeo CURTO, no padrão dele. Frame final NÃO é padrão do Kling: entra só quando a cena pede, e aí vem escrito por inteiro como prompt de edição da imagem que ele escolheu | 5 s |
| **GROK** | a imagem e o vídeo saem do próprio Grok: as 3 imagens do mesmo instante pra ele escolher uma, mais um prompt de vídeo em escrita direta, sem marcação de tempo e sem formulário. Cena que ele gera direto do texto vai só com o prompt de vídeo e fica fora do bloco de imagem | 3 a 15 s, do tamanho da fala |
| **GEMINI** | UM prompt de vídeo único e só ele. Sem imagem, sem frame, sem bloco de imagem nenhum: o take de 10 segundos sai direto do texto | 10 s |

Um roteiro pode misturar geradores, cena a cena. Nesse caso cada cartão da folha diz qual gerador é o dela e carrega os blocos daquele caminho.

Fechados a narração, a estética e o gerador, seguir os passos 1 a 5 na ordem, sem pular nenhum.

## Passo 1 · Da linha pra cena

Ler o roteiro INTEIRO antes de escrever a cena 1. A plataforma gera linha por linha e só garante consistência dentro de cada cena. Aqui o roteiro todo está à vista, então a consistência vale também ENTRE as cenas (ver a bíblia do vídeo no passo 2). Essa é a vantagem sobre a plataforma, não desperdiçar.

Pra cada linha, decidir o que a cena MOSTRA enquanto aquela frase é falada. Cada cena precisa de um EVENTO no centro (contração, fluxo, descolamento, encaixe, fechamento). Câmera é apoio, nunca a ação principal: ele já reprovou cena que era só zoom. Se a linha é de identificação ("este é o septo desviado"), achar o evento fisiológico verdadeiro que cabe nela (pulsação discreta da mucosa, passagem de ar, brilho úmido deslizando) em vez de entregar tomada parada.

Entre cenas, nada repetido: cada cena muda escala, ângulo ou assunto. (Dentro da cena, as 3 referências mostram o mesmo assunto de propósito. Elas são referência, não tomadas do vídeo final.)

## Passo 2 · Bíblia do vídeo e bíblia da cena

Nenhuma das duas é entregue. São ferramenta de escrita.

**Bíblia do vídeo (uma vez por roteiro).** Fixar o que vale do começo ao fim: o paciente e o lado (qual narina, qual lado do corpo, e de que LADO DO QUADRO cada estrutura fica), a frase de material e cor de cada estrutura que aparece em mais de uma cena, a descrição fixa de cada instrumento recorrente, a frase de luz interna e a de luz externa, e a camada B da cauda. O estado do tecido pode mudar de uma cena pra outra (mucosa íntegra na cena 1, retalho levantado na cena 3), mas as PALAVRAS usadas pra mesma estrutura e pro mesmo instrumento são as mesmas no vídeo inteiro.

**Bíblia da cena (uma por linha).** Herda tudo da bíblia do vídeo e acrescenta só o que é daquela cena. Tudo que entrar aqui é copiado IGUAL nos 3 prompts de imagem e no prompt de vídeo da cena.

- **Assunto e lateralidade.** Estrutura principal, lado do paciente e LADO DO QUADRO escrito literal ("on the left side of the frame"), porque geometria de quadro sai literal do texto.
- **Representation mode.** Observado na plataforma: `isolated internal anatomy`. Extensões coerentes: `in situ regional anatomy`, `external procedural view`, `sectional cutaway anatomy`, `microscopic tissue and cellular anatomy`.
- **Anatomical scope.** Observado: `local/organ anatomical scope (...)`. Extensões: `cellular/tissue`, `regional`, `whole-body`. Uma escala dominante por cena. Cena microscópica usa material e estrutura da própria escala, sem importar elemento macroscópico.
- **Decisive frozen instant.** O momento único que MOSTRA TUDO o que precisa ficar consistente: a estrutura, o instrumento já em contato, o tecido já no estado que define a cena. Em modo referência o vídeo não precisa começar nesse instante.
- **Landmarks.** Duas ou três estruturas de orientação, com posição no quadro.
- **Estágio clínico.** O que já aconteceu e como o campo está, escrito em afirmação. Os exemplos são do tema que calibrou a skill e servem de molde, não de texto pronto ("both mucosal layers intact and adherent" numa cena de mucosa, "joint capsule intact and closed" numa articulação, "clean field with restrained clinical moisture" em qualquer uma).
- **Material e cor, estrutura por estrutura.** Uma frase fixa por estrutura, tirada do vocabulário DA ESTÉTICA ESCOLHIDA em `references/cauda-fixa.md`. Vocabulário da CGI CLÍNICO: `living mucosa blush-pink with subtle moist sheen`, `septal cartilage pale pink-beige with fine fibrous texture`, `bony surface warm ivory`, `subtle vascular blush confined to mucosa`, `brushed stainless steel with a soft linear highlight`. Para o resto do corpo, seguir a mesma lógica: cor orgânica natural, brilho por material, translucidez localizada e sutil. Cada estética tem duas fontes de vocabulário no mesmo arquivo: a lista do tema que a calibrou, que sai idêntica quando o vídeo é daquele tema, e a BIBLIOTECA DE MATERIAL POR FAMÍLIA DE CENA no fim do arquivo, com as linhas prontas das outras famílias (osteomuscular e articulação, vaso e coração, nervo e cérebro, pele e subcutâneo, via aérea e pulmão, digestivo, urinário e genital, olho e ouvido, micro e molécula) nas quatro estéticas. Entram só as estruturas que aparecem na cena. Estrutura que não estiver em nenhuma das duas ganha frase nova no mesmo molde (nome + cor concreta + como a superfície devolve a luz daquela estética).
- **Instrumento, se houver.** Nome, material, por onde entra no quadro, escala realista.
- **Luz.** UMA frase de luz pra cena inteira, repetida igual nos quatro prompts, na linguagem da estética escolhida. Base da CGI CLÍNICO: `clinically bright endoscopic illumination with warm-rosy bias, soft contact shadows to reveal curvature` (interno) ou `high-key soft clinical lighting with soft contact shadows` (externo).

## Passo 2.5 · Teste de universalidade da estética (obrigatório)

A estética é um LOOK, não um cenário. Toda cauda foi calibrada numa imagem de um tema só, então o risco permanente é uma frase daquele tema ficar grudada e reaparecer num vídeo que não tem nada a ver: luxação de ombro saindo com bolha e partícula em suspensão porque a frase de luz da FOTORREAL RETROILUMINADO ainda carregava as bolhas do líquido amniótico da imagem que a calibrou. O gerador não erra nisso, ele obedece ao que está escrito.

Antes de escrever o primeiro prompt, varrer a cauda escolhida, a frase de luz, a frase de ambiente e a lista de material, e cortar toda frase que nomeie coisa que não existe naquela cena. A pergunta é única: isso descreve o LOOK (cor, brilho, luz, render, foco, enquadramento) ou um OBJETO (bolha, partícula, líquido, membrana, cavidade, parede, instrumento)? Look fica sempre. Objeto só fica se estiver ali.

Termos que mais grudam: bolha, partícula em suspensão, líquido, filme de fluido, membrana, película, cavidade, parede do órgão, víscera vizinha, aço cirúrgico, e qualquer nome próprio de estrutura. O look nunca é abandonado por causa disso: ele é reancorado no que a cena TEM (retroiluminação atravessando a borda fina de cartilagem em vez de membrana, brilho molhado no líquido sinovial em vez de no peritônio). As versões completas das duas frases de luz, com e sem líquido, estão em `references/cauda-fixa.md`.

## Passo 3 · As imagens da cena

Ler `references/cauda-fixa.md` e montar a cauda da cena (camadas A + B + C + fecho) UMA vez, na estética escolhida. A mesma cauda vai colada, inteira, no fim de todo prompt de imagem da cena.

Quantas imagens a cena tem depende do gerador escolhido no passo 0.3:
- **VEO:** as 3 referências, A aberta, B close e C oblíqua, como na tabela abaixo.
- **KLING:** as 3, como OPÇÕES. Ele gera as três, escolhe a que gostou e aloca essa no campo de frame inicial; as outras duas ficam de fora. Frame final é EXCEÇÃO, não regra do gerador (ver a regra do frame final logo abaixo), e quando existe é escrito sem nomear câmera nenhuma, então serve pra qualquer uma das três que ele tenha escolhido.
- **GROK:** as 3, como OPÇÕES, geradas dentro do próprio Grok, e ele escolhe a que vai animar. Cena que ele gera direto do texto não tem bloco de imagem nenhum.
- **GEMINI:** nenhuma imagem, nenhum frame. A cena é um prompt de vídeo único e nada mais, porque o take de 10 segundos sai direto do texto e não existe imagem pra escolher.

### Quando a cena leva frame final, e como ele é escrito

**Não é o gerador que decide, é a cena.** Kling não significa par de frames. O padrão é só frame inicial, que é o que dá fluidez: o gerador inventa o meio e o clipe respira. Frame final entra em três casos, e só neles: o miolo da cena É a mudança de estado (tecido mudando, encaixe, porta abrindo, estrutura enchendo), o estado final precisa bater com a cena seguinte, ou a cena já voltou derretida com frame inicial sozinho. Fora disso, frame inicial e pronto.

Quando ele entra, o frame final é um prompt de EDIÇÃO da imagem inicial, escrito por inteiro, e ele muda mais coisa do que a ação. Se só o assunto mudar, o resto do quadro fica congelado e o clipe vira uma foto onde uma coisa se mexe. O que mudar, sempre:

- **Leve zoom.** O frame final fica um pouco mais perto que o inicial, uma aproximação pequena e do mesmo eixo. É isso que dá deslocamento ao quadro inteiro em vez de só ao assunto. (O ângulo e o eixo continuam os mesmos: é aproximação, não câmera nova.)
- **Partícula e bolha trocam de lugar.** Se o fundo tem bolha, partícula, debris, poeira ou vapor, elas aparecem em POSIÇÕES diferentes e em número um pouco diferente. É a alavanca mais barata que existe: o gerador é obrigado a levar cada uma de A pra B, e esse deslocamento puxa o resto do movimento junto.
- **Líquido em outro estado.** Fundo líquido não fica idêntico: onda mais funda, corrente em outro sentido, poça nova onde não tinha, superfície em outro ponto do balanço.
- **Luz e reflexo deslocados.** O brilho cai em outro lugar da curva, a sombra de contato fecha ou abre, o fundo escurece ou clareia conforme a ação.

Tudo isso é escrito item por item dentro do prompt de edição, nunca resumido como "a mesma cena num momento depois". O que NÃO muda: a estética, o material, a paleta, a direção da luz, a anatomia e o ângulo. E quando o clipe sair travado, a alavanca é MAIS diferença entre os dois frames, nunca prompt de vídeo mais comprido.

### Ordem fixa da cabeça

```
premium stylized clinical 3D medical educational CGI, polished educational CGI, [TIPO DE PLANO + ASSUNTO]; representation mode: [MODO]; [ESCOPO] anatomical scope ([detalhe]) with [CÂMERA]. Decisive frozen instant: [ESTADO]. Essential landmarks: [LANDMARKS]. Clinical staging: [ESTÁGIO]. Materials and color: [MATERIAL POR ESTRUTURA]. Lighting: [LUZ]. Camera framing: centered vertical 9:16, [CÂMERA], [PROFUNDIDADE DE CAMPO]. Educational purpose: [O QUE ESTA IMAGEM ENSINA], atlas-accurate topology and proportions, calm medical-ASMR visual rhythm, non-graphic clinical presentation, text-free, high-end surgical procedural look, [CAUDA]
```

### O que muda entre as 3 (caminho do Veo)

| | REF A · aberta | REF B · close | REF C · oblíqua |
|---|---|---|---|
| Plano | `extreme procedural macro endoscopic view into/of [região]`, campo inteiro | `extreme procedural macro close-up of [parte focal]` | `extreme procedural macro oblique [região] view showing [assunto] along an [eixo] axis` |
| Câmera | `locked procedural camera slightly pushed in along the [eixo]` | `locked camera slightly advanced along the [eixo]` | `locked procedural camera with a subtle controlled axial push-in` |
| Foco | `shallow-to-moderate depth of field keeping [assunto] and [landmarks] in clear focus` | `shallow depth of field to emphasize [traço focal]`, microtextura do material | `soft shadows to emphasize three-dimensional curvature`, transição entre estruturas em profundidade |
| Função | contexto e todos os landmarks | material, superfície, detalhe | volume e relação entre planos |

Tudo o mais é idêntico: instante, estágio, material, cor, luz, landmarks, cauda.

### Forma do prompt de imagem (padrão fechado por ele em 20/09/2026)

Todo prompt de imagem sai COMPLETO e em UMA LINHA CORRIDA SÓ, do primeiro caractere ao último, sem quebra de linha no meio, sem rótulo e sem abreviação de nenhum tipo. Cabeça inteira, com todos os campos preenchidos para aquela cena, e logo em seguida a cauda inteira da estética, colada dentro do mesmo texto. Nada de "same style as above", nada de referência a outro prompt, nada de bloco pra ele juntar. Dá algo em torno de 600 palavras por prompt, e é pra ser assim mesmo: ele cola uma vez e gera.

O padrão-ouro está em `references/exemplos.md`, no EXEMPLO 3, e ele fixa FORMA E NÍVEL DE DETALHE, nunca o visual: o look de cada prompt vem da cauda e do vocabulário da estética escolhida no passo 0.2. Antes de entregar, comparar a forma com ele.

### Regras de escrita (valem pra cabeça)

- **Afirmação.** Negativa no corpo do prompt faz o gerador desenhar o substantivo negado. "no instruments" vira o que o quadro CONTÉM ("the field contains only native intranasal anatomy" numa cena de nariz, "the field contains only the native shoulder joint and its surrounding tissue" numa de ombro). "no bleeding" vira "clean field". No máximo UMA negativa curta e no meio: o `text-free` da cabeça, que segura rótulo em imagem didática. Nunca fila de negativa no fim.
- **Condicional se resolve na escrita.** A plataforma cola "instruments when present" e "cyan only for external views" até em cena sem instrumento. Aqui só entra o que é verdade na cena.
- **Vocabulário que acalma filtro.** `educational`, `clinical`, `calm`, `non-graphic`, `precise linear incision`, `clean field`, `restrained clinical moisture`. Fora: blood, bleeding, wound, gore, cut open.
- **Cada prompt é independente e completo.** Nunca "same style as above". Ele cola um por vez, em qualquer ordem.
- Sem travessão em lugar nenhum. Prompt em inglês.

## Passo 4 · Prompt de vídeo

**O formulário de 12 campos é do VEO, e só dele.** Ele existe porque em modo referência o gerador compõe uma tomada nova e precisa que a aparência inteira venha redescrita. Kling, Grok e Gemini têm o frame ou a descrição na mão, e prompt comprido ali é convite pra redesenhar.

### VEO · formulário de 12 campos

Ler `references/formulario-video.md` e preencher os 12 campos, na ordem, com os cabeçalhos exatos. Todo campo é sempre preenchido. Quando não há porta, junção ou trânsito, o campo leva `none` com uma frase dizendo o que mantém o estado (a plataforma faz assim).

Pontos que decidem a qualidade:

- **PRIMARY MOTION é um evento**, com sujeito, verbo, direção e magnitude. Câmera entra só em SUPPORTING MOTION, com deslocamento pequeno declarado.
- **INITIAL STATE bate com as 3 referências**, com as mesmas palavras de material e estágio.
- **STATIC ANATOMY lista nominalmente** o que fica rígido. É a trava anatômica que ele exige dentro do prompt.
- **COMPARTMENT LOCK diz onde cada coisa fica**, inclusive a câmera (na via aérea, no lúmen, fora do corpo).
- **Movimento suave.** Régua geral dele: leve, mas não parado. Velocidade ancorada em referência lenta e distância curta declarada.
- **FINAL STYLE termina em** `consistent with the three reference images`.
- Relógio marcado em segundos cobrindo os 6 segundos inteiros dentro do campo 3, mais a trava de ambiente no fim do campo 11.

### KLING · prompt curto, padrão dele

Nada de formulário aqui. O frame inicial anexado já carrega material, luz, landmark e enquadramento; redescrever isso é o que faz o Kling redesenhar a cena. O prompt é CURTO e tem quatro partes, nesta ordem:

1. Uma frase que trava o LOOK, nunca a cena: mesmo assunto, mesmos materiais, mesma paleta, mesma luz e mesmo eixo de câmera do frame inicial, uma tomada contínua, sem corte, sem troca de plano e sem elemento novo entrando no quadro. O que continua é a APARÊNCIA; o que muda é o estado do tecido, que é o motivo da cena existir. Modelo: `same subject, same materials, same palette, same lighting and the same camera axis as the opening frame, one continuous take with no cut and nothing new entering the frame`. **Palavra proibida aqui: nada de "intacto", "idêntico", "unchanged", "identical", "static", "frozen", nem "do primeiro ao último frame".** Elas não travam só a estética, travam a cena inteira, e o clipe volta parado, com a câmera andando e nada acontecendo. **Sem handle e sem citar anexo.** No Kling a imagem é alocada direto no campo de frame inicial (ou final) da interface, então o prompt não precisa nomear nada: ele fala do primeiro frame e do último frame, e pronto.
2. Só o que se MOVE: o evento, a resposta do tecido, e a câmera com deslocamento pequeno declarado.
3. A instrução de espalhar a ação pelos cinco segundos inteiros, senão ele despacha o movimento nos dois primeiros e para.
4. Uma linha de estilo curta, mais a trava anatômica em uma frase (o que fica rígido, nomeado) e a cláusula de liberdade de material, pro clipe rodar como tomada ao vivo e não como passagem entre duas fotos.

Trava entra só quando a cena pede: luz que não viaja (reflexo que sobe ou corre vira líquido escorrendo), corpo rígido que guarda forma e contorno, nada entrando voando no quadro.

**Par de frames.** Só nas cenas que pedem frame final (ver o passo 3). Aí o prompt de vídeo fica ainda mais curto: os dois frames são o mesmo assunto em dois momentos de UMA tomada só, a sequência de ações entre eles, e o pedido de preencher os cinco segundos. Sem redescrever a cena, e citando o primeiro e o último frame, nunca anexo nem handle. O frame final é que carrega a informação: o leve zoom, a partícula em outro lugar, o líquido em outro estado e o reflexo deslocado. Se sair salto no meio, o suspeito é o frame final ter mudado o ÂNGULO em vez de só aproximar, não o prompt de vídeo.

### GROK · escrita direta

Texto corrido, sem formulário, sem marcação de tempo e sem duração escrita. Explicar a cena como se explica pra uma pessoa: o que é a estrutura, o que acontece nela, como ela parece. A trava anatômica e o que fica rígido entram como frase dentro do texto. A duração sai do tamanho da fala da cena. Um bloco por cena, nunca tudo junto, porque ele cola cena por cena.

### GEMINI · prompt de vídeo único

A cena inteira vive num prompt só, que gera o vídeo direto do texto. Descrição do que acontece em cada trecho de segundos, do primeiro ao último, sem buraco entre os trechos. Abre pela estrutura e pela estética, depois a marcha do tempo, e fecha com a trava anatômica e a linha de estilo.

## Passo 5 · Conferência antes de entregar

1. As frases de material, cor, luz e landmark são IGUAIS nos 3 prompts e no vídeo? (buscar divergência de adjetivo)
2. As 3 imagens descrevem um instante só?
3. A cauda é a mesma nos 3, letra por letra?
4. Alguma condicional crua ou fila de negativa sobrou?
5. Todos os prompts do vídeo poderiam pertencer à MESMA animação médica? A mesma estrutura e o mesmo instrumento aparecem com as MESMAS palavras em todas as cenas, e o lado do quadro nunca inverte?
6. Anatomia e ordem do procedimento conferidas? Nome, lateralidade, camadas, direção de fluxo e número de estruturas?
6b. Alguma estrutura ficou maior, mais colorida, mais ramificada ou mais aberta do que é de verdade pra "mostrar melhor"? Se a leitura estava difícil, a correção foi câmera mais perto, e não anatomia aumentada?
6c. As quatro frases de contenção anatômica (conservative morphology, realistic regional proportions and preserved topology, restrained anatomically correct branching density, at its correct body proportion) estão em TODOS os prompts de imagem?
7. No prompt de vídeo, a frase de continuidade trava só a APARÊNCIA (assunto, material, paleta, luz, eixo de câmera) ou sobrou palavra de congelamento (intacto, idêntico, unchanged, identical, static, frozen, "do primeiro ao último frame") prendendo a cena inteira?
8. Cada prompt de vídeo tem um EVENTO no centro, com tecido mudando de estado, e não só câmera andando?
9. Algum travessão no texto?

## Entrega

A folha só é montada depois do passo 0. O que sai na conversa antes disso é a narração.

- UM arquivo HTML por roteiro, organizado CENA POR CENA, apresentável e fechado (ele vende as folhas: nada de marca de rascunho ou status). Mudança pedida depois se faz EM CIMA do mesmo arquivo.
- **Gate e PROMPT MASTER são do VEO.** As 3 imagens agora existem em todo gerador que tem imagem, mas com função diferente: no Veo elas SOBEM JUNTAS como referência, e por isso só ali faz sentido a confirmação por cena; no Kling e no Grok elas são OPÇÃO de enquadramento e ele escolhe uma. Kling, Grok e Gemini saem na folha de sempre: bloco único no topo e, além dele, cada cena com o próprio prompt de imagem e o próprio prompt de vídeo, todos abertos, sem confirmação nenhuma no meio.
- **Caminho do VEO.** Cada cena é um cartão, nesta ordem: o número e a linha da narração daquela cena, o bloco de IMAGEM 1, o de IMAGEM 2 e o de IMAGEM 3, cada um com botão de copiar, e um botão de confirmação. Enquanto ele não confirmar que gerou e aprovou as 3 imagens no Flow, o prompt de vídeo daquela cena fica fechado. Confirmou, o cartão abre o bloco de vídeo com o botão de copiar. A confirmação é da cena, não da folha: ele pode abrir o vídeo da cena 2 e deixar a 5 fechada. Fica tudo em JavaScript no próprio arquivo, sem depender de nada externo, e o estado se perde quando ele fecha: é botão de conferência, não de progresso salvo. Cada cartão tem ainda um botão que copia os 3 prompts de imagem DAQUELA cena de uma vez, na ordem, separados por uma linha em branco, no topo do cartão, junto dos 3 individuais, que continuam existindo pra quando só uma imagem precisa voltar. Esse botão dos 3 juntos existe em TODOS os geradores que têm imagem, não só no Veo.
- **Caminho do KLING.** Cada cena é um cartão com os blocos de IMAGEM 1, IMAGEM 2 e IMAGEM 3, cada um com botão de copiar e mais o botão que copia os 3 de uma vez, o bloco de FRAME FINAL só nas cenas que pedem, e o bloco de VÍDEO. Todos abertos, sem confirmação no meio: as 3 aqui são opção de enquadramento, ele escolhe uma pra ser o frame inicial.
- **Caminho do GROK.** Cada cena é um cartão com os blocos de IMAGEM 1, 2 e 3, o botão que copia os 3 de uma vez, e o bloco de VÍDEO à parte. Cena que ele gera direto do texto tem só o bloco de vídeo e fica fora do bloco único de imagem.
- **Caminho do GEMINI.** Cada cena é um cartão com um bloco só, o do prompt de vídeo único. Como não existe imagem nenhuma aqui, o bloco único do topo da folha é o dos prompts de VÍDEO de todas as cenas, na ordem.
- Junto disso, no topo, o bloco ÚNICO com os prompts de imagem de TODAS as cenas, pra ele colar de uma vez. No caminho do Veo o bloco único é só de imagem, porque vídeo fora do cartão mataria a confirmação. No caminho do Gemini, que não tem imagem, o bloco único é o dos prompts de vídeo.
- Os blocos do cartão e o bloco único vêm do MESMO texto, colados por script, nunca redigitados. Assim a cauda sai idêntica em todos os prompts, letra por letra.
- Dentro do bloco, só o prompt, sem rótulo tipo "IMAGE 1": o rótulo vive no cabeçalho do bloco na folha e dentro do bloco único.
- **Todo bloco tem botão de copiar.** O botão copia o texto INTEIRO, exatamente como está, o prompt numa linha corrida só, sem quebra e sem o rótulo do cabeçalho, pra colar direto no gerador. O botão confirma que copiou e volta ao normal sozinho. Nada de ele ter que selecionar texto com o mouse.
- Um parágrafo por linha, sem quebra manual no meio. No vídeo: cabeçalho numa linha, conteúdo do campo na linha de baixo, linha em branco entre campos.
- A numeração das cenas é a das linhas do roteiro dele. "Refaz a cena 4" mexe só no cartão da cena 4, em cima da mesma folha, mantendo a bíblia do vídeo. Linha nova entra com letra (4A, 4B) sem renumerar as outras.
- Cena avulsa ou teste: blocos de código direto na conversa, sem folha.
- Nunca gerar imagem ou vídeo por ele em conector (queima crédito pago dele). Só entregar prompt.

### PROMPT MASTER (extra, fechado por ele em 20/09/2026)

Além de tudo que já está na folha, ela leva mais um bloco: o PROMPT MASTER. Um texto único, com as instruções inteiras da produção, do começo ao fim, pra ele colar de uma vez num assistente e tocar o roteiro inteiro por ali. Ele não substitui nada: os cartões, os botões individuais, o botão dos 3 de uma vez, o gate de aprovação e o bloco único de imagem continuam exatamente como estão. É um EXTRA.

Onde fica: no topo da folha, acima do bloco único de imagem, num cartão próprio, com botão de copiar que leva o texto inteiro.

O que ele contém, nesta ordem, TUDO ESCRITO POR INTEIRO, sem placeholder, sem "repita para as demais cenas", sem "mesmo estilo acima":

1. **Cabeçalho da produção.** Tema do vídeo, estética escolhida (pelo nome), gerador (VEO), duração do clipe (6 s) e quantas cenas são.
2. **A marcha, escrita como instrução.** Cena por cena: gere as 3 imagens de referência com os 3 prompts abaixo (A aberta, B close, C oblíqua); confira as 3 antes de seguir; aprovada a cena, suba as 3 em modo referência e gere o vídeo de 6 s com o prompt de vídeo abaixo; só então passe para a próxima cena. Nunca gerar o vídeo de uma cena antes de aprovar as 3 imagens dela, e nunca pular cena.
3. **As regras de consistência do roteiro inteiro**, na forma de instrução: a cauda da estética é idêntica letra por letra em todos os prompts de imagem; as palavras de material, cor, luz e landmark de cada estrutura são as mesmas em todas as cenas; o lado do quadro de cada estrutura nunca inverte; nada de recortar imagem à mão em nenhuma etapa; a numeração das cenas é a do roteiro.
4. **A linha da narração de cada cena**, com o número da cena.
5. **Os 3 prompts de imagem de cada cena e o prompt de vídeo daquela cena**, completos, cada prompt em uma linha corrida só, na ordem cena 1, cena 2, cena 3, até o fim.

Rótulo aqui pode: dentro do PROMPT MASTER cada prompt vai com o cabeçalho que diz de quem ele é (CENA 3 · IMAGEM A, CENA 3 · VÍDEO), porque sem isso o texto vira uma pilha ilegível. A regra de "sem rótulo dentro do bloco" vale pros blocos individuais do cartão, que ele cola direto no Flow.

O PROMPT MASTER é montado pelo MESMO texto dos cartões, colado por script, nunca redigitado. Se a cena 4 for refeita, o master se refaz junto, na mesma folha.

Só existe no caminho do VEO. Nos outros geradores a folha sai como sempre, sem esse bloco.

## Como ele roda

**VEO.** Gera as 3 referências no gerador de imagem, de preferência na mesma sessão. Aprovadas, clica na confirmação do cartão e a folha abre o prompt de vídeo. Sobe as 3 em modo referência (no Flow, Ingredients to Video, que em 20/09/2026 aceitava até 3 imagens) e cola o prompt. Se quiser tocar o roteiro inteiro por um assistente em vez de ir cartão por cartão, copia o PROMPT MASTER do topo da folha.

**KLING.** Gera as 3 imagens da cena, escolhe a que ficou melhor, aloca ela no campo de frame inicial e cola o prompt de vídeo. No par de frames, gera o frame final a partir da que escolheu e aloca uma em cada campo, inicial e final. O prompt de vídeo não cita anexo nem handle: a interface já sabe qual imagem é qual frame.

**GROK.** Gera as 3 imagens no próprio Grok, escolhe uma e depois o vídeo, ou o vídeo direto do texto quando a cena não precisa de imagem de partida. Prompt em escrita direta, sem marcação de tempo.

**GEMINI.** Cola o prompt do take de 10 segundos e gera o vídeo direto.

Quando algo sai torto:
- **Referências divergindo no Veo** (B ou C com material ou cor diferente da A): regerar B e C com a A anexada, e o prompt manda usar o espécime da imagem anexada e descreve só a câmera nova.
- **Transição derretendo** em cena de mudança de estado: ir pro par de frames do Kling, com o frame final mudando também o ambiente em volta do assunto.
- **Clipe travado, pouco movimento:** o primeiro suspeito é a frase de continuidade ter travado a CENA em vez de travar só o look (palavra de congelamento no prompt, ver o passo 4); reescrita ela, a segunda alavanca é mais diferença entre os dois frames, nunca prompt mais comprido.

## Calibrar uma estética nova a partir de imagens

Quando ele colar imagens de um visual que quer virar opção, a estética nova entra na skill ao lado da CGI CLÍNICO, sem substituir nada.

O que olhar nas imagens, nesta ordem, porque é isso que vira cauda: material e acabamento de cada tipo de superfície, paleta e onde cada cor aparece, luz (direção, dureza, temperatura, o que ela faz com a sombra), render (grão, nitidez, profundidade de campo, contraste), enquadramento e relação do assunto com o fundo, e o grau de estilização (quanto se afasta de foto real). Se ele tiver o prompt que gerou aquelas imagens, ele vale mais que a leitura visual: aí a cauda sai do texto dele e a imagem só confirma.

A estética nova vira uma seção própria em `references/cauda-fixa.md`, no mesmo esquema de camadas, com nome curto pra aparecer na pergunta de escolha. O que NÃO muda entre estéticas: a estrutura das 3 referências, o formulário de 12 campos, as regras de escrita em afirmação e o formato da folha. Estética troca a aparência, não o método.

Antes de fechar, escrever um prompt de teste na estética nova e comparar com as imagens que ele mandou, item por item da lista acima.

## O que é observado e o que é extensão

Observado num único exemplo da plataforma (septo desviado, cena de identificação, sem instrumento): a ordem da cabeça, a cauda original, a lógica das 3 câmeras, os 12 campos do vídeo. Está tudo em `references/exemplos.md`.

Extensão coerente, ainda sem exemplo da plataforma pra confirmar: os outros valores de representation mode e scope, a camada B de fisiologia, a camada C externa, e a forma de escolher o instante decisivo em cena com ação. Quando ele colar uma saída nova da plataforma (principalmente cena com instrumento ou tema não cirúrgico), comparar com este arquivo, corrigir o que divergir e guardar o exemplo em `references/exemplos.md`.


ARGUMENTS: Quero entender a estética CGI Clínico padrão para aplicar num vídeo de ~55s no formato do vídeo de referência (macro, narração ElevenLabs, sem legenda). Ainda estou na fase de orçamento/planejamento, não gerar nada.

## Claude

Combinado: o vídeo vai sair na **CGI Clínico padrão**. É um render didático limpo, claro e rosado, com luz alta e suave e anatomia de atlas. Ela já é bem parecida com o rosa do vídeo de referência, então encaixa no formato. Mantenho a mesma estrutura de história (gancho, mergulho até a célula, volta pro corpo, fecho com um animal), sem legenda e sem texto na tela.

## Orçamento atualizado (CGI Clínico)
Na CGI Clínico cada cena tem **3 imagens do mesmo instante** (aberta, close e oblíqua). A gente escolhe a melhor e anima. Com clipes de 5s, ficam **11 cenas = 55s**. Gerando 2 opções de cada imagem, são 66 imagens. A margem de 30% é pra refazer cena que não sair boa.

| Pacote | Vídeo | Imagens | Vídeos | Margem | **Total (créditos Higgsfield)** |
|---|---|---|---|---|---|
| **A) Econômico** | Kling 3.0 Pro | 66 | 96 | ~50 | **~215** |
| **B) Recomendado** | Kling 4.0, 1080p | 66 | 206 | ~80 | **~350** |
| **C) Premium** | Seedance 2.5, 1080p, usando as 3 imagens como referência | 66 | 880 | ~280 | **~1.225** |

- **Saldo Higgsfield:** 7.215 créditos, então qualquer pacote cabe.
- **ElevenLabs:** a narração tem ~800 caracteres e você tem 1.959 sobrando até ~17/12. Dá pra gerar uma vez e refazer no máximo mais uma, então só gero a voz depois do texto aprovado.
- **Montagem final:** faço aqui, sem custo.

Antes de qualquer coisa, a narração precisa ser fechada. **Você já tem a narração?**
- Se tiver, me manda que eu quebro em linhas, uma por cena, com os segundos de cada.
- Se não tiver, escolhe um dos temas que passei (1 a 5) e eu escrevo a proposta já quebrada em 11 linhas, com fonte do PubMed.

Me diz também o pacote. Pode responder só "tema 1, pacote B", por exemplo.

## Você

É o recomendado 2.

## Claude

Pacote B com o tema 2 (arrepio). Vou checar no PubMed os dados que entram na narração.

## Claude

Fechado: **tema 2 (arrepio), pacote B** (Kling 4.0 1080p, cenas de 5s, CGI Clínico).

Conferi o mecanismo no PubMed. O artigo principal é o de Shwartz e colegas (Cell, 2020), de Harvard: nervo simpático e músculo eretor do pelo formam o arrepio, e esse mesmo nervo controla as células-tronco do pelo por meio da noradrenalina. [DOI](https://doi.org/10.1016/j.cell.2020.06.031)

## Proposta de narração (11 cenas, ~5s cada)

```
1. Quando você se arrepia, milhares de músculos minúsculos se contraem na sua pele.
2. Cada pelo do seu corpo tem um músculo só dele: o eretor do pelo.
3. Quando o frio chega, o cérebro manda um sinal pelos nervos simpáticos.
4. Na ponta do nervo sai noradrenalina, que chega até esse músculo.
5. O músculo se contrai e puxa o pelo para cima, de pé.
6. A pele em volta é empurrada e forma um pequeno morro.
7. Esse morro é o arrepio, a famosa pele de galinha.
8. Mas esse mesmo nervo também conversa com as células-tronco do pelo.
9. Em camundongos, o frio prolongado ativou essas células e fez o pelo crescer.
10. Nos bichos peludos, o pelo em pé prende ar e esquenta o corpo.
11. Em nós, sobrou quase só o arrepio: uma herança de quando tínhamos pelo.
```

São **~130 palavras, ~52s** e ~780 caracteres no ElevenLabs. Toda linha cabe em 5s.

**O que vai aparecer na tela:**
- Linhas 1 e 2: o braço arrepiando em macro, depois um corte da pele mostrando o pelo e o músculo.
- Linhas 3 a 5: o nervo, a noradrenalina chegando ao músculo e o músculo puxando o pelo.
- Linhas 6 e 7: o morrinho se formando na pele.
- Linhas 8 e 9: o mergulho até as células-tronco, que acendem.
- Linhas 10 e 11: o fecho com um gato de pelo eriçado e a volta pro braço humano.

**Ficou de fora pra caber:** o arrepio por emoção (música, medo) e o detalhe de que é o mesmo nervo que funciona no "luta ou fuga".

**Duas linhas pra você saber:**
- **Linha 9:** o resultado é em camundongo e vem do mesmo estudo de 2020. A frase já deixa claro que é em camundongo, então não promete nada pra gente.
- **Linha 10:** o pelo em pé prender ar e esquentar o corpo é fisiologia de livro-texto, não está nesse artigo.

**O que você tiraria ou acrescentaria?** Quando você disser "aprovado", eu travo o texto. Daí em diante, mudar a narração significa refazer cena. Com o texto travado, gero primeiro a narração no ElevenLabs e depois as imagens.

## Você

Não, cara, eu quero o vídeo, eu quero esse vídeo, pô. Eu quero o vídeo da mão aí, pô. Pelo amor de Deus, cara. É esse vídeo que estourou, esse vídeo viralizou. Eu quero fazer o mesmo, pô.

## Claude

Entendi, é o mesmo tema: a mão e os dedos que se separam. Vou refazer com esse tema, mesma estrutura do vídeo que viralizou, em português e na CGI Clínico. Antes, confiro os dados no PubMed.

> 🔧 `Bash`: No-op placeholder

## Claude

Entendi, é o mesmo vídeo da mão. Já conferi os dados no PubMed e montei a narração com a mesma estrutura do vídeo que viralizou, em português e escrita do zero. Vai na CGI Clínico, pacote B.

## Narração (12 cenas, ~5s cada)

```
1. Seus dedos só existem porque milhares de células entre eles morreram.
2. E elas morreram de propósito, seguindo uma ordem do próprio corpo.
3. Na sexta semana de gestação, a mão do embrião parece um remo.
4. Os dedos já estão ali dentro, mas presos numa membrana só.
5. Então uma proteína, a BMP, manda as células do meio se autodestruírem.
6. Isso se chama apoptose: morte celular programada.
7. As células murcham, se quebram, e células de defesa limpam os restos.
8. Aos poucos a membrana some, e cinco dedos separados aparecem.
9. Quando esse processo falha, o bebê nasce com dedos grudados: a sindactilia.
10. Isso acontece em cerca de um a cada dois a três mil nascimentos.
11. No pato, uma proteína chamada Gremlin bloqueia esse sinal, e a membrana fica.
12. Por isso ele nada com pé de remo.
```

São **~125 palavras, ~55s** e ~720 caracteres no ElevenLabs.

**Fontes (PubMed):**
- **Linhas 3 a 10:** a membrana regride por apoptose por volta da 6ª semana. Quando falha, é sindactilia, em 1 a cada 2.000 a 3.000 nascimentos. [DOI](https://doi.org/10.7759/cureus.36118)
- **Linhas 5 e 11:** a BMP dispara a apoptose entre os dedos. No pato, antagonistas da BMP seguram a membrana. [DOI](https://doi.org/10.1073/pnas.0604934103)
- **Linha 11:** a Gremlin aparece na membrana do pé do pato. [DOI](https://doi.org/10.1242/dev.126.23.5515)

**Orçamento corrigido:** passou de 11 para 12 cenas, então fica em **~390 créditos Higgsfield** (era ~350). Continua com folga no seu saldo de 7.215.

**Ordem de produção:**
1. Narração no ElevenLabs.
2. Imagens na CGI Clínico, 3 por cena. Eu escolho a melhor e te mostro.
3. Vídeos no Kling 4.0, 1080p.
4. Montagem sem legenda.

**Aprova a narração e o gasto de ~390 créditos Higgsfield e ~720 caracteres do ElevenLabs pra eu começar a gerar?**

## Você

pode mandar bala

## Claude

Bora. Começo pelas peças de base: a estética CGI Clínico (a parte fixa de todos os prompts) e a lista de vozes do ElevenLabs.

## Claude

Vou usar a sua voz clonada "Horisawa". Antes de gerar, confiro quantos caracteres a narração vai gastar.

> 🔧 `ElevenLabs__creative_generate_speech`: Seus dedos só existem porque milhares de células entre eles morreram. E elas morreram de propósito, seguindo uma ordem do próprio corpo. Na sexta semana de gestação, a mão do embrião parece um remo. O

> 🔧 `ElevenLabs__creative_generate_speech`: Seus dedos só existem porque milhares de células entre eles morreram. E elas morreram de propósito, seguindo uma ordem do próprio corpo. Na sexta semana de gestação, a mão do embrião parece um remo. O

## Claude

A narração está sendo gerada (769 caracteres). Enquanto isso, monto os prompts das 12 cenas na CGI Clínico.

## Claude

Narração pronta: 51,5s com a sua voz. Baixando o áudio e mandando as 36 imagens (3 por cena).

## Claude

Mandei as cenas 1 e 2 primeiro, como teste da estética. Se o visual sair certo, solto o resto.

## Claude

As imagens de teste saíram bonitas e com a anatomia certa: a mão do bebê com os 5 dedos, e o tecido entre os dedos com as células lilás. Vou soltar as 30 que faltam.

## Claude

Cenas 3 a 8 na fila. Agora as cenas 9 a 12.

## Claude

Escolhi a melhor imagem de cada cena. Agora mando os 12 vídeos no Kling 4.0 (1080p), cada um no tamanho exato da fala da sua cena.

## Claude

Os 12 vídeos estão gerando no Kling, o que leva alguns minutos. Enquanto isso, preparo a montagem com cada corte sincronizado com a sua voz.

> 🔧 `Bash`: Wait four minutes for video renders

## Claude

Os vídeos ainda estão renderizando no Kling. Volto em ~4 minutos pra baixar e montar.

## Você

<task-notification>
<task-id>bjcxrqhij</task-id>
<tool-use-id>toolu_01QkncX9HNS79oeuAuxzGMXt</tool-use-id>
<output-file>/tmp/claude-0/-home-user-static-cache-614pvk/3537c96b-e692-5d9c-9ffb-f6c40c34bdeb/tasks/bjcxrqhij.output</output-file>
<status>completed</status>
<summary>Background command "Wait four minutes for video renders" completed (exit code 0)</summary>
</task-notification>

## Claude

Index 1 = clip 2, 8 = clip 9, 9 = clip 10, 10 = clip 11.

## Claude

O vídeo da mão está pronto: 53 segundos, vertical em 1080x1920, no CGI Clínico padrão, com a narração na voz "Horisawa" e sem legenda nem texto na tela. Olhei uma folha com quadros do vídeo inteiro antes de mandar e os 12 trechos estão em ordem: dos dedos à mão do embrião em forma de remo, a BMP, a apoptose, os dedos se separando, a sindactilia, a Gremlin e o pato nadando. Cada corte entra quando a frase correspondente começa a ser dita.

**Gasto real:**
- **Higgsfield:** cerca de 62 créditos em imagens e cerca de 236 no Kling 4.0 em 1080p, uns 300 no total. Ficou abaixo dos ~390 do orçamento do pacote B.
- **ElevenLabs:** 769 caracteres. Restam uns 1.190 no mês, então só gero narração de novo se você pedir.

**Mudanças em relação ao combinado:**
- Para economizar, das cenas 3 à 12 gerei 2 opções de imagem em vez de 3. As cenas 1 e 2 tiveram as 3.
- O Higgsfield bloqueou 2 imagens no filtro de conteúdo (as opções B das cenas 3 e 8). Não fez falta, porque usei a outra opção dessas cenas.
- O vídeo tem só a narração, sem música de fundo.

O arquivo está em `entregas/dedos_apoptose_cgi.mp4`. Se alguma cena não te agradar, refaço só aquele clipe, a uns 20 créditos cada, sem mexer no resto.

## Você

Stop hook feedback:
[command hook]: There are untracked files in the repository. Please commit and push these changes to the remote branch.

## Claude

Também salvei o vídeo final no repositório e enviei para a branch `claude/zen-gauss-bab5x6`, como o ambiente pede.

O arquivo tem 49 MB. Fica abaixo do limite do GitHub, mas vai aumentar o tamanho do repositório. Se preferir, tiro o vídeo do repositório e deixo só a cópia que já te mandei aqui.

## Você

Consegue me mandar essa conversa aqui, tipo, em algum lugar na nuvem, alguma coisa assim, para eu poder abrir ela aqui local no meu computador?
