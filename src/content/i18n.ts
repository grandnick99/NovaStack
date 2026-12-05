export type Lang = "de" | "en";

export interface ServiceContent {
  index: string;
  key: string;
  title: string;
  tagline: string;
  body: string;
  points: string[];
  /** Short proof / outcome line shown under the points */
  outcome: string;
}

/** A price as shown on the pricing section: "ab 1.400 €", "59 € / Monat". */
export interface Price {
  /** Prefix with "ab" / "from" (pricing.fromLabel) */
  from?: boolean;
  amount: string;
  /** Billing period, e.g. "/ Monat" */
  per?: string;
}

export interface Dict {
  nav: {
    services: string;
    about: string;
    proof: string;
    cta: string;
    menu: string;
    /** Click-to-call button in the mobile header */
    call: string;
    /** Menu link to the pricing section */
    prices: string;
  };
  hero: {
    eyebrow: string;
    tagline: string;
    titleLines: string[];
    accentWord: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
    metrics: { value: string; label: string }[];
  };
  philosophy: {
    label: string;
    title: string;
    sub: string;
    blocks: { title: string; body: string }[];
  };
  servicesIntro: {
    label: string;
    title: string;
    sub: string;
    resultLabel: string;
    exampleLabel: string;
  };
  services: ServiceContent[];
  pricing: {
    label: string;
    title: string;
    sub: string;
    /** "ab" / "from" */
    fromLabel: string;
    websites: {
      heading: string;
      cta: string;
      packages: { name: string; desc: string; price: Price; features: string[]; badge?: string }[];
      /** What happens after the maintenance months included in every package */
      note: string;
    };
    /** Monthly maintenance for sites the client already owns */
    care: {
      heading: string;
      sub: string;
      cta: string;
      plans: { name: string; desc: string; price: Price; features: string[] }[];
      /** What Basis covers, and the rollover rule for unused hours */
      note: string;
    };
    /** One-time overhaul of an existing website; the price depends on its state */
    rework: { name: string; desc: string; price: Price; note: string; cta: string };
    /** Website for a €490 setup fee plus a monthly fee (billed from go-live): Start package + Basis maintenance */
    abo: {
      name: string;
      tagline: string;
      price: Price;
      /** Setup fee and minimum term */
      terms: string;
      features: string[];
      note: string;
      cta: string;
    };
    software: {
      heading: string;
      sub: string;
      steps: { name: string; desc: string; price?: Price }[];
      cta: string;
    };
    /** Booking-form message the buttons pre-fill; {name} is the package or plan name */
    prefill: { package: string; care: string; rework: string; abo: string; workshop: string };
    /**
     * Tax note under the prices. NovaStack is a Kleinunternehmer (§ 19 UStG,
     * confirmed Dec 2026): no VAT, so the prices shown are final prices.
     * The status ends after a year with more than €25,000 net revenue (from
     * the next year; in the founding year immediately) or the moment revenue
     * passes €100,000 within a year. Then prices and this note need VAT.
     */
    legal: string;
  };
  approach: {
    label: string;
    title: string;
    sub: string;
    steps: { no: string; title: string; body: string }[];
    method: { title: string; body: string }[];
  };
  about: {
    label: string;
    title: string;
    lead: string;
    body: string;
    founder: {
      name: string;
      role: string;
      /** A few sentences in the founder's own voice */
      bio: string;
      /** Link label; the link only shows once FOUNDER_LINKEDIN in About.tsx is set */
      linkedin: string;
    };
    facts: { label: string; value: string }[];
    motif: string;
    motifLabel: string;
    motifStar: string;
    motifStarLabel: string;
    creed: string;
  };
  proof: {
    label: string;
    title: string;
    sub: string;
    guarantees: { title: string; body: string }[];
    certificates: { heading: string; note: string };
    testimonials: { heading: string; note: string };
    badge: string;
    /** Project cards under the guarantees; the block only renders when items is non-empty */
    projects: {
      label: string;
      title: string;
      sub: string;
      items: {
        kind: string;
        title: string;
        body: string;
        tags: string[];
        link?: { label: string; href: string };
      }[];
    };
  };
  booking: {
    label: string;
    title: string;
    sub: string;
    steps: string[];
    stepTitles: string[];
    fields: {
      service: string;
      multiHint: string;
      name: string;
      company: string;
      email: string;
      phone: string;
      phoneOptional: string;
      budget: string;
      date: string;
      slot: string;
      callFrom: string;
      callTo: string;
      message: string;
      messagePlaceholder: string;
    };
    serviceOptions: { key: string; label: string; desc: string }[];
    budgetOptions: string[];
    next: string;
    back: string;
    submit: string;
    submitting: string;
    reassurance: string;
    review: string;
    successTitle: string;
    successSubtitle: string;
    successBody: string;
    successAgain: string;
    required: string;
    invalidEmail: string;
    pickOne: string;
    submitError: string;
    questionnaireTitle: string;
    questionnaireText: string;
    questionnaireOptIn: string;
    questionnaireSent: string;
  };
  footer: {
    tagline: string;
    ctaTitle: string;
    ctaSub: string;
    sections: { heading: string; links: { label: string; href: string }[] }[];
    contactHeading: string;
    location: string;
    rights: string;
    legal: { label: string; href: string }[];
    builtFor: string;
  };
  langName: { de: string; en: string };
  cookies: {
    bannerTitle: string;
    bannerBody: string;
    acceptAll: string;
    rejectNonEssential: string;
    customize: string;
    save: string;
    back: string;
    panelTitle: string;
    panelBody: string;
    categories: { key: "necessary" | "analytics" | "marketing"; title: string; body: string }[];
    alwaysOn: string;
    privacyLinkLabel: string;
    footerLink: string;
  };
  legalPages: {
    backHome: string;
    imprintTitle: string;
    privacyTitle: string;
    updated: string;
    germanNotice: string;
  };
}

const de: Dict = {
  nav: {
    services: "Leistungen",
    about: "Studio",
    proof: "Referenzen",
    cta: "Beratung buchen",
    menu: "Menü",
    call: "Anrufen",
    prices: "Preise",
  },
  hero: {
    eyebrow: "Digitalstudio",
    tagline: "Digital Solutions",
    titleLines: ["Wir bauen das", "digitale Fundament"],
    accentWord: "Ihres Wachstums.",
    sub: "NovaStack verbindet Websites, Apps, Software und KI-Automatisierung zu einem präzise abgestimmten System. Für mehr Klarheit, Tempo und Effizienz in Ihrem Geschäft.",
    ctaPrimary: "Beratung buchen",
    ctaSecondary: "Unsere Leistungen",
    scroll: "Scrollen",
    metrics: [
      { value: "1:1", label: "Direkt mit dem Gründer, keine Agenturkette" },
      { value: "100%", label: "Eigentum bleibt bei Ihnen" },
      { value: "< 24 h", label: "Antwort auf jede Anfrage" },
    ],
  },
  philosophy: {
    label: "Philosophie",
    title: "Worauf es heute ankommt.",
    sub: "Großes Wachstum beginnt mit einem einfachen Gespräch. Lassen Sie uns gemeinsam herausfinden, welches ungenutzte Potenzial in Ihrem Unternehmen schlummert. Ob Sie eine neue Webseite benötigen, eine App oder Software für Ihre Abläufe suchen oder bereit für den Schritt in die Automatisierung sind: Wir beraten Sie transparent und absolut zielgerichtet. Vereinbaren Sie jetzt ein unverbindliches Erstgespräch direkt mit dem Gründer und stellen Sie die Weichen für Ihre digitale Zukunft.",
    blocks: [
      {
        title: "Digitale Präsenz: Mehr als nur eine Webseite",
        body: "Der erste Eindruck im Internet entscheidet in wenigen Sekunden über den Aufbau von Vertrauen. Eine moderne und technisch einwandfreie Webseite ist das Fundament jedes erfolgreichen Unternehmens. Doch eine ansprechende Optik reicht heute nicht mehr aus: Hinter den Kulissen müssen aktuelle Technologien reibungslos zusammenarbeiten. Wir sorgen dafür, dass Ihr digitaler Auftritt nicht nur visuell überzeugt, sondern durch kontinuierliche Pflege und Updates dauerhaft sicher und leistungsstark bleibt. Wer hier in modernste Webtechnologien investiert, sichert sich einen klaren Wettbewerbsvorteil und bindet Besucher langfristig.",
      },
      {
        title: "Wegweiser durch den KI-Dschungel",
        body: "Künstliche Intelligenz bestimmt die Zukunft der Wirtschaft – das ist längst kein Geheimnis mehr. Viele Unternehmen stehen jedoch vor einer großen Hürde: Der Markt ist überflutet mit unzähligen Produkten und neuen Diensten. Die Auswahl überfordert schnell, und die Angst, den Anschluss zu verlieren, wächst. Genau hier setzen wir an. Wir durchleuchten Ihr Geschäftsmodell und Ihre internen Abläufe detailliert und identifizieren die Prozesse, bei denen eine gezielte Implementierung Ihre Gewinne messbar steigert. Wir wählen das exakt passende System für Sie aus und übernehmen die komplette technische Umsetzung. Sie konzentrieren sich auf Ihr Tagesgeschäft, während wir Ihre Arbeitsabläufe zukunftssicher gestalten.",
      },
    ],
  },
  servicesIntro: {
    label: "Unsere Leistungen",
    title: "Drei Disziplinen. Ein System.",
    sub: "Jede Leistung steht für sich und greift in die nächste. Gestapelt ergeben sie eine Infrastruktur, die für Sie arbeitet, statt nur gut auszusehen.",
    resultLabel: "Ergebnis",
    exampleLabel: "Beispiel",
  },
  services: [
    {
      index: "01",
      key: "web",
      title: "Websites",
      tagline: "Neubau, Relaunch und Wartung aus einer Hand.",
      body: "Wir gestalten und entwickeln Websites, die nicht nur überzeugen, sondern verkaufen. Bestehende Seiten modernisieren wir mit sauberen Weiterleitungen, damit Links und Google-Treffer weiter funktionieren. Und nach dem Start bleiben wir: Updates, Absicherung und Änderungen im laufenden Betrieb.",
      points: [
        "Neubau & Relaunch nach Maß",
        "Online-Shop, Buchung & Bezahlung",
        "Google-Sichtbarkeit: SEO & Unternehmensprofil",
        "Wartung, Hosting & laufender Betrieb",
      ],
      outcome: "Eine Website, die Sie besitzen, verstehen und die für Sie arbeitet.",
    },
    {
      index: "02",
      key: "sw",
      title: "Individualsoftware & Apps",
      tagline: "Wenn Standardsoftware nicht passt, bauen wir Ihre eigene.",
      body: "Ob App für iPhone und Android, Programm für Mac und Windows oder Web-App im Browser: Wir entwickeln Software für genau Ihre Abläufe, in einer Qualität, die auch im App Store besteht. Sie verbindet sich mit den Programmen, die Sie schon nutzen, und startet mit einer klar umrissenen ersten Version, die wir gemeinsam ausbauen.",
      points: [
        "Apps für iPhone & Android in App-Store-Qualität",
        "Desktop-Software für Mac & Windows",
        "Web-Apps, Kundenportale & interne Tools",
        "Schnittstellen zu Shop, Buchhaltung & CRM",
      ],
      outcome: "Weniger Listen, weniger Abtippen, alle Daten an einem Ort, auf jedem Gerät.",
    },
    {
      index: "03",
      key: "ai",
      title: "Automatisierung & KI",
      tagline: "Künstliche Intelligenz, die in Ihrem Betrieb wirklich arbeitet.",
      body: "Wir analysieren Ihre Abläufe und optimieren Ihre Prozesse – durch digitale Lösungen oder KI. Manuelle Vorgänge werden digitalisiert, wiederkehrende Aufgaben automatisiert, und wir binden genau die Technologien ein, die Ihren Gewinn messbar steigern. Vom einzelnen Agenten bis zum durchgängigen System.",
      points: [
        "Analyse & Optimierung Ihrer Abläufe",
        "Digitalisierung analoger Vorgänge",
        "Systeme, Agenten & automatisierte Workflows",
        "Einführung, Schulung & Betreuung",
      ],
      outcome: "Weniger Handgriffe, mehr Tempo, ohne Ihr Team zu überfordern.",
    },
  ],
  pricing: {
    label: "Pakete & Preise",
    title: "Was es kostet.",
    sub: "Startpreise für die häufigsten Vorhaben. Nach dem Erstgespräch erhalten Sie ein schriftliches Angebot mit dem genauen Preis.",
    fromLabel: "ab",
    websites: {
      heading: "Websites",
      cta: "Paket anfragen",
      packages: [
        {
          name: "Start",
          desc: "Für den professionellen ersten Auftritt.",
          price: { from: true, amount: "1.400 €" },
          features: ["One-Pager oder Landingpage", "Kontaktformular", "Impressum & Datenschutz eingebunden", "Basis-SEO", "3 Monate Wartung inklusive"],
        },
        {
          name: "Business",
          desc: "Für Unternehmen, die online Anfragen gewinnen wollen.",
          price: { from: true, amount: "4.500 €" },
          features: ["5–10 Seiten", "Inhalte selbst pflegbar", "SEO-Grundlagen", "Google-Unternehmensprofil eingerichtet", "3 Monate Wartung inklusive"],
          badge: "Empfehlung",
        },
        {
          name: "Individuell / Shop",
          desc: "Für Shops und Websites mit eigenen Funktionen.",
          price: { from: true, amount: "9.000 €" },
          features: ["Online-Shop & Bezahlung", "Buchung, Kundenbereich & Sonderfunktionen", "Schnittstellen zu Ihren Systemen", "Design & Umfang nach Maß", "3 Monate Wartung inklusive"],
        },
      ],
      note: "Nach den drei Monaten entscheiden Sie: weiter betreut ab 59 € im Monat oder Sie übernehmen die Website selbst. Sie gehört so oder so Ihnen.",
    },
    care: {
      heading: "Wartung & Betreuung",
      sub: "Für Websites, die Sie schon haben, ob von uns gebaut oder nicht. Websites, die nicht von uns stammen, sehen wir uns vorher an.",
      cta: "Anfragen",
      plans: [
        {
          name: "Basis",
          desc: "Hält Ihre Website technisch sicher und erreichbar.",
          price: { amount: "59 €", per: "/ Monat" },
          features: ["Technische Updates & Sicherheits-Patches", "Regelmäßige Backups", "Überwachung der Erreichbarkeit"],
        },
        {
          name: "Plus",
          desc: "Dazu Zeit für Änderungen und ein Blick auf die Zahlen.",
          price: { amount: "129 €", per: "/ Monat" },
          features: [
            "Alles aus Basis",
            "2 Stunden Änderungen pro Monat",
            "Monatlicher Bericht: Erreichbarkeit, Ladezeit, Google-Sichtbarkeit",
            "Pflege Ihres Google-Unternehmensprofils",
          ],
        },
        {
          name: "Pro",
          desc: "Für Websites, die laufend besser werden sollen.",
          price: { amount: "249 €", per: "/ Monat" },
          features: [
            "Alles aus Plus",
            "5 Stunden Änderungen pro Monat",
            "Kleine Änderungen innerhalb von 2 Werktagen",
            "Monatliches 30-Minuten-Gespräch zu Zahlen und nächsten Schritten",
            "Laufende Verbesserung von Ladezeit, SEO und Anfrage-Strecke",
          ],
        },
      ],
      note: "Basis ist die technische Pflege. Änderungen an Inhalten oder Gestaltung erledigen wir in den Stunden von Plus und Pro. Nicht genutzte Stunden können Sie noch im Folgemonat nutzen, danach verfallen sie. Was darüber hinausgeht, berechnen wir mit 95 € pro Stunde, abgerechnet in 15-Minuten-Schritten.",
    },
    rework: {
      name: "Überarbeitung bestehender Websites",
      desc: "Für Websites, die veraltet sind, Fehler haben oder nicht mehr passen. Wir bringen sie technisch auf den aktuellen Stand und überarbeiten Inhalte und Gestaltung, so weit Sie es möchten.",
      price: { amount: "300 – 2.500 €", per: "einmalig" },
      note: "Der Preis hängt davon ab, in welchem Zustand die Website ist. Sie erfahren ihn, bevor wir anfangen. Wäre ein Neubau günstiger, sagen wir es Ihnen.",
      cta: "Website prüfen lassen",
    },
    abo: {
      name: "Website-Abo",
      tagline: "Kleiner Einstieg statt großer Anschaffung: einmalig 490 € Einrichtung, danach ein fester Monatsbetrag.",
      price: { amount: "119 €", per: "/ Monat" },
      terms: "plus 490 € Einrichtung · Monatsbetrag ab Livegang · 24 Monate Laufzeit",
      features: [
        "Website im Umfang des Start-Pakets",
        "Domain, Hosting & SSL inklusive",
        "Wartung Basis inklusive",
        "Nach 24 Monaten gehört die Website Ihnen",
      ],
      note: "Danach weiter betreut ab 59 € im Monat oder ganz in Ihrer Hand. Größere Websites im Abo auf Anfrage.",
      cta: "Abo anfragen",
    },
    software: {
      heading: "Software & Apps",
      sub: "Jedes Projekt ist anders. Deshalb starten wir mit einem Workshop statt mit einem Pauschalpaket.",
      steps: [
        { name: "Workshop", price: { from: true, amount: "950 €" }, desc: "Wir klären Abläufe, Ziele und Umfang. Wird bei Beauftragung angerechnet." },
        { name: "Erste Version", price: { from: true, amount: "8.000 €" }, desc: "Eine klar umrissene erste Version, die im Alltag funktioniert." },
        { name: "Betreuung", desc: "Monatlich: Betrieb, Pflege und Weiterentwicklung." },
      ],
      cta: "Workshop anfragen",
    },
    prefill: {
      package: "Ich interessiere mich für das Paket „{name}“.",
      care: "Ich interessiere mich für die Wartung „{name}“.",
      rework: "Ich möchte meine bestehende Website überarbeiten lassen.",
      abo: "Ich interessiere mich für das Website-Abo.",
      workshop: "Ich interessiere mich für einen Workshop zu einer Software oder App.",
    },
    legal: "Alle Preise sind Endpreise. Gemäß § 19 UStG (Kleinunternehmerregelung) wird keine Umsatzsteuer berechnet.",
  },
  approach: {
    label: "Ablauf",
    title: "Wie aus einem Auftrag ein System wird.",
    sub: "Keine endlosen Meetings. Vier klare Schritte, an deren Ende ein funktionierendes System steht.",
    steps: [
      { no: "01", title: "Verstehen", body: "Wir hören zu, sehen uns Ihre Abläufe an und finden den Punkt mit dem größten Hebel." },
      { no: "02", title: "Entwerfen", body: "Konzept, Design und Architektur, transparent gemacht, bevor eine Zeile Code entsteht." },
      { no: "03", title: "Bauen", body: "Saubere Umsetzung in kurzen Zyklen. Sie sehen Fortschritt, keine Blackbox." },
      { no: "04", title: "Betreiben", body: "Wir bleiben. Pflege, Optimierung und Ausbau, wenn Ihr Geschäft wächst." },
    ],
    method: [
      {
        title: "Präzision durch Daten",
        body: "Entscheidungen aus dem Bauch heraus sind riskant. Bei der Skalierung Ihres Unternehmens verlassen wir uns auf Fakten. Wir entwickeln und richten intelligente Systeme ein, die wertvolle Marktdaten präzise erfassen. Aus großen Informationsmengen filtern wir genau die Erkenntnisse, die Ihr Unternehmen voranbringen. So sprechen wir Ihre bisherigen Zielgruppen genauer an und erschließen völlig neue Käuferschichten – wir verwandeln abstrakte Zahlen in konkretes Wachstum.",
      },
      {
        title: "Vom Datenpunkt zum Stammkunden",
        body: "Jeder Besucher Ihrer Webseite hinterlässt wertvolle Spuren. Wer diese Informationen ignoriert, verschenkt bares Geld. Die systematische Erfassung von Daten ist der entscheidende Schritt, um das Verhalten Ihrer potenziellen Käufer zu verstehen. Wir werten diese Nutzerdaten aus und leiten daraus klare Handlungsempfehlungen für Ihr Marketing ab. Durch personalisierte Ansprache und optimierte Nutzererlebnisse verwandeln wir anonyme Klicks in zahlende Kunden – das erhöht Ihre Abschlussraten und steigert Ihren Umsatz nachhaltig.",
      },
    ],
  },
  about: {
    label: "Das Studio",
    title: "Geballte Expertise für Ihr Projekt.",
    lead: "NovaStack ist ein Digitalstudio aus Köln, gegründet von Nicolas Grandezka.",
    body: "Hinter NovaStack steht gebündelte Erfahrung aus Webentwicklung, Cybersicherheit und strategischem Marketing. Sie arbeiten direkt mit dem Gründer – und im Hintergrund mit einem eingespielten Netzwerk aus Spezialisten, das wir gezielt für Ihr Projekt zusammenstellen. Unser Anspruch: komplexe technische Herausforderungen in verständliche und vor allem profitable Ergebnisse zu übersetzen. Ihr messbarer Erfolg ist unser Maßstab.",
    founder: {
      name: "Nicolas Grandezka",
      role: "Inhaber & Studioleitung",
      bio: "Ich habe NovaStack gegründet, um Unternehmen Technik zu bauen, die sie verstehen und besitzen. Mein Hintergrund liegt in Webentwicklung, Cybersicherheit und Marketing. Die Werkzeuge, mit denen das Studio arbeitet, entwickle ich selbst, zum Beispiel unsere Vertriebssoftware LeadWerk. Wenn Sie anfragen, sprechen Sie mit mir.",
      linkedin: "LinkedIn-Profil",
    },
    facts: [
      { label: "Sitz", value: "Köln, Deutschland" },
      { label: "Gegründet von", value: "Nicolas Grandezka" },
      { label: "Leistungen", value: "Web · Apps · Software · KI" },
      { label: "Zusammenarbeit", value: "Remote & vor Ort" },
      { label: "Sprachen", value: "Deutsch · Englisch" },
    ],
    motif: "Drei Ebenen. Ein Fundament.",
    motifLabel: "Das Fundament",
    motifStar: "Ein Funke. Eine klare Richtung.",
    motifStarLabel: "Der Funke",
    creed: "Wir liefern keine Bausteine. Wir liefern ein Fundament.",
  },
  proof: {
    label: "Referenzen & Vertrauen",
    title: "Warum Sie uns vertrauen können.",
    sub: "Als junges Studio setzen wir auf klare Zusagen statt auf geliehene Logos. Diese vier Punkte gelten ab dem ersten Gespräch.",
    guarantees: [
      {
        title: "Direkt mit dem Gründer",
        body: "Sie sprechen vom ersten Tag an mit der Person, die Ihr Projekt umsetzt – keine Agenturkette, kein Account-Management dazwischen.",
      },
      {
        title: "Sie besitzen alles",
        body: "Code, Zugänge und Daten bleiben zu 100 % Ihr Eigentum. Keine Abhängigkeit, kein Lock-in.",
      },
      {
        title: "Antwort in unter 24 Stunden",
        body: "Jede Anfrage wird werktags innerhalb eines Tages persönlich beantwortet.",
      },
      {
        title: "Voller Einblick, keine Blackbox",
        body: "Sie sehen den Fortschritt in kurzen Zyklen – transparent von Konzept bis Betrieb.",
      },
    ],
    certificates: {
      heading: "Zertifizierungen",
      note: "In Vorbereitung",
    },
    testimonials: {
      heading: "Kundenstimmen",
      note: "Bald verfügbar",
    },
    badge: "Demnächst",
    // Appears on the page as soon as `items` has entries (e.g. the first
    // client projects); empty means the block is hidden.
    projects: {
      label: "Projekte",
      title: "Ausgewählte Projekte.",
      sub: "",
      items: [],
    },
  },
  booking: {
    label: "Erstgespräch",
    title: "Sprechen wir.",
    sub: "Jedes große Wachstum beginnt mit einem Gespräch. Lassen Sie uns gemeinsam herausfinden, welches ungenutzte Potenzial in Ihrem Unternehmen steckt – unverbindlich und zielgerichtet.",
    steps: ["Leistung", "Kontakt", "Termin", "Übersicht"],
    stepTitles: [
      "Worum geht es?",
      "Wer sind Sie?",
      "Wann passt es Ihnen?",
      "Kurz prüfen & absenden",
    ],
    fields: {
      service: "Welche Leistung interessiert Sie?",
      multiHint: "Mehrfachauswahl möglich",
      name: "Name",
      company: "Unternehmen",
      email: "E-Mail",
      phone: "Telefon",
      phoneOptional: "optional",
      budget: "Budgetrahmen",
      date: "Wunschtermin",
      slot: "Rückruf zwischen",
      callFrom: "Von",
      callTo: "Bis",
      message: "Worum geht es genau?",
      messagePlaceholder: "Erzählen Sie uns in zwei, drei Sätzen, was Sie vorhaben.",
    },
    serviceOptions: [
      { key: "web", label: "Website", desc: "Neubau, Relaunch, Wartung" },
      { key: "sw", label: "Software & Apps", desc: "App, Desktop-Programm, Web-App" },
      { key: "ai", label: "Automatisierung & KI", desc: "Workflows, Agenten, Prozesse" },
      { key: "all", label: "Noch unklar", desc: "Wir finden es gemeinsam heraus" },
    ],
    budgetOptions: ["< 5.000 €", "5.000 bis 15.000 €", "15.000 bis 40.000 €", "> 40.000 €", "Monatlich (Abo/Wartung)", "Noch offen"],
    next: "Weiter",
    back: "Zurück",
    submit: "Anfrage absenden",
    submitting: "Wird gesendet …",
    reassurance: "Unverbindlich · Persönliche Antwort in unter 24 Stunden",
    review: "Ihre Angaben",
    successTitle: "Vielen Dank!",
    successSubtitle: "Ihr Auftrag ist eingegangen",
    successBody: "Nicolas meldet sich persönlich innerhalb von 24 Stunden bei Ihnen. Prüfen Sie kurz Ihr Postfach.",
    successAgain: "Neue Anfrage",
    required: "Bitte ausfüllen",
    invalidEmail: "Bitte gültige E-Mail angeben",
    pickOne: "Bitte mindestens eine Leistung wählen",
    submitError: "Senden fehlgeschlagen. Bitte versuchen Sie es erneut oder schreiben Sie uns direkt an info@novastackstudio.de.",
    questionnaireTitle: "Vorab-Fragebogen",
    questionnaireText: "Da Sie eine Website planen: Möchten Sie vorab einen kurzen Fragebogen ausfüllen? Wir senden ihn direkt an Ihre E-Mail, damit wir Ihr Projekt schneller verstehen.",
    questionnaireOptIn: "Ja, Fragebogen an meine E-Mail senden",
    questionnaireSent: "Den Fragebogen finden Sie in Kürze in Ihrem Postfach.",
  },
  footer: {
    tagline: "Websites, Software und KI, gestapelt zu einem System, das arbeitet.",
    ctaTitle: "Bauen wir Ihr Fundament.",
    ctaSub: "Ein Gespräch genügt, um herauszufinden, ob wir zueinander passen. Unverbindlich und in unter 24 Stunden beantwortet.",
    sections: [
      {
        heading: "Leistungen",
        links: [
          { label: "Websites", href: "#leistungen" },
          { label: "Individualsoftware & Apps", href: "#leistungen" },
          { label: "Automatisierung & KI", href: "#leistungen" },
          { label: "Pakete & Preise", href: "#preise" },
        ],
      },
      {
        heading: "Studio",
        links: [
          { label: "Über uns", href: "#studio" },
          { label: "Ablauf", href: "#arbeitsweise" },
        ],
      },
    ],
    contactHeading: "Kontakt",
    location: "Köln, Deutschland",
    rights: "Alle Rechte vorbehalten.",
    legal: [
      { label: "Impressum", href: "/impressum" },
      { label: "Datenschutz", href: "/datenschutz" },
    ],
    builtFor: "Beratung buchen",
  },
  langName: { de: "Deutsch", en: "English" },
  cookies: {
    bannerTitle: "Wir verwenden Cookies",
    bannerBody: "Notwendige Cookies halten die Seite am Laufen. Mit Ihrer Zustimmung nutzen wir zusätzlich Analyse-Tools, um zu verstehen, wie die Seite genutzt wird — nur wenn Sie zustimmen.",
    acceptAll: "Alle akzeptieren",
    rejectNonEssential: "Nur notwendige",
    customize: "Einstellungen",
    save: "Auswahl speichern",
    back: "Zurück",
    panelTitle: "Cookie-Einstellungen",
    panelBody: "Wählen Sie, welche Kategorien Sie zulassen möchten. Notwendige Cookies können nicht deaktiviert werden, da die Seite ohne sie nicht funktioniert.",
    categories: [
      {
        key: "necessary",
        title: "Notwendig",
        body: "Speichert z. B. Ihre Theme- und Sprachwahl. Ohne diese Funktionen läuft die Seite nicht korrekt.",
      },
      {
        key: "analytics",
        title: "Analyse",
        body: "Hilft uns zu verstehen, welche Inhalte funktionieren, damit wir die Seite gezielt verbessern können. Anonymisiert, keine Weitergabe an Dritte zu Werbezwecken.",
      },
      {
        key: "marketing",
        title: "Marketing",
        body: "Wird für die Erfolgsmessung von Kampagnen verwendet. Aktuell schalten wir keine Anzeigen — diese Kategorie ist für die Zukunft vorgesehen.",
      },
    ],
    alwaysOn: "Immer aktiv",
    privacyLinkLabel: "Datenschutzerklärung",
    footerLink: "Cookie-Einstellungen",
  },
  legalPages: {
    backHome: "Startseite",
    imprintTitle: "Impressum",
    privacyTitle: "Datenschutzerklärung",
    updated: "Stand: Juli 2026",
    germanNotice: "",
  },
};

const en: Dict = {
  nav: {
    services: "Services",
    about: "Studio",
    proof: "Proof",
    cta: "Book a consultation",
    menu: "Menu",
    call: "Call us",
    prices: "Pricing",
  },
  hero: {
    eyebrow: "Digital studio",
    tagline: "Digital Solutions",
    titleLines: ["We build the", "digital foundation"],
    accentWord: "for your growth.",
    sub: "NovaStack unites websites, apps, software and AI automation into one precisely tuned system. For more clarity, speed and efficiency in your business.",
    ctaPrimary: "Book a consultation",
    ctaSecondary: "Our services",
    scroll: "Scroll",
    metrics: [
      { value: "1:1", label: "Directly with the founder, no agency chain" },
      { value: "100%", label: "Ownership stays with you" },
      { value: "< 24 h", label: "Reply to every request" },
    ],
  },
  philosophy: {
    label: "Philosophy",
    title: "What matters today.",
    sub: "Great growth begins with a simple conversation. Let's find out together what untapped potential lies dormant in your business. Whether you need a new website, an app or software that fits the way you work, or are ready to take the step into automation: we advise you transparently and with absolute focus. Book a no-obligation intro call directly with the founder now and set the course for your digital future.",
    blocks: [
      {
        title: "Digital presence: more than just a website",
        body: "The first impression online decides within seconds whether trust is built. A modern, technically flawless website is the foundation of every successful business. But an appealing look is no longer enough today: behind the scenes, current technologies have to work together smoothly. We make sure your digital presence not only convinces visually, but stays secure and high-performing for the long run through continuous care and updates. Investing in state-of-the-art web technology secures a clear competitive edge and keeps visitors coming back.",
      },
      {
        title: "A guide through the AI jungle",
        body: "Artificial intelligence is shaping the future of business – that's no longer a secret. Yet many companies face a real hurdle: the market is flooded with countless products and new services. The choice quickly becomes overwhelming, and the fear of falling behind grows. That's exactly where we come in. We examine your business model and internal processes in detail and identify the ones where a targeted implementation measurably increases your profit. We pick the system that fits you precisely and handle the entire technical rollout. You focus on your day-to-day business while we make your workflows future-proof.",
      },
    ],
  },
  servicesIntro: {
    label: "Our services",
    title: "Three disciplines. One system.",
    sub: "Each service stands on its own and locks into the next. Stacked together they form infrastructure that works for you, instead of just looking good.",
    resultLabel: "Result",
    exampleLabel: "Example",
  },
  services: [
    {
      index: "01",
      key: "web",
      title: "Websites",
      tagline: "New builds, relaunches and maintenance from one source.",
      body: "We design and build websites that don't just impress, they sell. Existing sites get modernised with clean redirects, so links and Google results keep working. And after launch we stay: updates, protection and changes as part of ongoing operation.",
      points: [
        "Bespoke new builds & relaunches",
        "Online shop, booking & payments",
        "Google visibility: SEO & business profile",
        "Maintenance, hosting & ongoing operation",
      ],
      outcome: "A website you own, understand, and that works for you.",
    },
    {
      index: "02",
      key: "sw",
      title: "Custom software & apps",
      tagline: "When off-the-shelf software doesn't fit, we build yours.",
      body: "Whether it's an app for iPhone and Android, a program for Mac and Windows or a web app in the browser: we build software for exactly the way you work, to App Store standards. It connects to the tools you already use and starts with a clearly scoped first version that we grow together.",
      points: [
        "iPhone & Android apps built to App Store standards",
        "Desktop software for Mac & Windows",
        "Web apps, customer portals & internal tools",
        "Integrations with shop, accounting & CRM",
      ],
      outcome: "Fewer lists, less retyping, all your data in one place, on every device.",
    },
    {
      index: "03",
      key: "ai",
      title: "Automation & AI",
      tagline: "Artificial intelligence that actually works inside your business.",
      body: "We analyse how you work and optimise your processes — through digital solutions or AI. Manual routines get digitised, recurring tasks automated, and we integrate exactly the technologies that measurably raise your profit. From a single agent to an end-to-end system.",
      points: [
        "Analysis & optimisation of your workflows",
        "Digitising analogue processes",
        "Systems, agents & automated workflows",
        "Rollout, training & support",
      ],
      outcome: "Fewer manual steps, more speed, without overwhelming your team.",
    },
  ],
  pricing: {
    label: "Packages & pricing",
    title: "What it costs.",
    sub: "Starting prices for the most common projects. After the intro call you get a written quote with the exact price.",
    fromLabel: "from",
    websites: {
      heading: "Websites",
      cta: "Request this package",
      packages: [
        {
          name: "Start",
          desc: "For a professional first presence.",
          price: { from: true, amount: "€1,400" },
          features: ["One-pager or landing page", "Contact form", "Imprint & privacy policy integrated", "Basic SEO", "3 months of maintenance included"],
        },
        {
          name: "Business",
          desc: "For businesses that want to win enquiries online.",
          price: { from: true, amount: "€4,500" },
          features: ["5–10 pages", "Content you can edit yourself", "SEO basics", "Google Business Profile set up", "3 months of maintenance included"],
          badge: "Recommended",
        },
        {
          name: "Custom / Shop",
          desc: "For shops and sites with features of their own.",
          price: { from: true, amount: "€9,000" },
          features: ["Online shop & payments", "Booking, customer area & custom features", "Integrations with your systems", "Design & scope made to measure", "3 months of maintenance included"],
        },
      ],
      note: "After the three months you decide: keep it maintained from €59 a month, or take the website over yourself. It's yours either way.",
    },
    care: {
      heading: "Maintenance & care",
      sub: "For websites you already have, whether we built them or not. If we didn't build it, we look at it first.",
      cta: "Ask about this plan",
      plans: [
        {
          name: "Basic",
          desc: "Keeps your website technically secure and online.",
          price: { amount: "€59", per: "/ month" },
          features: ["Technical updates & security patches", "Regular backups", "Uptime monitoring"],
        },
        {
          name: "Plus",
          desc: "Adds time for changes and a look at the numbers.",
          price: { amount: "€129", per: "/ month" },
          features: [
            "Everything in Basic",
            "2 hours of changes per month",
            "Monthly report: uptime, loading speed, Google visibility",
            "Care of your Google Business Profile",
          ],
        },
        {
          name: "Pro",
          desc: "For websites that should keep getting better.",
          price: { amount: "€249", per: "/ month" },
          features: [
            "Everything in Plus",
            "5 hours of changes per month",
            "Small changes done within 2 working days",
            "Monthly 30-minute call on numbers and next steps",
            "Ongoing work on speed, SEO and your enquiry flow",
          ],
        },
      ],
      note: "Basic is technical upkeep. Changes to content or design come out of the hours in Plus and Pro. Unused hours can still be used the following month, then they expire. Anything beyond that is billed at €95 per hour, in 15-minute steps.",
    },
    rework: {
      name: "Overhaul of an existing website",
      desc: "For websites that are outdated, broken or no longer a good fit. We bring them up to date technically and rework content and design as far as you want.",
      price: { amount: "€300 – 2,500", per: "one-time" },
      note: "The price depends on the state your website is in. You'll know it before we start. If a rebuild would cost less, we'll tell you.",
      cta: "Have your website checked",
    },
    abo: {
      name: "Website subscription",
      tagline: "A small start instead of a big purchase: a one-time €490 setup, then a fixed monthly fee.",
      price: { amount: "€119", per: "/ month" },
      terms: "plus €490 setup · monthly fee from go-live · 24-month term",
      features: [
        "A website on the scale of the Start package",
        "Domain, hosting & SSL included",
        "Basic maintenance included",
        "After 24 months the website is yours",
      ],
      note: "After that, keep it maintained from €59 a month or run it yourself. Larger websites on subscription on request.",
      cta: "Ask about the subscription",
    },
    software: {
      heading: "Software & apps",
      sub: "Every project is different, so we start with a workshop instead of a flat package.",
      steps: [
        { name: "Workshop", price: { from: true, amount: "€950" }, desc: "We clarify workflows, goals and scope. Credited against the project if you go ahead." },
        { name: "First version", price: { from: true, amount: "€8,000" }, desc: "A clearly scoped first version that works in everyday use." },
        { name: "Ongoing care", desc: "Monthly: hosting, care and further development." },
      ],
      cta: "Request a workshop",
    },
    prefill: {
      package: "I'm interested in the {name} package.",
      care: "I'm interested in the {name} maintenance plan.",
      rework: "I'd like my existing website overhauled.",
      abo: "I'm interested in the website subscription.",
      workshop: "I'd like a workshop for a software or app project.",
    },
    legal: "All prices are final. As a small business under § 19 of the German VAT Act (UStG), we do not charge VAT.",
  },
  approach: {
    label: "Approach",
    title: "How a brief becomes a system.",
    sub: "No endless meetings. Four clear steps that end in a working system.",
    steps: [
      { no: "01", title: "Understand", body: "We listen, look at how you work, and find the point with the most leverage." },
      { no: "02", title: "Design", body: "Concept, design and architecture, made transparent, before a line of code is written." },
      { no: "03", title: "Build", body: "Clean delivery in short cycles. You see progress, not a black box." },
      { no: "04", title: "Operate", body: "We stay. Maintenance, optimisation and expansion as your business grows." },
    ],
    method: [
      {
        title: "Precision through data",
        body: "Gut decisions are risky. When it comes to scaling your business, we rely on facts. We build and set up intelligent systems that capture valuable market data precisely. From large volumes of information, we filter exactly the insights that move your business forward. This lets us address your existing audiences far more accurately and uncover entirely new groups of buyers – turning abstract numbers into concrete growth.",
      },
      {
        title: "From data point to loyal customer",
        body: "Every visitor to your website leaves valuable traces. Ignoring that information means leaving money on the table. Systematically capturing data is the decisive step to understanding how your potential buyers behave. We evaluate this user data and turn it into clear, actionable recommendations for your marketing. Through personalised messaging and optimised experiences, we turn anonymous clicks into paying customers – raising your conversion rates and growing your revenue sustainably.",
      },
    ],
  },
  about: {
    label: "The studio",
    title: "Seasoned expertise for your project.",
    lead: "NovaStack is a digital studio in Cologne, founded by Nicolas Grandezka.",
    body: "Behind NovaStack stands hands-on experience in web development, cybersecurity and strategic marketing. You work directly with the founder – and, in the background, with a tight-knit network of specialists we assemble specifically for your project. Our ambition: to translate complex technical challenges into clear and, above all, profitable results. Your measurable success is our benchmark.",
    founder: {
      name: "Nicolas Grandezka",
      role: "Owner & Studio Lead",
      bio: "I founded NovaStack to build technology that businesses understand and own. My background is in web development, cybersecurity and marketing. I also build the tools the studio itself runs on, such as our sales software LeadWerk. When you get in touch, you talk to me.",
      linkedin: "LinkedIn profile",
    },
    facts: [
      { label: "Based in", value: "Cologne, Germany" },
      { label: "Founded by", value: "Nicolas Grandezka" },
      { label: "Services", value: "Web · Apps · Software · AI" },
      { label: "Collaboration", value: "Remote & on-site" },
      { label: "Languages", value: "German · English" },
    ],
    motif: "Three layers. One foundation.",
    motifLabel: "The foundation",
    motifStar: "One spark. A clear direction.",
    motifStarLabel: "The spark",
    creed: "We don't ship building blocks. We ship a foundation.",
  },
  proof: {
    label: "Proof & trust",
    title: "Why you can trust us.",
    sub: "As a young studio, we rely on clear commitments rather than borrowed logos. These four points apply from the very first conversation.",
    guarantees: [
      {
        title: "Directly with the founder",
        body: "From day one you speak with the person building your project – no agency chain, no account management in between.",
      },
      {
        title: "You own everything",
        body: "Code, access and data stay 100% yours. No dependency, no lock-in.",
      },
      {
        title: "A reply within 24 hours",
        body: "Every request is answered personally within one business day.",
      },
      {
        title: "Full insight, no black box",
        body: "You see progress in short cycles – transparent from concept to operation.",
      },
    ],
    certificates: {
      heading: "Certifications",
      note: "In preparation",
    },
    testimonials: {
      heading: "Client voices",
      note: "Coming soon",
    },
    badge: "Soon",
    // Appears on the page as soon as `items` has entries; see the DE note.
    projects: {
      label: "Projects",
      title: "Selected projects.",
      sub: "",
      items: [],
    },
  },
  booking: {
    label: "Intro call",
    title: "Let's talk.",
    sub: "Every great growth starts with a simple conversation. Let's find out together what untapped potential is waiting in your business – no obligation, fully focused.",
    steps: ["Service", "Contact", "Timing", "Review"],
    stepTitles: [
      "What's it about?",
      "Who are you?",
      "When suits you?",
      "Quick check & send",
    ],
    fields: {
      service: "Which service are you interested in?",
      multiHint: "Multiple choice allowed",
      name: "Name",
      company: "Company",
      email: "Email",
      phone: "Phone",
      phoneOptional: "optional",
      budget: "Budget range",
      date: "Preferred date",
      slot: "Call back between",
      callFrom: "From",
      callTo: "To",
      message: "What exactly is it about?",
      messagePlaceholder: "Tell us in two or three sentences what you have in mind.",
    },
    serviceOptions: [
      { key: "web", label: "Website", desc: "New build, relaunch, maintenance" },
      { key: "sw", label: "Software & apps", desc: "App, desktop program, web app" },
      { key: "ai", label: "Automation & AI", desc: "Workflows, agents, processes" },
      { key: "all", label: "Not sure yet", desc: "We'll figure it out together" },
    ],
    budgetOptions: ["< €5,000", "€5,000 to €15,000", "€15,000 to €40,000", "> €40,000", "Monthly (subscription/maintenance)", "Still open"],
    next: "Continue",
    back: "Back",
    submit: "Send request",
    submitting: "Sending …",
    reassurance: "No obligation · Personal reply within 24 hours",
    review: "Your details",
    successTitle: "Thank you!",
    successSubtitle: "Your request has been received",
    successBody: "Nicolas will personally get back to you within 24 hours. Keep an eye on your inbox.",
    successAgain: "New request",
    required: "Please fill this in",
    invalidEmail: "Please enter a valid email",
    pickOne: "Please choose at least one service",
    submitError: "Sending failed. Please try again or email us directly at info@novastackstudio.de.",
    questionnaireTitle: "Pre-project questionnaire",
    questionnaireText: "Since you're planning a website: would you like to fill in a short questionnaire in advance? We'll send it straight to your email so we can understand your project faster.",
    questionnaireOptIn: "Yes, send the questionnaire to my email",
    questionnaireSent: "You'll find the questionnaire in your inbox shortly.",
  },
  footer: {
    tagline: "Websites, software and AI, stacked into one system that works.",
    ctaTitle: "Let's build your foundation.",
    ctaSub: "One conversation is enough to find out whether we're a fit. No obligation, answered within 24 hours.",
    sections: [
      {
        heading: "Services",
        links: [
          { label: "Websites", href: "#leistungen" },
          { label: "Custom software & apps", href: "#leistungen" },
          { label: "Automation & AI", href: "#leistungen" },
          { label: "Packages & pricing", href: "#preise" },
        ],
      },
      {
        heading: "Studio",
        links: [
          { label: "About", href: "#studio" },
          { label: "Approach", href: "#arbeitsweise" },
        ],
      },
    ],
    contactHeading: "Contact",
    location: "Cologne, Germany",
    rights: "All rights reserved.",
    legal: [
      { label: "Imprint", href: "/impressum" },
      { label: "Privacy", href: "/datenschutz" },
    ],
    builtFor: "Book a consultation",
  },
  langName: { de: "Deutsch", en: "English" },
  cookies: {
    bannerTitle: "We use cookies",
    bannerBody: "Necessary cookies keep the site running. With your consent, we also use analytics tools to understand how the site is used — only if you agree.",
    acceptAll: "Accept all",
    rejectNonEssential: "Necessary only",
    customize: "Preferences",
    save: "Save preferences",
    back: "Back",
    panelTitle: "Cookie preferences",
    panelBody: "Choose which categories you want to allow. Necessary cookies can't be switched off, as the site won't function properly without them.",
    categories: [
      {
        key: "necessary",
        title: "Necessary",
        body: "Stores things like your theme and language choice. The site won't work correctly without these.",
      },
      {
        key: "analytics",
        title: "Analytics",
        body: "Helps us understand what content works so we can improve the site. Anonymised, never shared with third parties for advertising.",
      },
      {
        key: "marketing",
        title: "Marketing",
        body: "Used to measure campaign performance. We're not running any ads right now — this category is reserved for the future.",
      },
    ],
    alwaysOn: "Always on",
    privacyLinkLabel: "Privacy policy",
    footerLink: "Cookie preferences",
  },
  legalPages: {
    backHome: "Home",
    imprintTitle: "Imprint",
    privacyTitle: "Privacy Policy",
    updated: "Last updated: July 2026",
    germanNotice: "For legal reasons, the following legal information is provided in German.",
  },
};

export const dictionaries: Record<Lang, Dict> = { de, en };
