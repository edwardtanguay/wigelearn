// Curated Wirtschaft und Gesellschaft (wigelearn) exam preparation content (German, Du-Form, generic UI).
// Stored separately from js/data-resources.js so `npm run pd` never overwrites it.
window.WIGE_LEARNING = {
  meta: {
    subject: "Wirtschaft und Gesellschaft",
    program: "Berufsschule – Klausurvorbereitung",
    examTitle: "Klausur: Sozialversicherungen & Bürgergeld",
    version: "1.0.0"
  },

  topics: [
    {
      id: "krankenversicherung",
      title: "Krankenversicherung (GKV)",
      subtitle: "Solidaritätsprinzip, Eigenverantwortung, Krankenkassen und Zuzahlungen",
      image: "assets/images/krankenversicherung.jpg",
      imageAlt: "Stethoskop und Brille auf einem dunklen Schiefer-Schreibtisch in ruhiger Lichtstimmung",
      estimatedMinutes: 25,
      keyNumbers: [
        { label: "Gesetzliche Krankenkassen", value: "über 90" },
        { label: "Krankenhaus-Zuzahlung", value: "10 € / Tag" },
        { label: "Zuzahlung max. pro Jahr", value: "28 Tage (280 €)" },
        { label: "Grundprinzip", value: "Solidaritätsprinzip" }
      ],
      summary: {
        intro: "Die gesetzliche Krankenversicherung (GKV) ist neben der Rentenversicherung ein zentraler Baustein des deutschen Sozialversicherungssystems. Sie erhält die Gesundheit der Versicherten und sichert im Krankheitsfall die medizinische Versorgung nach dem Solidaritätsprinzip ab.",
        sections: [
          {
            heading: "1. Aufgaben & Leistungen der GKV",
            bullets: [
              "Ziel: Gesundheit der Versicherten erhalten und im Krankheitsfall die notwendige medizinische Versorgung sicherstellen.",
              "Übernommene Leistungen (vollständig oder anteilig): Arztbesuche, Krankenhausaufenthalte, Operationen, Vorsorgeuntersuchungen sowie Arznei-, Heil- und Hilfsmittel.",
              "Fallbeispiel Kathrin (15 Jahre, Blinddarmentzündung): Die Krankenkasse bezahlt Hausärztin, Krankenhausaufenthalt, Operation, Medikamente und Nachuntersuchungen. Selbst zu tragen ist lediglich die gesetzliche Zuzahlung im Krankenhaus (10 €/Tag, maximal 28 Tage/Jahr)."
            ]
          },
          {
            heading: "2. Solidaritätsprinzip & Eigenverantwortung",
            bullets: [
              "Solidaritätsprinzip: Alle Versicherten zahlen denselben prozentualen Anteil ihres Einkommens als Beitrag. Wer mehr verdient, zahlt in Euro mehr — im Krankheitsfall erhalten aber alle die gleichen notwendigen Leistungen.",
              "Eigenverantwortung: Durch Reformen beteiligen sich Versicherte heute stärker an bestimmten Leistungen (z. B. Zuzahlungen für Medikamente, Heil- und Hilfsmittel oder Krankenhausaufenthalte).",
              "Vorteile der Eigenverantwortung: Entlastet die Gemeinschaft finanziell, fördert gesundheitsbewusstes Verhalten und Vorsorge und verhindert unnötige Inanspruchnahme von Leistungen."
            ]
          },
          {
            heading: "3. Organisation & Träger der GKV",
            bullets: [
              "Träger der gesetzlichen Krankenversicherung sind die Krankenkassen — in Deutschland gibt es über 90 gesetzliche Krankenkassen.",
              "Wichtige Kassenarten: Allgemeine Ortskrankenkassen (AOK), Ersatzkassen (z. B. Techniker Krankenkasse, Barmer) und Betriebskrankenkassen (BKK)."
            ],
            table: {
              headers: ["Kassenart", "Beispiele / Merkmal"],
              rows: [
                ["Allgemeine Ortskrankenkassen (AOK)", "Regional organisierte gesetzliche Krankenkassen"],
                ["Ersatzkassen", "z. B. Techniker Krankenkasse (TK), Barmer"],
                ["Betriebskrankenkassen (BKK)", "Ursprünglich für einzelne Unternehmen gegründet, heute oft bundesweit geöffnet"]
              ]
            }
          }
        ],
        examTraps: [
          {
            title: "Wer mehr zahlt, bekommt bessere Leistungen?",
            explanation: "Falsch! Genau das unterscheidet das Solidaritätsprinzip der GKV vom Äquivalenzprinzip: Beiträge richten sich nach dem Einkommen, Leistungen aber ausschließlich nach dem medizinischen Bedarf."
          },
          {
            title: "Krankenhaus-Zuzahlung unbegrenzt?",
            explanation: "Nein! Die gesetzliche Zuzahlung beträgt 10 € pro Tag im Krankenhaus, ist aber auf maximal 28 Tage pro Kalenderjahr (also höchstens 280 €) begrenzt."
          }
        ]
      }
    },

    {
      id: "pflegeversicherung",
      title: "Pflegeversicherung (SPV)",
      subtitle: "5 Pflegegrade, Medizinischer Dienst, Finanzierung, Kinderlosenzuschlag und Leistungen 2025",
      image: "assets/images/pflegeversicherung.jpg",
      imageAlt: "Helfende Hand einer Pflegeperson hält behutsam die Hand eines älteren Menschen am Fenster",
      estimatedMinutes: 25,
      keyNumbers: [
        { label: "Einführung", value: "1995" },
        { label: "Pflegegrade (seit 2017)", value: "1 bis 5" },
        { label: "Kinderlosenzuschlag (ab 23)", value: "+ 0,6 %" },
        { label: "Pflegesachleistung Grad 2–5", value: "760 € – 2.200 €" },
        { label: "Entlastungsbetrag Grad 1", value: "125 € / Monat" }
      ],
      summary: {
        intro: "Die soziale Pflegeversicherung (SPV) wurde 1995 als fünfte Säule der deutschen Sozialversicherung eingeführt, um das finanzielle Risiko einer Pflegebedürftigkeit abzusichern — ausgelöst durch Alter, Krankheit oder Unfall.",
        sections: [
          {
            heading: "1. Versicherungspflicht, Finanzierung & Ziele",
            bullets: [
              "Automatische Absicherung: Alle gesetzlich Krankenversicherten sind automatisch auch in der sozialen Pflegeversicherung (SPV) versichert („Pflegeversicherung folgt Krankenversicherung“).",
              "Finanzierung: Arbeitgeber und Arbeitnehmer teilen sich den Grundbeitrag je zur Hälfte. Kinderlose zahlen ab dem 23. Lebensjahr einen allein zu tragenden Zuschlag von 0,6 %.",
              "Ziele: Finanzielle Absicherung bei Pflegebedürftigkeit, Entlastung der Familien/Angehörigen, Vorrang häuslicher Pflege vor stationärer Pflege („ambulant vor stationär“) sowie Unterstützung von Pflegepersonen durch Geldleistungen, Beratung und Kurse.",
              "Wichtig (Teilkasko-Prinzip): Die Pflegeversicherung übernimmt Pflegekosten nur teilweise. Kosten für Unterkunft und Verpflegung im Pflegeheim müssen Versicherte selbst tragen."
            ]
          },
          {
            heading: "2. Begutachtung & die 5 Pflegegrade (Stand 2025)",
            bullets: [
              "Vor Leistungsbeginn prüft der Medizinische Dienst (MD) den individuellen Hilfebedarf.",
              "Seit 2017 gibt es keine „Pflegestufen“ mehr, sondern 5 Pflegegrade (1–5). Bewertet wird, wie selbstständig eine Person noch ist — z. B. bei Körperpflege, Ernährung, Mobilität und sozialer Teilhabe.",
              "Wahlrecht in der häuslichen Pflege: Versicherte können zwischen Pflegesachleistungen (ambulanter Pflegedienst) und Pflegegeld (private Pflege durch Angehörige) wählen oder beides kombinieren."
            ],
            table: {
              headers: ["Pflegegrad", "Beeinträchtigung der Selbstständigkeit", "Beispielhafte Leistung (häuslich, Stand 2025)"],
              rows: [
                ["Pflegegrad 1", "geringe Beeinträchtigung", "125 € Entlastungsbetrag"],
                ["Pflegegrad 2", "erhebliche Beeinträchtigung", "760 € Pflegesachleistung"],
                ["Pflegegrad 3", "schwere Beeinträchtigung", "1.430 € Pflegesachleistung"],
                ["Pflegegrad 4", "schwerste Beeinträchtigung", "1.780 € Pflegesachleistung"],
                ["Pflegegrad 5", "schwerste Beeinträchtigung mit besonderen Anforderungen", "2.200 € Pflegesachleistung"]
              ]
            }
          },
          {
            heading: "3. Entwicklung der Pflegebedürftigkeit",
            bullets: [
              "Seit 1995 ist die Zahl der Pflegebedürftigen in Deutschland stark gestiegen.",
              "Hauptgründe: Steigende Lebenserwartung, alternde Gesellschaft (demografischer Wandel), medizinischer Fortschritt sowie die Reform 2017 (Einbeziehung von Menschen mit Demenz und psychischen Einschränkungen durch die neuen Pflegegrade)."
            ]
          }
        ],
        examTraps: [
          {
            title: "„Pflegestufen“ statt „Pflegegrade“ schreiben",
            explanation: "Achtung in der Klausur: Seit 2017 gelten 5 Pflegegrade (1–5), nicht mehr die alten 3 Pflegestufen! Maßstab ist heute die Selbstständigkeit, nicht nur die Pflegeminuten."
          },
          {
            title: "Übernimmt die SPV alle Heimkosten?",
            explanation: "Nein! Die Pflegeversicherung ist eine Teilabsicherung. Unterkunft und Verpflegung im Pflegeheim müssen Versicherte selbst bezahlen."
          }
        ]
      }
    },

    {
      id: "unfallversicherung",
      title: "Unfallversicherung (GUV)",
      subtitle: "Arbeits- & Wegeunfälle, Berufskrankheiten, reine Arbeitgeberfinanzierung und Berufsgenossenschaften",
      image: "assets/images/unfallversicherung.jpg",
      imageAlt: "Schutzhelm und Arbeitshandschuhe auf einer dunklen Stahlwerkbank",
      estimatedMinutes: 25,
      keyNumbers: [
        { label: "Beitrag Arbeitnehmer", value: "0 % (allein Arbeitgeber)" },
        { label: "Arbeitsunfälle 1995 → 2024", value: "1,7 Mio. → ~780.000" },
        { label: "Tödliche Unfälle 1995 → 2024", value: "~1.500 → ~420" },
        { label: "Träger", value: "BG & Unfallkassen" }
      ],
      summary: {
        intro: "Die gesetzliche Unfallversicherung (GUV) schützt Menschen vor den Folgen von Arbeitsunfällen, Wegeunfällen und Berufskrankheiten — und hat eine wichtige Besonderheit bei der Finanzierung: Versicherte zahlen selbst keine Beiträge.",
        sections: [
          {
            heading: "1. Wovor schützt die GUV & welche Leistungen bietet sie?",
            bullets: [
              "Schutzbereich: Arbeitsunfälle (während Arbeit/Ausbildung/Schule), Wegeunfälle (direkter Weg zur oder von Arbeit/Schule) sowie anerkannte Berufskrankheiten.",
              "Leistungen: Kostenübernahme für ärztliche Behandlung, Medikamente und Rehabilitation; medizinische, berufliche und soziale Wiedereingliederung (z. B. Umschulungen); finanzielle Unterstützung bei Arbeitsunfähigkeit; Unfallrente bei bleibender Erwerbsminderung; Hinterbliebenenrente und Sterbegeld im Todesfall.",
              "Oberstes Ziel: Gesundheit und Arbeitsfähigkeit so weit wie möglich wiederherstellen und dauerhafte Beeinträchtigungen vermeiden („Reha vor Rente“)."
            ]
          },
          {
            heading: "2. Versicherter Personenkreis, Finanzierung & Träger",
            bullets: [
              "Gesetzlich unfallversichert sind: Arbeitnehmerinnen und Arbeitnehmer, Auszubildende, Schülerinnen und Schüler (Unterricht, Schulsport, Schulweg), Studierende, Kinder in Kindertageseinrichtungen, ehrenamtlich Tätige (z. B. Feuerwehr, Vereine, Hilfsorganisationen) sowie Helfer bei Unglücksfällen/Katastrophen.",
              "Besonderheit Finanzierung: Im Gegensatz zu den anderen Sozialversicherungen zahlen die Versicherten 0 € Beitrag! Die Beiträge tragen allein die Arbeitgeber bzw. der jeweilige Träger (Schule, Gemeinde, Verein).",
              "Träger: Berufsgenossenschaften (BG, nach Branchen für Betriebe) und Unfallkassen (meist Unfallkasse des Bundeslandes für Schulen und öffentliche Einrichtungen)."
            ],
            table: {
              headers: ["Merkmal", "Gesetzliche Unfallversicherung (GUV)"],
              rows: [
                ["Beitragszahler", "Ausschließlich Arbeitgeber bzw. öffentliche Träger (0 % für Versicherte)"],
                ["Träger (Betriebe)", "Branchenspezifische Berufsgenossenschaften (BG)"],
                ["Träger (Schulen/ÖD)", "Unfallkassen der Bundesländer / Kommunen"],
                ["Versicherte Ereignisse", "Arbeitsunfälle, direkte Wegeunfälle, Berufskrankheiten"]
              ]
            }
          },
          {
            heading: "3. Entwicklung der Arbeitsunfälle (1995–2024)",
            bullets: [
              "Arbeitsunfälle insgesamt: deutlicher Rückgang von rund 1,7 Millionen (1995) auf etwa 780.000 (2024).",
              "Tödliche Arbeitsunfälle: starker Rückgang von rund 1.500 (1995) auf etwa 420 (2024).",
              "Gründe für den Rückgang: Besserer Arbeitsschutz und strengere Sicherheitsvorschriften, technische Verbesserungen und Automatisierung sowie regelmäßige Sicherheitsunterweisungen und Prävention durch die Berufsgenossenschaften."
            ]
          }
        ],
        examTraps: [
          {
            title: "Teilen sich Arbeitgeber und Arbeitnehmer den Unfall-Beitrag?",
            explanation: "Falsch! Das ist die beliebteste Klausurfalle: Nur in der gesetzlichen Unfallversicherung zahlen die Versicherten gar nichts — ausschließlich der Arbeitgeber bzw. Träger zahlt."
          },
          {
            title: "Gilt der Wegeunfall auch bei privaten Umwegen?",
            explanation: "Versichert ist grundsätzlich der direkte Weg zwischen Wohnung und Arbeitsstätte bzw. Schule. Private Umwege (z. B. Einkaufen) sind in der Regel nicht mitversichert."
          }
        ]
      }
    },

    {
      id: "rentenversicherung",
      title: "Rentenversicherung (GRV)",
      subtitle: "Generationenvertrag, Beitragssatz 18,6 %, Rentenniveau 48 % und demografischer Wandel",
      image: "assets/images/rentenversicherung.jpg",
      imageAlt: "Mechanische Armbanduhr, Lesebrille und Notizbuch auf dunklem Holztisch",
      estimatedMinutes: 25,
      keyNumbers: [
        { label: "Beitragssatz (Stand 2025)", value: "18,6 % (je 9,3 %)" },
        { label: "Durchschn. Rentenniveau", value: "ca. 48 % vom Brutto" },
        { label: "Finanzierungsprinzip", value: "Generationenvertrag" },
        { label: "Herausforderung", value: "Demografischer Wandel" }
      ],
      summary: {
        intro: "Die gesetzliche Rentenversicherung (GRV) sichert Menschen im Alter ab und beruht auf der Solidarität zwischen den Generationen. Durch den demografischen Wandel steht das Umlageverfahren vor großen Herausforderungen.",
        sections: [
          {
            heading: "1. Der Generationenvertrag (Umlageverfahren)",
            bullets: [
              "Funktionsweise: Die heutigen Berufstätigen finanzieren mit ihren laufenden Beiträgen direkt die Renten der heutigen Rentnerinnen und Rentner.",
              "Wenn die heutigen Berufstätigen später selbst in Rente gehen, werden ihre Renten wiederum von der nächsten arbeitenden Generation gezahlt.",
              "Voraussetzung: Das System funktioniert nur stabil, wenn genügend Menschen erwerbstätig sind und Beiträge einzahlen."
            ]
          },
          {
            heading: "2. Beiträge, Rentenhöhe & zusätzliche Vorsorge (Stand 2025)",
            bullets: [
              "Beitragssatz 2025: 18,6 % des Bruttolohns — Arbeitnehmer und Arbeitgeber zahlen jeweils die Hälfte (je 9,3 %).",
              "Rentenhöhe: Hängt von der Höhe der eingezahlten Beiträge und der Beschäftigungsdauer (Versicherungsjahre) ab.",
              "Rentenniveau: Im Durchschnitt erhalten Rentner etwa 48 % ihres früheren Bruttolohns als gesetzliche Rente (Rechenbeispiel: 2.500 € Brutto × 48 % = 1.200 € Rente).",
              "Zusätzliche Altersvorsorge: Weil die gesetzliche Rente allein den bisherigen Lebensstandard oft nicht hält, ist eine betriebliche oder private Altersvorsorge sehr wichtig."
            ],
            table: {
              headers: ["Größe (Stand 2025)", "Wert / Erklärung"],
              rows: [
                ["Gesamtbeitragssatz GRV", "18,6 % des Bruttolohns"],
                ["Arbeitnehmer-Anteil", "9,3 % des Bruttolohns"],
                ["Arbeitgeber-Anteil", "9,3 % des Bruttolohns"],
                ["Durchschnittliche Rente", "ca. 48 % des früheren Bruttolohns"]
              ]
            }
          },
          {
            heading: "3. Demografischer Wandel & Karikatur-Analyse",
            bullets: [
              "Altersaufbau der Bevölkerung: Immer mehr ältere Menschen (höhere Lebenserwartung, geburtenstarke Jahrgänge gehen in Rente) stehen immer weniger jungen Erwerbstätigen (niedrige Geburtenraten) gegenüber.",
              "Belastung für das Rentensystem: Weniger Beitragszahler müssen mehr Rentner finanzieren — und das über eine längere Rentenbezugsdauer. Folgen sind Druck auf Beitragssätze, Rentenniveau, Renteneintrittsalter und Steuerzuschüsse.",
              "Karikatur-Typik in Klausuren: Häufig tragen wenige junge, angestrengte Menschen eine große Last bzw. viele ältere Menschen auf ihren Schultern — das symbolisiert die wachsende Belastung des Generationenvertrags."
            ]
          }
        ],
        examTraps: [
          {
            title: "Wird mein Rentenbeitrag für mich persönlich angespart?",
            explanation: "Nein! Im Generationenvertrag (Umlageverfahren) wird kein eigenes Sparkonto gefüllt — deine heutigen Beiträge fließen sofort an die heutigen Rentner."
          },
          {
            title: "Arbeitnehmer-Anteil mit Gesamtbeitrag verwechseln",
            explanation: "18,6 % ist der Gesamtbeitrag! Arbeitnehmer und Arbeitgeber zahlen jeweils die Hälfte, also je 9,3 % vom Bruttolohn."
          }
        ]
      }
    },

    {
      id: "arbeitslosenversicherung",
      title: "Arbeitslosenversicherung & Bürgergeld",
      subtitle: "ALG I (60/67 %), Beitrag 2,6 %, Übergang Hartz IV → Bürgergeld, Fördern & Fordern und Regelsätze 2025",
      image: "assets/images/arbeitslosenversicherung.jpg",
      imageAlt: "Aufgeräumter Schreibtisch in der Abenddämmerung mit Leder-Mappe, Füllfederhalter und Laptop",
      estimatedMinutes: 30,
      keyNumbers: [
        { label: "Beitragssatz AV", value: "2,6 % (je 1,3 %)" },
        { label: "ALG I (ohne / mit Kind)", value: "60 % / 67 % Netto" },
        { label: "ALG I Bezugsdauer", value: "i. d. R. 12 Monate" },
        { label: "Bürgergeld Alleinstehende", value: "563 € (Stand 2025)" },
        { label: "Karenzzeit / Schonvermögen", value: "12 Mon. / 40.000 €" }
      ],
      summary: {
        intro: "Die Arbeitslosenversicherung schützt bei Arbeitslosigkeit über das beitragsfinanzierte Arbeitslosengeld I (ALG I). Reicht der Anspruch nicht oder läuft aus, greift das steuerfinanzierte Bürgergeld (seit 2023 Nachfolger von Hartz IV / ALG II) als Grundsicherung.",
        sections: [
          {
            heading: "1. Arbeitslosenversicherung & Arbeitslosengeld I (ALG I)",
            bullets: [
              "Träger: Bundesagentur für Arbeit.",
              "Beitragssatz: 2,6 % vom Bruttolohn — jeweils zur Hälfte (je 1,3 %) von Arbeitgeber und Arbeitnehmer getragen.",
              "Anspruch: Besteht bei Arbeitslosigkeit, wenn man zuvor ausreichend lange in die Arbeitslosenversicherung eingezahlt hat (Versicherungsleistung).",
              "Höhe & Dauer: Etwa 60 % des letzten Nettolohns (67 % mit Kind/Kindern), in der Regel 12 Monate lang gezahlt."
            ]
          },
          {
            heading: "2. Vom Hartz IV zum Bürgergeld (seit 2023)",
            bullets: [
              "Geschichte: Das frühere Arbeitslosengeld II wurde umgangssprachlich „Hartz IV“ genannt — nach Peter Hartz (ehemaliger VW-Mitarbeiter), der im Auftrag der Bundesregierung eine Kommission leitete. Das Parlament beschloss die Hartz-Reform, die 2005 in Kraft trat. Seit 2023 wurde Hartz IV durch das Bürgergeld ersetzt.",
              "Grundprinzip: Das Bürgergeld ist KEINE Versicherungsleistung, sondern eine steuerfinanzierte Grundsicherung für erwerbsfähige, hilfebedürftige Menschen (15 bis 67 Jahre) in Deutschland sowie deren Bedarfsgemeinschaft.",
              "Höhe: Richtet sich nach dem individuellen Bedarf, NICHT nach dem früheren Einkommen. Zusätzlich übernimmt das Jobcenter angemessene Kosten für Unterkunft und Heizung sowie ggf. Kranken- und Pflegeversicherungsbeiträge."
            ],
            table: {
              headers: ["Personengruppe", "Monatlicher Bürgergeld-Regelsatz (Stand 2025)"],
              rows: [
                ["Alleinstehende / Alleinerziehende", "563 €"],
                ["Ehepartner / Partner in Bedarfsgemeinschaft", "506 €"],
                ["Jugendliche (14–17 Jahre)", "471 €"],
                ["Kinder (6–13 Jahre)", "390 €"],
                ["Kinder (0–5 Jahre)", "357 €"]
              ]
            }
          },
          {
            heading: "3. „Fördern und Fordern“, Karenzzeit & U25-Regelung",
            bullets: [
              "Fördern: Individuelle Betreuung durch persönliche Ansprechpartner/Fallmanager, Unterstützung bei Weiterbildung, Bewerbungen und Jobsuche zur langfristigen Arbeitsmarktintegration.",
              "Fordern: Eigeninitiative wird erwartet — zumutbare Arbeit oder Qualifizierungsmaßnahmen müssen angenommen werden. Bei Ablehnung ohne wichtigen Grund kann das Bürgergeld zeitweise gekürzt werden.",
              "Karenzzeit (seit 2023): In den ersten 12 Monaten des Bezugs wird die Wohnung in der Regel als angemessen anerkannt und die Heizkosten voll übernommen; Vermögen bis 40.000 € (erste Person) + 15.000 € (jede weitere Person im Haushalt) bleibt unberücksichtigt.",
              "Junge Menschen unter 25 Jahren (U25): Sollen nach Möglichkeit bei ihren Eltern wohnen bleiben. Ein eigener Haushalt (inkl. Miet- und Heizkosten) wird nur in begründeten Fällen anerkannt (z. B. schwere Konflikte, Ausbildung oder Arbeitsaufnahme an einem anderen Ort)."
            ],
            table: {
              headers: ["Kriterium", "Arbeitslosengeld I (ALG I)", "Bürgergeld"],
              rows: [
                ["Art der Leistung", "Versicherungsleistung", "Steuerfinanzierte Grundsicherung"],
                ["Zuständiger Träger", "Bundesagentur für Arbeit", "Jobcenter"],
                ["Berechnungsgrundlage", "60 % (bzw. 67 % mit Kind) des letzten Nettolohns", "Fester Regelsatz nach Bedarf (z. B. 563 €) + Unterkunft/Heizung"],
                ["Voraussetzung", "Vorherige Beitragszahlung in die AV", "Erwerbsfähig (15–67 J.) und hilfebedürftig"]
              ]
            }
          }
        ],
        examTraps: [
          {
            title: "ALG I vom Brutto statt vom Netto berechnen",
            explanation: "Aufpassen! Der Beitrag zur Arbeitslosenversicherung (2,6 %) wird vom BRUTTOlohn berechnet — das Arbeitslosengeld I (60 % bzw. 67 %) richtet sich aber nach dem letzten NETTOlohn!"
          },
          {
            title: "Bürgergeld als „Sozialversicherung“ bezeichnen",
            explanation: "Falsch! Bürgergeld ist keine Versicherungsleistung, sondern eine steuerfinanzierte Grundsicherung (früher ALG II / Hartz IV). Der vorherige Verdienst spielt dabei keine Rolle."
          }
        ]
      }
    }
  ],

  formulas: [
    {
      id: "f-grv-beitrag",
      category: "Rentenversicherung",
      title: "Rentenversicherungsbeitrag (18,6 %)",
      formula: "Gesamt = Brutto × 0,186  |  AN-Anteil = Brutto × 0,093",
      note: "Arbeitnehmer und Arbeitgeber teilen sich den Beitragssatz (Stand 2025) je zur Hälfte (je 9,3 %).",
      example: "3.000 € Brutto → 558,00 € gesamt, davon 279,00 € AN-Anteil"
    },
    {
      id: "f-grv-rente",
      category: "Rentenversicherung",
      title: "Durchschnittliche gesetzliche Rente (~48 %)",
      formula: "Rente = Bruttolohn × 0,48",
      note: "Faustwert aus dem Unterricht (Stand 2025) bei 45 Versicherungsjahren.",
      example: "2.500 € Brutto × 0,48 = 1.200,00 € Rente"
    },
    {
      id: "f-av-beitrag",
      category: "Arbeitslosenversicherung",
      title: "Arbeitslosenversicherungsbeitrag (2,6 %)",
      formula: "Gesamt = Brutto × 0,026  |  AN-Anteil = Brutto × 0,013",
      note: "Arbeitnehmer und Arbeitgeber zahlen jeweils die Hälfte (je 1,3 % vom Bruttolohn).",
      example: "2.800 € Brutto → 72,80 € gesamt, davon 36,40 € AN-Anteil"
    },
    {
      id: "f-alg1",
      category: "Arbeitslosenversicherung",
      title: "Arbeitslosengeld I (60 % / 67 % vom Netto)",
      formula: "ALG I = Nettolohn × 0,60 (ohne Kind) bzw. × 0,67 (mit Kind)",
      note: "Achtung: Grundlage ist der letzte NETTOlohn, nicht der Bruttolohn! Bezugsdauer i. d. R. 12 Monate.",
      example: "2.000 € Netto (ohne Kind) → 2.000 € × 0,60 = 1.200,00 € ALG I"
    },
    {
      id: "f-buergergeld",
      category: "Bürgergeld",
      title: "Bürgergeld-Bedarfsgemeinschaft (Stand 2025)",
      formula: "Regelbedarf = Summe aller Personen + anerkannte Miete/Heizung",
      note: "Regelsätze 2025: Alleinstehend 563 €, Partner je 506 €, 14–17 J. 471 €, 6–13 J. 390 €, 0–5 J. 357 €.",
      example: "Paar (2 × 506 €) + Kind 8 J. (390 €) = 1.402,00 € Regelbedarf"
    },
    {
      id: "f-gkv-zuzahlung",
      category: "Krankenversicherung",
      title: "Krankenhaus-Zuzahlung (GKV)",
      formula: "Zuzahlung = min(Tage, 28) × 10 €",
      note: "10 € pro Tag im Krankenhaus, aber gedeckelt auf maximal 28 Tage (= 280 €) pro Jahr.",
      example: "35 Tage im Krankenhaus → max. 28 × 10 € = 280,00 €"
    },
    {
      id: "f-spv-zuschlag",
      category: "Pflegeversicherung",
      title: "Kinderlosenzuschlag in der Pflegeversicherung (0,6 %)",
      formula: "Zuschlag = Bruttolohn × 0,006",
      note: "Kinderlose ab dem 23. Lebensjahr zahlen zusätzlich zum halben Grundbeitrag allein 0,6 % vom Brutto.",
      example: "3.200 € Brutto × 0,006 = 19,20 € monatlicher Zuschlag"
    }
  ],

  flashcards: [
    // Krankenversicherung
    {
      id: "fc-kv-1", topic: "krankenversicherung",
      front: "Was bedeutet das „Solidaritätsprinzip“ in der gesetzlichen Krankenversicherung?",
      back: "Alle Versicherten zahlen denselben prozentualen Anteil ihres Einkommens. Wer mehr verdient, zahlt mehr — im Krankheitsfall erhalten aber alle die gleichen notwendigen medizinischen Leistungen.",
      hint: "Einkommen bestimmt den Beitrag, nicht die Leistung."
    },
    {
      id: "fc-kv-2", topic: "krankenversicherung",
      front: "Welche drei bekannten Kassenarten gibt es in der gesetzlichen Krankenversicherung (GKV)?",
      back: "Allgemeine Ortskrankenkassen (AOK), Ersatzkassen (z. B. Techniker Krankenkasse, Barmer) und Betriebskrankenkassen (BKK). Insgesamt gibt es über 90 gesetzliche Krankenkassen.",
      hint: "AOK, Ersatzkassen, BKK"
    },
    {
      id: "fc-kv-3", topic: "krankenversicherung",
      front: "Wie hoch ist die gesetzliche Zuzahlung bei einem Krankenhausaufenthalt?",
      back: "10 Euro pro Tag im Krankenhaus — begrenzt auf maximal 28 Tage pro Jahr (höchstens 280 Euro).",
      hint: "10 € × max. 28 Tage"
    },
    {
      id: "fc-kv-4", topic: "krankenversicherung",
      front: "Warum spielt Eigenverantwortung in der GKV eine wichtige Rolle?",
      back: "Durch Zuzahlungen (z. B. Medikamente, Heil-/Hilfsmittel, Krankenhaus) und gesundheitsbewusstes Verhalten wird die Versichertengemeinschaft finanziell entlastet und unnötige Kosten werden vermieden.",
      hint: "Entlastung der Gemeinschaft & Vorsorge"
    },
    {
      id: "fc-kv-5", topic: "krankenversicherung",
      front: "Welche Leistungen übernimmt die GKV typischerweise im Krankheitsfall (Beispiel Blinddarm-OP)?",
      back: "Ärztliche Behandlung (Hausärztin), Krankenhausaufenthalt, Operation, notwendige Medikamente, Nachuntersuchungen sowie Vorsorge, Heil- und Hilfsmittel.",
      hint: "Medizinische Rundumversorgung"
    },

    // Pflegeversicherung
    {
      id: "fc-pv-1", topic: "pflegeversicherung",
      front: "Wann wurde die soziale Pflegeversicherung eingeführt und wer ist automatisch versichert?",
      back: "Sie wurde 1995 als fünfte Säule eingeführt. Alle gesetzlich Krankenversicherten sind automatisch in der sozialen Pflegeversicherung (SPV) versichert.",
      hint: "1995 — folgt der GKV"
    },
    {
      id: "fc-pv-2", topic: "pflegeversicherung",
      front: "Wie wird die soziale Pflegeversicherung finanziert — und welche Sonderregel gilt für Kinderlose?",
      back: "Arbeitgeber und Arbeitnehmer teilen sich den Grundbeitrag je zur Hälfte. Kinderlose zahlen ab dem 23. Lebensjahr einen alleinigen Zuschlag von 0,6 %.",
      hint: "50/50 + 0,6 % ab 23 Jahren"
    },
    {
      id: "fc-pv-3", topic: "pflegeversicherung",
      front: "Wer prüft die Pflegebedürftigkeit und was hat sich 2017 geändert?",
      back: "Der Medizinische Dienst (MD) prüft den individuellen Hilfebedarf. Seit 2017 gelten fünf Pflegegrade (1–5) statt der früheren Pflegestufen — Maßstab ist die verbliebene Selbstständigkeit.",
      hint: "MD + Selbstständigkeit statt Pflegestufen"
    },
    {
      id: "fc-pv-4", topic: "pflegeversicherung",
      front: "Nenne die 5 Pflegegrade und ihre beispielhaften häuslichen Leistungen (Stand 2025).",
      back: "Grad 1: 125 € Entlastungsbetrag | Grad 2: 760 € | Grad 3: 1.430 € | Grad 4: 1.780 € | Grad 5: 2.200 € (jeweils Pflegesachleistung).",
      hint: "125 / 760 / 1.430 / 1.780 / 2.200 €"
    },
    {
      id: "fc-pv-5", topic: "pflegeversicherung",
      front: "Worin unterscheiden sich Pflegesachleistung und Pflegegeld — und was zahlt man im Pflegeheim selbst?",
      back: "Pflegesachleistung bezahlt einen ambulanten Pflegedienst; Pflegegeld unterstützt die private Pflege durch Angehörige (beides kombinierbar). Unterkunft und Verpflegung im Pflegeheim müssen Versicherte selbst tragen.",
      hint: "Pflegedienst vs. Angehörige; Teilkasko im Heim"
    },

    // Unfallversicherung
    {
      id: "fc-uv-1", topic: "unfallversicherung",
      front: "Wovor schützt die gesetzliche Unfallversicherung (GUV)?",
      back: "Vor den Folgen von Arbeitsunfällen, Wegeunfällen (direkter Weg zur/von Arbeit oder Schule) und anerkannten Berufskrankheiten.",
      hint: "3 geschützte Bereiche"
    },
    {
      id: "fc-uv-2", topic: "unfallversicherung",
      front: "Welche besondere Finanzierungsregel gilt in der gesetzlichen Unfallversicherung?",
      back: "Die Versicherten zahlen selbst KEINE Beiträge (0 %). Allein die Arbeitgeber bzw. Träger (z. B. Schulen, Gemeinden, Vereine) finanzieren die GUV.",
      hint: "Alleinige Finanzierung durch Arbeitgeber/Träger"
    },
    {
      id: "fc-uv-3", topic: "unfallversicherung",
      front: "Wer sind die Träger der gesetzlichen Unfallversicherung?",
      back: "Die branchenspezifischen Berufsgenossenschaften (für Betriebe) und die Unfallkassen (z. B. Unfallkasse des Bundeslandes für Schulen und öffentliche Einrichtungen).",
      hint: "BG und Unfallkassen"
    },
    {
      id: "fc-uv-4", topic: "unfallversicherung",
      front: "Welche Personengruppen sind neben Arbeitnehmern gesetzlich unfallversichert?",
      back: "Auszubildende, Schülerinnen und Schüler (auch Schulweg), Studierende, Kinder in Kitas, ehrenamtlich Tätige (z. B. Feuerwehr, Vereine) sowie Helfer bei Unglücksfällen.",
      hint: "Nicht nur Erwerbstätige!"
    },
    {
      id: "fc-uv-5", topic: "unfallversicherung",
      front: "Wie hat sich die Zahl der Arbeitsunfälle in Deutschland von 1995 bis 2024 entwickelt — und warum?",
      back: "Arbeitsunfälle sanken von ca. 1,7 Mio. auf ~780.000; tödliche Unfälle von ~1.500 auf ~420. Gründe: besserer Arbeitsschutz, technische Verbesserungen/Automatisierung, Sicherheitsunterweisungen & Prävention.",
      hint: "Starker Rückgang durch Arbeitsschutz & Technik"
    },

    // Rentenversicherung
    {
      id: "fc-rv-1", topic: "rentenversicherung",
      front: "Erkläre den „Generationenvertrag“ in der gesetzlichen Rentenversicherung.",
      back: "Die heutigen Berufstätigen finanzieren mit ihren Beiträgen die Renten der heutigen Rentner. Wenn sie selbst in Rente gehen, zahlt wiederum die nächste erwerbstätige Generation für sie.",
      hint: "Umlageverfahren zwischen Generationen"
    },
    {
      id: "fc-rv-2", topic: "rentenversicherung",
      front: "Wie hoch ist der Beitragssatz zur gesetzlichen Rentenversicherung (Stand 2025) und wer zahlt ihn?",
      back: "18,6 % des Bruttolohns — Arbeitnehmer und Arbeitgeber zahlen jeweils die Hälfte (je 9,3 %).",
      hint: "18,6 % paritätisch geteilt"
    },
    {
      id: "fc-rv-3", topic: "rentenversicherung",
      front: "Wie hoch ist die durchschnittliche gesetzliche Rente im Vergleich zum früheren Bruttolohn und was folgt daraus?",
      back: "Etwa 48 % des früheren Bruttolohns. Weil dies den Lebensstandard allein oft nicht sichert, ist zusätzliche betriebliche oder private Altersvorsorge sehr wichtig.",
      hint: "Ca. 48 % → zusätzliche Vorsorge nötig"
    },
    {
      id: "fc-rv-4", topic: "rentenversicherung",
      front: "Warum belastet der demografische Wandel die gesetzliche Rentenversicherung?",
      back: "Es gibt immer mehr ältere Menschen (höhere Lebenserwartung) und weniger junge Berufstätige (niedrige Geburtenraten). Weniger Beitragszahler müssen also mehr Rentner länger finanzieren.",
      hint: "Mehr Rentner, weniger Beitragszahler"
    },

    // Arbeitslosenversicherung & Bürgergeld
    {
      id: "fc-av-1", topic: "arbeitslosenversicherung",
      front: "Wie hoch ist der Beitrag zur Arbeitslosenversicherung und wer trägt ihn?",
      back: "2,6 % vom Bruttolohn — jeweils zur Hälfte (je 1,3 %) von Arbeitgeber und Arbeitnehmer getragen. Träger ist die Bundesagentur für Arbeit.",
      hint: "2,6 % vom Brutto (50/50)"
    },
    {
      id: "fc-av-2", topic: "arbeitslosenversicherung",
      front: "Wie hoch ist das Arbeitslosengeld I (ALG I) und wie lange wird es in der Regel gezahlt?",
      back: "Etwa 60 % des letzten Nettolohns (67 % bei Kindern) — in der Regel 12 Monate lang.",
      hint: "60 % / 67 % vom Netto, 12 Monate"
    },
    {
      id: "fc-av-3", topic: "arbeitslosenversicherung",
      front: "Was ist der Hauptunterschied zwischen Arbeitslosengeld I und Bürgergeld?",
      back: "ALG I ist eine beitragsfinanzierte Versicherungsleistung (abhängig vom letzten Nettolohn, Bundesagentur für Arbeit). Bürgergeld ist eine steuerfinanzierte Grundsicherung nach individuellem Bedarf (Jobcenter, früherer Verdienst spielt keine Rolle).",
      hint: "Versicherung vs. steuerfinanzierte Grundsicherung"
    },
    {
      id: "fc-av-4", topic: "arbeitslosenversicherung",
      front: "Was bedeutet das Prinzip „Fördern und Fordern“ beim Bürgergeld?",
      back: "Fördern: individuelle Betreuung (Fallmanager), Hilfe bei Weiterbildung, Bewerbungen & Jobsuche. Fordern: Eigeninitiative, Annahme zumutbarer Arbeit/Qualifizierung — sonst drohen zeitweise Kürzungen.",
      hint: "Unterstützen + Eigeninitiative erwarten"
    },
    {
      id: "fc-av-5", topic: "arbeitslosenversicherung",
      front: "Was gilt in der 12-monatigen Karenzzeit beim Bürgergeld (seit 2023)?",
      back: "Die Wohnung wird in der Regel als angemessen anerkannt, Heizkosten werden voll übernommen und Vermögen bis 40.000 € (erste Person) plus 15.000 € pro weitere Person bleibt unberücksichtigt.",
      hint: "12 Monate Schutz für Wohnung & Vermögen"
    },
    {
      id: "fc-av-6", topic: "arbeitslosenversicherung",
      front: "Welche Bürgergeld-Regelsätze gelten seit Januar 2025?",
      back: "Alleinstehende: 563 € | Partner in Bedarfsgemeinschaft: 506 € | Jugendliche (14–17 J.): 471 € | Kinder (6–13 J.): 390 € | Kinder (0–5 J.): 357 € (zzgl. Unterkunft & Heizung).",
      hint: "563 / 506 / 471 / 390 / 357 €"
    },
    {
      id: "fc-av-7", topic: "arbeitslosenversicherung",
      front: "Welche besondere Bürgergeld-Regelung gilt für junge Menschen unter 25 Jahren?",
      back: "Sie sollen nach Möglichkeit bei den Eltern wohnen bleiben. Ein eigener Haushalt (mit Miet-/Heizkostenübernahme) wird nur in begründeten Fällen anerkannt (z. B. schwere Konflikte, Ausbildung oder Arbeitsaufnahme an einem anderen Ort).",
      hint: "U25-Regelung: Erstauszug nur mit wichtigem Grund"
    }
  ],

  quizQuestions: [
    // Krankenversicherung
    {
      id: "q-kv1", topic: "krankenversicherung", type: "single", difficulty: "basis",
      question: "Nach welchem Grundprinzip funktioniert die gesetzliche Krankenversicherung (GKV)?",
      options: [
        "Äquivalenzprinzip (wer mehr zahlt, erhält bessere medizinische Behandlung)",
        "Solidaritätsprinzip (Beiträge nach Einkommen, gleiche medizinische Versorgung für alle)",
        "Steuerfinanzierungsprinzip (alle Kosten werden direkt aus der Einkommensteuer bezahlt)",
        "Verursacherprinzip (nur wer krank wird, zahlt nachträglich Beiträge)"
      ],
      correctIndex: 1,
      explanation: "In der GKV gilt das Solidaritätsprinzip: Jeder zahlt den gleichen prozentualen Anteil seines Einkommens und erhält im Krankheitsfall die gleiche notwendige Versorgung."
    },
    {
      id: "q-kv2", topic: "krankenversicherung", type: "single", difficulty: "klausur",
      question: "Wie hoch ist die gesetzliche Krankenhaus-Zuzahlung pro Tag und wie viele Tage pro Jahr fällt sie höchstens an?",
      options: [
        "5 € pro Tag, maximal 14 Tage pro Jahr",
        "10 € pro Tag, maximal 28 Tage pro Jahr",
        "15 € pro Tag, maximal 30 Tage pro Jahr",
        "10 € pro Tag ohne jährliche Obergrenze"
      ],
      correctIndex: 1,
      explanation: "Die gesetzliche Zuzahlung im Krankenhaus beträgt 10 € pro Tag, gedeckelt auf maximal 28 Tage pro Kalenderjahr (= max. 280 €)."
    },
    {
      id: "q-kv3", topic: "krankenversicherung", type: "multi", difficulty: "basis",
      question: "Welche der folgenden Krankenkassen gehören zu den gesetzlichen Krankenkassen in Deutschland? (Mehrere Antworten richtig)",
      options: [
        "Allgemeine Ortskrankenkassen (AOK)",
        "Ersatzkassen (z. B. Techniker Krankenkasse, Barmer)",
        "Betriebskrankenkassen (BKK)",
        "Berufsgenossenschaften (BG)"
      ],
      correctIndices: [0, 1, 2],
      explanation: "AOK, Ersatzkassen (TK, Barmer) und BKK sind Träger der gesetzlichen Krankenversicherung. Berufsgenossenschaften sind hingegen Träger der Unfallversicherung."
    },
    {
      id: "q-kv4", topic: "krankenversicherung", type: "numeric", difficulty: "klausur",
      question: "Ein gesetzlich Versicherter liegt im selben Jahr insgesamt 34 Tage im Krankenhaus. Wie viel Euro Krankenhaus-Zuzahlung muss er insgesamt höchstens zahlen?",
      answer: 280, unit: "€", tolerance: 0.01, placeholder: "z. B. 280",
      explanation: "Die Zuzahlung beträgt 10 € pro Tag, ist aber auf maximal 28 Tage pro Jahr begrenzt: 28 × 10 € = 280 € (nicht 340 €!)."
    },

    // Pflegeversicherung
    {
      id: "q-pv1", topic: "pflegeversicherung", type: "single", difficulty: "basis",
      question: "In welchem Jahr wurde die gesetzliche Pflegeversicherung als fünfte Säule der Sozialversicherung eingeführt?",
      options: ["1975", "1985", "1995", "2017"],
      correctIndex: 2,
      explanation: "Die soziale Pflegeversicherung wurde 1995 eingeführt. 2017 erfolgte die Umstellung von Pflegestufen auf 5 Pflegegrade."
    },
    {
      id: "q-pv2", topic: "pflegeversicherung", type: "single", difficulty: "klausur",
      question: "Welchen Beitragszuschlag zahlen Kinderlose ab dem 23. Lebensjahr in der sozialen Pflegeversicherung?",
      options: ["0,2 %", "0,6 %", "1,3 %", "2,6 %"],
      correctIndex: 1,
      explanation: "Während sich Arbeitgeber und Arbeitnehmer den Grundbeitrag teilen, zahlen Kinderlose ab dem 23. Lebensjahr einen zusätzlichen Zuschlag von 0,6 %."
    },
    {
      id: "q-pv3", topic: "pflegeversicherung", type: "single", difficulty: "basis",
      question: "Wer begutachtet den individuellen Hilfebedarf, bevor jemand Leistungen aus der Pflegeversicherung erhält?",
      options: [
        "Das Jobcenter",
        "Die Berufsgenossenschaft",
        "Der Medizinische Dienst (MD)",
        "Die Deutsche Rentenversicherung"
      ],
      correctIndex: 2,
      explanation: "Der Medizinische Dienst (MD) prüft die Selbstständigkeit (z. B. Körperpflege, Ernährung, Mobilität, soziale Teilhabe) und empfiehlt einen Pflegegrad (1–5)."
    },
    {
      id: "q-pv4", topic: "pflegeversicherung", type: "single", difficulty: "klausur",
      question: "Welche Kosten müssen Pflegebedürftige bei einem Aufenthalt im Pflegeheim grundsätzlich selbst tragen?",
      options: [
        "Die Kosten für die Begutachtung durch den Medizinischen Dienst",
        "Unterkunft und Verpflegung im Pflegeheim",
        "Sämtliche medizinischen Behandlungskosten",
        "Es fallen keinerlei Eigenkosten an, da die SPV eine Vollversicherung ist"
      ],
      correctIndex: 1,
      explanation: "Die Pflegeversicherung übernimmt Pflegekosten nur teilweise; Unterkunft und Verpflegung im Pflegeheim müssen Versicherte selbst bezahlen."
    },
    {
      id: "q-pv5", topic: "pflegeversicherung", type: "single", difficulty: "klausur",
      question: "Wie hoch ist die beispielhafte häusliche Pflegesachleistung im Pflegegrad 3 (Stand 2025)?",
      options: ["125 €", "760 €", "1.430 €", "2.200 €"],
      correctIndex: 2,
      explanation: "Stand 2025 (häusliche Pflege): Grad 1 = 125 € Entlastungsbetrag, Grad 2 = 760 €, Grad 3 = 1.430 €, Grad 4 = 1.780 €, Grad 5 = 2.200 €."
    },

    // Unfallversicherung
    {
      id: "q-uv1", topic: "unfallversicherung", type: "single", difficulty: "klausur",
      question: "Wer zahlt die Beiträge zur gesetzlichen Unfallversicherung (GUV)?",
      options: [
        "Arbeitgeber und Arbeitnehmer je zur Hälfte",
        "Ausschließlich die Arbeitnehmer über die Lohnsteuer",
        "Ausschließlich die Arbeitgeber bzw. jeweiligen Träger (z. B. Schulen, Gemeinden, Vereine)",
        "Der Staat zu 100 % aus der Mehrwertsteuer"
      ],
      correctIndex: 2,
      explanation: "Besonderheit der GUV: Die Versicherten zahlen selbst keine Beiträge — die Finanzierung tragen allein die Arbeitgeber bzw. öffentlichen Träger."
    },
    {
      id: "q-uv2", topic: "unfallversicherung", type: "multi", difficulty: "basis",
      question: "Welche Personengruppen sind über die gesetzliche Unfallversicherung geschützt? (Mehrere Antworten richtig)",
      options: [
        "Auszubildende im Betrieb und auf dem direkten Arbeitsweg",
        "Schülerinnen und Schüler im Unterricht und auf dem Schulweg",
        "Ehrenamtlich Tätige z. B. bei der Feuerwehr",
        "Urlauber bei privaten Freizeitunfällen im Hotel"
      ],
      correctIndices: [0, 1, 2],
      explanation: "Arbeitnehmer, Azubis, Schüler, Studierende, Kita-Kinder und Ehrenamtliche sind versichert. Private Freizeitunfälle fallen nicht unter die GUV, sondern unter die GKV."
    },
    {
      id: "q-uv3", topic: "unfallversicherung", type: "single", difficulty: "basis",
      question: "Wer sind die zuständigen Träger der gesetzlichen Unfallversicherung?",
      options: [
        "Ersatzkassen und Betriebskrankenkassen",
        "Berufsgenossenschaften und Unfallkassen",
        "Jobcenter und Bundesagentur für Arbeit",
        "Medizinischer Dienst und Pflegekassen"
      ],
      correctIndex: 1,
      explanation: "Für Betriebe sind die branchenspezifischen Berufsgenossenschaften zuständig, für Schulen und öffentliche Einrichtungen die Unfallkassen."
    },
    {
      id: "q-uv4", topic: "unfallversicherung", type: "multi", difficulty: "klausur",
      question: "Welche Aussagen zur Entwicklung der Arbeitsunfälle (1995–2024) sind richtig? (Mehrere Antworten richtig)",
      options: [
        "Die Zahl der Arbeitsunfälle ist von ca. 1,7 Mio. (1995) auf etwa 780.000 (2024) gesunken.",
        "Die Zahl der tödlichen Arbeitsunfälle hat sich seit 1995 mehr als verdoppelt.",
        "Besserer Arbeitsschutz, Automatisierung und Prävention sind wichtige Gründe für den Rückgang.",
        "Auch die tödlichen Arbeitsunfälle gingen stark zurück (von ca. 1.500 auf rund 420)."
      ],
      correctIndices: [0, 2, 3],
      explanation: "Sowohl Arbeitsunfälle insgesamt (~1,7 Mio. → ~780.000) als auch tödliche Arbeitsunfälle (~1.500 → ~420) sind dank Arbeitsschutz, Technik und Prävention deutlich gesunken."
    },

    // Rentenversicherung
    {
      id: "q-rv1", topic: "rentenversicherung", type: "single", difficulty: "basis",
      question: "Wie funktioniert der „Generationenvertrag“ in der gesetzlichen Rentenversicherung?",
      options: [
        "Jeder Berufstätige spart sein eigenes Geld auf einem persönlichen Rentenkonto an.",
        "Die heutigen Berufstätigen finanzieren mit ihren Beiträgen die Renten der heutigen Rentnerinnen und Rentner.",
        "Eltern verpflichten sich vertraglich, für die Rente ihrer Kinder aufzukommen.",
        "Nur der Staat zahlt die Renten vollständig aus der Mehrwertsteuer."
      ],
      correctIndex: 1,
      explanation: "Im Umlageverfahren (Generationenvertrag) zahlen die heute Erwerbstätigen die laufenden Renten der heutigen Rentner und werden später von der nächsten Generation finanziert."
    },
    {
      id: "q-rv2", topic: "rentenversicherung", type: "single", difficulty: "klausur",
      question: "Wie hoch ist der Beitragssatz zur gesetzlichen Rentenversicherung (Stand 2025) und wie wird er aufgeteilt?",
      options: [
        "18,6 % vom Bruttolohn — Arbeitnehmer und Arbeitgeber zahlen je die Hälfte (je 9,3 %)",
        "18,6 % vom Nettolohn — allein vom Arbeitnehmer gezahlt",
        "12,4 % vom Bruttolohn — allein vom Arbeitgeber gezahlt",
        "2,6 % vom Bruttolohn — je zur Hälfte"
      ],
      correctIndex: 0,
      explanation: "Der Rentenversicherungsbeitrag beträgt 2025 insgesamt 18,6 % des Bruttolohns und wird paritätisch (je 9,3 %) von Arbeitnehmer und Arbeitgeber getragen."
    },
    {
      id: "q-rv3", topic: "rentenversicherung", type: "numeric", difficulty: "klausur",
      question: "Jemand verdient 45 Jahre lang 2.500 € brutto im Monat und erhält im Alter rund 48 % als gesetzliche Rente. Wie hoch ist der monatliche Rentenbetrag in €?",
      answer: 1200, unit: "€", tolerance: 0.5, placeholder: "z. B. 1200",
      explanation: "2.500 € × 48 % (0,48) = 1.200 € gesetzliche Rente pro Monat."
    },
    {
      id: "q-rv4", topic: "rentenversicherung", type: "single", difficulty: "klausur",
      question: "Warum gerät der Generationenvertrag durch den demografischen Wandel unter Druck?",
      options: [
        "Weil es immer mehr junge Erwerbstätige und immer weniger Rentner gibt.",
        "Weil immer weniger junge Beitragszahler immer mehr und länger lebende Rentner finanzieren müssen.",
        "Weil die gesetzliche Rentenversicherung seit 2023 abgeschafft wurde.",
        "Weil Rentner keine Einkommensteuer zahlen müssen."
      ],
      correctIndex: 1,
      explanation: "Steigende Lebenserwartung und niedrige Geburtenraten führen dazu, dass immer weniger Beitragszahler für immer mehr Rentner aufkommen müssen."
    },

    // Arbeitslosenversicherung & Bürgergeld
    {
      id: "q-av1", topic: "arbeitslosenversicherung", type: "single", difficulty: "basis",
      question: "Wie hoch ist der Beitragssatz zur Arbeitslosenversicherung und wie wird er aufgeteilt?",
      options: [
        "2,6 % vom Bruttolohn, je zur Hälfte (1,3 %) von Arbeitgeber und Arbeitnehmer",
        "2,6 % vom Nettolohn, allein vom Arbeitnehmer",
        "6,0 % vom Bruttolohn, allein vom Arbeitgeber",
        "18,6 % vom Bruttolohn, je zur Hälfte"
      ],
      correctIndex: 0,
      explanation: "Der Beitrag zur Arbeitslosenversicherung beträgt 2,6 % vom Bruttolohn und wird paritätisch (je 1,3 %) von Arbeitgeber und Arbeitnehmer gezahlt."
    },
    {
      id: "q-av2", topic: "arbeitslosenversicherung", type: "numeric", difficulty: "klausur",
      question: "Eine Arbeitnehmerin ohne Kinder hatte zuletzt einen Nettolohn von 2.100 €. Wie hoch ist ihr monatliches Arbeitslosengeld I (60 %)?",
      answer: 1260, unit: "€", tolerance: 0.5, placeholder: "z. B. 1260",
      explanation: "Ohne Kinder beträgt das ALG I ca. 60 % des letzten Nettolohns: 2.100 € × 0,60 = 1.260 €."
    },
    {
      id: "q-av3", topic: "arbeitslosenversicherung", type: "single", difficulty: "klausur",
      question: "Welche Aussage zum Bürgergeld (seit 2023) ist RICHTIG?",
      options: [
        "Es ist eine Versicherungsleistung und beträgt 60 % des letzten Nettolohns.",
        "Es ist eine steuerfinanzierte Grundsicherung, deren Höhe sich nach dem individuellen Bedarf richtet.",
        "Nur Personen über 25 Jahre haben Anspruch auf Bürgergeld.",
        "Vermögen muss ab dem ersten Tag komplett aufgebraucht werden."
      ],
      correctIndex: 1,
      explanation: "Bürgergeld ist steuerfinanziert (keine Versicherungsleistung) und richtet sich nach dem individuellen Bedarf. Auch unter 25-Jährige können Anspruch haben (mit besonderen Wohnregeln), und in der 12-monatigen Karenzzeit gilt Schonvermögen bis 40.000 €."
    },
    {
      id: "q-av4", topic: "arbeitslosenversicherung", type: "single", difficulty: "basis",
      question: "Wie hoch ist der monatliche Bürgergeld-Regelsatz für Alleinstehende (Stand 2025)?",
      options: ["471 €", "506 €", "563 €", "610 €"],
      correctIndex: 2,
      explanation: "Stand 2025: Alleinstehende / Alleinerziehende erhalten 563 € monatlich (zzgl. angemessener Kosten für Unterkunft und Heizung)."
    },
    {
      id: "q-av5", topic: "arbeitslosenversicherung", type: "multi", difficulty: "klausur",
      question: "Was gilt in der 12-monatigen Karenzzeit beim Bürgergeld? (Mehrere Antworten richtig)",
      options: [
        "Die Wohnung wird in der Regel als angemessen anerkannt.",
        "Die Heizkosten werden vollständig übernommen.",
        "Vermögen bis 40.000 € für die erste Person (und 15.000 € je weitere) bleibt unberücksichtigt.",
        "Beziehende müssen in dieser Zeit keinerlei Eigeninitiative zeigen und dürfen jede Arbeit grundlos ablehnen."
      ],
      correctIndices: [0, 1, 2],
      explanation: "In der 12-monatigen Karenzzeit werden Wohnung/Heizkosten in der Regel voll anerkannt und Schonvermögen (40.000 € / 15.000 €) geschützt. Das Prinzip „Fördern und Fordern“ gilt jedoch weiterhin."
    },
    {
      id: "q-av6", topic: "arbeitslosenversicherung", type: "single", difficulty: "klausur",
      question: "Wann übernimmt das Jobcenter bei Bürgergeld-Empfängern unter 25 Jahren die Kosten für eine eigene Wohnung?",
      options: [
        "Grundsätzlich immer ab dem 18. Geburtstag ohne weitere Prüfung.",
        "Niemals — unter 25-Jährige erhalten gar kein Bürgergeld.",
        "Nur in begründeten Fällen (z. B. schwere Konflikte, Ausbildung oder Arbeitsaufnahme an einem anderen Ort).",
        "Nur wenn die Eltern mehr als 40.000 € Vermögen besitzen."
      ],
      correctIndex: 2,
      explanation: "Junge Erwachsene unter 25 sollen nach Möglichkeit bei den Eltern wohnen bleiben; ein eigener Haushalt wird nur in begründeten Ausnahmefällen anerkannt."
    }
  ],

  // Interactive Case Assignment (Fallzuordnung) for Rechnen & Fälle-Trainer
  cases: [
    {
      id: "case-1",
      title: "Sturz auf dem direkten Weg zur Berufsschule",
      scenario: "Lukas (18, Auszubildender) rutscht morgens auf dem direkten Fahrradweg zur Berufsschule auf nassem Laub aus und bricht sich das Handgelenk. Wer ist zuständig und wer zahlt die Beiträge für diese Versicherung?",
      correctPillar: "unfallversicherung",
      options: [
        { id: "krankenversicherung", label: "Krankenversicherung (GKV) – Krankenkasse" },
        { id: "pflegeversicherung", label: "Pflegeversicherung (SPV) – Pflegekasse" },
        { id: "unfallversicherung", label: "Unfallversicherung (GUV) – Unfallkasse / Berufsgenossenschaft" },
        { id: "rentenversicherung", label: "Rentenversicherung (GRV) – Deutsche Rentenversicherung" },
        { id: "arbeitslosenversicherung", label: "Arbeitslosenversicherung – Bundesagentur für Arbeit" }
      ],
      explanation: "Es handelt sich um einen Wegeunfall auf dem direkten Weg zur Berufsschule. Zuständig ist die gesetzliche Unfallversicherung (Unfallkasse bzw. Berufsgenossenschaft). Lukas zahlt dafür selbst 0 € Beiträge — allein der Träger bzw. Arbeitgeber finanziert sie."
    },
    {
      id: "case-2",
      title: "Blinddarm-OP nach Bauchschmerzen",
      scenario: "Kathrin (15) bekommt am Wochenende starke Bauchschmerzen, wird von ihrer Hausärztin ins Krankenhaus überwiesen und muss am Blinddarm operiert werden. Welche Säule übernimmt Behandlung, OP und Nachuntersuchung?",
      correctPillar: "krankenversicherung",
      options: [
        { id: "krankenversicherung", label: "Krankenversicherung (GKV) – Krankenkasse" },
        { id: "pflegeversicherung", label: "Pflegeversicherung (SPV) – Pflegekasse" },
        { id: "unfallversicherung", label: "Unfallversicherung (GUV) – Unfallkasse / Berufsgenossenschaft" },
        { id: "rentenversicherung", label: "Rentenversicherung (GRV) – Deutsche Rentenversicherung" },
        { id: "arbeitslosenversicherung", label: "Arbeitslosenversicherung – Bundesagentur für Arbeit" }
      ],
      explanation: "Bei einer allgemeinen Erkrankung greift die gesetzliche Krankenversicherung (GKV) nach dem Solidaritätsprinzip. Die Krankenkasse übernimmt Behandlung, OP, Krankenhaus und Medikamente; lediglich die gesetzliche Zuzahlung (10 €/Tag, max. 28 Tage/Jahr) fällt an."
    },
    {
      id: "case-3",
      title: "Unterstützung im Alltag nach Schlaganfall",
      scenario: "Frau Weber (79) kann sich nach einem Schlaganfall nicht mehr selbstständig waschen und anziehen. Der Medizinische Dienst stellt Pflegegrad 3 fest, und ein ambulanter Pflegedienst kommt täglich vorbei. Welche Säule leistet hier?",
      correctPillar: "pflegeversicherung",
      options: [
        { id: "krankenversicherung", label: "Krankenversicherung (GKV) – Krankenkasse" },
        { id: "pflegeversicherung", label: "Pflegeversicherung (SPV) – Pflegekasse" },
        { id: "unfallversicherung", label: "Unfallversicherung (GUV) – Unfallkasse / Berufsgenossenschaft" },
        { id: "rentenversicherung", label: "Rentenversicherung (GRV) – Deutsche Rentenversicherung" },
        { id: "arbeitslosenversicherung", label: "Arbeitslosenversicherung – Bundesagentur für Arbeit" }
      ],
      explanation: "Für dauerhafte Pflegebedürftigkeit ist die soziale Pflegeversicherung (SPV) zuständig. Nach Begutachtung durch den Medizinischen Dienst (MD) stehen bei Pflegegrad 3 beispielhaft 1.430 € Pflegesachleistung (Stand 2025) zur Verfügung."
    },
    {
      id: "case-4",
      title: "Betriebsbedingte Kündigung nach 4 Jahren Vollzeit",
      scenario: "Herr Kaya (32, ein Kind) hat vier Jahre lang sozialversicherungspflichtig gearbeitet und verliert wegen einer Betriebsschließung seinen Job. Er meldet sich sofort arbeitslos. Welche Säule greift zuerst?",
      correctPillar: "arbeitslosenversicherung",
      options: [
        { id: "krankenversicherung", label: "Krankenversicherung (GKV) – Krankenkasse" },
        { id: "pflegeversicherung", label: "Pflegeversicherung (SPV) – Pflegekasse" },
        { id: "unfallversicherung", label: "Unfallversicherung (GUV) – Unfallkasse / Berufsgenossenschaft" },
        { id: "rentenversicherung", label: "Rentenversicherung (GRV) – Deutsche Rentenversicherung" },
        { id: "arbeitslosenversicherung", label: "Arbeitslosenversicherung – Bundesagentur für Arbeit" }
      ],
      explanation: "Da Herr Kaya zuvor ausreichend lange Beiträge eingezahlt hat, erhält er zunächst Arbeitslosengeld I (ALG I) von der Bundesagentur für Arbeit — wegen seines Kindes ca. 67 % des letzten Nettolohns (i. d. R. für 12 Monate)."
    },
    {
      id: "case-5",
      title: "Ruhestand nach 45 Arbeitsjahren",
      scenario: "Frau Bergmann geht nach 45 Berufsjahren in den Ruhestand. Ihre monatliche Zahlung wird von den laufenden Beiträgen der heute Erwerbstätigen finanziert. Welche Säule ist das?",
      correctPillar: "rentenversicherung",
      options: [
        { id: "krankenversicherung", label: "Krankenversicherung (GKV) – Krankenkasse" },
        { id: "pflegeversicherung", label: "Pflegeversicherung (SPV) – Pflegekasse" },
        { id: "unfallversicherung", label: "Unfallversicherung (GUV) – Unfallkasse / Berufsgenossenschaft" },
        { id: "rentenversicherung", label: "Rentenversicherung (GRV) – Deutsche Rentenversicherung" },
        { id: "arbeitslosenversicherung", label: "Arbeitslosenversicherung – Bundesagentur für Arbeit" }
      ],
      explanation: "Die gesetzliche Rentenversicherung (GRV) funktioniert nach dem Generationenvertrag (Beitragssatz 18,6 % paritätisch, Durchschnittsrente ca. 48 % des früheren Bruttolohns)."
    },
    {
      id: "case-6",
      title: "Verletzung beim Einsatz der Freiwilligen Feuerwehr",
      scenario: "Jonas (24) engagiert sich ehrenamtlich bei der Freiwilligen Feuerwehr und verletzt sich bei einem Löscheinsatz am Knie. Welche Versicherung übernimmt Behandlung und Rehabilitation?",
      correctPillar: "unfallversicherung",
      options: [
        { id: "krankenversicherung", label: "Krankenversicherung (GKV) – Krankenkasse" },
        { id: "pflegeversicherung", label: "Pflegeversicherung (SPV) – Pflegekasse" },
        { id: "unfallversicherung", label: "Unfallversicherung (GUV) – Unfallkasse / Berufsgenossenschaft" },
        { id: "rentenversicherung", label: "Rentenversicherung (GRV) – Deutsche Rentenversicherung" },
        { id: "arbeitslosenversicherung", label: "Arbeitslosenversicherung – Bundesagentur für Arbeit" }
      ],
      explanation: "Auch ehrenamtlich Tätige (z. B. Feuerwehr, Hilfsorganisationen, Vereine) sind über die gesetzliche Unfallversicherung (GUV) geschützt — finanziert durch den jeweiligen Träger bzw. die Gemeinde."
    },
    {
      id: "case-7",
      title: "Kein Anspruch mehr auf ALG I – Grundsicherung nötig",
      scenario: "Nach 12 Monaten Arbeitslosengeld I hat Frau Sommer noch keine neue Stelle gefunden und kann ihren Lebensunterhalt nicht selbst decken. Sie ist erwerbsfähig und alleinstehend. Wo stellt sie den Antrag?",
      correctPillar: "buergergeld",
      options: [
        { id: "arbeitslosenversicherung", label: "Weiterhin ALG I bei der Bundesagentur für Arbeit" },
        { id: "buergergeld", label: "Bürgergeld beim Jobcenter (steuerfinanzierte Grundsicherung)" },
        { id: "rentenversicherung", label: "Vorzeitige Altersrente bei der Rentenversicherung" },
        { id: "pflegeversicherung", label: "Entlastungsbetrag bei der Pflegekasse" }
      ],
      explanation: "Auf das Arbeitslosengeld I folgt bei Hilfebedürftigkeit das steuerfinanzierte Bürgergeld über das Jobcenter (Regelsatz 2025 für Alleinstehende: 563 € zzgl. Unterkunft und Heizung; 12 Monate Karenzzeit)."
    }
  ],

  // Interactive Cloze (Lückentext) based on Station 5 & key WuG concepts
  clozeExercises: [
    {
      id: "cloze-av-1",
      topic: "arbeitslosenversicherung",
      title: "Station 5: Arbeitslosenversicherung & Übergang zum Bürgergeld",
      intro: "Setze die passenden Fachbegriffe aus dem Begriffskasten in die Lücken ein (Original-Lückentext aus Station 5).",
      wordBank: [
        "Arbeitslosigkeit",
        "Arbeitslosengeld I",
        "Bruttolohn",
        "Arbeitgeber",
        "Arbeitnehmer",
        "Bürgergeld",
        "Zuschüsse",
        "Peter Hartz",
        "Bundesregierung",
        "Parlament",
        "Hartz-Reform"
      ],
      segments: [
        { text: "Wer von " },
        { blank: "b1", answer: "Arbeitslosigkeit" },
        { text: " betroffen ist (und zuvor ausreichend lange in die Arbeitslosenversicherung eingezahlt hat), kann bei der Bundesagentur für Arbeit " },
        { blank: "b2", answer: "Arbeitslosengeld I" },
        { text: " beantragen.\n\nDer Beitrag zur Arbeitslosenversicherung beträgt 2,6 Prozent vom " },
        { blank: "b3", answer: "Bruttolohn" },
        { text: " und wird jeweils zur Hälfte von " },
        { blank: "b4", answer: "Arbeitgeber", altAnswers: ["Arbeitnehmer"] },
        { text: " und " },
        { blank: "b5", answer: "Arbeitnehmer", altAnswers: ["Arbeitgeber"] },
        { text: " getragen. Das " },
        { blank: "b6", answer: "Arbeitslosengeld I" },
        { text: " beträgt etwa 60 Prozent des letzten Nettolohnes (67 Prozent bei Kindern) und wird in der Regel 12 Monate lang gezahlt.\n\nDem Arbeitslosengeld I folgt das " },
        { blank: "b7", answer: "Bürgergeld" },
        { text: ". Es ist als Grundsicherung zum Lebensunterhalt gedacht, wobei der vorherige Verdienst keine Rolle spielt. Alleinstehende erhalten derzeit 563 Euro pro Monat (Stand 2025) sowie " },
        { blank: "b8", answer: "Zuschüsse" },
        { text: " zu Miete und Heizkosten.\n\nDas frühere Arbeitslosengeld II wurde als Hartz IV bezeichnet. Der Name geht auf " },
        { blank: "b9", answer: "Peter Hartz" },
        { text: ", einen früheren Mitarbeiter des Autoherstellers VW, zurück. Er leitete eine Kommission, die im Auftrag der " },
        { blank: "b10", answer: "Bundesregierung" },
        { text: " Vorschläge zur Reform des Arbeitsmarkts erarbeitete. Das " },
        { blank: "b11", answer: "Parlament" },
        { text: " beschloss schließlich die " },
        { blank: "b12", answer: "Hartz-Reform" },
        { text: ", die 2005 in Kraft trat. Seit 2023 wurde Hartz IV schrittweise abgeschafft und durch das Bürgergeld ersetzt." }
      ]
    },
    {
      id: "cloze-sv-2",
      topic: "rentenversicherung",
      title: "Die 5 Säulen im Überblick: Prinzipien & Finanzierung",
      intro: "Teste dein Querschnittswissen zu den wichtigsten Grundbegriffen aller fünf Sozialversicherungen.",
      wordBank: [
        "Solidaritätsprinzip",
        "Medizinische Dienst",
        "Arbeitgeber",
        "Generationenvertrag",
        "demografischen Wandel",
        "Pflegegrade",
        "Berufsgenossenschaften"
      ],
      segments: [
        { text: "Die gesetzliche Krankenversicherung funktioniert nach dem " },
        { blank: "s1", answer: "Solidaritätsprinzip" },
        { text: ": Alle zahlen denselben Prozentsatz ihres Einkommens, erhalten aber im Krankheitsfall die gleiche Versorgung.\n\nIn der Pflegeversicherung prüft der " },
        { blank: "s2", answer: "Medizinische Dienst" },
        { text: " die Selbstständigkeit und ordnet Betroffene seit 2017 in fünf " },
        { blank: "s3", answer: "Pflegegrade" },
        { text: " ein.\n\nIn der gesetzlichen Unfallversicherung zahlen die Versicherten keine Beiträge — sie werden allein durch die " },
        { blank: "s4", answer: "Arbeitgeber" },
        { text: " bzw. Träger finanziert. Für Betriebe sind die " },
        { blank: "s5", answer: "Berufsgenossenschaften" },
        { text: " zuständig.\n\nDie gesetzliche Rentenversicherung beruht auf dem " },
        { blank: "s6", answer: "Generationenvertrag" },
        { text: " und steht durch den " },
        { blank: "s7", answer: "demografischen Wandel" },
        { text: " vor großen Herausforderungen." }
      ]
    }
  ],

  glossary: [
    { term: "Arbeitslosengeld I (ALG I)", topic: "arbeitslosenversicherung", definition: "Beitragsfinanzierte Versicherungsleistung der Bundesagentur für Arbeit bei Arbeitslosigkeit: ca. 60 % (67 % mit Kind) des letzten Nettolohns, i. d. R. für 12 Monate." },
    { term: "Arbeitsunfall", topic: "unfallversicherung", definition: "Unfall, der sich während einer versicherten beruflichen, ausbildungsbezogenen oder schulischen Tätigkeit ereignet — geschützt durch die GUV." },
    { term: "Bedarfsgemeinschaft", topic: "arbeitslosenversicherung", definition: "Haushaltsgemeinschaft (z. B. Ehe-/Lebenspartner und Kinder), deren gemeinsamer Bedarf beim Bürgergeld berechnet wird." },
    { term: "Berufskrankheit", topic: "unfallversicherung", definition: "Krankheit, die nachweislich durch besondere Einwirkungen der beruflichen Tätigkeit verursacht wurde und über die GUV abgesichert ist." },
    { term: "Berufsgenossenschaft (BG)", topic: "unfallversicherung", definition: "Branchenspezifischer Träger der gesetzlichen Unfallversicherung für Unternehmen und Betriebe." },
    { term: "Bundesagentur für Arbeit", topic: "arbeitslosenversicherung", definition: "Zuständiger Träger der gesetzlichen Arbeitslosenversicherung (zahlt u. a. Arbeitslosengeld I)." },
    { term: "Bürgergeld", topic: "arbeitslosenversicherung", definition: "Seit 2023 steuerfinanzierte Grundsicherung für erwerbsfähige Hilfebedürftige (15–67 Jahre), Nachfolger von Hartz IV (ALG II). Regelsatz 2025 für Alleinstehende: 563 €." },
    { term: "Demografischer Wandel", topic: "rentenversicherung", definition: "Veränderung des Altersaufbaus der Bevölkerung (immer mehr Ältere, weniger Junge) — zentrale Herausforderung für Renten- und Pflegeversicherung." },
    { term: "Eigenverantwortung", topic: "krankenversicherung", definition: "Stärkere Beteiligung der Versicherten an Kosten (z. B. Zuzahlungen) und Gesundheitsvorsorge zur Entlastung der Solidargemeinschaft." },
    { term: "Entlastungsbetrag", topic: "pflegeversicherung", definition: "Monatlicher Zuschuss von 125 € (Stand 2025) in der Pflegeversicherung (bereits ab Pflegegrad 1) zur Entlastung im Alltag." },
    { term: "Ersatzkassen", topic: "krankenversicherung", definition: "Wichtige Kassenart in der gesetzlichen Krankenversicherung, z. B. Techniker Krankenkasse (TK) oder Barmer." },
    { term: "Fördern und Fordern", topic: "arbeitslosenversicherung", definition: "Leitprinzip des Bürgergelds: individuelle Unterstützung (Weiterbildung, Fallmanager), aber auch Pflicht zu Eigeninitiative und Annahme zumutbarer Arbeit." },
    { term: "Generationenvertrag", topic: "rentenversicherung", definition: "Umlageprinzip der gesetzlichen Rentenversicherung: Die heute Berufstätigen finanzieren die Renten der heutigen Rentner und werden später von der nächsten Generation finanziert." },
    { term: "GKV", topic: "krankenversicherung", definition: "Gesetzliche Krankenversicherung — eine der fünf Säulen der deutschen Sozialversicherung (über 90 Krankenkassen)." },
    { term: "GRV", topic: "rentenversicherung", definition: "Gesetzliche Rentenversicherung — Beitragssatz 2025: 18,6 % vom Bruttolohn (paritätisch je 9,3 %)." },
    { term: "GUV", topic: "unfallversicherung", definition: "Gesetzliche Unfallversicherung — schützt bei Arbeits-/Wegeunfällen und Berufskrankheiten; allein durch Arbeitgeber/Träger finanziert." },
    { term: "Hartz-Reform (Hartz IV)", topic: "arbeitslosenversicherung", definition: "Arbeitsmarktreform von 2005 (benannt nach Peter Hartz), die das Arbeitslosengeld II einführte; 2023 durch das Bürgergeld abgelöst." },
    { term: "Jobcenter", topic: "arbeitslosenversicherung", definition: "Zuständige Stelle für Auszahlung, Beratung und Vermittlung im Rahmen des Bürgergelds." },
    { term: "Karenzzeit", topic: "arbeitslosenversicherung", definition: "Die ersten 12 Monate im Bürgergeldbezug: Wohnung wird i. d. R. als angemessen anerkannt, Heizkosten voll übernommen, Schonvermögen bis 40.000 € (1. Person) + 15.000 € je weitere." },
    { term: "Kinderlosenzuschlag", topic: "pflegeversicherung", definition: "Zusätzlicher Beitrag von 0,6 % in der Pflegeversicherung für Kinderlose ab dem 23. Lebensjahr." },
    { term: "Medizinischer Dienst (MD)", topic: "pflegeversicherung", definition: "Unabhängiger Gutachterdienst, der den individuellen Hilfebedarf prüft und die Einstufung in einen der 5 Pflegegrade empfiehlt." },
    { term: "Paritätische Finanzierung", topic: "rentenversicherung", definition: "Hälftige Aufteilung des Sozialversicherungsbeitrags zwischen Arbeitgeber und Arbeitnehmer (z. B. GRV je 9,3 %, AV je 1,3 %)." },
    { term: "Pflegegeld", topic: "pflegeversicherung", definition: "Geldleistung der Pflegeversicherung bei privater häuslicher Pflege durch Angehörige (kombinierbar mit Pflegesachleistungen)." },
    { term: "Pflegegrade (1–5)", topic: "pflegeversicherung", definition: "Seit 2017 gültige Einteilung der Pflegebedürftigkeit nach verbliebener Selbstständigkeit (ersetzte die früheren Pflegestufen)." },
    { term: "Pflegesachleistung", topic: "pflegeversicherung", definition: "Leistung der Pflegeversicherung für Einsätze eines professionellen ambulanten Pflegedienstes (Stand 2025: 760 € bis 2.200 € in Grad 2–5)." },
    { term: "Rentenniveau", topic: "rentenversicherung", definition: "Verhältnis einer Standardrente zum Durchschnittseinkommen — im Unterricht als Richtwert ca. 48 % des früheren Bruttolohns." },
    { term: "Solidaritätsprinzip", topic: "krankenversicherung", definition: "Grundprinzip der Sozialversicherung: Beiträge richten sich prozentual nach dem Einkommen, Leistungen nach dem Bedarf — alle tragen gemeinsam Verantwortung." },
    { term: "SPV", topic: "pflegeversicherung", definition: "Soziale Pflegeversicherung — 1995 als fünfte Säule der deutschen Sozialversicherung eingeführt." },
    { term: "U25-Regelung", topic: "arbeitslosenversicherung", definition: "Sonderregel beim Bürgergeld für unter 25-Jährige: Sollen möglichst bei den Eltern wohnen bleiben; eigene Wohnung wird nur in begründeten Fällen anerkannt." },
    { term: "Unfallkasse", topic: "unfallversicherung", definition: "Träger der gesetzlichen Unfallversicherung im öffentlichen Bereich (z. B. für Schulen, Kitas, Gemeinden)." },
    { term: "Wegeunfall", topic: "unfallversicherung", definition: "Unfall auf dem direkten Weg zwischen Wohnung und Arbeitsstätte, Ausbildungsbetrieb oder Schule — versichert über die GUV." },
    { term: "Zuzahlung", topic: "krankenversicherung", definition: "Eigenanteil gesetzlich Krankenversicherter an bestimmten Leistungen, z. B. 10 € pro Tag im Krankenhaus (max. 28 Tage/Jahr)." }
  ]
};
