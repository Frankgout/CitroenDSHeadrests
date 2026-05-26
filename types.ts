export type Language = 'en' | 'nl' | 'fr' | 'de';

export type LeatherColor = 'brown' | 'black';

export interface TranslationDict {
  title: string;
  subtitle: string;
  priceLabel: string;
  priceNote: string;
  vatIncluded: string;
  colorLabel: string;
  brownLabel: string;
  blackLabel: string;
  adjustableHeight: string;
  adjustableHeightDesc: string;
  classicStitched: string;
  classicStitchedDesc: string;
  perfectMatch: string;
  perfectMatchDesc: string;
  orderInquiryTitle: string;
  orderInquiryDesc: string;
  formName: string;
  formEmail: string;
  formSubmit: string;
  vatBrief: string;
  shippingLabel: string;
  successTitle: string;
  successDesc: string;
  settingsTitle: string;
  languageSelectLabel: string;
  adjustHeightControl: string;
  heightSliderHint: string;
  activeModelLabel: string;
  viewDetails: string;
  exclusiveOffer: string;
  exclusiveOfferDesc: string;
  materialsTitle: string;
  backbenchLabel: string;
  closeBtn: string;
  totalEstimated: string;
  uploadPhotoBtn: string;
  clearPhotoBtn: string;
  uploadDesc: string;
  positionSlider: string;
  scaleSlider: string;
  interactiveOverlay: string;
  adjustFrontBackControl: string;
  frontBackSliderHint: string;
  frontLabel: string;
  backLabel: string;
  rodsSpacingLabel: string;
  albumTitle: string;
  albumDesc: string;
  albumAddPhoto: string;
  albumActiveLabel: string;
}

export const translations: Record<Language, TranslationDict> = {
  en: {
    title: "Original Backbench Headrests for Citroën DS",
    subtitle: "Introducing newly developed, custom-crafted comfort. Meticulously engineered to perfectly match the original vintage interior upholstery of the iconic Citroën DS (1955-1974).",
    priceLabel: "Price",
    priceNote: "excluding shippingcost and VAT when applicable",
    vatIncluded: "including VAT",
    colorLabel: "Leather Color Selection",
    brownLabel: "Cognac Leather",
    blackLabel: "Classic Noir Leather",
    adjustableHeight: "Placement Specifications",
    adjustableHeightDesc: "For customized ergonomic support, the height, front, and back alignments are fully adjustable within a range of 5cm by releasing & tightening the chrome knobs on both sides",
    classicStitched: "Classic Stitched Finish",
    classicStitchedDesc: "Handcrafted using traditional saddle-stitching with color-matched heavy thread. Perfectly mirrors the exquisite ribbed texture of original Citroën factory seats.",
    perfectMatch: "Perfect Vintage Match",
    perfectMatchDesc: "Genuine, premium full-grain leather, meticulously matched in texture, grain, and color to the legendary vintage Citroën DS upholstery palette of golden eras.",
    orderInquiryTitle: "Place an Inquiry",
    orderInquiryDesc: "Configure your backbench headrests below. Since each set is carefully crafted to order, a sales representative will contact you personally to coordinate shipping.",
    formName: "Full Name",
    formEmail: "Email Address",
    formSubmit: "Send Request",
    vatBrief: "incl. VAT",
    shippingLabel: "Shipping Partner",
    successTitle: "Inquiry Successfully Logged",
    successDesc: "Merci! We have recorded your interest in restoring Citroën DS comfort. A classic car interior specialist will email you within 24 hours to finalize details and shipping.",
    settingsTitle: "Configuration Settings",
    languageSelectLabel: "System Language",
    adjustHeightControl: "Two separate 25 cm wide headrests, with 25 cm rod spacing, to be placed to cover the 5 middle leather panels leaving two on each side free",
    heightSliderHint: "Drag to simulate the mechanical height adjustment",
    activeModelLabel: "Selected Configuration",
    viewDetails: "Technical Specifications",
    exclusiveOffer: "Innovative Backbench Design",
    exclusiveOfferDesc: "Never before existing in automotive history - we developed the first perfect-fit retrofitted rear-bench headrests specifically honoring the Citroën DS curves and architecture.",
    materialsTitle: "Artisanal Materials",
    backbenchLabel: "Rear Bench Mount Type",
    closeBtn: "Close",
    totalEstimated: "Total Premium Investment",
    uploadPhotoBtn: "Preview on Your Own DS",
    clearPhotoBtn: "Back to Classic Interior",
    uploadDesc: "Drag & drop a photo of your back seat here, or click to choose a file. JPG/PNG supported.",
    positionSlider: "Vertical Placement Adjustment",
    scaleSlider: "Headrests Size/Scale Tuning",
    interactiveOverlay: "Interactive Fitting Room Overlay (Calibrated for Your Camera)",
    adjustFrontBackControl: "Front & Back Ergonomic Alignment",
    frontBackSliderHint: "Drag to simulate physical tilt & longitudinal depth adjustment",
    frontLabel: "Forward Comfort Adjust",
    backLabel: "Rearward Support Adjust",
    rodsSpacingLabel: "25 cm spacing between core support rods",
    albumTitle: "DS Owner's Photo Album",
    albumDesc: "Keep a custom archive of your classic seats, measurements, or restoration inspirations. Upload several photos to save copies locally on your device, apply them as custom drafts, or remove them at any time.",
    albumAddPhoto: "Add Photo to Album",
    albumActiveLabel: "Viewing Album Reference"
  },
  nl: {
    title: "Originele Achterbank Hoofdsteunen voor Citroën DS",
    subtitle: "Maak kennis met nieuw ontwikkelde, op maat gemaakte luxe. Met precisie vervaardigd om naadloos aan te sluiten op de originele vintage interieurbekleding van de iconische Citroën DS (1955-1974).",
    priceLabel: "Prijs",
    priceNote: "exclusief verzendkosten en btw indien van toepassing",
    vatIncluded: "inclusief btw",
    colorLabel: "Lederen Kleurselectie",
    brownLabel: "Cognac Leder",
    blackLabel: "Klassiek Noir Leder",
    adjustableHeight: "Plaatsingsspecificaties",
    adjustableHeightDesc: "Voor ergonomische ondersteuning op maat zijn de hoogte en de stand naar voren en achteren volledig verstelbaar binnen een bereik van 5 cm door het chroom los te draaien en de chromen knop aan de zijkanten vast te draaien",
    classicStitched: "Klassieke Gestikte Afwerking",
    classicStitchedDesc: "Ambachtelijk handgemaakt met klassieke zadelsteken en dik garen in dezelfde kleurtonen. Bootst getrouw de geribbelde textuur na van de originele Citroën-fabrieksstoelen.",
    perfectMatch: "Perfecte Vintage Match",
    perfectMatchDesc: "Echt, premium volnerfleder, minutieus afgestemd qua nerf en kleur op het legendarische vintage kleurenpalet van Citroën DS uit de gouden jaren.",
    orderInquiryTitle: "Vrijblijvende Aanvraag",
    orderInquiryDesc: "Stel hieronder uw unieke hoofdsteunen samen. Aangezien elke set volledig op bestelling met de hand wordt vervaardigd, neemt een specialist persoonlijk contact op voor verzending.",
    formName: "Volledige Naam",
    formEmail: "E-mailadres",
    formSubmit: "Aanvraag Verzenden",
    vatBrief: "incl. btw",
    shippingLabel: "Verzendpartner",
    successTitle: "Aanvraag Succesvol Ontvangen",
    successDesc: "Hartelijk dank! We hebben uw interesse in het verhogen van uw Citroën DS comfort geregistreerd. Een klassieker-interieurspecialist mailt u binnen 24 uur met transportdetails.",
    settingsTitle: "Configuratie-instellingen",
    languageSelectLabel: "Systeemtaal",
    adjustHeightControl: "Twee afzonderlijke, 25 cm brede hoofdsteunen, met 25 cm pennenafstand, zo geplaatst dat ze de 5 middelste lederen panelen bedekken en er aan weerszijden twee vrij laten",
    heightSliderHint: "Sleep om de mechanische hoogteverstelling te simuleren",
    activeModelLabel: "Geselecteerde Configuratie",
    viewDetails: "Technische Specificaties",
    exclusiveOffer: "Innovatief Achterbankontwerp",
    exclusiveOfferDesc: "Niet eerder vertoond in de autogeschiedenis - wij ontwikkelden de allereerste perfect passende achterbankhoofdsteunen die de vloeiende lijnen en mechanica van de DS respecteren.",
    materialsTitle: "Ambachtelijke Materialen",
    backbenchLabel: "Type Achterbankmontage",
    closeBtn: "Sluiten",
    totalEstimated: "Totale Premium Investering",
    uploadPhotoBtn: "Voorbeeld op Eigen Achterbank",
    clearPhotoBtn: "Terug naar Klassiek Interieur",
    uploadDesc: "Sleep uw eigen achterbankfoto hierheen of klik om een bestand te kiezen. JPG/PNG ondersteund.",
    positionSlider: "Verticale Uitlijning Hoofdsteun",
    scaleSlider: "Grootte / Schaal van Hoofdsteunen",
    interactiveOverlay: "Interactieve Hoofdsteun-Overlay (Gekalibreerd voor uw Camera)",
    adjustFrontBackControl: "Ergonomische uitlijning (voor & achter)",
    frontBackSliderHint: "Sleep om de fysieke kanteling en lengte-instelling te simuleren",
    frontLabel: "Voorwaartse stand",
    backLabel: "Achterwaartse stand",
    rodsSpacingLabel: "25 cm stabiele pennenafstand",
    albumTitle: "Fotoalbum van Eigenaar",
    albumDesc: "Houd een archief bij van uw eigen achterbanken, afmetingen of restauratie-inspiraties. Upload meerdere foto's om kopieën lokaal op te slaan, pas ze toe als actieve schets of verwijder ze wanneer u wilt.",
    albumAddPhoto: "Foto toevoegen aan album",
    albumActiveLabel: "Albumreferentie bekijken"
  },
  fr: {
    title: "Appuis-tête de Banquette pour Citroën DS d'Origine",
    subtitle: "Présentation d'une innovation de confort inédite, conçue sur mesure. Fabriquée méticuleusement pour s'harmoniser parfaitement avec la sellerie d'époque légendaire de la Citroën DS (1955-1974).",
    priceLabel: "Tarif",
    priceNote: "hors frais de port et TVA si applicable",
    vatIncluded: "TVA incluse",
    colorLabel: "Sélection du Cuir",
    brownLabel: "Cuir Cognac Premium",
    blackLabel: "Cuir Noir Classique (Intense)",
    adjustableHeight: "Spécifications de Placement",
    adjustableHeightDesc: "Pour un soutien ergonomique sur mesure, la hauteur ainsi que l'alignement avant et arrière sont entièrement ajustables sur une plage de 5 cm en desserrant le chrome et en serrant le bouton chromé sur les côtés",
    classicStitched: "Finition Piquete Sellier",
    classicStitchedDesc: "Coutures réalisées à la main selon des méthodes de sellerie historiques à fil épais. Reproduit fidèlement l'esthétique rainurée et côtelée des banquettes d'usine DS.",
    perfectMatch: "Harmonie Parfaite d’Époque",
    perfectMatchDesc: "Cuir pleine fleur de qualité supérieure, rigoureusement assorti en grain et en teinte aux nuances d'époque sélectionnées par le bureau de design Citroën.",
    orderInquiryTitle: "Demande d'Information & Commande",
    orderInquiryDesc: "Configurez vos appuis-tête haut de gamme ci-dessous. Chaque paire étant façonnée à la main et à la commande, un artisan vous recontactera pour finaliser la livraison.",
    formName: "Nom Complet",
    formEmail: "Adresse E-mail",
    formSubmit: "Envoyer la Demande",
    vatBrief: "TVA incluse",
    shippingLabel: "Transporteur Privilegié",
    successTitle: "Demande Enregistrée avec Succès",
    successDesc: "Merci infiniment ! Votre intérêt pour le confort sublime de la Citroën DS a bien été pris en compte. Un sellier spécialisé vous écrira sous 24h pour finaliser les options de transport.",
    settingsTitle: "Paramètres de Configuration",
    languageSelectLabel: "Langue du Système",
    adjustHeightControl: "Deux appuis-tête séparés de 25 cm de large, avec un entraxe de tiges de 25 cm, à placer pour couvrir les 5 panneaux de cuir du milieu en laissant deux de chaque côté libres",
    heightSliderHint: "Faites glisser pour simuler le réglage en hauteur mécanique",
    activeModelLabel: "Configuration Sélectionnée",
    viewDetails: "Spécifications Techniques",
    exclusiveOffer: "Conception de Banquette Inédite",
    exclusiveOfferDesc: "Une première absolue dans l'histoire automobile - nous avons modélisé les premiers appuis-tête de banquette arrière s'intégrant au dossier sans aucune altération de votre sellerie historique.",
    materialsTitle: "Matériaux Nobles",
    backbenchLabel: "Type de Fixation Banquette",
    closeBtn: "Fermer",
    totalEstimated: "Investissement Premium Global",
    uploadPhotoBtn: "Essayer sur Votre Propre Banquette",
    clearPhotoBtn: "Retour à l'Intérieur Classique",
    uploadDesc: "Glissez-déposez une photo de votre banquette ici, ou cliquez pour choisir un fichier. Format JPG/PNG.",
    positionSlider: "Ajustement de la Hauteur Verticale",
    scaleSlider: "Échelle de Taille des Appuis-tête",
    interactiveOverlay: "Incrustation Virtuelle de l'Appui-tête (Ajusté à votre angle)",
    adjustFrontBackControl: "Alignement Ergonomique (avant & arrière)",
    frontBackSliderHint: "Faites glisser pour simuler l'inclinaison et la profondeur d'assise",
    frontLabel: "Position avancée",
    backLabel: "Position reculée",
    rodsSpacingLabel: "Ajustement d'entraxe stable de 25 cm",
    albumTitle: "Album Photo Propriétaire",
    albumDesc: "Archivez de manière personnalisée vos propres banquettes, mesures ou inspirations de restauration. Téléchargez plusieurs photos sauvegardées localement pour les appliquer comme modèles ou les supprimer.",
    albumAddPhoto: "Ajouter une photo à l'album",
    albumActiveLabel: "Référence d'album active"
  },
  de: {
    title: "Original-Achterbank-Kopfstützen für Citroën DS",
    subtitle: "Vorstellung neu entwickelter, maßgeschneiderter Komfort. Sorgfältig konstruiert, um perfekt zur originalen Vintage-Innenpolsterung der legendären Citroën DS (1955-1974) zu passen.",
    priceLabel: "Preis",
    priceNote: "zzgl. Versandsenspesen und MwSt., falls zutreffend",
    vatIncluded: "inkl. MwSt.",
    colorLabel: "Leder-Farbauswahl",
    brownLabel: "Cognac-Leder",
    blackLabel: "Klassisches Noir-Leder",
    adjustableHeight: "Platzierungsspezifikationen",
    adjustableHeightDesc: "Für eine maßgeschneiderte ergonomische Unterstützung sind die Höhe, Vorder- und Rückausrichtung innerhalb eines Bereichs von 5 cm voll verstellbar, indem das Chrom gelöst und der verchromte Drehknopf an den Seiten festgezogen wird",
    classicStitched: "Klassisch genähtes Finish",
    classicStitchedDesc: "Handgefertigt mit traditioneller Sattelheftung und farblich passendem schwerem Garn. Spiegelt die exquisite gerippte Textur der originalen Citroën-Werksitze perfekt wider.",
    perfectMatch: "Perfekter Vintage-Match",
    perfectMatchDesc: "Echtes, erstklassiges Vollnarbenleder, sorgfältig in Struktur, Narbung und Farbe auf die legendäre Vintage-Polsterpalette der Citroën DS aus goldenen Epochen abgestimmt.",
    orderInquiryTitle: "Anfrage senden",
    orderInquiryDesc: "Konfigurieren Sie unten Ihre Achterbank-Kopfstützen. Da jedes Set sorgfältig auf Bestellung gefertigt wird, wird Sie ein Vertriebsmitarbeiter persönlich kontaktieren, um den Versand zu koordinieren.",
    formName: "Vollständiger Name",
    formEmail: "E-Mail-Adresse",
    formSubmit: "Anfrage senden",
    vatBrief: "inkl. MwSt.",
    shippingLabel: "Versandpartner",
    successTitle: "Anfrage erfolgreich erfasst",
    successDesc: "Vielen Dank! Wir haben Ihr Interesse an der Wiederherstellung des Citroën DS Komforts registriert. Ein Spezialist für Oldtimer-Interieur wird Ihnen innerhalb von 24 Stunden eine E-Mail senden, um Details und Versand abzustimmen.",
    settingsTitle: "Konfigurationseinstellungen",
    languageSelectLabel: "Systemsprache",
    adjustHeightControl: "Zwei separate, 25 cm breite Kopfstützen mit 25 cm Stangenabstand, so zu platzieren, dass sie die 5 mittleren Lederpaneele bedecken, während an den Seiten jeweils zwei frei bleiben",
    heightSliderHint: "Ziehen, um die mechanische Höhenverstellung zu simulieren",
    activeModelLabel: "Ausgewählte Konfiguration",
    viewDetails: "Technische Spezifikationen",
    exclusiveOffer: "Innovatives Rückbank-Design",
    exclusiveOfferDesc: "Noch nie in der Automobilgeschichte dagewesen – wir haben die ersten perfekt passenden nachrüstbaren Rückbank-Kopfstützen entwickelt, die speziell die Linien und Architektur der Citroën DS würdigen.",
    materialsTitle: "Handwerkliche Materialien",
    backbenchLabel: "Rückbank-Montagetyp",
    closeBtn: "Schließen",
    totalEstimated: "Gesamte Premium-Investition",
    uploadPhotoBtn: "Vorschau auf Ihrer eigenen DS",
    clearPhotoBtn: "Zurück zum klassischen Interieur",
    uploadDesc: "Ziehen Sie ein Foto Ihrer Rückbank hierher oder klicken Sie, um eine Datei auszuwählen. JPG/PNG unterstützt.",
    positionSlider: "Vertikale Ausrichtung",
    scaleSlider: "Größen-/Skalierungseinstellung der Kopfstützen",
    interactiveOverlay: "Interaktives Anprobe-Overlay (für Ihre Kamera kalibriert)",
    adjustFrontBackControl: "Ergonomische Ausrichtung (Vorder- & Rückseite)",
    frontBackSliderHint: "Ziehen, um physische Neigung und Tiefe zu simulieren",
    frontLabel: "Nach vorne anpassen",
    backLabel: "Nach hinten anpassen",
    rodsSpacingLabel: "25 cm Abstand zwischen den Stütznadeln",
    albumTitle: "Fotoalbum des DS-Besitzers",
    albumDesc: "Behalten Sie ein maßgeschneidertes Archiv Ihrer klassischen Sitze, Maße oder Restaurierungs-Inspirationen. Laden Sie mehrere Fotos hoch, um Kopien lokal auf Ihrem Gerät zu speichern, wenden Sie diese als Entwürfe an oder entfernen Sie sie jederzeit.",
    albumAddPhoto: "Foto zum Album hinzufügen",
    albumActiveLabel: "Albumreferenz anzeigen"
  }
};

export interface Specifications {
  dimensions: string;
  materials: string;
  installation: string;
}

export const specificationsData: Record<Language, Specifications> = {
  en: {
    dimensions: "Width: 32cm per headrest, Cylinder Diameter: 11cm, Support Rods entrapment: 25cm spacing between rods of each headrest (two headrests placed 1/4 from left/right edges with fully adjustable height, front & back support)",
    materials: "Premium full-grain aniline leather, high-density shape-retaining core, solid steel support structure with mirror-polished triple layer nickel chrome plating.",
    installation: "Slices elegantly into the behind-cushion slot of the DS rear bench. 100% reversible, requires zero drilling, zero modifications to your classic vintage framing."
  },
  nl: {
    dimensions: "Breedte: 32cm per stuk, Cilinderdiameter: 11cm, Chroompennen afstand: 25cm tussen pennen van elke hoofdsteun (twee hoofdsteunen geplaatst op 1/4 van linker/rechterzijde, met volledig verstelbare hoogte, voor- & achterstand)",
    materials: "Hoogwaardig volnerf anilineleder, vormvaste kern met hoge dichtheid, massief stalen draagstructuur met drielaags spiegelverchroomd nikkel.",
    installation: "Schuift elegant in de gleuf achter het achterbankkussen van de DS. 100% omkeerbaar, vereist geen boringen of aanpassingen aan uw klassieke interieur."
  },
  fr: {
    dimensions: "Largeur : 32cm par appui-tête, Diamètre cylindre : 11cm, Entraxe des tiges chromées : 25cm d'écartement pour chaque appui-tête (deux appuis-tête positionnés à 1/4 des bords gauche/droit, avec réglage complet en hauteur et inclinaison avant/arrière)",
    materials: "Cuir aniline pleine fleur premium, âme haute densité indéformable, structures de maintien en acier massif avec placage chrome-nickel triple couche poli miroir.",
    installation: "Se glisse élégamment derrière le coussin de dossier de la banquette DS. 100% réversible, sans perçage ni modification de la structure de votre légendaire automobile."
  },
  de: {
    dimensions: "Breite: 32 cm pro Kopfstütze, Zylinderdurchmesser: 11 cm, Stützenabstand: 25 cm Abstand zwischen den Stangen jeder Kopfstütze (zwei Kopfstützen platziert im Abstand von 1/4 der Breite von den linken/rechten Rändern mit voll verstellbarer Höhe, Vorder- und Rückseitenabstützung)",
    materials: "Premium-Vollnarben-Anilinleder, formbeständiger Kern mit hoher Dichte, massive Stahlträgerstruktur mit hochglanzpolierter, dreischichtiger Nickel-Chrom-Beschichtung.",
    installation: "Gleitet elegant in den Spalt hinter dem Sitzkissen der DS-Rückbank. 100 % reversibel, erfordert keinerlei Bohren oder Änderungen an der klassischen Vintage-Struktur."
  }
};
