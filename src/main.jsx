import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./../styles.css";

import androidIcon from "../Assets/andorid app.svg";
import dashboardImage from "../Assets/Browser window mockup.png";
import computerIcon from "../Assets/Computer.svg";
import guestIcon from "../Assets/guests.png";
import kotIcon from "../Assets/Icon2.png";
import logo from "../Assets/image 1.png";
import inventoryIcon from "../Assets/inventory and recipes.svg";
import outletsIcon from "../Assets/multi oulet.svg";
import qrIcon from "../Assets/Qr Code.svg";
import phoneImage from "../Assets/Rectangle 4.png";
import reportsIcon from "../Assets/reports and gst.svg";
import restaurantIcon from "../Assets/save-energy_2786610 1.png";
import staffIcon from "../Assets/staff and roles.svg";
import tablesIcon from "../Assets/Table.png";
import billingIcon from "../Assets/Vector 1.png";
import webIcon from "../Assets/web.svg";

const topics = [
  "Dine-in",
  "Takeaway",
  "Delivery",
  "QR ordering",
  "Cash · Card · UPI",
  "GST invoices",
];

const features = [
  {
    title: "POS billing",
    icon: billingIcon,
    description:
      "Dine-in, takeaway and delivery orders. Search by name, SKU or barcode, add variants and add-ons, and take cash, card, UPI or split payments.",
  },
  {
    title: "KOT & kitchen display",
    icon: kotIcon,
    description:
      "Send tickets to the right station and move them from new to preparing, ready and served, so nothing gets lost between the counter and the pass.",
  },
  {
    title: "Tables & reservations",
    icon: tablesIcon,
    description:
      "See occupancy by area, move active checks, record bookings and run a waitlist with tokens and waiter requests.",
  },
  {
    title: "Inventory & recipes",
    icon: inventoryIcon,
    description:
      "Link ingredients to recipes, watch reorder levels, raise purchase orders, receive deliveries and log wastage and stock counts.",
  },
  {
    title: "Staff & roles",
    icon: staffIcon,
    description:
      "Give counter, kitchen, floor and delivery staff their own accounts with only the permissions their job needs.",
  },
  {
    title: "Reports & GST",
    icon: reportsIcon,
    description:
      "Sales, payments, tax and stock reports by date range, with tax rules on every invoice and CSV export.",
  },
  {
    title: "Multi-outlet",
    icon: outletsIcon,
    description:
      "Run several outlets from one login, each with its own menu, tables, staff and numbers, and switch between them in a tap.",
  },
  {
    title: "QR & online ordering",
    icon: qrIcon,
    description:
      "Share your menu or a table-specific QR link so guests can order directly, with your dining options and ordering hours.",
  },
  {
    title: "Guests & CRM",
    icon: guestIcon,
    description:
      "Keep guest profiles, addresses and visit history at the counter, with wallet balances for regulars.",
  },
];

const platforms = [
  {
    title: "Web",
    icon: webIcon,
    description:
      "Open pos.finetray.com in any modern browser on a laptop, desktop or tablet. Nothing to install.",
  },
  {
    title: "Android app",
    icon: androidIcon,
    description:
      "For captains taking orders at the table and owners checking sales on the go.",
    hasDownload: true,
  },
  {
    title: "Windows POS",
    icon: computerIcon,
    description:
      "A desktop app for the billing counter, built for fast, everyday checkout.",
    hasDownload: true,
  },
];

const steps = [
  {
    title: "Web",
    description:
      "Sign up at pos.finetray.com and add your restaurant, tax rules and payment methods.",
  },
  {
    title: "Add your menu",
    description:
      "Enter dishes, prices and add-ons, or import your existing list from a CSV file.",
  },
  {
    title: "Set up tables & staff",
    description:
      "Lay out your floor, add kitchen stations and invite your team with the right roles.",
  },
  {
    title: "Start billing",
    description:
      "Take orders, send KOTs to the kitchen, collect payment and watch the reports fill in.",
  },
];

const questions = [
  {
    question: "What is FineTray?",
    answer:
      "FineTray is an all-in-one restaurant platform for billing, orders, inventory, team management, and business reports.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes. You can try FineTray free for 14 days, with no credit card required to get started.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Plans are designed to suit your restaurant. Get in touch with the FineTray team for details tailored to your needs.",
  },
  {
    question: "Can I manage more than one outlet?",
    answer:
      "Yes. FineTray's multi-outlet tools help you manage multiple locations from one account.",
  },
  {
    question: "Which payments and taxes does it handle?",
    answer:
      "FineTray supports restaurant billing workflows and GST-ready invoices and reports.",
  },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="FineTray home">
          <img src={logo} alt="FineTray" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div
          className={menuOpen ? "nav-menu is-open" : "nav-menu"}
          id="main-menu"
        >
          <div className="nav-links">
            <a href="#features" onClick={closeMenu}>Feature</a>
            <a href="#features" onClick={closeMenu}>POS &amp; KOT</a>
            <a href="#platforms" onClick={closeMenu}>Apps</a>
            <a href="#trial" onClick={closeMenu}>Pricing</a>
            <a href="#faq" onClick={closeMenu}>About</a>
          </div>
          <div className="nav-actions">
            <a className="button button-small" href="#trial" onClick={closeMenu}>Log In</a>
            <a className="button button-small" href="#trial" onClick={closeMenu}>Sign In</a>
          </div>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-cream" id="home">
      <div className="hero-copy">
        <span className="hero-badge">
          <img src={restaurantIcon} alt="" />
          Restaurant POS · KOT · CRM
        </span>
        <h1>
          Run Your Restaurant
          <br />
          Smarter, <span>All From<br />One Place</span>
        </h1>
        <p>
          Manage billing, orders, inventory, and daily operations effortlessly
          with FineTray.
        </p>
        <div className="hero-actions">
          <a className="button" href="#trial">Start free trial <span aria-hidden="true">→</span></a>
          <a className="button" href="#trial">Start free trial <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div
        className="hero-visual"
        aria-label="FineTray restaurant dashboard on desktop and mobile"
      >
        <img
          className="dashboard-image"
          src={dashboardImage}
          alt="Restaurant dashboard with sales and order overview"
        />
        <img
          className="phone-preview"
          src={phoneImage}
          alt="FineTray point of sale app on a phone"
        />
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features section-cream" id="features">
      <div className="section-heading">
        <span className="eyebrow">Features</span>
        <h2>Everything the counter, kitchen and office need</h2>
        <p>
          One menu, one set of numbers, shared live between the front of house,
          the kitchen and the owner.
        </p>
      </div>
      <div className="feature-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <div className="feature-heading">
              <img src={feature.icon} alt="" aria-hidden="true" />
              <h3>{feature.title}</h3>
            </div>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
      <a className="button features-button" href="#platforms">
        See all features <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}

function Platforms() {
  return (
    <section className="platforms" id="platforms">
      <div className="section-heading section-heading-dark">
        <span className="eyebrow">Platforms</span>
        <h2>Works on the devices you already have</h2>
        <p>The same account and data on every screen in the restaurant.</p>
      </div>
      <div className="platform-grid">
        {platforms.map((platform) => (
          <article className="platform-card" key={platform.title}>
            <div className="platform-card-heading">
              <img src={platform.icon} alt="" aria-hidden="true" />
              <h3>{platform.title}</h3>
            </div>
            <p>{platform.description}</p>
            {platform.hasDownload && (
              <a href="#trial">Download <span aria-hidden="true">→</span></a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="how-it-works section-cream" id="steps">
      <div className="section-heading">
        <span className="eyebrow">How it works</span>
        <h2>Live in an afternoon</h2>
      </div>
      <div className="steps-grid">
        {steps.map((step, index) => (
          <article className="step-card" key={step.title}>
            <div className="step-heading">
              <span className="step-number">{index + 1}</span>
              <h3>{step.title}</h3>
            </div>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function TrialBanner() {
  return (
    <section className="trial-banner" id="trial">
      <div className="trial-copy">
        <h2>Try FineTray free for 14 days</h2>
        <p>
          Set up your outlet and take your first order today. For plans and
          pricing, talk to our sales team.
        </p>
      </div>
      <div className="trial-actions">
        <a className="button button-dark" href="#trial">
          Start free trial <span aria-hidden="true">→</span>
        </a>
        <a className="button button-light" href="#faq">Request a demo</a>
      </div>
    </section>
  );
}

function FAQ() {
  const [openQuestion, setOpenQuestion] = useState(null);

  return (
    <section className="faq section-cream" id="faq">
      <div className="section-heading">
        <h2>Questions, answered</h2>
      </div>
      <div className="faq-list">
        {questions.map(({ question, answer }, index) => {
          const isOpen = openQuestion === index;
          const answerId = `faq-answer-${index}`;

          return (
            <article className="faq-item" key={question}>
              <button
                className="faq-question"
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenQuestion(isOpen ? null : index)}
              >
                {question}
              </button>
              <p className="faq-answer" id={answerId} hidden={!isOpen}>
                {answer}
              </p>
            </article>
          );
        })}
      </div>
      <a className="faq-link" href="#trial">
        All Questions <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-about">
          <a className="footer-brand" href="#home">
            <img src={logo} alt="FineTray" />
          </a>
          <p>Restaurant POS, KOT &amp; CRM for every table, ticket and outlet.</p>
          <p className="footer-credit">
            A product of <a href="#home">LazyBach</a>.
          </p>
        </div>
        <div className="footer-column">
          <h2>PRODUCT</h2>
          <a href="#features">Features</a>
          <a href="#features">POS &amp; KOT</a>
          <a href="#platforms">Mobile &amp; Windows apps</a>
          <a href="#trial">Pricing</a>
        </div>
        <div className="footer-column">
          <h2>GET STARTED</h2>
          <a href="#trial">Start free trial</a>
          <a href="#trial">Login</a>
          <a href="#faq">Request a demo</a>
          <a href="#faq">FAQs</a>
        </div>
        <div className="footer-column">
          <h2>COMPANY</h2>
          <a href="#home">About</a>
          <a href="mailto:support@lazybach.com">support@lazybach.com</a>
          <a href="mailto:sales@lazybach.com">sales@lazybach.com</a>
          <a href="#faq">Privacy</a>
          <a href="#faq">Terms and Policy</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="topic-bar" aria-label="FineTray benefits">
          {topics.map((topic) => <a href="#features" key={topic}>{topic}</a>)}
        </div>
        <Features />
        <Platforms />
        <HowItWorks />
        <TrialBanner />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
