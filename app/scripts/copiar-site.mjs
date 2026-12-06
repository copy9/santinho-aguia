// Copia a plataforma (index.html, ícones e manifesto da raiz do repositório) para dentro do app.
// O app passa a ter a plataforma inteira embutida: abre sem internet e não depende do site.
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = join(dirname(fileURLToPath(import.meta.url)), '..');
const raiz = join(app, '..');
const www = join(app, 'www');

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
for (const f of ['index.html', 'manifest.webmanifest', 'privacidade.html']) {
  if (existsSync(join(raiz, f))) cpSync(join(raiz, f), join(www, f));
}
cpSync(join(raiz, 'icons'), join(www, 'icons'), { recursive: true });
console.log('Plataforma copiada para app/www');
