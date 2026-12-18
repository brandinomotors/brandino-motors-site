export const loja = {
  nome: 'Brandino Motors',
  razao: 'BRANDINO MOTORS LTDA',
  cnpj: '67.744.843/0001-73',
  rua: 'Av. Joaquim Teixeira Alves, 2320',
  bairro: 'Centro',
  cidade: 'Dourados',
  estado: 'MS',
  cep: '79801-016',
  email: 'brandinomotors@outlook.com',
  whatsapp: '5567999858546',
  instagram: 'https://www.instagram.com/brandinomotorsms/',
}
export const telefone = loja.whatsapp.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')
export const endereco = [loja.rua, loja.bairro, loja.cidade + ' - ' + loja.estado, loja.cep].join(', ')
export const mapa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(endereco)
export const whats = (texto = 'Olá, Brandino Motors! Gostaria de saber quais veículos estão disponíveis.') =>
  'https://wa.me/' + loja.whatsapp + '?text=' + encodeURIComponent(texto)
export const privacidade =
  'mailto:' + loja.email + '?subject=' + encodeURIComponent('Privacidade e dados pessoais')
export const excluir =
  'mailto:' +
  loja.email +
  '?subject=' +
  encodeURIComponent('Exclusão de dados') +
  '&body=' +
  encodeURIComponent(
    'Solicito a exclusão dos meus dados pessoais na Brandino Motors.\nCanal de atendimento utilizado: \nTelefone ou perfil usado no contato: ',
  )
