import { useState } from 'react'
import { Menu, X, Download, ChevronDown, ExternalLink } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'

function App() {
  const [open, setOpen] = useState(false)
  const { data } = useQuery({
    queryKey: ['test'],
    queryFn: async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts/1')
      return res.json()
    },
  })
  console.log('TanStack Query data:', data)

  return (
    <div>
      <header className="header">
        <div>Grace</div>
        <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", cursor: "pointer" }}>
          {open ? <X size={32} /> : <Menu size={32} />}
        </button>
      </header>

      {open && (
        <nav className="mobile-menu">
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
      )}

      <section className="hero" id="home">
        <div className="socials">
          <a href="https://github.com/amarih07" target="_blank"><span>GH</span></a>
          <a href="https://www.linkedin.com/in/grace-james-238248213" target="_blank"><span>in</span></a>
          <a href="https://twitter.com" target="_blank"><span>TW</span></a>
        </div>

        <div className="circle-wrap">
          <div className="circle-bg"></div>
          <div className="circle-dash"></div>
          <img src="/grace.jpg" alt="Grace James" className="profile" />
        </div>

        <div className="text">
          <h1>Hello, I'm<br />Grace James</h1>
          <div className="highlight gradient-text">A Daring Frontend Developer & Business Builder</div>
          <p style={{ color: '#ddd', lineHeight: '1.7', fontSize: '17px', marginBottom: '20px' }}>
            I build fast, beautiful, and responsive websites that don't just look good — they sell, convert, and grow businesses. From e-commerce to food ordering platforms, I turn ideas into real, working products used by real customers.
          </p>
          <a href="#projects" className="btn" style={{ marginRight: '12px' }}>View My Work</a>
          <a href="/my-cv.pdf" download className="btn"><Download size={18} /> Download CV</a>
        </div>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <p className="sub">My technical level</p>
        <div className="skills-grid">
          <div className="skill-box">
            <div>
              <h3>Frontend<br />Development</h3>
              <p>React, Vue, Vite, JavaScript, HTML, CSS, Angular, Typescript, Next.js — 2years+ experience building real, deployed websites.</p>
            </div>
            <ChevronDown size={28} />
          </div>
          <div className="skill-box">
            <div>
              <h3>Data<br />Analysis</h3>
              <p>Using sales & customer insights for pricing, promotion and growth strategy — 1year+ experience.</p>
            </div>
            <ChevronDown size={28} />
          </div>
          <div className="skill-box">
            <div>
              <h3>Business<br />Development</h3>
              <p>Route-to-market, customer acquisition, partnerships, e-commerce growth & WhatsApp commerce.</p>
            </div>
            <ChevronDown size={28} />
          </div>
        </div>
      </section>

      <section id="projects">
        <h2>My Projects 💻</h2>
        <p className="sub">Selected works I've built & deployed</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: '24px', maxWidth: '1100px', margin: '30px auto' }}>
          <div className="project-card zoom-in">
            <img src="/amates.jpg" alt="AMATES" />
            <div style={{ padding: '20px' }}>
              <h3>🛍️ AMATES Fashion Shop</h3>
              <p>A full e-commerce fashion platform built from scratch — Women, Men, Shoes & Bags, Search, Cart, Flash Sales, and Nationwide Delivery via WhatsApp ordering. Designed to feel like Jumia, but simpler, faster, and made for Nigerian customers.</p>
              <p><b>Tech:</b> React, Vite, CSS, Netlify, GitHub</p>
              <a href="https://amates-shop.netlify.app" target="_blank">🔗 Live Site <ExternalLink size={14} /></a> |
              <a href="https://github.com/amarih07/amates-shop" target="_blank"> 💻 GitHub</a>
            </div>
          </div>

          <div className="project-card zoom-in">
            <img src="/tessy.jpg" alt="Tessy's Kitchen" />
            <div style={{ padding: '20px' }}>
              <h3>🍲 Tessy's Kitchen</h3>
              <p>A complete food ordering website for a restaurant business — beautiful menu, cart system, and one-tap WhatsApp ordering. Built to increase daily orders and give customers a smooth ordering experience on mobile.</p>
              <p><b>Tech:</b> React, Vite, CSS, Netlify, GitHub</p>
              <a href="https://tessys-kitchen.netlify.app" target="_blank">🔗 Live Site <ExternalLink size={14} /></a> |
              <a href="https://github.com" target="_blank"> 💻 GitHub</a>
            </div>
          </div>
          <div className="project-card zoom-in">
            <img src="/blog.jpg" alt="My Blog" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3>My Blog</h3>
              <p>A Next.js blog with 10 posts, search, categories, dynamic post pages and an About page.</p>
              <p><b>Tech:</b> Next.js, React, CSS, Vercel, GitHub</p>
              <a href="https://my-blog-fawn-seven-34.vercel.app" target="_blank">🔗 Live Site</a>
              <a href="https://github.com/Amarih07/my-blog" target="_blank"> 💻 GitHub</a>
            </div>
          </div>
          <div className="project-card zoom-in">
            <img src="/lightpad.jpg" alt="Lightpad" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3>Lightpad</h3>
              <p>A Vue reading app for novels, stories, poems and drama with categories, search, chapters, likes, comments, login and installable PWA.</p>
              <p><b>Tech:</b> Vue, JavaScript, CSS, PWA, Vercel</p>
              <a href="https://lightpad-hazel.vercel.app" target="_blank">🔗 Live Site</a>
            </div>
          </div>
          <div className="project-card zoom-in">
            <img src="/learnmeet.jpg" alt="LearnMeet" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <h3>LearnMeet</h3>
              <p>An Angular learning platform with courses, course search, enroll form with validation, and login, register and logout.</p>
              <p><b>Tech:</b> Angular, TypeScript, CSS, Netlify</p>
              <a href="https://learnmeet1.netlify.app" target="_blank">🔗 Live Site</a>
            </div>
          </div>
          <div className="project-card zoom-in">
            <div style={{ height: '180px', background: 'linear-gradient(135deg,#ff6a00,#ee0979)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '50px' }}>💼</div>
            <div style={{ padding: '20px' }}>
              <h3>My Portfolio</h3>
              <p>My personal developer portfolio with profile, skills, projects, CV download and contact section.</p>
              <p><b>Tech:</b> React, JavaScript, CSS, Vercel</p>
              <a href="https://grace-portfolio-gules.vercel.app/" target="_blank">🔗 Live Site</a>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: '800px', margin: '40px auto 0', background: '#151515', border: '1px solid #2b2b2b', borderRadius: '20px', padding: '28px' }}>
          <h3 style={{ color: '#ff7a00', textAlign: 'center' }}>Professional Project</h3>
          <div className="project-desc">
            Designed and developed my personal portfolio from scratch, building a responsive and user-friendly interface. Implemented key sections for hero, skills, and projects, and integrated TanStack Router, TanStack Query, and Lucide React icons.
          </div>
          <div className="tags">
            <span>React.js</span><span>TanStack Router</span><span>TanStack Query</span><span>REST API Integration</span><span>Lucide React</span>
          </div>
        </div>
      </section>

      <section id="services">
        <h2>My Services</h2>
        <p className="sub">What I can do for your business</p>
        <div className="skills-grid">
          <div className="skill-box"><div><h3>🌐 Website Development</h3><p>Fast, responsive business & e-commerce websites</p></div></div>
          <div className="skill-box"><div><h3>🛍️ E-commerce Store</h3><p>Online shop with cart, WhatsApp ordering & delivery</p></div></div>
          <div className="skill-box"><div><h3>📈 Business Growth</h3><p>Customer acquisition & digital sales strategy</p></div></div>
        </div>
      </section>

      <section id="about">
        <h2>About Me</h2>
        <p className="sub">My introduction</p>
        <div className="about-box">
          <img src="/grace.jpg" alt="Grace James" />
          <div className="about-text">
            <p>Hello! I'm <b style={{ color: '#ff7a00' }}>Grace James</b>, a Frontend Developer and Business Developer based in Asaba, Delta State, Nigeria.</p>
            <br />
            <p>I specialize in building responsive, user-friendly websites with React, Vite, JavaScript, HTML & CSS. I don't just write code — I build complete business experiences: product pages, carts, search, WhatsApp ordering, and nationwide delivery flows that turn visitors into paying customers.</p>
            <br />
            <p>As the founder of AMATES Fashion Shop and Tessy's Kitchen, LearnMeet, Lightpad, and Graceblog I understand both sides — the technology AND the business. I know how to price, promote, acquire customers, and grow repeat sales.</p>
            <br />
            <p>My goal is simple: help businesses in Nigeria and beyond move online with confidence, attract more customers, and sell more — with a website that is fast, mobile-friendly, and easy to manage.</p>
            <br />
            <a href="/my-cv.pdf" download className="cv-btn">Download CV</a>
          </div>
        </div>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>
        <p className="sub">Get in touch</p>
        <div className="contact-box">
          <p>📧 greis0813@gmail.com</p>
          <p>📱 +234 808 674 2504</p>
          <p>📍 Asaba, Delta State, Nigeria</p>
          <br />
          <p>I am available for freelance projects, full-time roles, and Business Development opportunities. Send me a message — I reply fast!</p>
          <br />
          <a href="mailto:greis0813@gmail.com" className="cv-btn">Send Me a Message</a>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Grace James. All rights reserved.</p>
        <p>GraceKode</p>
      </footer>
    </div>
  )
}
export default App