# FARO: método e catálogo frontend

**FARO** significa **Frontend, Acessibilidade, Reúso e Organização**.

Construa interfaces melhores sem obrigar pessoas ou agentes de IA a redescobrir os mesmos componentes a cada tarefa.

- **[Método FARO](docs/METODO.md):** critérios de UX, arquitetura, acessibilidade, segurança e testes.
- **[Índice do catálogo](catalogo/INDICE.md):** navegue por função e abra a ficha da peça.
- **[Guia de adoção](docs/ADOCAO.md):** confirme compatibilidade, integre e registre evidência.
- **[Roteiro para revisão independente](docs/REVISAO.md):** o que validar antes de usar em um produto.
- **[Exemplo local](exemplos/index.html):** confira as seis peças em uma tela sintética.

## Abrir o exemplo

Na raiz, rode `python3 -m http.server 8000 --bind 127.0.0.1` e abra `http://127.0.0.1:8000/exemplos/`. O servidor local é necessário para carregar os módulos ES.

## Consultar

Use Node.js 22 ou 24. Não há dependências npm para a CLI ou os testes unitários.

    node ferramentas/faro.mjs search --funcao aviso --tecnologia web-nativa --formato json
    node ferramentas/faro.mjs show --id faro-alerta
    npm test

A busca retorna apenas fichas compatíveis com os filtros. Resultado vazio não libera criar nem instalar uma peça automaticamente. Leia o contrato antes de integrar. Os exemplos usam DOM nativo e CSS; o método não impõe stack.

Esta edição registra a metodologia, o mecanismo de busca e seis implementações de referência originais. O estado dessas peças é **experimental**: passar no CI não homologa um consumidor nem certifica acessibilidade. Para os testes no Chromium/Chrome, rode `npm run test:browser` com o executável instalado; configure `CHROME_BIN` se ele não estiver com o nome padrão.

O [manifesto SHA-256](catalogo/SHA256SUMS) verifica a consistência dos arquivos com a revisão Git confiável. Rode `npm run index` para atualizar índice e manifesto após uma alteração intencional.

O repositório não publica pacotes nem implanta o exemplo. A licença de redistribuição ainda não foi definida pelo mantenedor.
