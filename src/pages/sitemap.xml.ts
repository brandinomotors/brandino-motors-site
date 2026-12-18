import type { APIRoute } from 'astro'
import { veiculos } from '../data/veiculos'
export const GET: APIRoute = ({ site }) => {
  const rotas = [
    '/',
    '/estoque/',
    '/sobre/',
    '/contato/',
    '/privacidade/',
    '/exclusao-de-dados/',
    '/termos/',
    ...veiculos.map((v) => '/veiculos/' + v.id + '/'),
  ]
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      rotas.map((rota) => '<url><loc>' + new URL(rota, site) + '</loc></url>').join('\n') +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  )
}
