# FARO: método e catálogo frontend

**FARO** significa **Frontend, Acessibilidade, Reúso e Organização**.

Construa interfaces melhores sem obrigar pessoas ou agentes de IA a redescobrir os mesmos componentes a cada tarefa.

- **[Método FARO](docs/METODO.md):** critérios de UX, arquitetura, acessibilidade, segurança e testes.
- **[Índice do catálogo](catalogo/INDICE.md):** navegue por função e abra a ficha da peça.
- **[Receitas de tela](docs/RECEITAS.md):** tela de consulta, mensagens de estado (carregamento, vazio, erro, sucesso) e roteiro de revisão de uma tela inteira.
- **[Guia de adoção](docs/ADOCAO.md):** confirme compatibilidade, integre e registre evidência.
- **[Roteiro para revisão independente](docs/REVISAO.md):** o que validar antes de usar em um produto.
- **Exemplos locais:** [painel](exemplos/index.html) com as seis peças e [consulta](exemplos/consulta.html) com busca, resultados e estados, em dados fictícios.

## Abrir o exemplo

Na raiz, rode `python3 -m http.server 8000 --bind 127.0.0.1` e abra `http://127.0.0.1:8000/exemplos/` (painel) ou `http://127.0.0.1:8000/exemplos/consulta.html` (consulta). O servidor local é necessário para carregar os módulos ES.

## Consultar

Use Node.js 22 ou 24. Não há dependências npm nem `package-lock.json`: não é preciso `npm install`/`npm ci`.

    node ferramentas/faro.mjs search --funcao aviso --tecnologia web-nativa --formato json
    node ferramentas/faro.mjs show --id faro-alerta
    npm test

A busca retorna apenas fichas compatíveis com os filtros. Resultado vazio não libera criar nem instalar uma peça automaticamente. Leia o contrato antes de integrar. Os exemplos usam DOM nativo e CSS; o método não impõe stack.

Esta edição registra a metodologia, o mecanismo de busca e seis implementações de referência originais. O estado dessas peças é **experimental**: passar no CI não homologa um consumidor nem certifica acessibilidade. Para os testes no Chromium/Chrome, rode `npm run test:browser` com o executável instalado; configure `CHROME_BIN` se ele não estiver com o nome padrão ou se travar em `--dump-dom` (o `chrome-headless-shell` serve). O teste cobre os dois exemplos a 520 e 320 CSS px, texto longo e movimento reduzido; é verificação automatizada parcial, não conformidade WCAG.

O [manifesto SHA-256](catalogo/SHA256SUMS) cobre `catalogo/itens.json`, as fichas e `componentes/faro.*`; detecta divergência em relação à revisão Git confiável, não prova autenticidade sozinho. Rode `npm run index` para atualizar índice e manifesto após uma alteração intencional.

O repositório não publica pacotes nem implanta o exemplo. A licença de redistribuição ainda não foi definida pelo mantenedor.
