import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Phone,
  Image as ImageIcon,
  CornerRightDown,
  Camera,
  Hand,
  Bot,
  Presentation,
  MessageCircle,
  Dna,
  Handshake,
} from "lucide-react";

// HOW TO ADD YOUR OWN PHOTOS:
// 1. Put your images in the public folder, for example: /public/images/photo-1.jpg
// 2. Replace the empty image strings below with your file paths.
// 3. For event photos, replace eventPhotos src values.
// 4. For interest-phone photos, replace the image value in each interests object.
// 5. For event hover photos, replace the image value in each events object.
// 6. For course images, replace the image value in each course object.
// Example: image: "/images/my-photo.jpg"

const eventPhotos = [
  { src: "", alt: "Photo 1" },
  { src: "", alt: "Photo 2" },
  { src: "", alt: "Photo 3" },
];

const experience = [
  {
    role: "Junior Marketing Project Manager",
    company: "Wirtualna Polska Media S.A.",
    time: "październik 2025 – obecnie",
    logo: "WP",
    points: [
      "Planowanie, realizacja i optymalizacja kampanii reklamowych na LinkedIn, obejmujących generowanie leadów, promocję postów oraz monitorowanie efektywności działań.",
      "Przygotowywanie materiałów sprzedażowych i marketingowych we współpracy z zespołem graficznym, w tym prezentacji, one pagerów, grafik, newsletterów oraz raportów.",
      "Opracowywanie komunikacji skierowanej do partnerów biznesowych, reklamodawców oraz klientów korporacyjnych.",
      "Organizacja cyklicznych szkoleń oraz onboardingów sprzedażowych dla nowych pracowników.",
      "Prowadzenie i koordynacja statusów sprzedażowych, gromadzenie, aktualizowanie i udostępnianie ofert dla zespołu handlowego w Jira.",
    ],
  },
  {
    role: "Stażysta w Departamencie Serwisów Rozrywkowych",
    company: "Wirtualna Polska Media S.A.",
    time: "czerwiec – wrzesień 2025",
    logo: "WP",
    points: [
      "Wsparcie działań sprzedażowych, marketingowych i wydawniczych związanych z rozwojem serwisów rozrywkowych.",
      "Prowadzenie researchu klientów, trendów oraz rozwiązań rynkowych pod kątem nowych inicjatyw sprzedażowych i wydawniczych.",
      "Współpraca z redakcją w zakresie identyfikowania nowych rozwiązań, narzędzi oraz możliwości rozwoju treści wydawniczych.",
      "Wsparcie w koordynacji partnerstw, patronatów oraz projektów sprzedażowych.",
      "Wyszukiwanie i selekcja microinfluencerów do potencjalnych współprac marketingowych.",
    ],
  },
  {
    role: "Stażystka w Dziale Mediów i Komunikacji",
    company: "CFA Society Poland",
    time: "lipiec – wrzesień 2024",
    logo: "CFA",
    points: [
      "Tworzenie grafik i animacji na potrzeby działań marketingowych.",
      "Prowadzenie researchu kół naukowych i organizacji studenckich w celu promocji konkursu Research Challenge.",
      "Zarządzanie kanałami social media firmy na Instagramie, Facebooku oraz LinkedInie.",
      "Przeprowadzanie wywiadów na potrzeby kampanii marketingowych, obejmujące przygotowanie pytań, kontakt z rozmówcami, koordynację nagrań oraz edycję materiałów wideo.",
    ],
  },
  {
    role: "Asystentka do spraw Marketingu i Sprzedaży",
    company: "GDBD Kancelaria Radców Prawnych",
    time: "lipiec – wrzesień 2024",
    logo: "GDBD",
    points: [
      "Wsparcie we wdrażaniu strategii marketingowych dla kursów prawniczych.",
      "Dbanie o spójność i zgodność treści publikowanych na stronie internetowej oraz w mediach społecznościowych, w tym artykułów i materiałów wideo.",
      "Pisanie i redagowanie artykułów oraz newsletterów w celach promocji projektów.",
    ],
  },
  {
    role: "Stażystka w Dziale Medialnym",
    company: "Kino Świat Sp. z o.o.",
    time: "lipiec – sierpień 2023",
    logo: "KS",
    points: [
      "Ewaluacja scenariuszy nadchodzących produkcji filmowych, w tym przygotowywanie streszczeń fabuły oraz korekta tekstów.",
      "Zbieranie i opracowywanie informacji dotyczących planowanych premier oraz nadchodzących produkcji filmowych.",
      "Wsparcie organizacyjne przy premierach filmowych, w tym przygotowywanie materiałów i pakietów dla uczestników wydarzeń.",
    ],
  },
];

const education = [
  {
    school: "Vrije Universiteit Amsterdam",
    time: "2024–2025",
    degree: ["Master’s in Media Studies"],
    thesis: [
      "Temat pracy magisterskiej:",
      "There is a New Trend…and Why Do You Care?",
      "A Study of Microtrends on Social Media Through the Lens of Femininity",
    ],
  },
  {
    school: "Universiteit van Amsterdam",
    time: "2020–2023",
    degree: ["Bachelor’s in Media and Information", "+", "fakultet z komunikacji"],
    thesis: [
      "Temat pracy licencjackiej:",
      "The Manifestation of the Avatar as a Concept in Digital Spaces and Its Identification with the Creator",
    ],
  },
];

const skills = [
  "Praktyczne wykorzystanie narzędzi AI w pracy oraz tworzenie skutecznych promptów.",
  "Projektowanie angażujących prezentacji w Canva i PowerPoint, dopasowanych do celu, odbiorcy oraz charakteru komunikacji.",
  "Wystąpienia publiczne i prezentowanie projektów, jasne przekazywanie informacji oraz prowadzenie komunikacji z różnymi grupami odbiorców.",
  "Wysoka elastyczność i szybka adaptacja do nowych zadań, narzędzi, zespołów oraz zmieniających się warunków pracy.",
  "Łatwość w budowaniu relacji interpersonalnych, nawiązywaniu kontaktów oraz współpracy z osobami o różnych profilach zawodowych.",
  "Umiejętność swobodnej komunikacji i prezentowania w języku angielskim.",
];

const interests = [
  { title: "Marketing B2B", image: "https://imgur.com/gallery/marketing-b2b-36gexHz" },
  { title: "Social media i kampanie LinkedIn", image: "" },
  { title: "Komunikacja wizualna", image: "" },
  { title: "Wydarzenia branżowe", image: "https://imgur.com/a/fSZ13DE" },
  { title: "Trendy Online", image: "" },
];

const events = [
  { title: "WP Road Show", image: "" },
  { title: "WP Road Show Czechy", image: "" },
  { title: "Gala Money.pl", image: "" },
  { title: "Gala i Plebiscyt Herosi", image: "" },
  { title: "Vibez", image: "" },
  { title: "Włącz Wideo", image: "" },
  { title: "WP abczdrowie", image: "" },
];

const eventResponsibilities = [
  "Przygotowywanie prezentacji, animacji oraz agend wykorzystywanych na ekranach podczas wydarzeń.",
  "Prowadzenie researchu przestrzeni reklamowych na najpopularniejszych portalach na rynkach zagranicznych.",
  "Promocja wydarzeń na LinkedIn poprzez targetowane kampanie reklamowe oraz publikację postów.",
  "Koordynacja przygotowania i dystrybucji grafik informujących o udziale prelegentów, przeznaczonych do publikacji na ich profilach w mediach społecznościowych.",
  "Wsparcie organizacyjne podczas wydarzeń, w tym crowd management oraz rejestracja gości.",
];

const courses = [
  { title: "Google Analytics Certification", image: "" },
  { title: "Google AI Essentials", image: "" },
  { title: "Linkedin Marketing i Personal Branding", subtitle: "Altkom Akademia", image: "" },
  { title: "Marketing w Social Media", subtitle: "Startup Academy", image: "" },
  { title: "Pinterest Academy", image: "" },
  { title: "Kurs Wystąpień Publicznych", subtitle: "Uniwersytet Warszawski", image: "" },
];

function validatePortfolioData() {
  console.assert(experience.length === 5, "Expected 5 experience items");
  console.assert(education.length === 2, "Expected 2 education items");
  console.assert(skills.length === 6, "Expected 6 skills");
}

validatePortfolioData();

function NavPill({ children, href }) {
  return (
    <a
      href={href}
      className="rounded-full border border-[#3D0B37]/20 bg-[#F3F9D2]/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3D0B37] transition hover:bg-[#CBEAA6]"
    >
      {children}
    </a>
  );
}

function SectionTitle({ eyebrow, title, children }) {
  return (
    <div className="relative mb-8 text-center">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#63264A]">
        {eyebrow}
      </p>
      <h2 className="title-serif text-4xl leading-tight text-[#3D0B37] md:text-5xl">
        {title}
      </h2>
      {children}
    </div>
  );
}

function ImagePlaceholder({ label = "miejsce na zdjęcie" }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center text-[#63264A]">
      <ImageIcon size={34} />
      <span className="font-montserrat text-xs font-semibold">{label}</span>
    </div>
  );
}

function CourseImage({ src, title }) {
  if (src) {
    return <img src={src} alt={title} className="h-full w-full object-cover" />;
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#CBEAA6] text-[#3D0B37]">
      <ImageIcon size={24} />
    </div>
  );
}

function InterestsPhones() {
  return (
    <div className="mt-10">
      <h3 className="title-serif mb-10 text-center text-4xl text-[#3D0B37] md:text-5xl">
        Obszary Zainteresowań
      </h3>

      <div className="flex flex-nowrap justify-start gap-10 overflow-x-auto pb-4 xl:justify-center">
        {interests.map((item) => (
          <div key={item.title} className="flex shrink-0 flex-col items-center gap-4">
            <div className="relative h-[260px] w-[150px] rounded-[2.6rem] border-[4px] border-[#3D0B37] bg-[#F3F9D2] p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="absolute left-1/2 top-3 h-2 w-14 -translate-x-1/2 rounded-full bg-[#63264A]/25" />
              <div className="mt-7 flex h-[198px] items-center justify-center overflow-hidden rounded-[1.8rem] bg-[#CBEAA6] text-center text-[#3D0B37]">
                {item.image ? (
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                ) : (
                  <ImagePlaceholder />
                )}
              </div>
              <div className="absolute bottom-3 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#63264A]/20" />
            </div>
            <p className="font-montserrat max-w-[180px] text-center text-base font-bold leading-5 text-[#3D0B37]">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AmsterdamEducationCard({ item, index }) {
  const isGreenBuilding = index === 0;
  const clipPath = isGreenBuilding
    ? "polygon(50% 0%, 78% 18%, 98% 18%, 98% 100%, 2% 100%, 2% 18%, 22% 18%)"
    : "polygon(4% 24%, 14% 24%, 14% 16%, 24% 16%, 24% 8%, 34% 8%, 34% 0%, 66% 0%, 66% 8%, 76% 8%, 76% 16%, 86% 16%, 86% 24%, 96% 24%, 96% 100%, 4% 100%)";

  return (
    <motion.article
      key={item.school}
      whileHover={{ scale: 1.04 }}
      transition={{ type: "spring", stiffness: 240, damping: 16 }}
      className="w-full max-w-[560px]"
    >
      <div
        className={`relative overflow-hidden border-x-4 border-b-4 border-t-0 border-[#3D0B37] px-10 pb-8 pt-24 text-center shadow-sm ${
          isGreenBuilding ? "bg-[#AFCE99]" : "bg-[#F3F9D2]"
        }`}
        style={{ clipPath, minHeight: "560px" }}
      >
        {isGreenBuilding ? (
          <div className="pointer-events-none absolute left-1/2 top-12 h-8 w-12 -translate-x-1/2 rounded-sm bg-[#3D0B37] opacity-14" />
        ) : (
          <div className="pointer-events-none absolute left-1/2 top-16 h-12 w-12 -translate-x-1/2 rounded-full border-4 border-[#3D0B37] opacity-16" />
        )}

        <div className="relative z-10 mt-16">
          <h3 className="title-serif text-3xl leading-tight text-[#3D0B37]">{item.school}</h3>
          <p className="font-montserrat mt-4 inline-flex rounded-full bg-white/70 px-4 py-2 text-sm font-semibold uppercase tracking-[0.14em]">
            {item.time}
          </p>
          <div className="font-montserrat mt-5 text-xl font-bold leading-8 md:text-2xl">
            {item.degree.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="font-montserrat mt-5 rounded-2xl bg-white/55 px-4 py-4 text-center leading-6 shadow-sm">
            {item.thesis.map((line, lineIndex) => (
              <p
                key={line}
                className={
                  lineIndex === 0
                    ? "text-sm font-semibold md:text-base"
                    : "text-sm font-normal md:text-base"
                }
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ExperienceAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="relative mx-auto max-w-5xl space-y-4">
      {experience.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <motion.article
            key={item.role}
            layout
            className="overflow-hidden rounded-[1.65rem] border border-[#3D0B37]/15 bg-[#F3F9D2] shadow-[0_14px_45px_rgba(61,11,55,0.10)]"
          >
            <button
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="grid w-full gap-4 p-5 text-left transition hover:bg-white/45 md:grid-cols-[72px_1fr_auto] md:items-center md:p-6"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3D0B37] text-lg font-semibold text-[#F3F9D2] shadow-sm">
                {item.logo}
              </div>
              <div>
                <h3 className="title-serif text-2xl leading-tight text-[#3D0B37] md:text-3xl">
                  {item.role}
                </h3>
                <p className="font-montserrat mt-1 text-lg font-semibold text-[#63264A]">
                  {item.company}
                </p>
              </div>
              <div className="font-montserrat inline-flex w-fit rounded-full bg-[#AFCE99] px-4 py-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#3D0B37]">
                {item.time}
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                >
                  <ul className="font-montserrat grid gap-3 px-5 pb-6 text-base leading-7 md:px-6 md:text-lg">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="rounded-2xl border border-[#3D0B37]/10 bg-white/60 p-4 font-bold"
                      >
                        <span className="mr-2 text-[#63264A]">✦</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        );
      })}
    </div>
  );
}

function EventPhotoModal({ event }) {
  if (!event) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 12 }}
        className="relative w-full max-w-3xl overflow-hidden rounded-[2rem] border border-[#3D0B37]/20 bg-[#F3F9D2] p-4 shadow-2xl"
      >
        <div className="flex min-h-[420px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#CBEAA6]">
          {event.image ? (
            <img src={event.image} alt={event.title} className="h-full max-h-[70vh] w-full object-cover" />
          ) : (
            <div className="font-montserrat text-center text-[#3D0B37]">
              <ImageIcon size={72} className="mx-auto mb-4" />
              <p className="title-serif text-3xl">{event.title}</p>
              <p className="mt-3 text-base font-semibold">Miejsce na zdjęcie wydarzenia</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function PortfolioLandingPage() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <main className="min-h-screen bg-[#F3F9D2] text-[#3D0B37]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-[#63264A]/35 bg-[#F3F9D2] shadow-[0_25px_80px_rgba(61,11,55,0.16)]">
          <div className="font-montserrat flex items-center justify-between border-b border-[#3D0B37]/15 bg-[#CBEAA6] px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em]">
            <span>Portfolio Board</span>
            <span>Est. 2026</span>
          </div>

          <header className="sticky top-0 z-20 mx-4 mt-4 rounded-2xl border border-[#3D0B37]/20 bg-[#F3F9D2]/90 px-4 py-3 backdrop-blur md:mx-8">
            <nav className="flex flex-wrap items-center justify-between gap-4">
              <a href="#top" className="title-serif text-4xl tracking-tight text-[#3D0B37]">
                Zuzanna Suflida
              </a>
              <div className="hidden items-center gap-2 md:flex">
                <NavPill href="#about-me">O mnie</NavPill>
                <NavPill href="#experience">Doświadczenie</NavPill>
                <NavPill href="#konferencje-i-gale">Konferencje i Gale</NavPill>
                <NavPill href="#kursy">Kursy</NavPill>
                <NavPill href="#edukacja">Edukacja</NavPill>
                <NavPill href="#skills">Umiejętności</NavPill>
              </div>
              <div className="hidden md:block" />
            </nav>
          </header>

          <section
            id="top"
            className="relative overflow-hidden bg-[linear-gradient(rgba(61,11,55,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(61,11,55,0.08)_1px,transparent_1px)] bg-[size:24px_24px] px-6 py-20 md:px-12 md:py-28"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mx-auto max-w-5xl text-center"
            >
              <h1 className="title-serif text-5xl leading-[0.95] tracking-tight text-[#3D0B37] md:text-7xl lg:text-8xl">
                Poznaj mnie lepiej!
              </h1>
              <div className="font-montserrat mt-6 flex items-center justify-center gap-3 text-[#63264A]">
                <p className="text-2xl font-semibold md:text-3xl">Zapoznaj się z moim interaktywnym CV</p>
                <Camera size={38} className="-rotate-12" />
              </div>
              <div className="font-montserrat mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="#about-me"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3D0B37] px-6 py-3 text-sm font-semibold text-[#F3F9D2] transition hover:bg-[#63264A]"
                >
                  Zobacz moje portfolio <ArrowRight size={16} />
                </a>
                <a
                  href="#kontakt"
                  className="inline-flex items-center gap-2 rounded-full border border-[#3D0B37]/20 bg-[#CBEAA6] px-6 py-3 text-sm font-semibold transition hover:bg-[#AFCE99]"
                >
                  Kontakt
                </a>
              </div>
            </motion.div>
          </section>

          <div className="font-montserrat overflow-hidden border-y border-[#3D0B37]/15 bg-[#AFCE99] py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#3D0B37]">
            <div className="flex w-max animate-[marquee_18s_linear_infinite] whitespace-nowrap">
              <span className="px-4">
                Portfolio · Marketing · Media · Social Media · Wydarzenia · Kampanie · Portfolio · Marketing · Media · Social Media · Wydarzenia · Kampanie ·
              </span>
              <span className="px-4" aria-hidden="true">
                Portfolio · Marketing · Media · Social Media · Wydarzenia · Kampanie · Portfolio · Marketing · Media · Social Media · Wydarzenia · Kampanie ·
              </span>
            </div>
          </div>

          <section id="about-me" className="px-6 py-16 md:px-12">
            <SectionTitle eyebrow="01 / about" title="O mnie" />

            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="flex flex-col gap-6">
                <div className="rounded-[2rem] border border-[#3D0B37]/15 bg-[#CBEAA6] p-8 md:p-10">
                  <p className="font-montserrat text-xl font-bold leading-8 md:text-2xl">
                    Mam hands-on doświadczenie w marketingu B2B, komunikacji i mediach, obejmujące tworzenie kreatywnych kampanii promujących nowe produkty, technologie oraz eventy branżowe.
                  </p>
                  <p className="font-montserrat mt-6 text-base font-normal leading-7 md:text-lg">
                    Pracowałam przy projektach wiążących działania digitalowe, materiały sprzedażowe, komunikację do partnerów biznesowych oraz promocję wydarzeń.
                  </p>
                  <p className="font-montserrat mt-4 text-base font-normal leading-7 md:text-lg">
                    Łączę strategiczne myślenie, wyczucie estetyki i praktyczne podejście do realizacji projektów. Edukacja w międzynarodowym środowisku w Amsterdamie rozwinęła moje spojrzenie na sposoby komunikacji, różnorodność odbiorców oraz pracę w wielokulturowych zespołach.
                  </p>
                </div>
              </div>

              <div className="relative min-h-[480px] p-4">
                <div className="absolute inset-0 rounded-[48%_52%_50%_50%/54%_46%_54%_46%] border-[5px] border-[#3D0B37] bg-transparent" />
                <div className="absolute inset-[18px] rounded-[50%] border-[3px] border-[#63264A] bg-[#F3F9D2]/40" />
                <div className="relative flex h-full min-h-[440px] items-center justify-center rounded-full border-2 border-dashed border-[#63264A]/35 bg-white/20">
                  <div className="font-montserrat text-center text-[#63264A]">
                    <ImageIcon size={56} className="mx-auto mb-4" />
                    <p className="text-lg font-semibold">Miejsce na zdjęcie</p>
                    <p className="mt-2 text-sm opacity-80">Wstaw tutaj własne zdjęcie</p>
                  </div>
                </div>
              </div>
            </div>

            <InterestsPhones />
          </section>

          <section id="experience" className="relative bg-[#CBEAA6] px-6 py-16 md:px-12">
            <SectionTitle eyebrow="02 / timeline" title="Doświadczenie">
              <div className="mx-auto mt-6 flex max-w-[320px] items-center justify-end gap-4 text-[#63264A] md:absolute md:right-6 md:top-8 md:mt-0">
                <span className="font-montserrat text-right text-base font-black uppercase leading-5 tracking-[0.05em] md:text-lg">
                  Kliknij, aby rozwinąć
                </span>
                <motion.div
                  animate={{ x: [0, 5, 0, -3, 0], y: [0, 4, 0, -2, 0], rotate: [0, 5, 0, -3, 0] }}
                  transition={{ duration: 0.75, repeat: Infinity, repeatDelay: 2.25 }}
                >
                  <CornerRightDown size={58} strokeWidth={2.6} className="translate-y-5 rotate-[42deg]" />
                </motion.div>
              </div>
            </SectionTitle>
            <ExperienceAccordion />
          </section>

          <section id="konferencje-i-gale" className="bg-[#F3F9D2] px-6 py-16 md:px-12">
            <SectionTitle eyebrow="03 / industry" title="Konferencje i Gale" />
            <div className="grid gap-5 md:grid-cols-3">
              {eventPhotos.map((photo) => (
                <div key={photo.alt} className="group overflow-hidden rounded-[1.75rem] border border-[#3D0B37]/15 bg-[#F3F9D2] shadow-sm">
                  {photo.src ? (
                    <img src={photo.src} alt={photo.alt} className="h-64 w-full object-cover transition duration-300 group-hover:scale-110" />
                  ) : (
                    <div className="flex h-64 w-full items-center justify-center bg-[#CBEAA6] text-[#63264A] transition duration-300 group-hover:scale-105">
                      <div className="font-montserrat text-center">
                        <ImageIcon size={42} className="mx-auto mb-3" />
                        <p className="font-semibold">{photo.alt}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="font-montserrat my-8 flex flex-wrap items-center justify-start gap-4 text-[#63264A]">
              <motion.div
                animate={{ x: [0, 8, 0, -4, 0] }}
                transition={{ duration: 0.75, repeat: Infinity, repeatDelay: 2.25 }}
              >
                <CornerRightDown size={54} strokeWidth={2.6} />
              </motion.div>
              <p className="max-w-md rounded-full bg-[#F3F9D2] px-7 py-4 text-xl font-black uppercase tracking-[0.06em] shadow-md ring-2 ring-[#63264A]/25">
                Najedź na wydarzenie, aby zobaczyć zdjęcie
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="rounded-[2rem] border border-[#3D0B37]/15 bg-[#AFCE99] p-7">
                <h3 className="title-serif mb-6 text-3xl leading-tight text-[#3D0B37]">
                  Wydarzenia Branżowe, w których brałam udział
                </h3>
                <div className="grid gap-3">
                  {events.map((event) => (
                    <button
                      key={event.title}
                      onMouseEnter={() => setSelectedEvent(event)}
                      onMouseLeave={() => setSelectedEvent(null)}
                      className="font-montserrat rounded-2xl border border-[#3D0B37]/10 bg-[#F3F9D2] px-5 py-4 text-left text-xl font-semibold transition hover:-translate-y-1 hover:bg-white hover:shadow-md"
                    >
                      {event.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-[#3D0B37]/15 bg-[#CBEAA6] p-7 shadow-sm">
                <h3 className="title-serif mb-6 text-3xl leading-tight text-[#3D0B37]">Obowiązki</h3>
                <ul className="font-montserrat grid gap-4">
                  {eventResponsibilities.map((item) => (
                    <li key={item} className="rounded-2xl border border-[#3D0B37]/10 bg-white/60 p-4 font-normal leading-7">
                      <span className="mr-2 text-[#63264A]">✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section id="kursy" className="px-6 py-16 md:px-12">
            <SectionTitle eyebrow="04 / certificates" title="Kursy" />
            <div className="rounded-[2rem] border border-[#3D0B37]/15 bg-[#63264A] p-6 text-[#F3F9D2] md:p-8">
              <div className="grid gap-4 md:grid-cols-2">
                {courses.map((course, index) => (
                  <motion.article
                    key={course.title}
                    whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? -0.4 : 0.4 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="group flex items-center gap-5 rounded-[1.5rem] border border-[#F3F9D2]/20 bg-[#3D0B37]/45 p-4 shadow-sm"
                  >
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#F3F9D2]/25 bg-[#CBEAA6] transition group-hover:shadow-lg">
                      <CourseImage src={course.image} title={course.title} />
                    </div>
                    <div className="font-montserrat">
                      <p className="text-xl font-semibold leading-7 md:text-2xl">{course.title}</p>
                      {course.subtitle && <p className="mt-1 text-base font-semibold text-[#CBEAA6]">{course.subtitle}</p>}
                      <p className="mt-2 text-sm text-[#CBEAA6] opacity-90">Kliknij lub podmień grafikę certyfikatu</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          <section id="edukacja" className="bg-[#CBEAA6] px-6 py-16 md:px-12">
            <SectionTitle eyebrow="05 / studies" title="Edukacja" />
            <div className="grid place-items-center gap-8 md:grid-cols-2">
              {education.map((item, index) => (
                <AmsterdamEducationCard key={item.school} item={item} index={index} />
              ))}
            </div>
          </section>

          <section id="skills" className="bg-[#AFCE99] px-6 py-16 md:px-12">
            <SectionTitle eyebrow="06 / strengths" title="Umiejętności" />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
              {skills.map((skill, index) => {
                const styles = [
                  "bg-[#3D0B37] text-[#F3F9D2]",
                  "bg-[#CBEAA6] text-[#3D0B37]",
                  "bg-[#F3F9D2] text-[#3D0B37]",
                  "bg-[#63264A] text-[#F3F9D2]",
                  "bg-[#3D0B37] text-[#F3F9D2]",
                  "bg-[#CBEAA6] text-[#3D0B37]",
                ];
                const icons = [
                  <Bot size={42} />,
                  <Presentation size={42} />,
                  <MessageCircle size={42} />,
                  <Dna size={42} />,
                  <Handshake size={42} />,
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-current text-xl font-black" aria-label="English communication">EN</span>,
                ];
                return (
                  <motion.div
                    key={skill}
                    whileHover={{ scale: 1.25, zIndex: 30 }}
                    transition={{ type: "spring", stiffness: 180, damping: 18 }}
                    className={`font-montserrat relative flex aspect-square w-full max-w-[420px] flex-col items-center justify-center justify-self-center rounded-full p-8 text-center text-base font-semibold leading-7 shadow-sm md:text-lg ${styles[index % styles.length]}`}
                  >
                    <div className="mb-4 flex items-center justify-center">{icons[index]}</div>
                    {skill}
                  </motion.div>
                );
              })}
            </div>
          </section>

          <section id="kontakt" className="bg-[#AFCE99] px-6 py-16 md:px-12">
            <SectionTitle eyebrow="07 / contact" title="Kontakt" />
            <div className="font-montserrat mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
              <a href="tel:+48788642680" className="group rounded-[2rem] border border-[#3D0B37]/15 bg-[#F3F9D2] p-8 shadow-sm transition hover:-translate-y-1 hover:bg-[#CBEAA6]">
                <Phone className="mb-8 text-[#63264A]" size={38} />
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#63264A]">Telefon</p>
                <p className="mt-3 text-2xl font-semibold">+48 788 642 680</p>
              </a>
              <a href="mailto:zsuflida@gmail.com" className="group rounded-[2rem] border border-[#3D0B37]/15 bg-[#F3F9D2] p-8 shadow-sm transition hover:-translate-y-1 hover:bg-[#CBEAA6]">
                <Mail className="mb-8 text-[#63264A]" size={38} />
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#63264A]">Email</p>
                <p className="mt-3 text-2xl font-semibold">zsuflida@gmail.com</p>
              </a>
            </div>
          </section>

          <footer className="border-t border-[#3D0B37]/15 bg-[#3D0B37] px-6 py-10 text-center text-[#F3F9D2] md:px-12">
            <h2 className="title-serif flex items-center justify-center gap-3 text-4xl md:text-5xl">
              Zostańmy w kontakcie.
              <motion.span
                animate={{ rotate: [0, 18, -8, 18, 0] }}
                transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 1.8 }}
                className="inline-flex"
              >
                <Hand size={42} />
              </motion.span>
            </h2>
          </footer>
        </div>
      </div>

      <AnimatePresence>{selectedEvent && <EventPhotoModal event={selectedEvent} />}</AnimatePresence>

      <style>{`
        :root {
          --body-font: "Montserrat", "Mangal Pro Regular", "Mangal", Arial, sans-serif;
          --title-font: "Tisa Offc Serif Pro", Georgia, serif;
        }

        html {
          scroll-behavior: smooth;
        }

        main,
        main * {
          font-family: var(--body-font);
        }

        .title-serif {
          font-family: var(--title-font) !important;
          font-style: normal;
          font-weight: 600;
        }

        .font-montserrat {
          font-family: "Montserrat", "Mangal Pro Regular", "Mangal", Arial, sans-serif !important;
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </main>
  );
}
