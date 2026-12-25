// Seamless horizontal loop of logo images. Two identical sets are animated
// together, so the loop restarts without a visible jump.
export default function IconLoop({ items, speed = 40, direction = 'left', className = '' }) {
  return (
    <div
      className={`icon-loop ${className}`.trim()}
      style={{ '--duration': `${speed}s`, '--dir': direction === 'right' ? 'reverse' : 'normal' }}
      role="region"
      aria-label="Software I use"
    >
      <div className="icon-loop__track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="icon-loop__set" aria-hidden={copy === 1}>
            {items.map((item) => (
              <li key={item.name}>
                <img src={item.src} alt={copy === 0 ? item.name : ''} loading="lazy" draggable="false" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
