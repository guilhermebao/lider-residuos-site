/**
 * Descrição da foto de cada página enquanto as fotos reais não chegam (handoff, seção 7).
 * Quando houver foto, colocar em public/img/ e mapear aqui o `src` pelo slug.
 */
const byKicker: Record<string, string> = {
  'Coleta e transporte': 'Foto: caminhão da Líder com caçamba',
  'Gestão de resíduos': 'Foto: equipe com EPI na triagem',
  'Locação de equipamentos': 'Foto: equipamento da Líder em operação',
  'Compra de recicláveis': 'Foto: fardos e recicláveis separados',
  'Compra de metais': 'Foto: sucata metálica separada no pátio',
  'Compra de sucata': 'Foto: sucata metálica separada no pátio',
  'Desmanche industrial': 'Foto: desmontagem com caminhão munck',
  'Destinação de resíduos': 'Foto: galpão de triagem',
  'Resíduos perigosos': 'Foto: tambores identificados para coleta',
}

/** Slugs com foto em public/img/servicos/<slug>.webp */
const withPhoto = new Set<string>([
  'software-gestao-residuos',
  'transporte-residuos-quimicos',
  'destinacao-residuos-perigosos',
  'destinacao-final-residuos',
  'destinacao-residuos-industriais',
  'destinacao-residuos-da-construcao-civil',
  'empresa-gerenciamento-residuos',
  'desmanche-industrial',
  'desmanche-maquinas-industriais',
  'aluguel-prensa-enfardadeira-reciclagem',
  'locacao-triturador',
  'descaracterizacao-residuos',
  'transporte-residuos-perigosos',
  'empresa-coleta-residuos-industriais',
  'transporte-residuos',
  'compra-sucata-cobre',
  'empresa-que-compra-sucata-aluminio',
  'compra-sucata-aco-inox',
  'empresa-que-compra-sucata-ferro',
  'comprar-metais-nao-ferrosos',
  'compra-venda-sucata',
  'compra-sucata-metalica',
  'comercio-reciclagem',
  'compra-sucata-plastico',
  'compra-venda-sucata-papelao',
  'empresa-que-compra-paletes-madeira',
  'empresa-que-compra-sucata-eletronica',
  'reciclagem-big-bags',
  'aluguel-cacamba-valor',
  'aluguel-caminhao-valor',
  'aluguel-moinho-plastico',
  'aluguel-retroescavadeira-preco',
  'preco-locacao-caminhao-munck',
])

const srcBySlug: Record<string, string> = Object.fromEntries(
  [...withPhoto].map((slug) => [slug, `/img/servicos/${slug}.webp`]),
)

export function pagePhoto(slug: string, kicker: string) {
  return {
    src: srcBySlug[slug],
    placeholder: byKicker[kicker] ?? 'Foto: operação da Líder Resíduos',
  }
}
