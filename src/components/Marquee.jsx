import { brands } from '../data/products'

function Marquee() {
  const items = [...brands, ...brands]

  return (
    <section className="marquee-section" id="marquee-banner">
      <div className="marquee-track">
        {items.map((brand, i) => (
          <div className="marquee-item" key={i}>
            <span>{brand}</span>
            <div className="dot" />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Marquee
