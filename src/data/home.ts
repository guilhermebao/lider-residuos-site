import type { LinkItem as ServiceLink, Step } from '../content/types'

export const homeSeo = {
  title: 'Líder Resíduos | Coleta e Gestão de Resíduos em todo o Brasil',
  description:
    'Coleta, transporte, destinação e comércio de recicláveis para empresas em todo o Brasil. MTR e certificado de destinação. Peça seu orçamento.',
}

export const materials = [
  { label: 'Papel e papelão' },
  { label: 'Plásticos' },
  { label: 'Ferrosos e não ferrosos', short: 'Metais' },
  { label: 'Vidro' },
  { label: 'Madeira e pallets' },
  { label: 'Big bags' },
  { label: 'Orgânicos' },
]

// Fotos: banco gratuito Unsplash (licença Unsplash, uso comercial). Provisórias até as fotos reais da Líder.
export const services: { title: string; text: string; href: string; photo: string; src?: string; alt?: string }[] = [
  {
    title: 'Coleta e destinação',
    text: 'Resíduos industriais, da construção civil e de cozinhas industriais. Implantação de coleta seletiva.',
    href: '/empresa-coleta-residuos-industriais',
    photo: 'Foto: fardos de papelão prensado',
    src: '/img/home/fardos-papelao.webp',
    alt: 'Fardos de papelão prensado sobre paletes',
  },
  {
    title: 'Comércio de recicláveis',
    text: 'Compra e venda de sucata metálica e não ferrosa, papelão e plásticos, além de reciclagem de madeira.',
    href: '/comercio-reciclagem',
    photo: 'Foto: sucata separada no pátio',
    src: '/img/home/sucata-escavadeira.webp',
    alt: 'Escavadeira com garra movimentando sucata metálica em pátio de reciclagem',
  },
  {
    title: 'Destinação especializada',
    text: 'Tambores, bombonas, coprocessamento, big bags, desmobilização e descaracterização.',
    href: '/destinacao-residuos-industriais',
    photo: 'Foto: equipe com EPI na triagem',
    src: '/img/home/latas-aluminio.webp',
    alt: 'Fardo de latas de alumínio prensadas para reciclagem',
  },
  {
    title: 'Equipamentos e locação',
    text: 'Caminhões, caçambas de vários volumes, munck, trituradores, moinhos, prensas e retroescavadeiras.',
    href: '/servicos#aluguel-de-equipamentos',
    photo: 'Foto: munck e caçambas',
    src: '/img/home/guindaste.webp',
    alt: 'Equipamento com lança elevatória em operação',
  },
]

export const steps: Step[] = [
  { title: 'Coleta', text: 'Retiramos no seu endereço, com frota própria e equipe treinada.' },
  { title: 'Destinação', text: 'Reciclagem dos resíduos recicláveis e destinação ambientalmente adequada dos não recicláveis.' },
  { title: 'Comprovação', text: 'Rastreabilidade completa do processo, com o Manifesto de Transporte de Resíduos (MTR) e o Certificado de Destinação Final (CDF).' },
]

// Números confirmados pelo cliente em 12/2026
export const stats = [
  { value: '16.000 m²', label: 'de estrutura própria' },
  { value: '400 t', label: 'de resíduos destinados por mês' },
  { value: '15 anos', label: 'atendendo empresas em Minas' },
]
export const statsAreIllustrative = false

export const clients = [
  { icon: 'factory', name: 'Indústrias', text: 'Sucata ferrosa e não ferrosa, papelão, plástico e resíduos de processo' },
  { icon: 'construction', name: 'Construção civil', text: 'Entulho, madeira, metais e caçambas' },
  { icon: 'mining', name: 'Mineração', text: 'Sucata metálica, resíduos industriais e locação de equipamentos' },
  { icon: 'kitchen', name: 'Cozinhas industriais', text: 'Grandes volumes de orgânicos e embalagens' },
] as const

export const popular: ServiceLink[] = [
  { label: 'Coleta de resíduos industriais', href: '/empresa-coleta-residuos-industriais' },
  { label: 'Aluguel de caçamba', href: '/aluguel-cacamba-valor' },
  { label: 'Compra e venda de sucata', href: '/compra-venda-sucata' },
  { label: 'Aluguel de caminhão munck', href: '/preco-locacao-caminhao-munck' },
]
