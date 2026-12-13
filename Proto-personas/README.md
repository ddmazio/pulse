# PULSE — Personas Sintéticas & Consumer Journey (Normas NN/g)

Projeto de investigação de utilizadores e modelação de **personas sintéticas** e **jornadas do consumidor** para o produto **PULSE** (microsseguro de acidentes pessoais sob demanda para atividades desportivas ao ar livre em Portugal).

---

## 📌 Sobre o Produto PULSE

- **Conceito:** Seguro de acidentes pessoais ativado com base na atividade desportiva — desde uma corrida no parque até uma tarde de surf. Uma aplicação onde o praticante indica o que está a fazer e obtém cobertura em **menos de 1 minuto**.
- **Parâmetros:** O utilizador indica a **atividade**, o **local** e a **duração**.
- **Proposta de Valor:** Preço fixo por sessão (ex: 2€ a 4€), linguagem clara (sem letras pequenas), ativação instantânea no smartphone (Apple Pay / MB Way) e expiração automática no fim da sessão. **Zero anuidades e zero burocracia.**
- **Cobertura:** Seguro de acidentes pessoais por sessão (horas, tarde, dia ou fim de semana), incluindo despesas médicas urgentes em hospitais privados, cobertura de invalidez/morte e responsabilidade civil opcional a terceiros. Subscrito por seguradora parceira e distribuído via app.

---

## 👥 Personas Modeladas

O projeto implementa **3 Personas Alvo** e **1 Anti-Persona**, fundamentadas nas normas da **Nielsen Norman Group (NN/g)** e na desk research nacional portuguesa (Eurobarómetro 2022, Decreto-Lei n.º 10/2009, EuroSafe):

| Persona | Tipo | Idade & Local | Atividades | Foco de Investigação |
| :--- | :--- | :--- | :--- | :--- |
| **Tiago Ferreira** | **Alvo Core** | 31 anos, Lisboa | Surf na Ericeira, corrida urbana | Decisão espontânea (< 2h), ativação em 45s, aversão a fidelização anual de 25€/mês. |
| **Rita Magalhães** | **Secundária** | 42 anos, Braga | BTT e trail em serra, com o filho | Proteção familiar/dependentes, agendamento prévio, cobertura de salvamento e resgate. |
| **Joana Vasconcelos** | **Secundária** | 36 anos, Porto | Handbike e canoagem adaptada | Acessibilidade digital (WCAG AAA), não-discriminação e seguro agnóstico a lesões prévias. |
| **Maria do Carmo Santos** | **ANTI-PERSONA** | 64 anos, Sintra | Caminhadas de grupo lentas | Recusa pagamentos móveis e exige balcão: a fronteira é o canal, não a idade (o survey mostra interesse igual dos 25 aos 64). Saída graciosa (*graceful off-ramp*). |

---

## 📊 Survey (primária, out–nov 2026)

**34 respostas completas** (38 começaram) ao survey *PULSE: respostas do survey*. Os números agregados estão em `data/research_basis/survey.json` (sem respostas individuais) e o resumo em `artifacts/survey/resultados_survey.md`. No site, a aba **Survey** mostra os resultados e cada persona mostra o que o survey confirma ou contraria nas suas hipóteses.

Principais conclusões:
- **O dia a dia domina, não o desporto radical.** A atividade principal é ginásio ou treino ao ar livre (10) e caminhada ou trilho (10). Surf aparece em 2. O produto deve abrir com caminhada, corrida e treino, e tratar o surf como caso de alto risco.
- **Falsa sensação de cobertura.** 24 de 34 têm seguro de saúde, mas a certeza de que cobre um acidente na atividade é de 2,6 em 5. Das 21 pessoas a quem perguntámos, 9 não sabem se o seguro de saúde paga.
- **O risco não está na cabeça das pessoas.** A probabilidade de se magoar nos próximos 12 meses é avaliada em 2,0 em 5, e 22 de 34 nunca pensaram no que aconteceria. Quem pensou, fê-lo antes de uma viagem (7) ou depois de alguém se magoar (4).
- **O conceito percebe-se à primeira.** 85% acertam quando o seguro fica ativo (29 de 34) e 88% o que cobre (30 de 34). A explicação curta funciona.
- **Interesse alto, uso concreto baixo.** Só 5 de 34 lembram uma atividade em que teriam usado algo assim: surf numa viagem, aulas de surf, o Caminho de Santiago sem guia, bicicleta e bricolage.
- **Preço é a primeira hesitação.** 20 de 34 hesitariam pelo preço. O valor mais escolhido para um dia de cobertura é 1 a 2 € (12); 6 não fazem ideia. Os 25–34 aceitam mais: 5 de 10 escolhem 5 a 10 €.
- **Confiança no momento de pedir ajuda.** Depois do preço vêm não perceber o que cobre (13), não achar que precisa (12) e medo de que o pedido de ajuda não funcione (9). O comentário mais longo diz que a qualidade de um seguro se vê quando é preciso acioná-lo.
- **A idade não separa quem quer de quem não quer.** O maior grupo tem 45 a 54 anos (14) e o interesse é parecido em todas as idades: 3,5 a 4,0 em 5. O único sinal de rejeição forte vem da pessoa com 65 a 74 anos (conforto na app 1 em 5).

> Amostra de conveniência: 10 das 34 pessoas trabalham em Design ou UX e 26 vivem na Área Metropolitana de Lisboa. Os números indicam tendências, não representam a população portuguesa.

---

## 🛠️ Arquitetura e Estrutura do Repositório

```
cmu-microseguros/
├── data/
│   ├── schemas/                          # JSON Schemas formais (NN/g)
│   │   ├── persona.schema.json
│   │   └── journey.schema.json
│   ├── personas/                         # Dados estruturados de cada persona
│   │   ├── tiago.json
│   │   ├── rita.json
│   │   ├── joana.json
│   │   └── maria.json                    # Anti-Persona
│   ├── journeys/                         # Jornadas mapeadas em 5 fases
│   │   ├── tiago-journey.json
│   │   ├── rita-journey.json
│   │   ├── joana-journey.json
│   │   └── maria-journey.json            # Mapa de Fricção e Fronteira
│   ├── pain_points_opportunities/        # Matriz estratégica comparativa
│   │   └── matrix.json
│   └── research_basis/                   # Desk research e bibliografia
│       └── desk_research.md
├── artifacts/                            # Ficheiros Markdown prontos para partilha
│   ├── persona_cards/
│   │   ├── tiago.md
│   │   ├── rita.md
│   │   ├── joana.md
│   │   └── maria_anti_persona.md
│   ├── journey_maps/
│   │   └── todas_as_jornadas.md
│   └── pain_points_opportunities/
│       └── relatorio_estrategico.md
├── app/                                  # Aplicação Next.js 14 (App Router)
│   ├── api/chat/route.ts                 # Chat Multi-Provider (Gemini, OpenAI, Claude, Mock)
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                          # Dashboard integrado com navegação
├── components/                           # Componentes React com Tailwind CSS
│   ├── Navbar.tsx
│   ├── PersonaCard.tsx                   # Cartão visual interativo com abas NN/g
│   ├── JourneyVisualizer.tsx             # Timeline visual das 5 fases da jornada
│   ├── PainPointsMatrix.tsx              # Matriz de dores e oportunidades
│   ├── AntiPersonaStudio.tsx             # Estúdio de fronteira e simulação de off-ramp
│   └── ChatInterface.tsx                 # Chat com personas e Especialista UX
└── README.md
```

---

## 🚀 Como Executar o Projeto Localmente

### 1. Pré-requisitos
- Node.js (v18+ ou v20 LTS) e npm instalados.

### 2. Instalar Dependências
```bash
npm install
```

### 3. Configurar Fornecedor de IA (Opcional)
O projeto inclui um **Modo Mock Inteligente** que funciona imediatamente sem qualquer chave de API.  
Se pretender ligar a modelos de IA reais (Gemini, OpenAI ou Anthropic Claude), copie `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o ficheiro `.env`:
```env
# Google Gemini (Recomendado)
GEMINI_API_KEY=sua_chave_aqui

# Ou OpenAI
OPENAI_API_KEY=sua_chave_aqui

# Ou Claude
ANTHROPIC_API_KEY=sua_chave_aqui

# Se deixar vazio, funciona em modo Mock Inteligente com respostas em PT-PT
LLM_PROVIDER=mock
```

### 4. Iniciar Servidor de Desenvolvimento
```bash
npm run dev
```

Abra no seu navegador: [http://localhost:3000](http://localhost:3000)

---

## 💬 Chat Interativo com Personas & Analista UX

Na aba **Chat com Personas**, pode:
1. **Entrevistar o Tiago, a Rita ou a Joana** em primeira pessoa para testar argumentos de produto, receios e preços aceitáveis.
2. **Interagir com a Anti-Persona Maria** para compreender na prática a sua resistência a pagamentos digitais e o porquê de o modelo do PULSE não a servir.
3. **Conversar com o Especialista UX & Metodólogo** para inspecionar os fundamentos teóricos, fontes da desk research e decisões de design.

---

## 📚 Metodologia e Normas NN/g Adotadas

1. **Separação Rigorosa:** Distinção entre **Dados Comprovados** (estudos europeus, taxas epidemiológicas de lesão por 1.000h, DL 10/2009) e **Hipóteses a Validar** (comportamentos e intenções a testar em surveys).
2. **5 Fases da Jornada do Consumidor:** Gatilho & Decisão $\rightarrow$ Descoberta & Simulação $\rightarrow$ Micro-Ativação &lt; 60s $\rightarrow$ Durante a Sessão $\rightarrow$ Pós-Atividade & Expiração/Sinistro.
3. **Anti-Persona com Saída Graciosa:** Exclusão estratégica da Maria sem desrespeito, através de um *graceful off-ramp* que a encaminha para soluções convencionais de balcão físico.

---

## 🤝 Colaboração e Controlo de Versões

- Repositório Oficial do Grupo: `https://github.com/martacasal/cmu-microseguros` (ramo `main`)
- Trabalho colaborativo e controlo de versões geridos pela equipa.
