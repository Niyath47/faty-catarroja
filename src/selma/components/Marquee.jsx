const items = [
  'Vestidos',
  'Monos',
  'Conjuntos',
  'Chaquetas',
  'Sudaderas',
  'Complementos',
  'Novedades',
]

function Group() {
  return (
    <span className="marquee-group">
      {items.map((item) => (
        <span className="marquee-item" key={item}>
          {item}
          <i aria-hidden="true">✳</i>
        </span>
      ))}
    </span>
  )
}

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <Group />
        <Group />
      </div>
    </div>
  )
}
