import { writeFileSync } from 'node:fs';
import { indice } from './catalogo.mjs';
writeFileSync(new URL('../catalogo/INDICE.md', import.meta.url), indice());
