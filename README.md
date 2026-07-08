# DevFlix - Catálogo de Filmes (Studio Ghibli)

Uma aplicação web interativa que consome a API oficial do Studio Ghibli para exibir um catálogo completo de filmes, permitindo pesquisas em tempo real e a gravação de filmes favoritos no armazenamento local do navegador.

---

## Funcionalidades

- **Catálogo Dinâmico:** Consumo de uma REST API externa para apresentar a lista de filmes atualizada.
- **Pesquisa em Tempo Real:** Filtro inteligente de filmes pelo título sem necessidade de recarregar a página.
- **Sistema de Favoritos:** Funcionalidade para guardar e visualizar os filmes preferidos do utilizador.
- **Persistência de Dados:** Os favoritos são guardados na memória do navegador (`LocalStorage`), garantindo que os dados não se perdem ao fechar o separador.
- **Interface Responsiva:** Design moderno e adaptável a dispositivos móveis, construído com Tailwind CSS.

---

## Tecnologias Utilizadas

- **HTML5:** Estrutura semântica da aplicação.
- **Tailwind CSS:** Estilização rápida através de classes utilitárias (via CDN).
- **JavaScript Vanilla (Puro):** O núcleo da aplicação, responsável por toda a lógica de negócio, requisições assíncronas e manipulação do DOM. Estruturado em um arquivo externo (`script.js`) para garantir a separação de responsabilidades e manter o código organizado.

---

## O que aprendi neste projeto

Este foi um projeto fundamental para consolidar a minha base em JavaScript, onde não utilizei frameworks para entender profundamente como o motor do navegador funciona. Os principais tópicos práticos foram:

- **Assincronicidade e APIs:** Utilização de `fetch` em conjunto com `async/await` para fazer requisições HTTP (`GET`) e processar respostas em formato JSON.
- **Manipulação do DOM:** Seleção de elementos (`getElementById`) e injeção de HTML dinâmico (`innerHTML`) utilizando Template Literals.
- **Métodos de Array (Alta Performance):** Utilização intensiva de métodos modernos como `.forEach()` para renderização, `.filter()` para o sistema de pesquisa e `.find()` para validação de favoritos.
- **Web Storage API:** Integração com o `localStorage` para serializar e desserializar objetos complexos (`JSON.stringify` e `JSON.parse`), garantindo uma excelente experiência de utilizador (UX).
- **Event Listeners:** Orquestração de ações do utilizador através de eventos de clique para desencadear funções de interface.
- **Boas Práticas de Arquitetura:** Separação do código de marcação (`index.html`) do código lógico (`script.js`), deixando o projeto escalável e fácil de dar manutenção.

---

## Como executar o projeto

Como o projeto utiliza apenas tecnologias nativas do navegador, a sua execução é extremamente simples.

Faça o clone deste repositório:

```bash
git clone https://github.com/LucasFerreiradeFreitas/devflix.git
```

Navegue até à pasta do projeto:

```bash
cd devflix
```

Certifique-se de que os arquivos `index.html` e `script.js` estão no mesmo diretório.

Abra o arquivo `index.html` em qualquer navegador web moderno. A lógica do JavaScript será carregada automaticamente.

**(Opcional)** Pode testar o projeto ao vivo acessando este link:

> **GitHub Pages:** _Inserir o link do GitHub Pages aqui depois de publicar._

---

## Autor

Desenvolvido por **Lucas Ferreira de Freitas** com dedicação no meu percurso para me tornar **Engenheiro Front-end**.

**Olinda, PE**
