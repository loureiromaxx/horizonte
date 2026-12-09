# Horizonte - Simulador de Independência Financeira

> Sistema Web que transforma a meta de viver de renda num plano visual e acompanhável, calculando prazos, aportes mensais e evolução patrimonial.

## Ideia, Objetivo Principal & Público-Alvo

- **Ideia & Objetivo:** Transformar uma meta de vida (como receber um determinado valor mensal de renda) num plano visual, indicando a data de alcance e o valor mensal necessário para guardar, em vez de apresentar apenas um número isolado.
- **Público-Alvo:** Jovens e estudantes universitários que estão começando a investir e desejam compreender o próprio plano financeiro sem muitos termos técnicos.
- **Problema:** As pessoas acabam recorrendo a planilhas manuais ou calculadoras que fornecem um valor solto, sem mostrar o caminho prático até a meta.
- **Solução & Valor:** Uma interface web simples e intuitiva onde o usuário introduz poucos dados e visualiza a evolução num gráfico, acompanhando marcos do plano e suas metas próprias.

## Benchmarking (Análise Comparativa)

| Ferramenta               | Pontos Fortes                                           | Limitações                                                       | Diferencial da Solução                                                  |
| ------------------------ | ------------------------------------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Simulador Viver de Renda | Considera a inflação e período de consumo               | Apenas apresenta um texto final sem metas intermediárias         | Gráficos visuais e definição do ano de chegada e valor mensal a guardar |
| AmortizaPro              | Usa a regra dos 4% de retirada segura                   | Foco exclusivo no patrimônio total e tempo de chegada, sem metas | Acompanha as metas próprias com prazos definidos                        |
| Kinvo / Status Invest    | Análise profunda de ativos e acompanhamento de carteira | Voltado para quem já investe; complexo para iniciantes           | Simplicidade, foco no usuário iniciante e na projeção do plano          |

## Equipe

- **Ana Beatriz Paulino** - 20252380022 | [GitHub](https://github.com/anabeatriz353)
- **João Neto** - 202614320006 | [GitHub](https://github.com/joaoneto1404)
- **Jonathan Nascimento** - 20252380004 | [GitHub](https://github.com/johnlcsz)
- **Luis Guimaraes** - 202614320002 | [GitHub](https://github.com/luis2346)
- **Max Loureiro** - 202614320022 | [GitHub](https://github.com/loureiromaxx)

## Documentação & Recursos

- **Pitch / Apresentação:** [Google Slides](https://docs.google.com/presentation/d/1-YdgnxVtgF_t_3ORMciu-RFWWeUfjPpQU3EvwJkvByY/edit?usp=sharing)
- **Protótipos / Design:** [Figma](https://www.figma.com/design/dU7gBU8CStjYauZyXW1dEI/Horizonte?m=auto&t=4yZOlAWsw8TYz8TP-6)
- **Workflow / Kanban:** [GitHub Projects](https://github.com/users/loureiromaxx/projects/1/views/1)

## Funcionalidades (Features)

- [x] Onboarding interativo de 5 passos, com uma pergunta por tela.
- [x] Dashboard central com indicadores do plano, gráfico até a meta e próximas metas.
- [x] Simulador interativo com controles de aporte, rendimento e prazo que alteram o gráfico.
- [x] Gestão de marcos do plano e criação de metas próprias (ex: Intercâmbio) com cálculo de aporte mensal.
- [x] Persistência dos dados financeiros dos usuários em banco de dados.
- [x] Integração da autenticação de usuários com o Supabase.
- [x] Migração da estrutura da aplicação para Next.js, utilizando React e TypeScript.

## Tecnologias Utilizadas

- **Next.js:** Framework utilizado na estruturação da aplicação e gerenciamento das rotas.
- **React:** Construção da interface por meio de componentes reutilizáveis.
- **TypeScript:** Tipagem estática para melhorar a organização e a manutenção do código.
- **Tailwind CSS:** Estilização e construção das interfaces.
- **Supabase:** Serviço utilizado para autenticação e integração com banco de dados.
- **Git e GitHub:** Controle de versão e colaboração durante o desenvolvimento.

## Estratégia para Obtenção de Dados Reais (Hipóteses Técnicas)

**Fontes de Dados & Coleta:**

- Informações fornecidas pelo usuário para a realização dos cálculos financeiros;
- Cálculos financeiros realizados na própria aplicação;
- Inflação obtida futuramente pela API aberta do Banco Central, utilizando o IPCA.

**Armazenamento & API:**

- Banco de dados PostgreSQL através do Supabase para armazenar usuários, planos financeiros e metas;
- Autenticação de usuários por meio dos serviços do Supabase;
- Acesso individualizado aos dados salvos por cada pessoa;
- Utilização de políticas de segurança em nível de linha (RLS - Row Level Security) para restringir o acesso aos registros de cada usuário.

## Instalação e Execução

### Pré-requisitos

- Node.js;
- npm;
- Git.

### Clonando o repositório

```bash
git clone https://github.com/loureiromaxx/horizonte.git
```

### Acessando a pasta do projeto

```bash
cd horizonte
```

### Instalando as dependências

```bash
npm install
```

### Configurando as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto e configure as credenciais públicas do Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://mhjvlmouympnuordtkud.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_R4FEmpgdZQom2EoGCJeBdg_DSVqFfGT
```

Os valores devem ser obtidos nas configurações do projeto Supabase. Não compartilhe chaves secretas nem inclua o arquivo `.env.local` no repositório.

### Executando a aplicação

```bash
npm run dev
```

A aplicação ficará disponível em:

```text
http://localhost:3000
```

---

**Horizonte - Planeje hoje o futuro que você deseja construir.**