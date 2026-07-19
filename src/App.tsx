import { useState, type SVGProps } from 'react'

const WHATNOT_URL = 'https://www.whatnot.com/user/elitetrainerspinclub'
const SHOP_URL = `${WHATNOT_URL}/shop`
const PHONE_LINK = '+15042148700'
const CONTACT_URL = '/jessie-williams.vcf'

const SHOP_ITEMS = [
  {
    title: 'One Piece OP-16 Sleeved Booster Pack',
    price: '$11',
    previousPrice: '$13',
    quantity: '10 available',
    kind: 'pack',
    href: 'https://www.whatnot.com/listing/TGlzdGluZ05vZGU6MTk4MDQwMDI3OA==',
  },
  {
    title: '2-Pack Knock Out Collection',
    price: '$21',
    quantity: '2 available',
    kind: 'sealed',
    href: 'https://www.whatnot.com/listing/TGlzdGluZ05vZGU6MTk1MjcyMDM0MQ==',
  },
  {
    title: 'Perfect Order Build & Battle',
    price: '$40',
    quantity: 'Shop listing',
    kind: 'sealed',
    href: 'https://www.whatnot.com/listing/TGlzdGluZ05vZGU6MTk0NTE4NTMyNQ==',
  },
  {
    title: 'Prismatic Evolutions Evee 167/131 SIR — Near Mint',
    price: '$250',
    quantity: 'Single card',
    kind: 'single',
    href: 'https://www.whatnot.com/listing/TGlzdGluZ05vZGU6MTkzMzg1NzI0Ng==',
  },
  {
    title: 'Misty’s Lapras 194/182 Destined Rivals SIR — Near Mint',
    price: '$45',
    quantity: 'Single card',
    kind: 'single',
    href: 'https://www.whatnot.com/listing/TGlzdGluZ05vZGU6MTkzMzg1MDEyNQ==',
  },
  {
    title: 'Dark Charizard 4/82 Holo Team Rocket — Damaged',
    price: '$135',
    quantity: 'Vintage single',
    kind: 'single',
    href: 'https://www.whatnot.com/listing/TGlzdGluZ05vZGU6MTkzMzg0MzQ3Nw==',
  },
] as const

type IconName = 'arrow' | 'contact' | 'message' | 'phone' | 'share' | 'copy' | 'check' | 'spark'

function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h13"/><path d="m13 7 5 5-5 5"/></>,
    contact: <><circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M18 7v6M15 10h6"/></>,
    message: <><path d="M20 15a3 3 0 0 1-3 3H8l-5 3V6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3Z"/><path d="M7 9h10M7 13h6"/></>,
    phone: <path d="M7.1 3.5 9.4 8l-2.1 1.8a15.5 15.5 0 0 0 6.9 6.9l1.8-2.1 4.5 2.3-1.1 3.2c-.3.8-1.1 1.3-2 1.2C9.7 20.4 3.6 14.3 2.7 6.6c-.1-.9.4-1.7 1.2-2Z"/>,
    share: <><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5"/></>,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    spark: <><path d="M12 2c.6 5.6 2.4 7.4 8 8-5.6.6-7.4 2.4-8 8-.6-5.6-2.4-7.4-8-8 5.6-.6 7.4-2.4 8-8Z"/><path d="M19 16c.2 2.1.9 2.8 3 3-2.1.2-2.8.9-3 3-.2-2.1-.9-2.8-3-3 2.1-.2 2.8-.9 3-3Z"/></>,
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {paths[name]}
    </svg>
  )
}

function App() {
  const [announcement, setAnnouncement] = useState('')

  const announce = (message: string) => {
    setAnnouncement('')
    window.setTimeout(() => setAnnouncement(message), 25)
  }

  const currentPageUrl = () => window.location.href.split('#')[0]

  const fallbackCopy = (text: string) => {
    const textArea = document.createElement('textarea')
    textArea.value = text
    textArea.setAttribute('readonly', '')
    textArea.style.position = 'fixed'
    textArea.style.opacity = '0'
    document.body.appendChild(textArea)
    textArea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textArea)
    if (!copied) throw new Error('Copy command unavailable')
  }

  const copyPageLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(currentPageUrl())
      } else {
        fallbackCopy(currentPageUrl())
      }
      announce('Page link copied to your clipboard.')
    } catch {
      try {
        fallbackCopy(currentPageUrl())
        announce('Page link copied to your clipboard.')
      } catch {
        window.prompt('Copy this page link:', currentPageUrl())
        announce('Select and copy the page link from the dialog.')
      }
    }
  }

  const sharePage = async () => {
    const shareData = {
      title: 'Elite Trainer Spin Club',
      text: 'Follow Jessie Williams and Elite Trainer Spin Club.',
      url: currentPageUrl(),
    }
    if (navigator.share) {
      try {
        await navigator.share(shareData)
        announce('Share options opened.')
      } catch (error) {
        if ((error as DOMException).name !== 'AbortError') await copyPageLink()
      }
    } else {
      await copyPageLink()
    }
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#quick-actions">Skip to quick actions</a>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="streak streak-one" aria-hidden="true" />
      <div className="streak streak-two" aria-hidden="true" />

      <main className="page-wrap">
        <section className="hero" aria-labelledby="page-title">
          <div className="eyebrow"><span className="live-dot" /> Jessie’s collector hub</div>

          <div className="tcg-stage">
            <div className="tcg-card tcg-card-left" aria-hidden="true">
              <span className="tcg-rarity">★</span>
              <div className="tcg-card-art"><span>ETSC</span></div>
              <small>LIVE · 504</small>
            </div>

            <div className="avatar-wrap" aria-label="Jessie Williams initials avatar">
              <div className="orbit orbit-one" aria-hidden="true" />
              <div className="orbit orbit-two" aria-hidden="true" />
              <div className="avatar"><span>JW</span></div>
              <span className="avatar-spark avatar-spark-one" aria-hidden="true">✦</span>
              <span className="avatar-spark avatar-spark-two" aria-hidden="true">✦</span>
            </div>

            <div className="tcg-card tcg-card-right" aria-hidden="true">
              <span className="tcg-rarity">1/1</span>
              <div className="tcg-card-art tcg-card-art-alt"><span>JW</span></div>
              <small>HOLO · DROP</small>
            </div>
          </div>

          <h1 id="page-title" aria-label="Elite Trainer Spin Club"><span>Elite Trainer</span><span>Spin Club</span></h1>
          <p className="owner">Jessie Williams</p>
          <a className="handle" href={WHATNOT_URL} target="_blank" rel="noreferrer">@elitetrainerspinclub</a>
          <p className="intro">Live card auctions, singles, claims, sealed products, and collector drops.</p>

          <div className="collector-badges" aria-label="Elite Trainer Spin Club show highlights">
            <span><i aria-hidden="true">◆</i> Live breaks</span>
            <span><i aria-hidden="true">✦</i> Foil pulls</span>
            <span><i aria-hidden="true">▱</i> Sealed drops</span>
          </div>

          <div className="hero-actions">
            <a className="button button-primary" href={WHATNOT_URL} target="_blank" rel="noreferrer">
              Follow on Whatnot <Icon name="arrow" />
            </a>
            <a className="button button-secondary" href={CONTACT_URL} download="Jessie-Williams-Elite-Trainer-Spin-Club.vcf">
              <Icon name="contact" /> Save My Contact
            </a>
          </div>
          <p className="micro-copy"><Icon name="spark" /> Tap in. Follow Jessie. Catch the next drop.</p>
        </section>

        <section className="actions-section" id="quick-actions" aria-labelledby="actions-heading">
          <div className="section-heading">
            <div>
              <p className="kicker">One tap away</p>
              <h2 id="actions-heading">Quick actions</h2>
            </div>
            <span className="section-number" aria-hidden="true">01</span>
          </div>

          <div className="action-grid">
            <a className="action-card action-featured" href={WHATNOT_URL} target="_blank" rel="noreferrer">
              <span className="icon-box"><Icon name="arrow" /></span>
              <span><strong>Follow on Whatnot</strong><small>See Jessie’s live shows</small></span>
              <span className="action-arrow" aria-hidden="true">↗</span>
            </a>
            <a className="action-card" href={CONTACT_URL} download="Jessie-Williams-Elite-Trainer-Spin-Club.vcf">
              <span className="icon-box"><Icon name="contact" /></span>
              <span><strong>Save My Contact</strong><small>Add Jessie to your phone</small></span>
              <span className="action-arrow" aria-hidden="true">↓</span>
            </a>
            <a className="action-card" href={`sms:${PHONE_LINK}`}>
              <span className="icon-box"><Icon name="message" /></span>
              <span><strong>Text Jessie</strong><small>(504) 214-8700</small></span>
              <span className="action-arrow" aria-hidden="true">›</span>
            </a>
            <a className="action-card" href={`tel:${PHONE_LINK}`}>
              <span className="icon-box"><Icon name="phone" /></span>
              <span><strong>Call Jessie</strong><small>(504) 214-8700</small></span>
              <span className="action-arrow" aria-hidden="true">›</span>
            </a>
            <button className="action-card" type="button" onClick={sharePage} aria-label="Share This Page">
              <span className="icon-box"><Icon name="share" /></span>
              <span><strong>Share This Page</strong><small>Send Jessie’s card</small></span>
              <span className="action-arrow" aria-hidden="true">↗</span>
            </button>
            <button className="action-card" type="button" onClick={copyPageLink} aria-label="Copy Page Link">
              <span className="icon-box"><Icon name="copy" /></span>
              <span><strong>Copy Page Link</strong><small>Copy to your clipboard</small></span>
              <span className="action-arrow" aria-hidden="true">+</span>
            </button>
          </div>
        </section>

        <section className="shop-section" aria-labelledby="shop-heading">
          <div className="section-heading shop-heading-row">
            <div>
              <p className="kicker">In Jessie’s shop</p>
              <h2 id="shop-heading">Collector picks</h2>
            </div>
            <span className="section-number" aria-hidden="true">02</span>
          </div>

          <p className="shop-intro">Featured sealed products and singles from Elite Trainer Spin Club’s current Whatnot shop.</p>

          <div className="shop-grid">
            {SHOP_ITEMS.map((item, index) => (
              <a className="shop-item" href={item.href} target="_blank" rel="noreferrer" key={item.href} aria-label={`${item.title}, ${item.price} — view on Whatnot`}>
                <div className={`shop-art shop-art-${item.kind}`} aria-hidden="true">
                  <span className="shop-art-number">{String(index + 1).padStart(2, '0')}</span>
                  <div className="shop-product-shape"><span>ETSC</span></div>
                  <small>{item.kind}</small>
                </div>
                <div className="shop-item-copy">
                  <span className="shop-source">Whatnot shop</span>
                  <h3>{item.title}</h3>
                  <div className="shop-meta">
                    <span className="shop-price">{item.price}</span>
                    {'previousPrice' in item && <del>{item.previousPrice}</del>}
                    <span>{item.quantity}</span>
                  </div>
                  <span className="shop-link">View item <span aria-hidden="true">↗</span></span>
                </div>
              </a>
            ))}
          </div>

          <p className="shop-note">Availability, final pricing, and checkout are handled on Whatnot.</p>
          <a className="button button-secondary shop-all-button" href={SHOP_URL} target="_blank" rel="noreferrer">
            View Full Shop <Icon name="arrow" />
          </a>
        </section>

        <section className="profile-panel" aria-labelledby="profile-heading">
          <div className="profile-glow" aria-hidden="true" />
          <div className="foil-stamp" aria-hidden="true"><span>1/1</span><small>Collector Series</small></div>
          <div className="profile-topline">
            <span className="profile-label"><span className="live-dot" /> Whatnot profile</span>
            <span className="profile-number">ETSC · 504</span>
          </div>
          <div className="profile-content">
            <div className="mini-avatar" aria-hidden="true">JW</div>
            <div className="profile-copy">
              <p>Elite Trainer Spin Club</p>
              <h2 id="profile-heading">Jessie Williams</h2>
              <span>@elitetrainerspinclub</span>
            </div>
          </div>
          <p className="profile-description">“Singles, auctions and sealed products!”</p>
          <div className="profile-tags" aria-label="Profile categories">
            <span>Live auctions</span><span>Singles</span><span>Sealed</span>
          </div>
          <a className="button button-primary profile-button" href={WHATNOT_URL} target="_blank" rel="noreferrer">
            View Jessie’s Profile <Icon name="arrow" />
          </a>
        </section>
      </main>

      <footer>
        <div className="footer-mark">ET<span>SC</span></div>
        <p>Tap. Follow. Collect.</p>
        <a href={`tel:${PHONE_LINK}`}>(504) 214-8700</a>
        <small>Elite Trainer Spin Club · Jessie Williams</small>
      </footer>

      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</div>
    </div>
  )
}

export default App
