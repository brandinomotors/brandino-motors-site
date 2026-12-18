import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const pasta = 'dist'
const paginas = readdirSync(pasta, { recursive: true }).filter((f) => f.endsWith('.html'))
const sitemap = readFileSync(join(pasta, 'sitemap.xml'), 'utf8')
const rotas = ['/privacidade/', '/exclusao-de-dados/', '/termos/']
let recursos = 0
for (const arq of paginas) {
  const html = readFileSync(join(pasta, arq), 'utf8')
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, arq + ' deve ter um título principal')
  for (const url of rotas) assert.ok(html.includes('href="' + url + '"'), arq + ' sem link para ' + url)
  assert.ok(html.includes('https://wa.me/5567999858546'), arq + ' sem atendimento')
  for (const [, recurso] of html.matchAll(/(?:src|href)="(\/[^"#?]*)/g)) {
    const arquivo = join(pasta, decodeURIComponent(recurso), recurso.endsWith('/') ? 'index.html' : '')
    assert.ok(existsSync(arquivo), arq + ' aponta para arquivo ausente ' + arquivo)
    recursos++
  }
  if (arq !== '404.html') {
    const url = 'https://brandinomotors.com.br/' + arq.replaceAll('\\', '/').replace(/index\.html$/, '')
    assert.ok(html.includes('href="' + url + '"'), 'Conferir URL canônica de ' + arq)
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), 'Sem URL em sitemap.xml para ' + arq)
  }
}
const exclusao = readFileSync(join(pasta, 'exclusao-de-dados/index.html'), 'utf8')
assert.ok(exclusao.includes('mailto:brandinomotors@outlook.com?subject='))
assert.ok(exclusao.includes('Solicito%20a%20exclus'))
console.log(paginas.length + ' páginas e ' + recursos + ' referências internas verificadas.')
