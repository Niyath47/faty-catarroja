export const shop = {
  name: 'Faty Catarroja',
  phone: '+34 672 560 457',
  phoneDisplay: '672 560 457',
  phoneHref: 'tel:+34672560457',
  whatsapp:
    'https://wa.me/34672560457?text=Hola%20Faty%2C%20quiero%20ver%20las%20novedades',
  address: 'Camí Real, 91',
  city: '46470 Catarroja, Valencia',
  instagram: 'https://www.instagram.com/fatycatarroja/',
  instagramHandle: '@fatycatarroja',
  tiktok: 'https://www.tiktok.com/@fatycatarroja1',
  maps: 'https://www.google.com/maps/search/?api=1&query=Faty+Catarroja+Cam%C3%AD+Real+91',
}

export const nav = [
  { href: '#coleccion', label: 'Novedades' },
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#tienda', label: 'La tienda' },
  { href: '#visitanos', label: 'Contacto' },
]

export const collections = [
  {
    id: 'vestidos',
    number: '01',
    title: 'Vestidos',
    headline: 'Vestidos para cada plan.',
    copy: 'Diarios, de fiesta, largos y cortos. Los que se ven y los que se repiten.',
    image: '/images/faty/look-dia.jpg',
    alt: 'Ropa y complementos en la tienda de Faty',
  },
  {
    id: 'monos',
    number: '02',
    title: 'Monos y conjuntos',
    headline: 'Un look, una pieza.',
    copy: 'Monos y conjuntos que te ahorran decidir, sin renunciar a tu estilo.',
    image: '/images/faty/look-noche.jpg',
    alt: 'Maniquíes con vestidos en el escaparate de Faty Catarroja',
  },
  {
    id: 'chaquetas',
    number: '03',
    title: 'Chaquetas y sudaderas',
    headline: 'Capas con carácter.',
    copy: 'Blusas, chaquetas y sudaderas para el día a día y para salir.',
    image: '/images/faty/knitwear.jpg',
    alt: 'Percheros de ropa en la tienda de Faty',
  },
  {
    id: 'complementos',
    number: '04',
    title: 'Complementos',
    headline: 'El toque final.',
    copy: 'Bolsos, bisutería y esos detalles que hacen tuyo cualquier look.',
    image: '/images/faty/pearls.jpg',
    alt: 'Bisutería, bolsos y perfumes en la tienda',
  },
  {
    id: 'novedades',
    number: '05',
    title: 'Novedades semanales',
    headline: 'Siempre hay algo nuevo.',
    copy: 'El perchero cambia cada semana. Pregunta por lo último que ha llegado.',
    image: '/images/faty/look-celebracion.jpg',
    alt: 'Look de abrigo y complementos',
  },
]

export const routeLabels = [
  'Catarroja',
  'Valencia',
  'Castellón',
  'Alicante',
  'Madrid',
  'Barcelona',
  'Sevilla',
  'Toda España',
]

export const evening = [
  {
    name: 'Fiesta',
    notes: 'Vestidos largos y brillos',
    copy: 'Para las noches que piden algo especial. Brillo, caída y presencia.',
  },
  {
    name: 'Trajes',
    notes: 'Pantalones y blazers',
    copy: 'Líneas limpias y seguridad. El conjunto que siempre funciona.',
  },
  {
    name: 'Monos',
    notes: 'Una pieza, todo el look',
    copy: 'Se ponen en un minuto y arreglan cualquier plan.',
  },
  {
    name: 'Complementos',
    notes: 'Bolsos y bisutería',
    copy: 'El detalle que hace que el look se sienta tuyo.',
  },
]

export const looks = [
  {
    number: '01',
    label: 'Día',
    title: 'Para el día a día.',
    copy: 'Prendas cómodas, bonitas y fáciles de combinar. Las que acabas usando siempre.',
    tag: 'Vestidos · Sudaderas · Complementos',
    image: '/images/faty/look-dia.jpg',
    alt: 'Ropa y complementos en la tienda de Faty',
  },
  {
    number: '02',
    label: 'Noche',
    title: 'Cuando toca brillar.',
    copy: 'Satén, brillos y un look que no pasa desapercibido. Para salir con seguridad.',
    tag: 'Fiesta · Satén · Bisutería',
    image: '/images/faty/look-noche.jpg',
    alt: 'Vestidos de fiesta en el escaparate de Faty Catarroja',
  },
  {
    number: '03',
    label: 'Fin de semana',
    title: 'Planes sin prisa.',
    copy: 'Capas, jeans y esa chaqueta que va con todo. El look de los días buenos.',
    tag: 'Chaquetas · Jeans · Bolsos',
    image: '/images/faty/look-celebracion.jpg',
    alt: 'Look de abrigo y complementos',
  },
]

export const reasons = [
  {
    title: 'Te atiende Faty.',
    copy: 'Elegir ropa es más fácil cuando alguien te escucha y te dice la verdad.',
  },
  {
    title: 'Novedades cada semana.',
    copy: 'El perchero cambia constantemente. Siempre hay algo nuevo que ver.',
  },
  {
    title: 'Envíos a toda España.',
    copy: 'Si no puedes venir, te lo mandamos. Pedidos por WhatsApp y listo.',
  },
]

export const hours = [
  { day: 'Lunes a viernes', time: '10:00 – 14:00 · 17:00 – 20:30' },
  { day: 'Sábado', time: '10:00 – 14:00' },
  { day: 'Domingo', time: 'Cerrado' },
]

export const schedule = {
  0: [],
  1: [[600, 840], [1020, 1230]],
  2: [[600, 840], [1020, 1230]],
  3: [[600, 840], [1020, 1230]],
  4: [[600, 840], [1020, 1230]],
  5: [[600, 840], [1020, 1230]],
  6: [[600, 840]],
}

export const dayNames = [
  'domingo',
  'lunes',
  'martes',
  'miércoles',
  'jueves',
  'viernes',
  'sábado',
]
