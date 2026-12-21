import dados from './estoque.json'
const ranking=[66,11,10,74,72,61]
const links:Record<number,string>={66:'corolla',11:'renegade',10:'gol',9:'ecosport',23:'spacefox'}
const order=(id:number,comFoto:boolean)=>ranking.includes(id)?ranking.indexOf(id):comFoto?10:20
export const veiculos=dados.filter(r=>r.fotos?.length).map(r=>{
 const [marca,modelo,...resto]=r.nome.split(/\s+/)
 const nome=marca+' '+modelo
 const id=links[r.id]||marca.toLowerCase()+'-'+modelo.toLowerCase()+'-'+r.id
 const fotos=(r.fotos||[]).map((arquivo,i)=>({src:'/catalogo/'+arquivo.replace(/\.[^.]+$/,'.webp'),alt:r.nome+' • Foto '+(i+1)}))
 return {...r,id,nome,versao:resto.join(' '),fotos,capa:'/catalogo/'+r.id+'/capa.webp',cor:r.cor.charAt(0).toUpperCase()+r.cor.slice(1),rank:order(r.id,!!fotos.length),valor:Number(r.preco).toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0})}
}).sort((a,b)=>a.rank-b.rank)
export type Veiculo=typeof veiculos[number]
export const interesse=(v:Veiculo)=>'Olá, Brandino Motors! Vi o '+v.nome+' '+v.versao+' '+v.ano+' por '+v.valor+' no site. Ainda está disponível?'
