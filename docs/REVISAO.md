# Roteiro de revisão independente

Registre o SHA revisado, o ambiente, os comandos e o que ficou sem executar. Separe falhas bloqueantes, importantes e melhorias.

1. **Descoberta:** dê a um agente ou pessoa uma tarefa de interface sem citar um componente. Confira se chega a uma ficha a partir do índice ou da CLI, sem vasculhar o catálogo. Repita com um termo sem resultado e uma tecnologia incompatível.
2. **Contrato:** trate a ficha como hipótese e compare com os exports, variantes, estados, tema, foco e dependências. Verifique especialmente o aviso urgente e a sobreposição não modal. Mudanças sugeridas não têm aceite implícito.
3. **Consumidor:** rode os exemplos (painel e consulta) em Chromium e outro navegador, siga a [receita de revisão de tela](RECEITAS.md#3-revisão-de-uma-tela-inteira), verifique a 320 CSS px, com zoom, teclado, movimento reduzido e leitor de tela. Teste texto longo, cores do consumidor e a passagem para o estado final.
4. **Evidências:** rode `npm test` e `npm run test:browser`; confira a matriz do CI no mesmo commit. Em cópia descartável, modifique um arquivo coberto e verifique rejeição do manifesto (o `npm test` também faz isso automaticamente). A soma detecta divergência, não prova autenticidade sem um Git de origem confiável.
5. **Publicação:** confira nomes, origem, dados de exemplo, licenças e histórico do repositório. Não trate esta edição experimental como homologação, certificação ou licença de redistribuição.

Relate achados com arquivo/linha, impacto, condição observável e correção sugerida. Indique se o material está pronto para consulta, para piloto ou para uso operacional; são decisões diferentes.
