"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const nightExperiences = [
  {
    title: "Seoul Neon Pulse",
    description:
      "Cruise through Hongdae and Itaewon as music spills into alleys illuminated by neon. Street artists, late-night fashion pop-ups, and underground clubs pulse until dawn.",
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
    accent: "linear-gradient(135deg, rgba(244,114,182,0.15), rgba(56,189,248,0.15))"
  },
  {
    title: "Busan Harbor Glow",
    description:
      "Watch the Diamond Bridge ignite the coastline. Taste sizzling eomuk at Jagalchi Market before a midnight cable car ride over the bay.",
    image:
      "https://images.unsplash.com/photo-1606701089630-bdb136ac43b3?auto=format&fit=crop&w=1200&q=80",
    accent: "linear-gradient(135deg, rgba(129,140,248,0.15), rgba(45,212,191,0.15))"
  },
  {
    title: "Jeonju Moonlit Hanok",
    description:
      "Step into centuries-old hanok courtyards lit by soft lanterns. Sip makgeolli and hear pansori fade into the starry night.",
    image:
      "https://images.unsplash.com/photo-1614935151651-a8b945ba3840?auto=format&fit=crop&w=1200&q=80",
    accent: "linear-gradient(135deg, rgba(248,113,113,0.15), rgba(250,204,21,0.15))"
  }
];

const curatedRoutes = [
  {
    name: "Seoul Night Shift",
    duration: "7 hours • 7 spots",
    stops: ["Gwanghwamun", "Ikseon-dong", "Cheonggyecheon", "Dongdaemun DDP", "Hongdae"],
    description:
      "Blend palatial serenity with futurist architecture and indie nightlife. Designed for restless wanderers.",
    tag: "Signature"
  },
  {
    name: "Coastal Afterglow",
    duration: "5 hours • 5 spots",
    stops: ["Gamcheon Culture Village", "Jagalchi", "Songdo Skywalk", "Gwangalli Beach"],
    description:
      "Follow the tide of lights from hillside art enclaves to boardwalk jazz lounges.",
    tag: "Sea Breeze"
  },
  {
    name: "Heritage Twilight",
    duration: "4 hours • 4 spots",
    stops: ["Jeonju Hanok Village", "Nambu Market", "Omokdae Pavilion"],
    description:
      "Savor slow evenings where hanbok silhouettes move through lantern-lit alleys.",
    tag: "Cultural"
  }
];

const festivals = [
  {
    month: "May",
    title: "Yeongdeungpo Yeouido Spring Flower Festival",
    description: "Cherry blossom canopies shimmer under dynamic lighting along the Han River boardwalk.",
    link: "https://english.visitseoul.net/festivals"
  },
  {
    month: "July",
    title: "Boryeong Mud Festival — Night Splash",
    description: "Glow-in-the-dark mud baths meet beachside EDM raves through the night.",
    link: "https://english.visitkorea.or.kr"
  },
  {
    month: "October",
    title: "Busan Fireworks Festival",
    description: "Pyrotechnic symphonies across Gwangalli Beach mirrored on the water.",
    link: "https://visitbusan.net"
  }
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1519881397554-e2a3a64e49f0?auto=format&fit=crop&w=1200&q=80",
    alt: "Namsan Seoul Tower glowing at night"
  },
  {
    src: "https://images.unsplash.com/photo-1515560570411-00a0026e6085?auto=format&fit=crop&w=1200&q=80",
    alt: "Han River skyline at night"
  },
  {
    src: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?auto=format&fit=crop&w=1200&q=80",
    alt: "Jeju coastline under moonlight"
  },
  {
    src: "https://images.unsplash.com/photo-1505414933024-8d90aee274eb?auto=format&fit=crop&w=1200&q=80",
    alt: "Gyeongju Anapji pond illuminated"
  },
  {
    src: "https://images.unsplash.com/photo-1595081570051-2bea1de0a8c3?auto=format&fit=crop&w=1200&q=80",
    alt: "Busan beach nightlife"
  },
  {
    src: "https://images.unsplash.com/photo-1617450366263-3b5127361b3b?auto=format&fit=crop&w=1200&q=80",
    alt: "Itaewon street with neon lights"
  }
];

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero__overlay" />
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
        >
          <span className="hero__eyebrow">Night in Korea</span>
          <h1>
            Follow the neon currents, savor midnight bites, feel the heartbeat of Korea after dark.
          </h1>
          <p>
            Curated experiences, immersive visuals, and cultural stories for travelers chasing
            twilight magic across Seoul, Busan, and beyond.
          </p>
          <div className="hero__cta">
            <Link href="#routes" className="btn btn--primary">
              Plan your night
            </Link>
            <Link href="#gallery" className="btn btn--ghost">
              View gallery
            </Link>
          </div>
        </motion.div>
        <motion.div
          className="hero__orbit"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        />
      </section>

      <section className="section" id="experiences">
        <div className="section__header">
          <h2>Chromatic Experiences</h2>
          <p>
            Handpicked nights that layer Korea’s food, music, architecture, and storytelling into a
            single nocturnal journey.
          </p>
        </div>
        <div className="cards">
          {nightExperiences.map((experience, index) => (
            <motion.article
              key={experience.title}
              className="card"
              style={{ backgroundImage: experience.accent }}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.15, duration: 0.7 }}
            >
              <div className="card__media">
                <Image
                  src={experience.image}
                  alt={experience.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="card__image"
                />
              </div>
              <div className="card__body">
                <h3>{experience.title}</h3>
                <p>{experience.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section section--dark" id="routes">
        <div className="section__header">
          <h2>Curated Night Routes</h2>
          <p>
            Inspired itineraries designed to flow with transport schedules, golden hour transitions,
            and where locals actually gather.
          </p>
        </div>
        <div className="routes">
          {curatedRoutes.map((route, index) => (
            <motion.div
              key={route.name}
              className="route"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
            >
              <header>
                <span className="route__tag">{route.tag}</span>
                <h3>{route.name}</h3>
                <p className="route__duration">{route.duration}</p>
              </header>
              <p className="route__description">{route.description}</p>
              <ul>
                {route.stops.map((stop) => (
                  <li key={stop}>{stop}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section" id="festivals">
        <div className="section__header">
          <h2>Seasonal Night Festivals</h2>
          <p>
            Align your adventure with Korea&apos;s brightest nocturnal events. Lanterns, fireworks,
            music, and open-air markets animate the calendar.
          </p>
        </div>
        <div className="festival-grid">
          {festivals.map((festival) => (
            <motion.article
              key={festival.title}
              className="festival"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <span className="festival__month">{festival.month}</span>
              <h3>{festival.title}</h3>
              <p>{festival.description}</p>
              <Link href={festival.link} target="_blank" className="festival__link">
                Discover more ↗
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section section--dark" id="gallery">
        <div className="section__header">
          <h2>Glow Gallery</h2>
          <p>Navigate a mosaic of Korean nights — each frame a portal into a different rhythm.</p>
        </div>
        <div className="gallery">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.src}
              className="gallery__item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="gallery__image"
              />
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="footer__content">
          <h2>Stay out late.</h2>
          <p>
            Receive listenable itineraries, cultural decoders, and pop-up announcements tuned to
            Korea&apos;s night scenes.
          </p>
          <form className="footer__form">
            <label className="sr-only" htmlFor="email">
              Email
            </label>
            <input id="email" type="email" placeholder="Enter your email" required />
            <button type="submit">Join nightwire</button>
          </form>
        </div>
        <div className="footer__meta">
          <span>© {new Date().getFullYear()} Night in Korea</span>
          <nav>
            <Link href="#experiences">Experiences</Link>
            <Link href="#routes">Routes</Link>
            <Link href="#festivals">Festivals</Link>
            <Link href="#gallery">Gallery</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
