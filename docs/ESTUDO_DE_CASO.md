# Efood — Estudo de Caso Full Stack

**Projeto pessoal de portfólio** · **Frontend:** React + TypeScript · **Backend:** Python + Django REST Framework · **Banco:** PostgreSQL (Neon) · **Hospedagem:** Vercel

**[Acessar o Efood](https://efood-kappa-three.vercel.app/)** · **[Frontend no GitHub](https://github.com/herick-gomes/Efood)** · **[Backend no GitHub](https://github.com/herick-gomes/efood-api)** · **[English version](CASE_STUDY.md)**

> Aplicação educacional e demonstrativa. Os restaurantes são dados de exemplo, o checkout é simulado e não existem pagamentos nem entregas reais.

![Captura real do catálogo do Efood](images/efood-home-desktop.webp)
*Versão oficial: catálogo de restaurantes no desktop.*

## O desafio

O projeto começou como um exercício de frontend da EBAC. O React exibia o catálogo por uma API externa, sem um backend próprio para autenticar clientes e controlar pedidos. A proposta foi **evoluir aquele mesmo Efood**, conservando seus restaurantes, cardápios e identidade visual, em vez de substituí-lo.

Os desafios técnicos eram integrar autenticação, não confiar em preços enviados pelo navegador, controlar estoque de forma segura e evitar pedidos duplicados em tentativas repetidas de pagamento simulado.

## A solução

Desenvolvi uma API própria com Django REST Framework e PostgreSQL no Neon e integrei o frontend React + TypeScript. O usuário pode escolher um restaurante, adicionar pratos ao carrinho, entrar ou cadastrar uma conta, preencher um endereço fictício e registrar um pedido demonstrativo. A API valida os dados, calcula o total e atualiza o estoque dentro de uma transação.

Os **6 restaurantes e 22 pratos originais** foram migrados de forma não destrutiva, preservando **2 restaurantes e 4 pratos novos** já cadastrados. Na conclusão da migração, o Efood tinha **8 restaurantes e 26 pratos**.

![Cardápio real da Bella Tavola Italiana](images/efood-bella-desktop.webp)
*Um restaurante do Efood original, agora servido pela API Django.*

### Responsividade no celular

<img src="images/efood-home-mobile.webp" alt="Captura real do Efood no formato de celular" width="280" />

*A mesma aplicação publicada se adapta à largura de um celular.*

## Arquitetura

| Camada | Tecnologias | Responsabilidade |
|---|---|---|
| Interface | React 18, TypeScript, React Router, Styled Components | Catálogo responsivo, carrinho e checkout |
| Estado | Redux Toolkit, localStorage | Persistência do carrinho |
| Formulários | Formik e Yup | Validações e mensagens |
| API | Django REST Framework | Restaurantes, usuários e pedidos |
| Autenticação | Simple JWT | Login, renovação e revogação de tokens |
| Banco | PostgreSQL no Neon | Produtos, estoque e histórico |
| Deploy e qualidade | Vercel, GitHub Actions | Publicação e testes automatizados |

**Fluxo:** navegador → React → API Django → PostgreSQL Neon → resposta validada para a interface. O servidor determina os preços e o estado dos pedidos.

## Funcionalidades e decisões técnicas

- Preservação do catálogo e da experiência do Efood original.
- API própria, autenticação JWT, cadastro, carrinho e pedidos simulados.
- Total do pedido calculado exclusivamente pelo backend.
- Estoque atualizado dentro de transações e protegido em situações de concorrência.
- Chaves de idempotência para evitar criação duplicada de pedidos em novas tentativas.
- Importação repetível dos restaurantes antigos sem apagar produtos nem alterar pedidos existentes.
- Refinamento responsivo, cabeçalho compacto fixo, login antes do endereço, mensagens em português e validações.
- Testes de frontend e backend, incluindo permissões, autenticação, estoque e regras de pedido.

## Validação

O site oficial exibiu os restaurantes restaurados, e a API pública retornou 8 restaurantes e 26 pratos após a importação. Também foi finalizado manualmente um **pedido simulado de um restaurante antigo**, registrado pela API Django. Os dois repositórios passaram por verificações automatizadas.

Isso demonstra funcionamento técnico, mas não representa usuários reais, vendas, receita, testes de carga ou um sistema de pagamentos pronto para operação.

## Limitações e próximos passos possíveis

É um **projeto de portfólio**, sem pagamento, dados de cartão ou entrega real. Uma operação comercial ainda exigiria pagamentos por provedor com webhooks, recuperação e verificação de contas, segurança operacional, observabilidade, monitoramento, políticas de retenção e licenciamento adequado das imagens. As imagens da EBAC são referenciadas externamente e podem mudar.

## Links do projeto

- [Aplicação publicada](https://efood-kappa-three.vercel.app/)
- [Repositório frontend](https://github.com/herick-gomes/Efood)
- [Repositório da API Django](https://github.com/herick-gomes/efood-api)
- [Swagger/OpenAPI](https://efood-api-ten.vercel.app/api/docs/)
- [Notas técnicas de integração](OWN_API.md)

**Autor:** [Herick Gomes](https://github.com/herick-gomes). Projeto próprio de estudo e portfólio, não uma entrega comercial contratada.
