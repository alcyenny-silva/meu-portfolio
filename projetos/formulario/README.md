
# Formulário de inscrição | Desafio 2 — Programa Trilhas

## Sobre o projeto

Este projeto foi desenvolvido como parte do Desafio 2 do Programa Trilhas, com o objetivo de criar um formulário de inscrição utilizando tecnologias de desenvolvimento web.

A interface foi desenvolvida com base no protótipo disponibilizado no Figma, buscando manter a fidelidade visual, a organização dos elementos, a responsividade e a facilidade de utilização.

## Objetivos

- Desenvolver uma interface de inscrição organizada e intuitiva.
- Reproduzir os elementos visuais apresentados no Figma.
- Aplicar conceitos de HTML, CSS e JavaScript.
- Adaptar a interface para diferentes tamanhos de tela.
- Implementar a validação dos dados informados pelo participante.
- Utilizar Git e GitHub para o versionamento e o desenvolvimento colaborativo.

## Tecnologias utilizadas

- **HTML5:** estruturação da página.
- **CSS3:** estilização e responsividade.
- **JavaScript:** máscaras, validações e interações do formulário.
- **Git:** controle de versão.
- **GitHub:** gerenciamento do repositório e colaboração.
- **Figma:** referência para o desenvolvimento da interface.
- **Visual Studio Code:** ambiente de desenvolvimento.
- **Google Fonts:** utilização da fonte Poppins.

## Campos do formulário

O formulário possui os seguintes campos:

- Nome completo.
- Data de nascimento.
- CPF.
- Sexo.
- E-mail.
- Telefone.
- Aceitação dos Termos e Condições e da Política de Privacidade.

## Funcionalidades implementadas

- Estruturação e estilização responsiva do formulário.
- Máscaras automáticas para data de nascimento, CPF e telefone.
- Validação de e-mail, telefone brasileiro com DDD, CPF e data de nascimento.
- Mensagens acessíveis para campos inválidos e estados visuais de validação.
- Ações de envio (valida os dados) e cancelamento (limpa o formulário).

## Como executar

Não é necessário instalar dependências. Abra `index.html` diretamente no navegador ou use a extensão Live Server no Visual Studio Code. A fonte Poppins é carregada do Google Fonts e requer conexão com a internet.

## Publicação

O formulário também pode ser acessado pelo portfólio: [abrir demonstração](../projetos/formulario/).

## Formatos dos campos

| Campo | Formato esperado | Limite de caracteres |
|---|---|---:|
| Data de nascimento | DD/MM/AAAA | 10 |
| CPF | 000.000.000-00 | 14 |
| Telefone celular | (00) 00000-0000 | 15 |
| Telefone fixo | (00) 0000-0000 | 14 |
| E-mail | exemplo@email.com | — |

As máscaras automáticas são aplicadas durante a digitação pelo JavaScript.

## Design da interface

A interface foi desenvolvida considerando os parâmetros visuais disponibilizados no Figma.

### Paleta de cores

| Elemento | Código hexadecimal |
|---|---|
| Painel lateral | #2135A6 |
| Botão principal | #E43A12 |
| Texto principal | #292524 |
| Texto secundário | #57534E |
| Bordas dos campos | #D6D3D1 |
| Mensagens de erro | #DC2626 |
| Campos válidos | #16A34A |
| Fundo do formulário | #FFFFFF |

A cor verde foi utilizada como recurso adicional para representar campos validados corretamente.

### Dimensões e espaçamentos

| Elemento | Dimensão de referência |
|---|---|
| Frame principal do Figma | 1280 × 832 px |
| Área do formulário | 51,25% |
| Painel lateral | 48,75% |
| Padding do formulário | 64 px |
| Espaçamento entre campos | 24 px |
| Altura dos campos | 48 px |
| Raio das bordas | 8 px |
| Checkbox | 24 × 24 px |
| Ilustração principal | Até 500 px |
| Logotipos | 212,25 px |
| Botão Cancelar | 123 × 48 px |
| Botão Fazer inscrição | 169 × 48 px |
| Espessura da borda de erro | 2 px |

Essas dimensões são ajustadas conforme o tamanho da tela para garantir a responsividade da interface.

## Estrutura do projeto

    Formulario/
    ├── assets/
    │   └── images/
    │       ├── ilustracao.png
    │       └── logos.png
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── index.html
    └── README.md

### Descrição dos arquivos

| Arquivo ou pasta | Finalidade |
|---|---|
| index.html | Estrutura e conteúdo do formulário |
| css/style.css | Estilização, responsividade e estados visuais |
| js/script.js | Máscaras, validações e interações |
| assets/images/ | Armazenamento das imagens utilizadas |
| README.md | Documentação do projeto |

## Responsividade

A interface foi desenvolvida utilizando Flexbox e Media Queries para adaptar os elementos aos diferentes tamanhos de tela.

### Pontos de quebra

| Largura da tela | Adaptação |
|---|---|
| Acima de 1200 px | Layout de referência para computadores |
| Até 1200 px | Ajustes para notebooks e monitores menores |
| Até 900 px | Organização para tablets |
| Até 600 px | Organização para celulares |
| Até 360 px | Ajustes para celulares menores |

### Comportamento da interface

**Computadores e notebooks:**

- Formulário posicionado à esquerda.
- Painel de ilustração posicionado à direita.
- Painel lateral fixo durante a rolagem.
- Botões organizados horizontalmente.

**Tablets:**

- Painel de ilustração posicionado acima do formulário.
- Campos ocupando a largura disponível.
- Redimensionamento das imagens e dos espaçamentos.

**Celulares:**

- Organização vertical dos elementos.
- Redução dos espaçamentos e das margens.
- Redimensionamento da ilustração e dos logotipos.
- Botões organizados verticalmente.
- Aproveitamento da largura disponível.

## Testes de responsividade

Os testes de responsividade foram realizados utilizando as ferramentas de desenvolvimento do navegador, simulando diferentes resoluções de computadores, notebooks, tablets e celulares.

### Critérios avaliados

- Adaptação do layout aos diferentes tamanhos de tela.
- Legibilidade dos textos.
- Posicionamento dos campos do formulário.
- Dimensionamento das imagens e dos logotipos.
- Alinhamento dos botões.
- Ausência de rolagem horizontal.
- Alinhamento do checkbox com os termos de aceitação.
- Acesso aos elementos por meio da rolagem vertical.
- Comportamento do painel lateral durante a rolagem.
- Funcionamento dos pontos de quebra das Media Queries.

### Resultados obtidos

| Resolução | Dispositivo ou condição | Resultado |
|---|---|---|
| 1920 × 1080 px | Monitor Full HD | Aprovado |
| 1440 × 900 px | Computador | Aprovado |
| 1280 × 832 px | Referência do Figma | Aprovado |
| 1201 × 800 px | Antes do ponto de quebra de 1200 px | Aprovado |
| 1200 × 800 px | Notebook | Aprovado |
| 1024 × 768 px | Notebook | Aprovado |
| 901 × 1024 px | Antes do ponto de quebra de 900 px | Aprovado |
| 900 × 1024 px | Tablet | Aprovado |
| 768 × 1024 px | Tablet | Aprovado |
| 601 × 844 px | Antes do ponto de quebra de 600 px | Aprovado |
| 600 × 844 px | Celular | Aprovado |
| 430 × 932 px | Celular grande | Aprovado |
| 390 × 844 px | Celular médio | Aprovado |
| 360 × 800 px | Celular pequeno | Aprovado |
| 320 × 568 px | Celular compacto | Aprovado |

### Resumo dos resultados

| Indicador | Resultado |
|---|---|
| Total de resoluções testadas | 15 |
| Testes aprovados | 15 |
| Testes reprovados | 0 |
| Taxa de aprovação | 100% |
| Data dos testes | 05/12/2026 |

### Conclusão dos testes

A interface apresentou comportamento satisfatório nas resoluções avaliadas, adaptando a disposição dos elementos, os espaçamentos, as imagens e os botões de acordo com as dimensões da tela.

Os testes realizados contemplam a responsividade e a apresentação visual da interface.

Os testes funcionais das máscaras, validações e mensagens de erro ainda precisam ser realizados pela equipe.

## Acessibilidade

Foram utilizados recursos de acessibilidade na estrutura e na estilização da interface, incluindo:

- Associação dos rótulos aos respectivos campos utilizando o atributo `for`.
- Textos alternativos nas imagens utilizando o atributo `alt`.
- Utilização de elementos semânticos do HTML.
- Associação das mensagens de erro aos campos por meio de `aria-describedby`.
- Configuração das mensagens de erro com `aria-live`.
- Destaque visual dos elementos durante a navegação por teclado.
- Configuração do teclado apropriado para dispositivos móveis com `inputmode`.
- Utilização do atributo `autocomplete` nos campos compatíveis.
- Identificação textual dos campos do formulário.

## Divisão de responsabilidades

### Integrante 1 — Carlos

- Desenvolvimento da estrutura HTML.
- Estilização da interface com CSS.
- Aplicação dos parâmetros visuais do Figma.
- Inserção da ilustração e dos logotipos.
- Desenvolvimento da responsividade.
- Máscaras automáticas para data, CPF e telefone.
- Estruturação das mensagens de erro.
- Estilização dos campos válidos e inválidos.
- Implementação de recursos de acessibilidade.
- Testes de responsividade.
- Elaboração da documentação do projeto.

### Integrante 2

- Desenvolvimento das funcionalidades em JavaScript.
- Implementação da máscara automática da data de nascimento.
- Implementação da máscara automática do CPF.
- Implementação da máscara automática do telefone.
- Validação do endereço de e-mail.
- Validação do número de telefone.
- Validação do CPF.
- Validação da data de nascimento.
- Exibição dinâmica das mensagens de erro.
- Implementação das interações do formulário.

### Atividades em conjunto

- Integração entre HTML, CSS e JavaScript.
- Testes funcionais das validações.
- Testes das máscaras automáticas.
- Revisão da interface.
- Identificação e correção de possíveis problemas.
- Revisão da documentação.
- Preparação da entrega final.

## Versionamento

O desenvolvimento é realizado utilizando Git e GitHub, com branches destinadas à separação das responsabilidades dos integrantes.

### Branches do projeto

| Branch | Finalidade |
|---|---|
| main | Versão principal do projeto |
| feature/layout | Desenvolvimento e estilização da interface |
| feature/validacao | Desenvolvimento das máscaras e validações |

### Padronização dos commits

O projeto utiliza mensagens de commit descritivas, seguindo os seguintes prefixos:

| Prefixo | Finalidade |
|---|---|
| feat | Implementação de novas funcionalidades |
| fix | Correção de problemas |
| docs | Criação ou atualização da documentação |
| style | Ajustes de estilo e formatação |
| refactor | Reorganização do código |
| test | Implementação ou atualização de testes |
| chore | Configurações e manutenção do projeto |

As alterações são registradas por meio de commits e integradas à branch principal após a revisão do código.

## Etapas de desenvolvimento

| Etapa | Situação |
|---|---|
| Estrutura inicial do projeto | Concluída |
| Desenvolvimento do HTML | Concluída |
| Estilização com CSS | Concluída |
| Inserção dos elementos visuais | Concluída |
| Refinamento conforme o Figma | Concluída |
| Implementação da responsividade | Concluída |
| Preparação dos campos para máscaras | Concluída |
| Estilização das mensagens de erro | Concluída |
| Testes de responsividade | Concluída |
| Documentação inicial | Concluída |
| Integração das funcionalidades JavaScript | Implementada; pendente de revisão conjunta |
| Testes funcionais | Pendente |
| Revisão final | Pendente |
| Submissão do desafio | Pendente |

## Referências

- Programa Trilhas — Desafio 2.
- Protótipo do formulário disponibilizado no Figma.
- [MDN Web Docs](https://developer.mozilla.org/pt-BR/)
- [Google Fonts](https://fonts.google.com/)
- [Git](https://git-scm.com/)
- [GitHub](https://github.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

## Status do projeto

Projeto desenvolvido como parte do Desafio 2 do Programa Trilhas. Esta cópia documenta a interface, as máscaras e as validações implementadas.
---

Projeto desenvolvido para fins educacionais como parte do Desafio 2 do Programa Trilhas.





