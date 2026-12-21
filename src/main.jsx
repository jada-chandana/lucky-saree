
import React from "react";
import { createRoot } from "react-dom/client";
import { useEffect } from "react";
import {
  Phone,
  MapPin,
  Sparkles,
  Shirt,
  Droplets,
  Waves,
  ArrowUpRight,
  Menu
} from "lucide-react";
import "./styles.css";
import ironingVideo from "./videos/saree-ironing.mp4";
import polishingVideo from "./videos/saree_rolling.mp4";
import rollingVideo from "./videos/saree-polishing.mp4";
import introVideo from "./videos/intro.mp4";
import saree from "/src/image .png"
import saree_1 from "/src/image_1.png"
import logo from "/src/logo.png"
import stain_removal from "./videos/stain-removal.mp4"
const services = [
  {
   
   
    title: "Saree Ironing",
    text: "Careful, crease-free finishing that keeps every fold looking graceful.",
    video: ironingVideo
  },
  {
 
 
    title: "Saree Polishing",
    text: "A refined finish to bring out the beauty and elegance of your sarees.",
    video:  polishingVideo
  },
  {
     
    title: "Saree Rolling",
    text: "Neat, convenient rolling to help store and organise your sarees beautifully.",
    video: rollingVideo
  },
  {
   
   
    title: "Stain Removal",
    text: "Attentive stain treatment with care suited to the fabric and stain.",
    video: stain_removal
  }
];

function App() {
  useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show-animation");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  const elements = document.querySelectorAll(
    ".trust-row, .section-heading, .service-card, .about, .contact"
  );

  elements.forEach((element) => {
    element.classList.add("animate-on-scroll");
    observer.observe(element);
  });

  return () => observer.disconnect();
}, []);
  return (
    <div className="site-shell">
      <div className="top-strip">
        <span>Thoughtful care for your treasured sarees</span>
        <span className="top-right">A little care. A lasting impression.</span>
      </div>

      <header className="header">
        <a className="brand" href="#home" aria-label="Lucky Saree Care home">
        
          <a href="/" className="brand-logo">
  <img src={logo} alt="Lucky Saree Care Logo" />
</a>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#services">Our Services</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="header-cta" href="#contact">
          Get in touch <ArrowUpRight size={16} />
        </a>

        <button className="menu-button" aria-label="Menu">
          <Menu size={23} />
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span></span> PREMIUM SAREE CARE
            </div>

            <h1>
              Every saree has a story.
              <br />
              <em>Let’s keep it beautiful.</em>
            </h1>

            <p className="hero-text">
              From a perfect press to delicate stain care, we treat your
              sarees with the attention and love they deserve.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#services">
                Explore our services <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#contact">
                Talk to us <span>↗</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="note-icon">
                <Sparkles size={17} />
              </span>
              <span>
                <b>Care in every detail</b>
                <small>For the sarees you treasure most</small>
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrap">
              <img
                src={saree}
                alt="Beautiful traditional Indian silk saree"
              />
            </div>

            <div className="round-stamp">
              <span>MADE WITH</span>
              <b>♡</b>
              <span>CARE & LOVE</span>
            </div>

            <div className="image-caption">
              <span>THE BEAUTY OF TRADITION</span>
              <i>01 / 04</i>
            </div>
          </div>

          <div className="hero-decor decor-one"></div>
          <div className="hero-decor decor-two"></div>
        </section>

        <section className="trust-row">
          <div>
            <span className="trust-icon">✦</span>
            <b>Delicate fabric care</b>
            <small>Attention to every detail</small>
          </div>
          <div>
            <span className="trust-icon">✧</span>
            <b>Thoughtful finishing</b>
            <small>Neat, graceful results</small>
          </div>
          <div>
            <span className="trust-icon">♡</span>
            <b>Personal attention</b>
            <small>Your sarees matter to us</small>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span></span> WHAT WE DO
              </div>
              <h2>
                Care that keeps
                <br />
                <em>tradition shining.</em>
              </h2>
            </div>

            <p>
              Each saree is special. Our services are designed to help
              maintain its beauty, finish and elegance.
            </p>
          </div>

        <div className="service-grid">
  {services.map(({ video, title, text }) => (
    <article className="service-card" >

      <div className="service-video-wrap">
        <video
          className="service-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={video} type="video/mp4" />
        </video>
      </div>

      

      <h3>{title}</h3>
      <p>{text}</p>

      {/* <a href="#contact">
        Enquire <ArrowUpRight size={15} />
      </a> */}

    </article>
  ))}
</div>
        </section>

        <section className="about" id="about">
          <div className="about-image">
            <img
              src={saree_1}
              alt="Traditional saree fabric detail"
            />
            <span className="about-tag">
              A TOUCH OF
              <br />
              TRADITION
            </span>
          </div>

          <div className="about-copy">
            <div className="eyebrow">
              <span></span> THE Lucky PROMISE
            </div>

            <h2>
              Because some things
              <br />
              are <em>too precious</em>
              <br />
              to be ordinary.
            </h2>

            <p>
              Your favourite saree carries memories, celebrations and
              moments worth keeping. At Lucky, we believe its care should
              be just as special. We bring a gentle, detail-focused
              approach to every service.
            </p>

            <a className="primary-btn" href="#contact">
              Connect with Lucky<ArrowUpRight size={17} />
            </a>
          </div>
        </section>


<section className="closing section">
  <div className="closing-layout">

    {/* LEFT SIDE VIDEO */}
    <div className="closing-video-wrap">
      <video autoPlay muted loop playsInline>
        <source src={introVideo} type="video/mp4" />
      </video>
    </div>

    {/* RIGHT SIDE CONTENT */}
    <div className="closing-inner">
      <div className="eyebrow light">
        <span></span> LAKKI SAREE IRONING & POLISHING
      </div>

      <p className="closing-greeting">
        Merry Christmas • Happy New Year • Happy Sankranti
      </p>

      <h2>
        Give Your Old Sarees
        <br />
        <em>A Beautiful New Life.</em>
      </h2>

      <p className="closing-text">
        Bringing back the beauty, freshness and elegance
        of your favourite sarees with expert care.
      </p>

      <a className="light-btn" href="#contact">
        Enquire Now <ArrowUpRight size={17} />
      </a>

      <div className="closing-flower">✿</div>
    </div>

  </div>
</section>


        <section className="contact section" id="contact">
          <div>
            <div className="eyebrow">
              <span></span> LET’S CONNECT
            </div>

            <h2>
              We’d love to
              <br />
              <em>hear from you.</em>
            </h2>

            <p>
              Have a saree that needs a little extra care? Get in touch
              with us to discuss the right service.
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-line">
              <span className="contact-icon">
                <Phone size={19} />
              </span>
              <div>
                <small>CALL / WHATSAPP</small>
                <b>7993925946</b>
              </div>
            </div>

            <div className="contact-line">
              <span className="contact-icon">
                <MapPin size={19} />
              </span>
              <div>
                <small>VISIT US</small>
                <b>Neredu palem bustand,near seethayamma hotel center,Avanigadda</b>
              </div>
            </div>

            <a
              className="primary-btn wide"
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
            >
              Contact on WhatsApp <ArrowUpRight size={17} />
            </a>

            <small className="edit-note">
              Update the contact details before publishing.
            </small>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
        
            <a href="/" className="brand-logo">
  <img src={logo} alt="Lucky Saree Care Logo" />
</a>
        </a>

        <span>Preserving the beauty of every saree.</span>
        <span>© {new Date().getFullYear()} Lucky Saree Care</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
