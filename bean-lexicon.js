/* Baristiq – lokale Wissensbasis Kaffeewissen & Lexikon. Redaktionelle Erstfassung, Stand 08.12.2026. */
const BA_LEXICON_ENTRIES = [
  {
    "id": "arabica",
    "cat": "Kaffeeart",
    "title": "Arabica",
    "short": "Eine Kaffeeart mit vielen unterschiedlichen Sorten und Geschmacksprofilen.",
    "meaning": "Arabica ist eine der wichtigsten kultivierten Kaffeearten. Sie umfasst viele Varietäten und kann sehr unterschiedliche Aromen entwickeln.",
    "how": "Arabica wächst meist in tropischen Hochlandregionen. Klima, Varietät, Reife, Aufbereitung und Röstung prägen den späteren Geschmack gemeinsam.",
    "effects": "Häufig vielfältige Aromen und eine ausgeprägte Aromatik. Säure, Körper und Süße unterscheiden sich stark von Kaffee zu Kaffee. Arabica enthält im Allgemeinen weniger Koffein als Robusta.",
    "forWho": "Für alle, die unterschiedliche und fein abgestufte Aromaprofile entdecken möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR",
      "ITC"
    ]
  },
  {
    "id": "robusta",
    "cat": "Kaffeeart",
    "title": "Robusta (Coffea canephora)",
    "short": "Eine Kaffeeart mit meist höherem Koffeingehalt und häufig kräftigem Körper.",
    "meaning": "Robusta ist neben Arabica die zweite große kommerziell angebaute Kaffeeart. Der Name wird im Handel häufig für Coffea canephora verwendet.",
    "how": "Die Pflanzen sind in vielen Anbaugebieten widerstandsfähiger gegenüber Hitze und bestimmten Krankheiten. Die Bohnen unterscheiden sich genetisch und chemisch von Arabica.",
    "effects": "Im Durchschnitt höherer Koffeingehalt. Häufig kräftiger, erdiger, würziger oder bitterer wahrgenommene Noten; hochwertige Canephora-Kaffees können aber differenziert und angenehm süß sein.",
    "forWho": "Interessant für Menschen, die kräftigen Körper, markante Würze oder mehr Koffein schätzen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC",
      "SCA"
    ]
  },
  {
    "id": "blend",
    "cat": "Kaffeeart",
    "title": "Arabica-Robusta-Mischung",
    "short": "Eine Mischung verschiedener Kaffeearten, deren Wirkung vom konkreten Anteil und den Bohnen abhängt.",
    "meaning": "Eine Mischung kombiniert Arabica und Robusta in einem festgelegten Verhältnis. Die Prozentangabe beschreibt den Anteil am Bohnengewicht.",
    "how": "Röstereien wählen Bohnen und Mischungsverhältnisse, um ein gewünschtes Geschmacksbild, eine bestimmte Crema oder einen gleichbleibenden Charakter zu erreichen.",
    "effects": "Mehr Robusta kann Koffeingehalt und Körper erhöhen und kräftigere Noten beitragen. Das ist keine feste Regel für jeden Blend; Qualität, Herkunft und Röstung zählen ebenfalls.",
    "forWho": "Für alle, die gezielt zwischen aromatischer Vielfalt und kräftigem Charakter abstimmen möchten.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "ratio",
    "cat": "Kaffeeart",
    "title": "Mischungsverhältnis",
    "short": "Das Verhältnis gibt an, wie viel Prozent jeder Kaffeeart oder Bohne enthalten sind.",
    "meaning": "Angaben wie 80/20 oder 70/30 beschreiben die Gewichtsanteile der Bestandteile einer Mischung.",
    "how": "Die Rösterei kombiniert einzelne Rohkaffees vor oder nach dem Rösten. Die genaue Wirkung hängt von den verwendeten Bohnen ab.",
    "effects": "Ein höherer Robusteranteil kann Koffein und Körper erhöhen. Das Verhältnis allein sagt aber wenig über Qualität oder Geschmack aus.",
    "forWho": "Hilfreich, wenn du Mischungen gezielt vergleichen möchtest.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "brazil",
    "cat": "Herkunft",
    "title": "Brasilien",
    "short": "Großes Anbauland mit sehr unterschiedlichen Regionen und Aufbereitungen.",
    "meaning": "Brasilien ist einer der bedeutendsten Kaffeeproduzenten. Kaffee wird in mehreren Bundesstaaten und Höhenlagen angebaut.",
    "how": "Klima, Boden, Varietät, Ernteverfahren und Aufbereitung unterscheiden sich regional. Häufig werden Natural- und Pulped-Natural-Verfahren eingesetzt.",
    "effects": "In Beschreibungen finden sich oft Nuss-, Schokoladen-, Karamell- und Süßeeindrücke. Das sind typische Markt-Tendenzen, keine Garantie.",
    "forWho": "Kann interessant sein, wenn du eher nussige, schokoladige und ausgewogene Profile suchst.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Schokolade"
      },
      {
        "field": "wanted",
        "value": "Nuss"
      },
      {
        "field": "wanted",
        "value": "Karamell"
      }
    ],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "colombia",
    "cat": "Herkunft",
    "title": "Kolumbien",
    "short": "Viele Anbaugebiete mit unterschiedlichen Höhenlagen und Aromaprofilen.",
    "meaning": "Kolumbianischer Kaffee stammt aus zahlreichen Gebirgsregionen. Es gibt keine einzige typische kolumbianische Geschmacksrichtung.",
    "how": "Höhenlage, Mikroklima, Varietät und Aufbereitung prägen die jeweilige Ernte. Viele Kaffees werden gewaschen aufbereitet.",
    "effects": "Häufig beschrieben werden ausgewogene Süße, Karamell, Nuss und je nach Region auch fruchtige oder lebendige Säure.",
    "forWho": "Für alle, die ausgewogene und vielfältige Profile suchen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "ethiopia",
    "cat": "Herkunft",
    "title": "Äthiopien",
    "short": "Ursprungsland des Arabica-Kaffees mit großer genetischer Vielfalt.",
    "meaning": "Äthiopien besitzt eine besonders große Vielfalt an lokalen Arabica-Populationen und traditionellen Anbauformen.",
    "how": "Kaffee wird in verschiedenen Regionen, Höhenlagen und Anbausystemen produziert. Natural- und Washed-Aufbereitung sind verbreitet.",
    "effects": "Je nach Region und Verfahren können blumige, zitrusartige, teeartige, beerige oder süße Eindrücke auftreten.",
    "forWho": "Besonders interessant für Menschen, die komplexe, florale oder fruchtige Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "WCR",
      "ITC"
    ]
  },
  {
    "id": "kenya",
    "cat": "Herkunft",
    "title": "Kenia",
    "short": "Bekannt für klar beschriebene, häufig lebendige und fruchtbetonte Kaffees.",
    "meaning": "Kenia ist ein wichtiges ostafrikanisches Anbauland mit vielen kleinen Produzenten und Kooperativen.",
    "how": "Anbauhöhe, Varietäten, Ernteauswahl und gewaschene Aufbereitung prägen die Kaffees.",
    "effects": "Häufig werden Johannisbeere, Beeren, Zitrus und eine lebendige Säure beschrieben. Nicht jeder kenianische Kaffee zeigt diese Merkmale.",
    "forWho": "Für Menschen, die fruchtige und deutlich frische Kaffees mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "india",
    "cat": "Herkunft",
    "title": "Indien",
    "short": "Vielfältige Kaffeeproduktion mit Arabica und Canephora.",
    "meaning": "Kaffee wird in Indien vor allem in südlichen Anbaugebieten produziert. Es gibt Arabica- und Canephora-Kaffees sowie besondere Aufbereitungen.",
    "how": "Monsunbedingungen, Schattenanbau, Region und Aufbereitung beeinflussen die Bohnen. Monsooned Coffee ist ein besonderes Verfahren nach der Ernte.",
    "effects": "Mögliche Eindrücke reichen von würzig, nussig und schokoladig bis zu kräftig und körperreich.",
    "forWho": "Interessant für Menschen, die würzige, kräftige oder wenig fruchtbetonte Profile suchen.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "altitude",
    "cat": "Anbauhöhe",
    "title": "Anbauhöhe",
    "short": "Die Höhe beeinflusst Temperatur und Reifebedingungen, ist aber kein Qualitätsurteil.",
    "meaning": "Die Anbauhöhe bezeichnet die Höhe einer Kaffeeplantage über dem Meeresspiegel, meist in Metern angegeben.",
    "how": "Mit zunehmender Höhe sind die Temperaturen häufig niedriger. Kaffeekirschen können dadurch langsamer reifen; der Effekt hängt jedoch vom lokalen Klima ab.",
    "effects": "Höhere Lagen können mit dichterem Bohnengewebe und ausgeprägterer Säure verbunden sein. Niedrigere Lagen können schneller reifen. Ausnahmen sind häufig.",
    "forWho": "Hilfreich als zusätzliche Information beim Vergleich, aber nicht als Kaufregel.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC",
      "WCR"
    ]
  },
  {
    "id": "low-altitude",
    "cat": "Anbauhöhe",
    "title": "Niedrigere Anbaulagen",
    "short": "In wärmeren Lagen reifen Kaffeekirschen häufig schneller.",
    "meaning": "Niedrigere Anbaulagen liegen je nach Land und Klima grob unter etwa 1.000 Metern. Die Grenzen sind nicht weltweit einheitlich.",
    "how": "Höhere Temperaturen können die Entwicklung der Kirschen beschleunigen. Niederschlag, Schatten und Sorte wirken ebenfalls mit.",
    "effects": "Die Bohnen können im Durchschnitt weniger dicht sein. Daraus lässt sich aber keine sichere Aussage über Geschmack oder Qualität ableiten.",
    "forWho": "Als Kontextinformation nützlich, nicht als Qualitätsmaßstab.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "high-altitude",
    "cat": "Anbauhöhe",
    "title": "Höhere Anbaulagen",
    "short": "Kühlere Bedingungen können die Reifung verlangsamen.",
    "meaning": "Höhere Anbaulagen liegen häufig oberhalb von etwa 1.400 bis 1.600 Metern; regionale Definitionen unterscheiden sich.",
    "how": "Kühlere Temperaturen können die Reifung verlängern. Das kann die Bohnenentwicklung beeinflussen, ist aber nur ein Faktor unter vielen.",
    "effects": "Häufig werden höhere Dichte und lebendige Säure beobachtet. Weder Dichte noch Säure sind allein durch die Höhenangabe garantiert.",
    "forWho": "Interessant für Menschen, die gern Herkunfts- und Anbaudetails vergleichen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC",
      "WCR"
    ]
  },
  {
    "id": "typica",
    "cat": "Varietät",
    "title": "Typica",
    "short": "Eine traditionsreiche Arabica-Varietät mit großer historischer Bedeutung.",
    "meaning": "Typica gehört zu den wichtigen historischen Arabica-Linien und ist an der Entstehung vieler Anbaupopulationen beteiligt.",
    "how": "Die Pflanzen sind in vielen Regionen anfällig für bestimmte Krankheiten und liefern häufig geringere Erträge als moderne resistente Linien.",
    "effects": "Geschmackliche Aussagen sind stark von Standort, Ernte und Verarbeitung abhängig. Häufig wird ein ausgewogenes, klares Profil beschrieben.",
    "forWho": "Interessant für Menschen, die traditionelle Arabica-Varietäten kennenlernen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "bourbon",
    "cat": "Varietät",
    "title": "Bourbon",
    "short": "Eine bedeutende Arabica-Varietät, aus der mehrere weitere Sorten hervorgegangen sind.",
    "meaning": "Bourbon ist eine historische Arabica-Varietät, die sich aus einer frühen Einführung von Arabica-Pflanzen auf der Insel Réunion entwickelte.",
    "how": "Bourbon wurde in vielen Kaffeeanbauländern verbreitet und ist genetischer Ausgangspunkt verschiedener Selektionen.",
    "effects": "Oft werden Süße und ausgewogene Aromen beschrieben. Die Varietät allein erlaubt keine zuverlässige Geschmacksprognose.",
    "forWho": "Für alle, die Varietäten und ihre Herkunftsgeschichte entdecken möchten.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "caturra",
    "cat": "Varietät",
    "title": "Caturra",
    "short": "Eine kompakt wachsende Arabica-Mutation der Bourbon-Linie.",
    "meaning": "Caturra entstand als natürliche Mutation von Bourbon und wurde wegen ihres kompakten Wuchses verbreitet angebaut.",
    "how": "Die Pflanzen lassen sich dichter setzen und können gute Erträge liefern, benötigen aber geeignete Pflege und Nährstoffversorgung.",
    "effects": "Kein einheitlicher Geschmack. Herkunft, Reife, Verarbeitung und Röstung sind entscheidender als der Sortenname allein.",
    "forWho": "Hilfreich als Information zur Pflanze und zum Anbau.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "catuai",
    "cat": "Varietät",
    "title": "Catuaí",
    "short": "Eine Kreuzung aus Mundo Novo und Caturra.",
    "meaning": "Catuaí ist eine in Brasilien entwickelte Arabica-Kreuzung aus Mundo Novo und Caturra.",
    "how": "Die Varietät wurde wegen ihrer kompakten Pflanzenform und agronomischen Eigenschaften verbreitet.",
    "effects": "Geschmackliche Unterschiede entstehen vor allem durch Anbaustandort, Ernte und Verarbeitung; der Name ist kein Aromaversprechen.",
    "forWho": "Für Menschen, die Angaben zur Herkunft und Pflanzenvarietät einordnen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "mundo-novo",
    "cat": "Varietät",
    "title": "Mundo Novo",
    "short": "Eine natürliche Arabica-Kreuzung mit Bedeutung für den brasilianischen Kaffeeanbau.",
    "meaning": "Mundo Novo entstand aus einer natürlichen Kreuzung von Typica- und Bourbon-Linien.",
    "how": "Die Varietät wurde wegen ihrer Wuchskraft und Ertragsfähigkeit in Brasilien selektiert und verbreitet.",
    "effects": "Keine verlässliche feste Geschmackszuordnung. Anbaubedingungen und Verarbeitung prägen das Ergebnis.",
    "forWho": "Als Hintergrundinformation zu brasilianischen Kaffees interessant.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "pacamara",
    "cat": "Varietät",
    "title": "Pacamara",
    "short": "Eine Kreuzung aus Pacas und Maragogipe mit auffällig großen Bohnen.",
    "meaning": "Pacamara ist eine Arabica-Kreuzung aus Pacas und Maragogipe, die in El Salvador entwickelt wurde.",
    "how": "Sie verbindet Eigenschaften beider Elternlinien. Die Pflanzen und Bohnen können groß ausfallen; Anbau und Verarbeitung stellen besondere Anforderungen.",
    "effects": "Häufig werden komplexe, teils intensive Aromen beschrieben. Das Profil schwankt stark nach Herkunft und Verarbeitung.",
    "forWho": "Für neugierige Kaffeetrinker, die besondere Varietäten probieren möchten.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "sl28",
    "cat": "Varietät",
    "title": "SL28",
    "short": "Eine in Kenia selektierte Arabica-Varietät.",
    "meaning": "SL28 wurde in Kenia im Rahmen historischer Selektion ausgewählt und ist für ihre agronomischen Eigenschaften bekannt.",
    "how": "Die Varietät wird in Ostafrika angebaut und ist nicht gegen alle wichtigen Kaffeekrankheiten resistent.",
    "effects": "Häufig mit lebendiger Säure und fruchtigen Eindrücken beschrieben. Das ist eine Tendenz, keine Garantie.",
    "forWho": "Für Menschen, die kenianische Kaffees und fruchtige Profile erkunden möchten.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "sl34",
    "cat": "Varietät",
    "title": "SL34",
    "short": "Eine weitere bekannte, in Kenia selektierte Arabica-Varietät.",
    "meaning": "SL34 ist eine historische Selektion, die in Kenia verbreitet wurde.",
    "how": "Sie wird vor allem in ostafrikanischen Anbaugebieten kultiviert. Pflanzenmerkmale und Krankheitsanfälligkeit unterscheiden sich von anderen Varietäten.",
    "effects": "Geschmackliche Beschreibungen sind nicht einheitlich und hängen stark vom konkreten Kaffee ab.",
    "forWho": "Für Nutzer, die Sortenangaben auf Spezialitätenkaffee besser verstehen möchten.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "geisha",
    "cat": "Varietät",
    "title": "Geisha / Gesha",
    "short": "Eine bekannte Arabica-Varietät, die für außergewöhnliche Aromaprofile berühmt wurde.",
    "meaning": "Gesha stammt ursprünglich aus Äthiopien; die heute besonders bekannte Geisha-Selektion wurde in Panama berühmt.",
    "how": "Die Pflanzen können anspruchsvoll im Anbau sein. Standort, sorgfältige Ernte und Verarbeitung beeinflussen die Qualität stark.",
    "effects": "Bei entsprechend angebauten und verarbeiteten Kaffees werden oft florale, teeartige und zitrusartige Aromen beschrieben. Nicht jeder Gesha schmeckt gleich.",
    "forWho": "Für Menschen, die feine, florale und komplexe Kaffees entdecken möchten.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "WCR"
    ]
  },
  {
    "id": "washed",
    "cat": "Aufbereitung",
    "title": "Washed – gewaschene Aufbereitung",
    "short": "Fruchtfleisch wird entfernt; die Bohnen werden vor dem Trocknen gewaschen und meist fermentiert.",
    "meaning": "Bei der gewaschenen Aufbereitung wird die äußere Fruchthaut entfernt und das Fruchtfleisch weitgehend von der Bohne getrennt, bevor sie getrocknet wird.",
    "how": "Nach dem Entpulpen lösen Fermentation und Waschen verbliebene Schleimschichten. Anschließend trocknen die Bohnen, häufig noch in der Pergamenthaut.",
    "effects": "Wird oft mit klaren, transparenten Aromen verbunden. Säure kann deutlich wirken, muss es aber nicht.",
    "forWho": "Für Menschen, die klare und gut unterscheidbare Aromen mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "natural",
    "cat": "Aufbereitung",
    "title": "Natural – trockene Aufbereitung",
    "short": "Die ganzen Kaffeekirschen trocknen vor dem Entfernen der Fruchtschichten.",
    "meaning": "Bei Natural werden die Kirschen als ganze Früchte getrocknet. Fruchthaut und Fruchtfleisch bleiben während eines großen Teils der Trocknung an der Bohne.",
    "how": "Die Kirschen werden auf Trockenbetten oder geeigneten Flächen ausgebreitet, regelmäßig gewendet und kontrolliert getrocknet. Danach werden die trockenen Fruchtschichten entfernt.",
    "effects": "Häufig fruchtige, süße oder intensive Eindrücke; teils voller Körper. Unsorgfältige Trocknung kann Fehlnoten begünstigen.",
    "forWho": "Für Menschen, die fruchtige und süß wirkende Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Frucht"
      }
    ],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "honey",
    "cat": "Aufbereitung",
    "title": "Honey / Pulped Natural",
    "short": "Ein Teil der klebrigen Fruchtschicht bleibt beim Trocknen an der Bohne.",
    "meaning": "Bei Honey-Verfahren wird die Fruchthaut entfernt, während ein Teil des zuckerhaltigen Fruchtfleisches (Mucilage) an der Pergamentbohne bleibt.",
    "how": "Die entpulpten Bohnen trocknen mit unterschiedlicher Menge an Mucilage. Der Name bedeutet nicht, dass Honig zugesetzt wird.",
    "effects": "Kann Süße, Körper und fruchtige Eindrücke unterstützen. Ergebnis und Intensität hängen von Prozessführung und Trocknung ab.",
    "forWho": "Für Menschen, die ausgewogene Süße und einen mittleren bis vollen Körper schätzen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Süße"
      }
    ],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "yellow-honey",
    "cat": "Aufbereitung",
    "title": "Yellow Honey",
    "short": "Eine Honey-Variante mit vergleichsweise heller Trocknungsfarbe.",
    "meaning": "Yellow Honey bezeichnet eine Verfahrensvariante, bei der die Bohnen mit einem Teil der Mucilage trocknen und das Endprodukt häufig gelblich wirkt.",
    "how": "Menge der Mucilage, Trocknungsgeschwindigkeit, Sonneneinstrahlung und Prozessführung unterscheiden sich je nach Produzent.",
    "effects": "Es gibt keine weltweit verbindliche Geschmacksdefinition. Häufig wird ein eher klares, süßes Profil angestrebt.",
    "forWho": "Für alle, die Honey-Verfahren vergleichen möchten.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "red-honey",
    "cat": "Aufbereitung",
    "title": "Red Honey",
    "short": "Eine Honey-Variante, bei der mehr Mucilage oder eine andere Trocknungsführung eingesetzt wird.",
    "meaning": "Red Honey ist eine Handels- und Prozessbezeichnung für eine Honey-Variante. Eine einheitliche internationale Definition besteht nicht.",
    "how": "Die Produzenten steuern Mucilage-Restmenge und Trocknung so, dass die Bohnen während des Prozesses stärker gefärbt erscheinen können.",
    "effects": "Kann süße und fruchtige Eindrücke begünstigen. Der Name allein erlaubt keine sichere Geschmacksprognose.",
    "forWho": "Für neugierige Käufer, die unterschiedliche Honey-Stile kennenlernen möchten.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "black-honey",
    "cat": "Aufbereitung",
    "title": "Black Honey",
    "short": "Eine Honey-Variante mit meist hohem Mucilage-Anteil und langsamer, kontrollierter Trocknung.",
    "meaning": "Black Honey bezeichnet häufig einen Prozess mit viel anhaftender Mucilage. Die genaue Verwendung des Begriffs variiert zwischen Produzenten.",
    "how": "Die Bohnen werden langsam und sorgfältig getrocknet. Feuchte, Temperatur und Luftbewegung müssen kontrolliert werden.",
    "effects": "Oft werden intensive Süße und Fruchtigkeit angestrebt. Das Ergebnis ist stark vom konkreten Prozess abhängig.",
    "forWho": "Für Menschen, die experimentelle und ausgeprägte Profile mögen.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "anaerobic",
    "cat": "Aufbereitung",
    "title": "Anaerobic Fermentation",
    "short": "Fermentation unter weitgehend sauerstoffarmen Bedingungen.",
    "meaning": "Anaerobe Fermentation bedeutet, dass Kaffeekirschen oder entpulpte Bohnen in einem geschlossenen Behälter mit wenig Sauerstoff fermentieren.",
    "how": "Produzenten kontrollieren je nach Verfahren Zeit, Temperatur, Druck und das Ausgangsmaterial. Danach werden die Bohnen getrocknet.",
    "effects": "Kann intensive fruchtige, würzige oder ungewöhnliche Aromen hervorbringen. Ohne Prozessdetails ist das Ergebnis schwer vorherzusagen.",
    "forWho": "Für Menschen, die experimentelle und aromatisch intensive Kaffees mögen.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "carbonic",
    "cat": "Aufbereitung",
    "title": "Carbonic Maceration",
    "short": "Ein Fermentationsverfahren mit gezielter Kohlendioxid-Atmosphäre.",
    "meaning": "Bei Carbonic Maceration werden ganze Kaffeekirschen in einem Behälter einer kohlendioxidreichen Umgebung ausgesetzt.",
    "how": "Das Verfahren stammt als Konzept aus der Weinbereitung. Temperatur, Dauer und Zustand der Kirschen werden gezielt gesteuert.",
    "effects": "Kann ungewöhnliche, intensive und fruchtige Aromen fördern. Es gibt keine einheitliche Geschmackswirkung.",
    "forWho": "Für experimentierfreudige Kaffeetrinker.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "fermentation",
    "cat": "Aufbereitung",
    "title": "Fermentation",
    "short": "Mikroorganismen und Enzyme verändern Bestandteile der Kaffeekirsche während der Verarbeitung.",
    "meaning": "Fermentation ist ein natürlicher oder gesteuerter biologischer Prozess, der bei vielen Aufbereitungsverfahren eine Rolle spielt.",
    "how": "Hefen und Bakterien bauen Zucker und andere Stoffe ab. Zeit, Temperatur, Sauerstoff und Sauberkeit beeinflussen den Verlauf.",
    "effects": "Kann die Aromabildung beeinflussen. Zu lange oder schlecht kontrollierte Fermentation kann unerwünschte Fehlnoten verursachen.",
    "forWho": "Hilfreich, um moderne Aufbereitungsangaben besser einzuordnen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "roast-level",
    "cat": "Röstung",
    "title": "Röstgrad",
    "short": "Beschreibt, wie weit die Bohne während der Röstung entwickelt wurde.",
    "meaning": "Der Röstgrad ist eine vereinfachte Einordnung von hell bis dunkel. Er kann über Farbe, Röstprofil und Geschmack beschrieben werden.",
    "how": "Temperatur, Zeit, Luftstrom, Bohnenmenge und Röstmaschine bestimmen gemeinsam die Entwicklung. Farbmessung ist genauer als reine Namensangaben.",
    "effects": "Mit dunklerer Röstung nehmen Röstaromen meist zu. Säure wird häufig weniger deutlich wahrgenommen; Bitterkeit kann zunehmen. Das ist keine starre Regel.",
    "forWho": "Hilfreich, um den grundsätzlichen Röststil einzuordnen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC",
      "SCA"
    ]
  },
  {
    "id": "light-roast",
    "cat": "Röstung",
    "title": "Helle Röstung",
    "short": "Eine eher kurze Röstentwicklung mit häufig stärker erhaltenen ursprünglichen Aromaeindrücken.",
    "meaning": "Helle Röstungen werden vergleichsweise früh beendet. Die Bohne zeigt meist eine hellere Farbe und weniger ausgeprägte Röstaromen.",
    "how": "Der Röster steuert die Entwicklung so, dass die Bohne ausreichend entwickelt ist, ohne stark dunkel zu rösten.",
    "effects": "Herkunfts- und Fruchtaromen können deutlicher wahrnehmbar sein. Säure kann lebendiger wirken; bei unzureichender Entwicklung kann der Kaffee grasig oder dünn schmecken.",
    "forWho": "Für Menschen, die klare, fruchtige oder florale Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC",
      "SCA"
    ]
  },
  {
    "id": "medium-roast",
    "cat": "Röstung",
    "title": "Mittlere Röstung",
    "short": "Ein mittlerer Röststil zwischen ursprünglichen Bohnenaromen und Röstaromen.",
    "meaning": "Mittlere Röstung bezeichnet eine Röstentwicklung zwischen hell und dunkel. Eine weltweit einheitliche Farbgrenze gibt es nicht.",
    "how": "Röstzeit und Temperatur werden so abgestimmt, dass Süße, Säure und Röstaromen in Balance stehen können.",
    "effects": "Häufig ausgewogene Süße, Körper und Säure. Das Ergebnis hängt stark von Bohne und Röstprofil ab.",
    "forWho": "Für Menschen, die einen ausgewogenen Kompromiss suchen.",
    "confidence": "Typische Tendenz",
    "mappings": [],
    "sources": [
      "ITC",
      "SCA"
    ]
  },
  {
    "id": "dark-roast",
    "cat": "Röstung",
    "title": "Dunkle Röstung",
    "short": "Stärker entwickelte Bohne mit deutlicheren Röstaromen.",
    "meaning": "Dunkle Röstungen werden weiter entwickelt und erhalten eine dunklere Bohnenfarbe. Die Oberfläche kann bei sehr dunkler Röstung ölig erscheinen.",
    "how": "Die Bohne wird länger oder intensiver geröstet. Röstführung und Ausgangskaffee bestimmen, ob die Aromen sauber oder verbrannt wirken.",
    "effects": "Schokolade, Kakao, Röstaromen und Bitterkeit können stärker hervortreten. Fruchtige und florale Eindrücke können in den Hintergrund treten.",
    "forWho": "Für Menschen, die kräftige, schokoladige und röstbetonte Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Zartbitterschokolade"
      },
      {
        "field": "avoided",
        "value": "Verbrannte Noten"
      }
    ],
    "sources": [
      "ITC",
      "SCA"
    ]
  },
  {
    "id": "maillard",
    "cat": "Röstung",
    "title": "Maillard-Reaktion",
    "short": "Eine Gruppe chemischer Reaktionen, die beim Erhitzen zahlreiche Röst- und Aromastoffe entstehen lässt.",
    "meaning": "Bei der Maillard-Reaktion reagieren reduzierende Zucker mit Aminoverbindungen. Sie ist ein wichtiger Teil der Aroma- und Farbentwicklung beim Rösten.",
    "how": "Die Reaktionen laufen abhängig von Temperatur, Zeit und Feuchtigkeit in verschiedenen Röstphasen ab.",
    "effects": "Trägt zu Brot-, Nuss-, Karamell- und Röstaromen bei. Das ist nicht dasselbe wie reine Karamellisierung.",
    "forWho": "Hilft zu verstehen, wo viele typische Röstaromen entstehen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "caramelization",
    "cat": "Röstung",
    "title": "Karamellisierung",
    "short": "Zucker verändern sich durch Hitze und bilden neue Farb- und Aromastoffe.",
    "meaning": "Karamellisierung ist die thermische Umwandlung von Zucker. Sie ist chemisch von der Maillard-Reaktion zu unterscheiden.",
    "how": "Bei ausreichend hoher Temperatur zerfallen und verändern sich Zucker; dabei entstehen unter anderem karamellartige Aromen.",
    "effects": "Kann zu karamelligen, süßlich wirkenden und später auch bitteren Rösteindrücken beitragen.",
    "forWho": "Hilfreich, um Karamell- und Röstaromen besser zu verstehen.",
    "confidence": "Gut belegt",
    "mappings": [
      {
        "field": "wanted",
        "value": "Karamell"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "development-time",
    "cat": "Röstung",
    "title": "Röstentwicklung und Entwicklungszeit",
    "short": "Die Zeit nach dem sogenannten First Crack ist ein wichtiger, aber nicht allein entscheidender Teil der Röstung.",
    "meaning": "Die Entwicklungszeit beschreibt in vielen Röstprotokollen die Phase vom First Crack bis zum Ende der Röstung.",
    "how": "Röster betrachten diese Phase zusammen mit Temperaturverlauf, Gesamtzeit, Energiezufuhr und Bohnenentwicklung.",
    "effects": "Zu kurze oder zu lange Entwicklung kann die Balance beeinträchtigen. Eine bestimmte Prozentzahl ist kein universell gültiges Qualitätsziel.",
    "forWho": "Für alle, die Röstprofile und Röstereibeschreibungen besser verstehen möchten.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "aroma",
    "cat": "Aromaprofil",
    "title": "Aromaprofil",
    "short": "Die Gesamtheit der wahrgenommenen Geruchs- und Geschmackseindrücke eines Kaffees.",
    "meaning": "Ein Aromaprofil beschreibt, welche Eindrücke beim Riechen und Schmecken wahrgenommen werden.",
    "how": "Aromastoffe entstehen unter anderem in der Pflanze, bei Reife und Aufbereitung sowie während der Röstung. Zubereitung beeinflusst die Wahrnehmung.",
    "effects": "Beschreibungen wie Schokolade, Nuss oder Frucht sind Vergleiche mit bekannten Eindrücken, keine zugesetzten Zutaten.",
    "forWho": "Für alle, die ihren persönlichen Geschmack genauer beschreiben möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "chocolate",
    "cat": "Aromaprofil",
    "title": "Schokolade und Kakao",
    "short": "Ein häufiges Aromafeld von Kakao bis Milchschokolade.",
    "meaning": "Schokoladige Eindrücke erinnern an Kakao, Schokolade oder deren Süße und Bitterkeit.",
    "how": "Solche Aromen können aus verschiedenen Vorstufen und Reaktionen während der Röstung entstehen und hängen vom Rohkaffee ab.",
    "effects": "Zartbitterschokolade wirkt meist kräftiger und bitterer; Milchschokolade erinnert eher an mildere, süßere Eindrücke. Die Begriffe sind sensorische Vergleiche.",
    "forWho": "Für Menschen, die schokoladige statt stark fruchtige Eindrücke bevorzugen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Schokolade"
      },
      {
        "field": "wanted",
        "value": "Zartbitterschokolade"
      },
      {
        "field": "wanted",
        "value": "Milchschokolade"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "nut",
    "cat": "Aromaprofil",
    "title": "Nuss und Mandel",
    "short": "Aromaeindrücke, die an Haselnuss, Walnuss oder Mandel erinnern.",
    "meaning": "Nussige Noten beschreiben einen Eindruck, der an geröstete oder rohe Nüsse erinnert.",
    "how": "Sie entstehen aus dem Zusammenspiel vieler Aromastoffe und können durch Röstung deutlicher hervortreten.",
    "effects": "Haselnuss und Mandel wirken oft mild und rund; Walnuss kann herber erscheinen. Die Begriffe sind sensorische Beschreibungen.",
    "forWho": "Für Menschen, die milde, warme und wenig fruchtige Profile mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Nuss"
      },
      {
        "field": "wanted",
        "value": "Mandel"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "fruit",
    "cat": "Aromaprofil",
    "title": "Fruchtige Aromen",
    "short": "Von Beeren und Steinobst bis zu Zitrusfrüchten.",
    "meaning": "Fruchtige Aromen erinnern an Früchte. Sie können süß, frisch, säuerlich oder reif wirken.",
    "how": "Pflanzenstoffe, Reife, Fermentation, Aufbereitung und Röstung beeinflussen, welche fruchtigen Eindrücke entstehen.",
    "effects": "Beeren, Zitrus und Steinobst sind unterschiedliche Aromagruppen. Fruchtaroma bedeutet nicht automatisch hohe oder unangenehme Säure.",
    "forWho": "Für Menschen, die lebendige und fruchtige Kaffees schätzen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Frucht"
      },
      {
        "field": "wanted",
        "value": "Beeren"
      },
      {
        "field": "wanted",
        "value": "Zitrusfrüchte"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "caramel",
    "cat": "Aromaprofil",
    "title": "Karamell, Honig und Nougat",
    "short": "Süß wirkende Aromaeindrücke, ohne dass Zucker oder Honig zugesetzt sein müssen.",
    "meaning": "Diese Begriffe beschreiben sensorische Ähnlichkeiten mit Karamell, Honig oder Nougat.",
    "how": "Sie können durch die Zusammensetzung des Rohkaffees und die chemischen Reaktionen während der Röstung entstehen.",
    "effects": "Karamell wirkt oft warm und süßlich; Nougat verbindet nussige und schokoladige Eindrücke. Die Wahrnehmung ist individuell.",
    "forWho": "Für Menschen, die süß, nussig und schokoladig wirkende Kaffees mögen.",
    "confidence": "Typische Tendenz",
    "mappings": [
      {
        "field": "wanted",
        "value": "Karamell"
      },
      {
        "field": "wanted",
        "value": "Honig"
      },
      {
        "field": "wanted",
        "value": "Nougat"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "acidity",
    "cat": "Säure",
    "title": "Säure im Kaffee",
    "short": "Säure trägt zur Frische und Lebendigkeit bei; sie ist nicht automatisch unangenehm.",
    "meaning": "Säure ist ein natürlicher Bestandteil des Kaffees. Sensorisch kann sie frisch, fruchtig, weich oder spitz wirken.",
    "how": "Art und Menge organischer Säuren hängen von Rohkaffee, Reife, Aufbereitung, Röstung und Zubereitung ab.",
    "effects": "Gut eingebundene Säure kann den Kaffee lebendig machen. Eine als unangenehm empfundene Säure kann viele Ursachen haben und ist nicht allein ein Qualitätsurteil.",
    "forWho": "Hilfreich, um zwischen frischer Säure und störender Säure zu unterscheiden.",
    "confidence": "Gut belegt",
    "mappings": [
      {
        "field": "acidity",
        "value": "Ausgewogen"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "body",
    "cat": "Körper",
    "title": "Körper und Mundgefühl",
    "short": "Beschreibt, wie voll, leicht oder cremig sich Kaffee im Mund anfühlt.",
    "meaning": "Der Körper beschreibt das Mundgefühl und die wahrgenommene Fülle eines Kaffees, nicht seine Stärke oder Koffeinmenge.",
    "how": "Gelöste Stoffe, Öle, Schwebstoffe, Extraktion und Zubereitungsart beeinflussen den Körper.",
    "effects": "Ein Kaffee kann leicht, mittel, voll, cremig oder sirupartig wirken. Filterung und Getränkekonzentration verändern das Mundgefühl.",
    "forWho": "Für Menschen, die gezielt einen leichten oder kräftigen Eindruck bevorzugen.",
    "confidence": "Gut belegt",
    "mappings": [
      {
        "field": "body",
        "value": "Mittel"
      },
      {
        "field": "body",
        "value": "Kräftig"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "sweetness",
    "cat": "Süße",
    "title": "Süßewahrnehmung",
    "short": "Kaffee kann süß wirken, obwohl nur wenig Zucker enthalten ist.",
    "meaning": "Die wahrgenommene Süße ist ein sensorischer Eindruck. Sie bedeutet nicht, dass der Kaffee wie ein gesüßtes Getränk viel Zucker enthält.",
    "how": "Aromaeindrücke, Säure, Bitterkeit und Mundgefühl beeinflussen gemeinsam, wie süß ein Kaffee wahrgenommen wird.",
    "effects": "Karamell-, Honig-, Schokoladen- oder Fruchteindrücke können süß wirken. Die tatsächliche Zuckermenge in geröstetem Kaffee ist gering.",
    "forWho": "Für Menschen, die einen runden, milden und süß wirkenden Kaffee bevorzugen.",
    "confidence": "Gut belegt",
    "mappings": [
      {
        "field": "sweetness",
        "value": "Ausgeprägt"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "bitterness",
    "cat": "Bitterkeit",
    "title": "Bitterkeit",
    "short": "Bitterkeit kann angenehm ausbalanciert oder unangenehm hart wirken.",
    "meaning": "Bitterkeit ist eine grundlegende Geschmacksempfindung. In Kaffee kann sie von mild und angenehm bis stark und störend reichen.",
    "how": "Bitterstoffe stammen aus dem Rohkaffee und entstehen beziehungsweise verändern sich auch während der Röstung. Die Extraktion beeinflusst ihre Wahrnehmung.",
    "effects": "Eine moderate Bitterkeit kann Schokolade und Röstaromen unterstützen. Harsche oder verbrannte Eindrücke können mit Röstung oder Zubereitung zusammenhängen.",
    "forWho": "Hilfreich, um gewünschte kräftige Röstaromen von störender Bitterkeit zu unterscheiden.",
    "confidence": "Gut belegt",
    "mappings": [
      {
        "field": "bitterness",
        "value": "Ausgewogen"
      }
    ],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "harvest",
    "cat": "Ernte & Frische",
    "title": "Erntezeitpunkt und Erntejahr",
    "short": "Die Erntezeit gibt an, wann die Kaffeekirschen geerntet wurden.",
    "meaning": "Das Erntejahr oder die Erntesaison beschreibt, wann der Rohkaffee geerntet wurde. In vielen Ländern gibt es je nach Region unterschiedliche Erntezeiten.",
    "how": "Kirschen reifen über Wochen. Der Erntezeitpunkt und die Auswahl reifer Früchte beeinflussen die Qualität des Rohkaffees.",
    "effects": "Frisch und gut gelagerter Rohkaffee kann seine Eigenschaften länger bewahren. Das Erntejahr allein sagt nicht, wie frisch eine geröstete Packung ist.",
    "forWho": "Nützlich, um die Herkunft und das Alter des Rohkaffees einzuordnen.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "selective-harvest",
    "cat": "Ernte & Frische",
    "title": "Selektive Ernte",
    "short": "Reife Kaffeekirschen werden gezielt und häufig von Hand gepflückt.",
    "meaning": "Bei selektiver Ernte werden möglichst nur reife Kirschen geerntet. Unreife Früchte bleiben zunächst an der Pflanze.",
    "how": "Pflücker gehen oft mehrfach durch die Plantage, weil die Kirschen nicht gleichzeitig reifen.",
    "effects": "Eine gleichmäßigere Reife kann die Qualität der Rohware verbessern. Sorgfalt bei Sortierung und Verarbeitung bleibt entscheidend.",
    "forWho": "Interessant, wenn die Verpackung Angaben zur Erntequalität macht.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "density",
    "cat": "Ernte & Frische",
    "title": "Bohnendichte",
    "short": "Die Dichte beschreibt, wie viel Masse in einem bestimmten Bohnenvolumen steckt.",
    "meaning": "Dichte ist eine physikalische Eigenschaft der grünen Kaffeebohne und wird häufig als Qualitäts- oder Rösthinweis betrachtet.",
    "how": "Genetik, Reifung, Anbauhöhe, Klima und Bohnenentwicklung können die Dichte beeinflussen.",
    "effects": "Dichte Bohnen verhalten sich beim Rösten oft anders als weniger dichte. Hohe Dichte allein bedeutet aber nicht automatisch besseren Geschmack.",
    "forWho": "Vor allem für Röster und fortgeschrittene Interessierte nützlich.",
    "confidence": "Möglicher Einfluss",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "moisture",
    "cat": "Ernte & Frische",
    "title": "Feuchtigkeit und Wassergehalt",
    "short": "Der Wassergehalt beeinflusst Lagerung und Röstverhalten des Rohkaffees.",
    "meaning": "Der Wassergehalt gibt an, wie viel Wasser die Bohne enthält. Für Rohkaffee gelten definierte Qualitätsbereiche.",
    "how": "Nach der Aufbereitung wird Kaffee kontrolliert getrocknet und anschließend vor Feuchtigkeit geschützt gelagert.",
    "effects": "Zu hohe Feuchtigkeit kann Lagerprobleme und Schimmelrisiken begünstigen. Zu starke Austrocknung kann die Bohnenqualität beeinträchtigen.",
    "forWho": "Eine wichtige Information für Verarbeitung und Lagerung, aber selten eine direkte Kaufentscheidung für Endverbraucher.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC"
    ]
  },
  {
    "id": "roast-date",
    "cat": "Ernte & Frische",
    "title": "Röstdatum",
    "short": "Das Röstdatum zeigt, wann der Rohkaffee geröstet wurde.",
    "meaning": "Das Röstdatum ist das Datum, an dem die Bohnen geröstet wurden. Es ist nicht mit dem Erntejahr gleichzusetzen.",
    "how": "Nach dem Rösten geben Bohnen Kohlendioxid ab. Dieser Prozess wird Entgasung genannt und verläuft je nach Bohne und Röstung unterschiedlich.",
    "effects": "Sehr frisch gerösteter Kaffee kann noch viel Gas enthalten. Nach einer Ruhezeit lässt er sich häufig gleichmäßiger zubereiten. Zu lange Lagerung führt nach und nach zu Aromaverlust.",
    "forWho": "Für alle, die Frische und geeignete Ruhezeit beim Kauf berücksichtigen möchten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC",
      "SCA"
    ]
  },
  {
    "id": "degassing",
    "cat": "Ernte & Frische",
    "title": "Entgasung",
    "short": "Nach der Röstung geben Kaffeebohnen nach und nach Kohlendioxid ab.",
    "meaning": "Beim Rösten entsteht Kohlendioxid, das in der Bohne gespeichert bleibt und anschließend langsam entweicht.",
    "how": "Die Entgasung beginnt unmittelbar nach der Röstung und läuft über Tage und Wochen weiter. Röstgrad, Bohne und Verpackung beeinflussen die Geschwindigkeit.",
    "effects": "Zu viel Restgas kann die Extraktion und Crema beeinflussen. Mit der Zeit nimmt das Gas ab; gleichzeitig verlieren Bohnen bei schlechter Lagerung Aroma.",
    "forWho": "Besonders wichtig für Espresso und für die Wahl des passenden Zeitpunkts nach dem Rösten.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "SCA"
    ]
  },
  {
    "id": "storage",
    "cat": "Ernte & Frische",
    "title": "Lagerung",
    "short": "Licht, Sauerstoff, Wärme und Feuchtigkeit beschleunigen den Aromaverlust.",
    "meaning": "Lagerung beschreibt, wie gerösteter Kaffee zwischen Rösterei und Zubereitung aufbewahrt wird.",
    "how": "Kaffee sollte möglichst luftdicht, trocken, kühl und vor Licht geschützt aufbewahrt werden. Häufiges Öffnen bringt Sauerstoff und Feuchtigkeit an die Bohnen.",
    "effects": "Ungünstige Lagerung lässt Aromen schneller verblassen und kann Fremdgerüche begünstigen.",
    "forWho": "Für jeden Kaffeekäufer wichtig.",
    "confidence": "Gut belegt",
    "mappings": [],
    "sources": [
      "ITC",
      "SCA"
    ]
  }
];
const BA_LEXICON_SOURCES={WCR:{name:'World Coffee Research – Coffee Varieties Catalog',url:'https://varieties.worldcoffeeresearch.org/'},ITC:{name:'International Trade Centre – The Coffee Guide',url:'https://intracen.org/resources/publications/the-coffee-guide'},SCA:{name:'Specialty Coffee Association – Fachwissen und Sensorik',url:'https://sca.coffee/'} };
let baLexiconReturn={view:'beanAdviser',topic:'',field:''}; let baLexiconPending=null;
function baLexEsc(v){return esc(String(v??''));}
function baLexiconView(){const q=(document.getElementById('baLexSearch')?.value||'').trim().toLocaleLowerCase('de-DE');const cat=document.getElementById('baLexCategory')?.value||'';const list=BA_LEXICON_ENTRIES.filter(x=>(!cat||x.cat===cat)&&(!q||[x.title,x.cat,x.short,x.meaning,x.effects].join(' ').toLocaleLowerCase('de-DE').includes(q)));const selected=BA_LEXICON_ENTRIES.find(x=>x.id===baLexiconReturn.topic)||null;return '<h1>Kaffeewissen & Lexikon</h1><p class="m">Verständliches Kaffeewissen für deinen persönlichen Bohnen-Einkaufsberater. Die Einträge erklären mögliche Zusammenhänge – sie versprechen keinen bestimmten Geschmack.</p><div class="c"><label>Begriff suchen<input id="baLexSearch" type="search" placeholder="z. B. Natural, Robusta, Säure" oninput="baLexiconRefreshList()"></label><label>Wissensbereich<select id="baLexCategory" onchange="baLexiconRefreshList()"><option value="">Alle Wissensbereiche</option>'+categories.map(c=>'<option>'+baLexEsc(c)+'</option>').join('')+'</select></label></div><div id="baLexList">'+baLexiconList(list)+'</div>'+(selected?baLexiconDetail(selected):'')+(baLexiconPending?baLexiconConflictDialog():'')+'<div class="row"><button type="button" data-a="ba-lexicon-back">Zurück zum Einkaufsberater</button></div><div class="c m"><b>Redaktioneller Hinweis</b><br>Die Wissensbasis ist lokal in Baristiq gespeichert und offline nutzbar. Die Aussagekraft ist bei jedem Eintrag gekennzeichnet. Quellen dienen als fachliche Grundlage; die Formulierungen sind bewusst vereinfacht.</div>';}
function baLexiconList(list){if(!list.length)return '<div class="c m">Keine passenden Einträge gefunden.</div>';return list.map(x=>'<button type="button" class="c" style="display:block;width:100%;text-align:left;margin:8px 0" data-a="ba-lexicon-open-entry" data-id="'+x.id+'"><b>'+baLexEsc(x.title)+'</b><div class="m">'+baLexEsc(x.cat)+' · '+baLexEsc(x.short)+'</div></button>').join('');}
function baLexiconDetail(x){return '<section class="c" id="baLexDetail"><h2>'+baLexEsc(x.title)+'</h2><div class="m">'+baLexEsc(x.cat)+' · Aussagekraft: <b>'+baLexEsc(x.confidence)+'</b></div><p><b>Was bedeutet das?</b><br>'+baLexEsc(x.meaning)+'</p><p><b>Wie entsteht das?</b><br>'+baLexEsc(x.how)+'</p><p><b>Welche Auswirkungen sind möglich?</b><br>'+baLexEsc(x.effects)+'</p><p><b>Für wen könnte das interessant sein?</b><br>'+baLexEsc(x.forWho)+'</p>'+(x.mappings?.length?'<div><b>Passende Auswahlmöglichkeiten</b><div class="m">Du kannst einzelne Vorschläge in dein Geschmacksprofil übernehmen. Bestehende Angaben werden nicht still überschrieben.</div>'+x.mappings.map((m,i)=>'<div class="row" style="align-items:center;justify-content:space-between"><span>'+baLexEsc(({mustHave:'Muss-Aromen',wanted:'Wunsch-Aromen',avoided:'Zu vermeidende Aromen',acidity:'Bevorzugte Säure',body:'Bevorzugter Körper',sweetness:'Bevorzugte Süße',bitterness:'Bevorzugte Bitterkeit'})[m.field]||m.field)+': '+baLexEsc(m.value)+'</span><button type="button" data-a="ba-lexicon-apply" data-entry="'+x.id+'" data-index="'+i+'">Übernehmen</button></div>').join('')+'</div>':'<div class="m">Dieser Eintrag dient zur fachlichen Orientierung und verändert dein Geschmacksprofil nicht automatisch.</div>')+'<div class="m"><b>Fachliche Grundlagen</b><br>'+x.sources.map(k=>'<a href="'+baLexEsc(BA_LEXICON_SOURCES[k].url)+'" target="_blank" rel="noopener">'+baLexEsc(BA_LEXICON_SOURCES[k].name)+'</a>').join('<br>')+'</div></section>';}
function baLexiconRefreshList(){const q=(document.getElementById('baLexSearch')?.value||'').trim().toLocaleLowerCase('de-DE');const cat=document.getElementById('baLexCategory')?.value||'';const list=BA_LEXICON_ENTRIES.filter(x=>(!cat||x.cat===cat)&&(!q||[x.title,x.cat,x.short,x.meaning,x.effects].join(' ').toLocaleLowerCase('de-DE').includes(q)));const el=document.getElementById('baLexList');if(el)el.innerHTML=baLexiconList(list);}
function baLexiconOpen(topic,field){baLexiconReturn={view:'beanAdviser',topic:topic||'',field:field||'',scrollY:window.scrollY};v='beanLexicon';render();if(topic)setTimeout(()=>document.getElementById('baLexDetail')?.scrollIntoView({block:'start'}),0);}
function baLexiconConflictDialog(){return '<div class="c" role="dialog" aria-modal="true"><b>Angabe im Geschmacksprofil ändern?</b><p class="m">Für dieses Auswahlfeld ist bereits ein anderer Wert gespeichert. Möchtest du ihn durch den Lexikonvorschlag ersetzen?</p><div class="row"><button type="button" data-a="ba-lexicon-confirm">Ersetzen</button><button type="button" data-a="ba-lexicon-cancel">Nicht ändern</button></div></div>';}
function baLexiconApply(mapping){const d=ensureBeanAdviserData();if(!d.profile)d.profile={};const old=String(d.profile[mapping.field]||'');if(['mustHave','wanted','avoided'].includes(mapping.field)){const vals=old.split(/[;,\n]+/).map(x=>x.trim()).filter(Boolean);if(vals.some(x=>x.toLocaleLowerCase('de-DE')===mapping.value.toLocaleLowerCase('de-DE')))return;if(old){d.profile[mapping.field]=old+', '+mapping.value;}else d.profile[mapping.field]=mapping.value;save();return;}if(old&&old!==mapping.value){baLexiconPending=mapping;render();return;}d.profile[mapping.field]=mapping.value;save();}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a^="ba-lexicon-"]');if(!b)return;const a=b.dataset.a;if(a==='ba-lexicon-back'){v='beanAdviser';baLexiconPending=null;render();const back=baLexiconReturn;setTimeout(()=>{window.scrollTo(0,back.scrollY||0);if(back.field)document.querySelector('[name="'+CSS.escape(back.field)+'"]')?.focus({preventScroll:true});},0);return;}if(a==='ba-lexicon-open-entry'){baLexiconOpen(b.dataset.id);return;}if(a==='ba-lexicon-apply'){const x=BA_LEXICON_ENTRIES.find(x=>x.id===b.dataset.entry);const m=x?.mappings?.[Number(b.dataset.index)];if(m)baLexiconApply(m);render();return;}if(a==='ba-lexicon-confirm'){if(baLexiconPending){const d=ensureBeanAdviserData();d.profile[baLexiconPending.field]=baLexiconPending.value;save();}baLexiconPending=null;render();return;}if(a==='ba-lexicon-cancel'){baLexiconPending=null;render();return;}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a="ba-lexicon-help"]');if(!b)return;baLexiconOpen(b.dataset.topic,b.dataset.field);});
