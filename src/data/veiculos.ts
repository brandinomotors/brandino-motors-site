import type { ImageMetadata } from 'astro'
const fotos = import.meta.glob<{ default: ImageMetadata }>('../assets/*.jpg', { eager: true })

function galeria(id: string, descricoes: string[]) {
  return descricoes.map((alt, i) => {
    const arquivo = '../assets/' + id + '-' + (i + 1) + '.jpg'
    if (!fotos[arquivo]) throw new Error('Foto ausente em ' + arquivo)
    return { src: fotos[arquivo].default, alt }
  })
}

// Seleção editorial. Confirmar disponibilidade no atendimento.
export const veiculos = [
  {
    id: 'gol',
    nome: 'Volkswagen Gol',
    versao: 'Seleção 1.6 Flex',
    ano: '2014',
    tipo: 'Hatch',
    fotos: galeria('gol', [
      'Dianteira e lateral do Gol amarelo',
      'Vista traseira',
      'Painel e volante',
      'Bancos dianteiros',
      'Banco traseiro',
    ]),
  },
  {
    id: 'ecosport',
    nome: 'Ford EcoSport',
    versao: 'XLS 1.6 Flex',
    ano: '2006/2007',
    tipo: 'SUV',
    fotos: galeria('ecosport', [
      'Dianteira e lateral da EcoSport prata',
      'Porta traseira e estepe',
      'Painel e console',
      'Bancos traseiros',
    ]),
  },
  {
    id: 'hb20s',
    nome: 'Hyundai HB20S',
    versao: 'Comfort 1.0 Flex',
    ano: '2014',
    tipo: 'Sedã',
    fotos: galeria('hb20s', [
      'Dianteira e lateral do HB20S prata',
      'Lateral e porta-malas',
      'Interior e painel',
    ]),
  },
  {
    id: 'spacefox',
    nome: 'Volkswagen SpaceFox',
    versao: 'Sportline GII 1.6',
    ano: '2012',
    tipo: 'Perua',
    fotos: galeria('spacefox', [
      'Dianteira e lateral da SpaceFox branca',
      'Traseira',
      'Painel e bancos dianteiros',
      'Espaço traseiro',
    ]),
  },
]
export type Veiculo = (typeof veiculos)[number]
export const interesse = (v: Veiculo) =>
  'Olá, Brandino Motors! Vi o ' +
  v.nome +
  ' ' +
  v.versao +
  ' (' +
  v.ano +
  ') no site. Ainda está disponível? Qual é o valor?'
