# 🧪 Projeto de Testes Automatizados — Playwright + Vitest

## 🎯 Objetivo da Atividade
Esta atividade tem como objetivo o **desenvolvimento de testes automatizados**, abrangendo:
- **Testes funcionais em nível de sistema** (com **Playwright**);
- **Testes unitários de código-fonte** (com **Vitest**).

O projeto foi desenvolvido para fins acadêmicos, atendendo aos requisitos da disciplina de **Testes de Software**.

---

## 👥 Integrantes do Grupo
- **Lorenzo Gonçalves - Noite**
- **Guilherme Neves - Noite**
- **Gabriel Amaral - Manhã**
- **Yago Rodrigues - Manhã**

Cada integrante desenvolveu **um cenário funcional (3+ casos)** e **um cenário unitário (3+ casos)**, conforme solicitado.

---

## 🧱 Estrutura do Projeto

```
├── tests/
│ ├── functional/ # Testes de sistema (Playwright)
│ │ ├── login.spec.ts # Cenário 1 – Login
│ │ ├── add-to-cart.spec.ts # Cenário 2 – Carrinho de compras
│ │ ├── checkout.spec.ts # Cenário 3 – Checkout
│ │ └── filter-sort.spec.ts # Cenário 4 – Filtro e ordenação
│ │
│ └── unit/ # Testes unitários (Vitest)
│ ├── priceCalculator.spec.ts
│ ├── discountHelper.spec.ts
│ └── userValidation.spec.ts
│
├── src/ # Código-fonte usado nos testes unitários
│ ├── priceCalculator.ts
│ ├── discountHelper.ts
│ └── userValidation.ts
│
├── playwright.config.ts # Configuração do Playwright
├── vitest.config.ts # Configuração do Vitest
├── package.json # Dependências e scripts de execução
└── README.md # Este arquivo
```


---

## ⚙️ Tecnologias Utilizadas

| Tipo de Teste | Ferramenta | Descrição |
|----------------|-------------|-----------|
| Funcional (Sistema) | [Playwright](https://playwright.dev/) | Testes end-to-end executados em navegador real |
| Unitário | [Vitest](https://vitest.dev/) | Testes de funções e módulos isolados em TypeScript |
| Linguagem | **TypeScript** | Tipagem estática e suporte moderno a ES Modules |

---

## 🚀 Instalação e Configuração

 ### Instalar dependências
npm install

 ### Instalar navegadores do Playwright
npx playwright install

### 1️⃣ Clonar o repositório
```bash
git clone https://github.com/seu-usuario/projeto-testes-automatizados.git
cd projeto-testes-automatizados

```
## Execução dos Testes

### Rodar todos os testes funcionais (Playwright)
npm run test:ui

### Rodar todos os testes unitários (Vitest)
npm run test:unit

# 🧪 Cenários de Teste Desenvolvidos
### Testes Funcionais (Sistema)
Cenário	Descrição	Casos de Teste
Login	Verifica login válido, senha incorreta e campos vazios	
Adicionar ao Carrinho	Adiciona, remove e verifica contagem de produtos	
Checkout	Finaliza compra, testa erros e cancelamento	
Filtro/Ordenação	Verifica filtros de preço e ordenação dos produtos

### Testes Unitários
Módulo	Descrição	Casos de Teste
priceCalculator.ts	Soma de valores, lista vazia e valores inválidos	
discountHelper.ts	Cálculo de desconto, limites e erros	
userValidation.ts	Validação de e-mail, senha e nome de usuário	


