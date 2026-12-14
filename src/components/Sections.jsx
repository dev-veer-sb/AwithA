import Reveal from './Reveal.jsx';
import { VENUE, WHATSAPP } from '../data.js';
import { Heading, Photo } from './Common.jsx';
import { useEffect } from "react";

export function Hero() {
   useEffect(() => {
    const timer = setTimeout(() => {
      document.getElementById("invite-section")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 15000); // Wait 5 seconds after page entry

    return () => clearTimeout(timer);
  }, []);

  const scrollToInvite = () => {
    document.getElementById("invite-section")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <section className="hero">
      <Reveal className="shubha">An Auspicious Wedding</Reveal>

      <Reveal className="arch">
        <Photo id="main" alt="Amrut and Anusha" />
      </Reveal>

      <Reveal as="h1" className="names">
        <span>Amrut</span>
        <em>weds</em>
        <span>Anusha</span>
      </Reveal>

      <Reveal className="date">
        <span>Monday</span>
        <b>28<small>DEC 2026</small></b>
        <span>9:00 AM</span>
      </Reveal>

      <Reveal as="p">SBS Garden, Mundargi Road, Gadag</Reveal>
    </section>
  );
}



export function Invite() {
  return (
    <section className="invite" id="invite-section">
      <Reveal className="frame">
        <p>Smt. Veena &amp; Sri. Vivekanand Badigannavar cordially invite you to the wedding ceremony of their beloved son <strong>Amrut</strong> with <strong>Anusha</strong>.</p>
        <p>Your gracious presence and blessings will make the occasion even more special.</p>
      </Reveal>
      <Reveal className="families">
        <div className="fam"><small>Bride&apos;s family</small><strong>Motgi</strong>Solapur</div>
        <div className="fam"><small>Groom&apos;s family</small><strong>Badigannavar</strong>Gadag</div>
      </Reveal>
    </section>
  );
}

export function Venue() {
  const at = `${VENUE.lat},${VENUE.lng}`;
  return (
    <section className="invite">
      <Reveal>
        <Heading kicker="Where to find us" title="The Venue" />
        <div className="venue-name">SBS Garden</div>
        <p>Mundargi Road, Gadag</p>
        <p>Ceremony &amp; Reception · 12:00 PM</p>
      </Reveal>
      <Reveal className="map">
        <iframe title="Map to SBS Garden, Gadag" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          src={`https://maps.google.com/maps?q=${at}&z=16&output=embed`} />
      </Reveal>
      <Reveal as="a" className="btn" target="_blank" rel="noopener" href={`https://www.google.com/maps/dir/?api=1&destination=${at}`}>
        📍 Navigate with Google Maps
      </Reveal>
    </section>
  );
}

const wa = (m) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
const YES = wa("Namaskara! I joyfully accept the invitation to Amrut & Anusha's wedding on 28 December 2026. 💐\nName: \nNumber of guests: ");
const NO = wa("Namaskara! Thank you for inviting me to Amrut & Anusha's wedding. I regretfully cannot attend, but I send my warmest wishes and blessings. 🙏\nName: ");

export function Rsvp() {
  return (
    <section className="rsvp">
      <Reveal>
        <Heading kicker="Will you join us?" title="RSVP" />
        <p>Kindly reply by <strong>22 December 2026</strong></p>
      </Reveal>
      <Reveal>
        <a className="btn" href={YES} target="_blank" rel="noopener">💐 Joyfully accept</a>
        <a className="btn alt" href={NO} target="_blank" rel="noopener">Regretfully decline</a>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <Reveal><p className="thanks">Your presence is our celebration</p><p>Amrut &amp; Anusha</p></Reveal>
    </footer>
  );
}
