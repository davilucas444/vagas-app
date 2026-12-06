export function moeda(valor) {
  if (valor === null || valor === undefined) return 'A combinar'
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor)
}

export function dataBR(iso) {
  return new Date(iso).toLocaleDateString('pt-BR')
}
