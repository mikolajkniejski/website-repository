export type Locale = 'pl' | 'de' | 'en';

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
}

export const sharedContact = {
  brandName: 'Majlo Leszek Kniejski',
  nip: '6351723253',
  phoneDisplay: '+48 695 298 643',
  phoneHref: 'tel:+48695298643',
  email: 'leszekkniejski@gmail.com',
  address: '43-178 Ornontowice, ul. Zwycięstwa 195b',
  facebookUrl: 'https://www.facebook.com/',
  googleProfileUrl: 'https://share.google/zBSQbmiyqrwzhHMLp',
};

export const translations: Record<
  Locale,
  {
    meta: {
      title: string;
      description: string;
    };
    header: {
      homeAriaLabel: string;
      langSwitchAriaLabel: string;
    };
    services: {
      heading: string;
      text: string;
    };
    gallery: {
      heading: string;
      intro: string;
      linkLabel: string;
    };
    about: {
      heading: string;
      text: string;
      linkLabel: string;
    };
    privacy: {
      heading: string;
      sections: Array<{ heading: string; text: string }>;
      linkLabel: string;
    };
    contact: {
      heading: string;
      intro: string;
      linkLabel: string;
      phoneLabel: string;
      emailLabel: string;
      addressLabel: string;
      mapLabel: string;
      googleProfileLabel: string;
      phoneInputLabel: string;
      emailInputLabel: string;
      messageInputLabel: string;
      messagePlaceholder: string;
      contactMethodError: string;
      sendLabel: string;
      privacyConsent: string;
    };
    projects: {
      eyebrow: string;
      heading: string;
      intro: string;
      items: ProjectItem[];
    };
    footer: {
      tagline: string;
      contactHeading: string;
      rights: string;
      mapLabel: string;
      googleProfileLabel: string;
      privacyLabel: string;
    };
  }
> = {
  pl: {
    meta: {
      title: 'Bramy i ogrodzenia Śląsk | Majlo Ornontowice',
      description:
        'Bramy i ogrodzenia na wymiar w Ornontowicach i na Śląsku. Ogrodzenia kute, bramy przesuwne i skrzydłowe, balustrady, schody oraz konstrukcje stalowe.',
    },
    header: {
      homeAriaLabel: 'Majlo — Strona główna',
      langSwitchAriaLabel: 'Wybór języka',
    },
    services: {
      heading: 'Usługi',
      text:
        'Majlo wykonuje bramy i ogrodzenia na wymiar, zgodnie z zamówieniem klienta. Dojazd i montaż na terenie całej Polski oraz w Niemczech. Firma znajduje się w Ornontowicach przy ul. Zwycięstwa 195b. Kontakt pod numerem +48 695 298 643.',
    },
    gallery: {
      heading: 'Galeria',
      intro: 'Wybrane realizacje firmy Majlo.',
      linkLabel: 'Galeria',
    },
    about: {
      heading: 'O mnie',
      text:
        'Nazywam się Leszek Kniejski i prowadzę firmę Majlo w Ornontowicach. Wykonuję bramy i ogrodzenia na wymiar, dopasowane do budynku, posesji i oczekiwań klienta. Realizuję między innymi ogrodzenia kute, bramy przesuwne i bramy skrzydłowe, a także balustrady, poręcze, schody zewnętrzne i wewnętrzne, tarasy, altany oraz stalowe meble ogrodowe. Obsługuję klientów z Ornontowic, Mikołowa, Gliwic, Tychów i całego Śląska. Dojeżdżam również na terenie całej Polski oraz do Niemiec. Każde zlecenie przygotowuję indywidualnie — od ustalenia szczegółów i pomiaru, przez wykonanie, aż po montaż. W sprawie bram, ogrodzeń kutych lub innych konstrukcji stalowych zapraszam do kontaktu telefonicznego albo mailowego.',
      linkLabel: 'O mnie',
    },
    contact: {
      heading: 'Kontakt',
      intro: 'Skontaktuj się z nami, aby omówić realizację bramy, ogrodzenia lub konstrukcji stalowej.',
      linkLabel: 'Kontakt',
      phoneLabel: 'Telefon',
      emailLabel: 'E-mail',
      addressLabel: 'Adres',
      mapLabel: 'Lokalizacja firmy Majlo',
      googleProfileLabel: 'Zobacz profil firmy w Google',
      phoneInputLabel: 'Numer telefonu',
      emailInputLabel: 'Adres e-mail',
      messageInputLabel: 'Wiadomość',
      messagePlaceholder: 'Napisz wiadomość',
      contactMethodError: 'Podaj numer telefonu lub adres e-mail.',
      sendLabel: 'Wyślij wiadomość',
      privacyConsent: 'Zapoznałem(-am) się z polityką prywatności.',
    },
    privacy: {
      heading: 'Polityka prywatności',
      linkLabel: 'Polityka prywatności',
      sections: [
        {
          heading: 'Administrator danych',
          text:
            'Administratorem danych osobowych jest Majlo Leszek Kniejski, ul. Zwycięstwa 195b, 43-178 Ornontowice, NIP 6351723253. Kontakt: +48 695 298 643, leszekkniejski@gmail.com.',
        },
        {
          heading: 'Kontakt i formularz',
          text:
            'Dane podane w formularzu, takie jak numer telefonu, adres e-mail i treść wiadomości, są wykorzystywane wyłącznie do odpowiedzi na zapytanie i przygotowania oferty. Podanie numeru telefonu lub adresu e-mail jest dobrowolne, ale co najmniej jedna z tych informacji jest potrzebna do odpowiedzi.',
        },
        {
          heading: 'Podstawa i czas przechowywania',
          text:
            'Podstawą przetwarzania danych jest podjęcie działań na żądanie osoby przed zawarciem umowy lub prawnie uzasadniony interes administratora. Dane są przechowywane przez czas potrzebny do obsługi zapytania, a następnie przez okres wymagany przepisami lub do czasu przedawnienia ewentualnych roszczeń.',
        },
        {
          heading: 'Odbiorcy i zewnętrzne usługi',
          text:
            'Wiadomości mogą być obsługiwane przez dostawcę poczty elektronicznej. Strona korzysta także z Google Maps i Google Fonts, które mogą przetwarzać dane techniczne, takie jak adres IP, zgodnie z własnymi zasadami prywatności.',
        },
        {
          heading: 'Prawa użytkownika',
          text:
            'Osobie, której dane dotyczą, przysługuje prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia danych oraz wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych.',
        },
      ],
    },
    projects: {
      eyebrow: 'Majlo · Ornontowice',
      heading: 'Realizacje',
      intro:
        'Ogrodzenia, bramy z automatyką, balustrady, schody zewnętrzne i wewnętrzne, altany, wiaty oraz usługi spawalniczo-ślusarskie na wymiar.',
      items: [
        {
          id: 'proj-1',
          title: 'Schody zewnętrzne',
          summary: 'Schody zewnętrzne wykonane na wymiar.',
        },
        {
          id: 'proj-2',
          title: 'Balustrady kute',
          summary: 'Dekoracyjne balustrady kute wykonane na zamówienie.',
        },
        {
          id: 'proj-3',
          title: 'Tarasy',
          summary: 'Stalowe konstrukcje i wykończenia tarasów.',
        },
        {
          id: 'proj-4',
          title: 'Altany',
          summary: 'Altany wykonane z trwałych konstrukcji stalowych.',
        },
        {
          id: 'proj-5',
          title: 'Bramy skrzydłowe',
          summary: 'Bramy skrzydłowe wykonane na wymiar.',
        },
        {
          id: 'proj-10',
          title: 'Bramy przesuwne',
          summary: 'Bramy przesuwne wykonane na wymiar.',
        },
        {
          id: 'proj-6',
          title: 'Schody wewnętrzne',
          summary: 'Schody wewnętrzne dopasowane do wnętrza budynku.',
        },
        {
          id: 'proj-7',
          title: 'Poręcze',
          summary: 'Poręcze i uchwyty stalowe lub drewniane wykonane na wymiar.',
        },
        {
          id: 'proj-8',
          title: 'Ogrodzenia',
          summary: 'Ogrodzenia wykonane zgodnie z projektem i zamówieniem klienta.',
        },
        {
          id: 'proj-9',
          title: 'Ławki i meble ogrodowe',
          summary: 'Ławki, stoły, paleniska i inne stalowe meble ogrodowe na zamówienie.',
        },
      ],
    },
    footer: {
      tagline:
        'Ślusarstwo, spawanie, automatyka, altany i wiaty, schody zewnętrzne i wewnętrzne, balustrady oraz ogrodzenia.',
      contactHeading: 'Kontakt',
      rights: 'Wszelkie prawa zastrzeżone.',
      mapLabel: 'Lokalizacja firmy Majlo',
      googleProfileLabel: 'Zobacz profil firmy w Google',
      privacyLabel: 'Polityka prywatności',
    },
  },
  de: {
    meta: {
      title: 'Majlo Leszek Kniejski — Zäune, Tore, Geländer, Schweißen & Schmiedearbeiten',
      description:
        'Majlo Leszek Kniejski (Ornontowice) — Zäune, Tore, Geländer, Automatisierung, Schweißen und Schmiedearbeiten nach Maß.',
    },
    header: {
      homeAriaLabel: 'Majlo — Startseite',
      langSwitchAriaLabel: 'Sprachauswahl',
    },
    services: {
      heading: 'Leistungen',
      text:
        'Majlo fertigt Tore und Zäune nach Maß und auf Bestellung. Anfahrt und Montage in ganz Polen sowie in Deutschland. Unser Unternehmen befindet sich in Ornontowice, ul. Zwycięstwa 195b. Kontakt: +48 695 298 643.',
    },
    gallery: {
      heading: 'Galerie',
      intro: 'Ausgewählte Projekte von Majlo.',
      linkLabel: 'Galerie',
    },
    about: {
      heading: 'Über mich',
      text:
        'Mein Name ist Leszek Kniejski und ich führe die Firma Majlo in Ornontowice. Ich fertige Tore und Zäune nach Maß, passend zum Gebäude, Grundstück und den Vorstellungen des Kunden. Dazu gehören Schmiedezäune, Schiebetore und Doppelflügeltore sowie Geländer, Handläufe, Außen- und Innentreppen, Terrassen, Gartenlauben und Stahlgartenmöbel. Ich betreue Kunden in Ornontowice, Mikołów, Gliwice, Tychy und in ganz Schlesien. Anfahrt und Montage sind außerdem in ganz Polen und in Deutschland möglich. Jede Arbeit wird individuell geplant — von der Beratung und dem Aufmaß über die Fertigung bis zur Montage.',
      linkLabel: 'Über mich',
    },
    contact: {
      heading: 'Kontakt',
      intro: 'Kontaktieren Sie uns, um Ihr Tor, Ihren Zaun oder Ihre Stahlkonstruktion zu besprechen.',
      linkLabel: 'Kontakt',
      phoneLabel: 'Telefon',
      emailLabel: 'E-Mail',
      addressLabel: 'Adresse',
      mapLabel: 'Standort der Firma Majlo',
      googleProfileLabel: 'Unternehmensprofil bei Google ansehen',
      phoneInputLabel: 'Telefonnummer',
      emailInputLabel: 'E-Mail-Adresse',
      messageInputLabel: 'Nachricht',
      messagePlaceholder: 'Ihre Nachricht',
      contactMethodError: 'Geben Sie eine Telefonnummer oder E-Mail-Adresse an.',
      sendLabel: 'Nachricht senden',
      privacyConsent: 'Ich habe die Datenschutzerklärung gelesen.',
    },
    privacy: {
      heading: 'Datenschutzerklärung',
      linkLabel: 'Datenschutzerklärung',
      sections: [
        {
          heading: 'Verantwortlicher',
          text:
            'Verantwortlicher für personenbezogene Daten ist Majlo Leszek Kniejski, ul. Zwycięstwa 195b, 43-178 Ornontowice, Polen. Kontakt: +48 695 298 643, leszekkniejski@gmail.com.',
        },
        {
          heading: 'Kontaktformular',
          text:
            'Daten aus dem Formular, darunter Telefonnummer, E-Mail-Adresse und Nachricht, werden ausschließlich zur Beantwortung der Anfrage und zur Erstellung eines Angebots verwendet.',
        },
        {
          heading: 'Rechtsgrundlage und Speicherdauer',
          text:
            'Die Verarbeitung erfolgt zur Bearbeitung einer Anfrage vor einem möglichen Vertragsschluss oder aufgrund eines berechtigten Interesses. Die Daten werden nur so lange gespeichert, wie es für die Anfrage erforderlich ist oder gesetzliche Aufbewahrungsfristen gelten.',
        },
        {
          heading: 'Externe Dienste',
          text:
            'Nachrichten können durch einen E-Mail-Anbieter verarbeitet werden. Die Website nutzt außerdem Google Maps und Google Fonts, die technische Daten wie die IP-Adresse nach ihren eigenen Datenschutzbestimmungen verarbeiten können.',
        },
        {
          heading: 'Ihre Rechte',
          text:
            'Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Beschwerde bei der zuständigen Datenschutzbehörde.',
        },
      ],
    },
    projects: {
      eyebrow: 'Majlo · Ornontowice',
      heading: 'Realisierungen',
      intro:
        'Zäune, Einfahrtstore mit Antrieb, Geländer, Außen- und Innentreppen, Carports, Überdachungen sowie Schweiß- und Schmiedearbeiten nach Maß.',
      items: [
        {
          id: 'proj-1',
          title: 'Außentreppen',
          summary: 'Außentreppen nach Maß.',
        },
        {
          id: 'proj-2',
          title: 'Schmiedegeländer',
          summary: 'Dekorative Schmiedegeländer nach Maß.',
        },
        {
          id: 'proj-3',
          title: 'Terrassen',
          summary: 'Stahlkonstruktionen und Ausführungen für Terrassen.',
        },
        {
          id: 'proj-4',
          title: 'Gartenlauben',
          summary: 'Gartenlauben mit stabilen Stahlkonstruktionen.',
        },
        {
          id: 'proj-5',
          title: 'Doppelflügeltore',
          summary: 'Doppelflügeltore nach Maß.',
        },
        {
          id: 'proj-10',
          title: 'Schiebetore',
          summary: 'Schiebetore nach Maß.',
        },
        {
          id: 'proj-6',
          title: 'Innentreppe',
          summary: 'Innentreppe passend zur Architektur des Gebäudes.',
        },
        {
          id: 'proj-7',
          title: 'Handläufe',
          summary: 'Stahlhandläufe und Griffe nach Maß.',
        },
        {
          id: 'proj-8',
          title: 'Zäune',
          summary: 'Zäune nach Planung und Kundenwunsch.',
        },
        {
          id: 'proj-9',
          title: 'Bänke und Gartenmöbel',
          summary: 'Bänke und andere Gartenmöbel aus Stahl nach Maß.',
        },
      ],
    },
    footer: {
      tagline:
        'Geländer, Automatisierung, Tore, Zäune, Schweißen und Schmiedearbeiten aus einer Hand.',
      contactHeading: 'Kontakt',
      rights: 'Alle Rechte vorbehalten.',
      mapLabel: 'Standort der Firma Majlo',
      googleProfileLabel: 'Unternehmensprofil bei Google ansehen',
      privacyLabel: 'Datenschutzerklärung',
    },
  },
  en: {
    meta: {
      title: 'Majlo Leszek Kniejski — Fences, gates, railings and steelwork',
      description:
        'Majlo Leszek Kniejski — custom fences, gates, railings, stairs, steel structures, welding and metalwork.',
    },
    header: {
      homeAriaLabel: 'Majlo — Home',
      langSwitchAriaLabel: 'Language selection',
    },
    services: {
      heading: 'Services',
      text:
        'Majlo makes custom gates and fences to order. We provide travel and installation throughout Poland and Germany. The company is located in Ornontowice at ul. Zwycięstwa 195b. Contact: +48 695 298 643.',
    },
    gallery: {
      heading: 'Gallery',
      intro: 'Selected Majlo projects.',
      linkLabel: 'Gallery',
    },
    about: {
      heading: 'About me',
      text:
        'My name is Leszek Kniejski and I run Majlo in Ornontowice, Poland. I make custom gates and fences tailored to the building, property and customer requirements. My work includes forged fences, sliding gates and swing gates, as well as railings, handrails, outdoor and indoor stairs, terraces, gazebos and steel garden furniture. I serve customers in Ornontowice, Mikołów, Gliwice, Tychy and throughout Silesia. Travel and installation are also available across Poland and in Germany. Each project is handled individually, from consultation and measurements through fabrication to installation.',
      linkLabel: 'About me',
    },
    contact: {
      heading: 'Contact',
      intro: 'Contact us to discuss your gate, fence or steel structure project.',
      linkLabel: 'Contact',
      phoneLabel: 'Phone',
      emailLabel: 'E-mail',
      addressLabel: 'Address',
      mapLabel: 'Majlo company location',
      googleProfileLabel: 'View company profile on Google',
      phoneInputLabel: 'Phone number',
      emailInputLabel: 'E-mail address',
      messageInputLabel: 'Message',
      messagePlaceholder: 'Write your message',
      contactMethodError: 'Enter a phone number or e-mail address.',
      sendLabel: 'Send message',
      privacyConsent: 'I have read the privacy policy.',
    },
    privacy: {
      heading: 'Privacy policy',
      linkLabel: 'Privacy policy',
      sections: [
        {
          heading: 'Data controller',
          text:
            'The data controller is Majlo Leszek Kniejski, ul. Zwycięstwa 195b, 43-178 Ornontowice, Poland. Contact: +48 695 298 643, leszekkniejski@gmail.com.',
        },
        {
          heading: 'Contact form',
          text:
            'Data submitted through the form, including a phone number, e-mail address and message, is used only to answer the enquiry and prepare an offer.',
        },
        {
          heading: 'Legal basis and retention',
          text:
            'Data is processed to respond to an enquiry before a possible contract or on the basis of the controller’s legitimate interest. Data is kept only for as long as needed to handle the enquiry or as required by law.',
        },
        {
          heading: 'External services',
          text:
            'Messages may be processed by an e-mail provider. The website also uses Google Maps and Google Fonts, which may process technical data such as an IP address under their own privacy policies.',
        },
        {
          heading: 'Your rights',
          text:
            'You have the right to access, correct and delete your data, restrict processing, transfer data and lodge a complaint with the relevant data protection authority.',
        },
      ],
    },
    projects: {
      eyebrow: 'Majlo · Ornontowice',
      heading: 'Projects',
      intro:
        'Fences, gates, railings, outdoor and indoor stairs, gazebos, canopies, welding and custom metalwork.',
      items: [
        { id: 'proj-1', title: 'Outdoor stairs', summary: 'Custom-made outdoor stairs.' },
        { id: 'proj-2', title: 'Forged railings', summary: 'Decorative forged railings made to order.' },
        { id: 'proj-3', title: 'Terraces', summary: 'Steel terrace structures and finishes.' },
        { id: 'proj-4', title: 'Gazebos', summary: 'Gazebos made with durable steel structures.' },
        { id: 'proj-5', title: 'Swing gates', summary: 'Custom-made swing gates.' },
        { id: 'proj-10', title: 'Sliding gates', summary: 'Custom-made sliding gates.' },
        { id: 'proj-6', title: 'Indoor stairs', summary: 'Indoor stairs matched to the building interior.' },
        { id: 'proj-7', title: 'Handrails', summary: 'Steel or wooden handrails and handles made to measure.' },
        { id: 'proj-8', title: 'Fences', summary: 'Fences made according to the customer’s design and order.' },
        {
          id: 'proj-9',
          title: 'Benches and garden furniture',
          summary: 'Benches, tables, fire pits and other custom steel garden furniture.',
        },
      ],
    },
    footer: {
      tagline: 'Metalwork, welding, gates, fences, railings and steel structures made to measure.',
      contactHeading: 'Contact',
      rights: 'All rights reserved.',
      mapLabel: 'Majlo company location',
      googleProfileLabel: 'View company profile on Google',
      privacyLabel: 'Privacy policy',
    },
  },
};
