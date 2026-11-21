'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Gem,
  Award,
  Sparkles as SparkleIcon, // not used for ai slop, replaced with custom icons
  ChevronLeft,
  ChevronRight,
  Eye,
  Thermometer,
  Compass,
  CheckCircle2,
  Droplets,
  Layers,
  Sparkle,
} from 'lucide-react';

interface Hotspot {
  id: string;
  x: number; // percentage from left
  y: number; // percentage from top
  title: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
}

interface JewelPiece {
  id: string;
  pieceNumber: string;
  title: string;
  subtitle: string;
  rarityTag: string;
  heritageStory: string;
  image: string;
  volume: string;
  vesselMaterial: string;
  idealTemperature: string;
  caffeineIndex: string;
  olfactoryPyramid: {
    head: string;   // Notes de tête
    heart: string;  // Notes de cœur
    base: string;   // Notes de fond
  };
  craftsmanshipMetrics: {
    label: string;
    value: string;
  }[];
  hotspots: Hotspot[];
}

const JEWEL_COLLECTION: JewelPiece[] = [
  {
    id: 'espresso-imperial',
    pieceNumber: '01',
    title: 'L’Espresso Impérial N° 9.2',
    subtitle: 'L’Or Liquide Brut • Single Origin Bourbon',
    rarityTag: 'SÉLECTION PRIVÉE GRAND CRU',
    heritageStory:
      'Cultivé sur les pentes volcaniques au-dessus de 2 100 mètres. Extrait sous 9.2 bars de pression continue, cet élixir pur concentre la quintessence des huiles aromatiques dans une émulsion noisette tigrée aux reflets d’ambre.',
    image: '/images/coffees/espresso.jpg',
    volume: '30 ml Ristretto-Normale',
    vesselMaterial: 'Céramique Noire Mate Émaillée à la Main',
    idealTemperature: '93.5°C Extraction • 65°C Service',
    caffeineIndex: '65 mg Énergie Pure',
    olfactoryPyramid: {
      head: 'Fleurs de Jasmin & Zeste d’Orange Sanguine',
      heart: 'Cacao Pur 85% & Noisette du Piémont Toastée',
      base: 'Caramel Ambré & Bois de Cèdre Précieux',
    },
    craftsmanshipMetrics: [
      { label: 'Pression d’Orfèvre', value: '9.2 Bar Saturated' },
      { label: 'Épaisseur Crema', value: '4.5 mm Velours' },
      { label: 'Ratio Matière', value: '1:2.0 Calibré' },
      { label: 'Extraction TDS', value: '10.5% Or Liquide' },
    ],
    hotspots: [
      {
        id: 'crema-crown',
        x: 48,
        y: 36,
        title: 'La Couronne de Crema',
        subtitle: 'Émulsion Lipido-Aromatique',
        description: 'Micro-bulles de gaz nobles et d’huiles florales piégées sous 9.2 bars. Une nappe viscoélastique dense qui préserve la chaleur et scelle les composés aromatiques volatils.',
        metricLabel: 'Épaisseur',
        metricValue: '4.5 mm',
      },
      {
        id: 'extraction-core',
        x: 52,
        y: 62,
        title: 'Le Cœur d’Extraction',
        subtitle: 'Corps Profond & Mélanoïdines',
        description: 'Liqueur sombre et dense, équilibrée entre acidité malique brillante et sucrosité caramélisée naturelle. Zéro amertume astringente.',
        metricLabel: 'Densité',
        metricValue: '10.5% TDS',
      },
      {
        id: 'ceramic-vessel',
        x: 78,
        y: 52,
        title: 'L’Écrin en Céramique',
        subtitle: 'Façonnage Artisanal Préchauffé',
        description: 'Paroi thermo-régulatrice préchauffée à 60°C. Sa courbure concave canalise les vapeurs d’arôme directement vers le nez du dégustateur.',
        metricLabel: 'Chambre Thermique',
        metricValue: '60°C Préchauffée',
      },
    ],
  },
  {
    id: 'cortado-velours',
    pieceNumber: '02',
    title: 'Le Cortado Velours Doré',
    subtitle: 'L’Alliage Parfait 1:1 • Or & Soie',
    rarityTag: 'CHEF-D’ŒUVRE D’ÉQUILIBRE',
    heritageStory:
      'La rencontre symétrique de deux éléments nobles : un double shot d’espresso de haute altitude tranché à parts égales par un lait entier texturé en micro-peinture soyeuse, sans altérer l’intensité du café.',
    image: '/images/coffees/cortado.jpg',
    volume: '120 ml Équilibre Parfait',
    vesselMaterial: 'Verre Gibraltar Taillé & Ébène',
    idealTemperature: '68°C Thermicité Velours',
    caffeineIndex: '130 mg Double Extraction',
    olfactoryPyramid: {
      head: 'Vapeur de Crème Douce & Fleur de Sel',
      heart: 'Caramel au Beurre Salé & Amande Grillée',
      base: 'Chocolat Praliné & Mélasse Chaude',
    },
    craftsmanshipMetrics: [
      { label: 'Ratio d’Alliage', value: '1:1 Fusion Pure' },
      { label: 'Micro-Mousse', value: 'Texture Peinture Fraîche' },
      { label: 'Température Lait', value: '64.5°C Lactose Pur' },
      { label: 'Texture en Bouche', value: 'Soyeuse & Enveloppante' },
    ],
    hotspots: [
      {
        id: 'silky-surface',
        x: 50,
        y: 38,
        title: 'La Nappe de Velours',
        subtitle: 'Integration Crema & Microfoam',
        description: 'Dislocation contrôlée de la crema ambrée par le versement au millimètre du lait texturé. La surface miroitante exhale des parfums d’amande et de caramel.',
        metricLabel: 'Micro-bulles',
        metricValue: '< 0.1 mm',
      },
      {
        id: 'density-matrix',
        x: 48,
        y: 65,
        title: 'La Fusion Interne',
        subtitle: 'Alliance Moléculaire',
        description: 'Les protéines de lactosérum dépliées thermiquement enrobent les tanins du café pour neutraliser toute acidité et libérer une rondeur d’orfèvre.',
        metricLabel: 'Rondeur',
        metricValue: '9.8 / 10',
      },
      {
        id: 'glass-pedestal',
        x: 22,
        y: 58,
        title: 'Le Flacon Gibraltar',
        subtitle: 'Verre Optique Lourd Préchauffé',
        description: 'Les facettes géométriques révèlent la gradation des teintes, du brun torréfié au caramel blond soyeux.',
        metricLabel: 'Contenance',
        metricValue: '120 ml',
      },
    ],
  },
  {
    id: 'cappuccino-soie',
    pieceNumber: '03',
    title: 'Le Grand Cappuccino Céramique',
    subtitle: 'Le Dôme de Nacre • Micro-mousse d’Artisan',
    rarityTag: 'PIÈCE MAÎTRESSE SCULPTÉE',
    heritageStory:
      'Un dôme voluptueux de micro-mousse sculpté avec la précision d’un bas-relief. À 64°C, la conversion enzymatique du lactose atteint son zénith sucré, offrant une texture de nuage chaud sans aucun sucre ajouté.',
    image: '/images/coffees/cappuccino.jpg',
    volume: '180 ml Harmonie Aérienne',
    vesselMaterial: 'Grès Pyrité Brut & Émail Ivoire',
    idealTemperature: '64°C Pic Enzymatique',
    caffeineIndex: '65 mg Élégance',
    olfactoryPyramid: {
      head: 'Nuage de Lait Frais & Poudre de Cacao Cru',
      heart: 'Vanille Bourbon de Madagascar & Brioche Chaude',
      base: 'Noisette Torréfiée & Caramel Blond',
    },
    craftsmanshipMetrics: [
      { label: 'Épaisseur Dôme', value: '12 mm Mousse Soie' },
      { label: 'Densité Mousse', value: 'Émulsion Protéique' },
      { label: 'Température Service', value: '64.0°C Parfaite' },
      { label: 'Sucre Ajouté', value: '0% — Douceur Naturelle' },
    ],
    hotspots: [
      {
        id: 'velvet-dome',
        x: 52,
        y: 32,
        title: 'Le Dôme de Nacre',
        subtitle: 'Microfoam Haute Couture',
        description: 'Mousse dense et satinée, capable de retenir une cuillère d’or en suspension. Présente une douceur onctueuse unique.',
        metricLabel: 'Hauteur de Mousse',
        metricValue: '12 mm',
      },
      {
        id: 'espresso-base',
        x: 50,
        y: 68,
        title: 'Le Socle Espresso',
        subtitle: 'Ancrage Aromatique Puissant',
        description: 'Le shot d’espresso pur sous-jacent infuse chaque gorgée d’une charpente corsée aux notes de chocolat noir et de noisette grillée.',
        metricLabel: 'Intensité',
        metricValue: '8.5 / 10',
      },
      {
        id: 'artisan-cup',
        x: 82,
        y: 48,
        title: 'La Tasse en Grès',
        subtitle: 'Artisanat d’Art Tourné Main',
        description: 'Un émail ivoire au contact des lèvres et une terre brute texturée à l’extérieur pour un contraste sensoriel et tactile absolu.',
        metricLabel: 'Matière',
        metricValue: 'Grès Pyrité',
      },
    ],
  },
  {
    id: 'ristretto-diamant',
    pieceNumber: '04',
    title: 'Le Ristretto Diamant Noir',
    subtitle: 'La Goutte Concentrée • Ratio Court 1:1.2',
    rarityTag: 'CONCENTRÉ D’EXCEPTION',
    heritageStory:
      'L’extraction la plus exigeante de notre atelier. Seuls les 20 premiers millilitres les plus riches en huiles et en esters aromatiques sont retenus, interrompant le débit avant la libération des tanins lourds.',
    image: '/images/coffees/double-espresso.jpg',
    volume: '20 ml Nectar Noir',
    vesselMaterial: 'Porcelaine Noire Basalte Mate',
    idealTemperature: '94.0°C Extraction Haute Pression',
    caffeineIndex: '75 mg Énergie Pure',
    olfactoryPyramid: {
      head: 'Vapeur de Cerise Noire & Cassis Sauvage',
      heart: 'Truffe Noire & Cacao Équatorien 90%',
      base: 'Mélasse Noire & Bois Fumé de Chêne',
    },
    craftsmanshipMetrics: [
      { label: 'Ratio Court', value: '1:1.2 Ristretto' },
      { label: 'Pression Pompe', value: '9.6 Bar Calibré' },
      { label: 'Temps d’Écoulement', value: '18 sec Chronométré' },
      { label: 'Viscosité', value: 'Liquide Sirupeux' },
    ],
    hotspots: [
      {
        id: 'crema-marble',
        x: 48,
        y: 35,
        title: 'La Crema Tigrée Sombre',
        subtitle: 'Marbrures d’Extraction Courte',
        description: 'Teinte acajou foncé zébrée de reflets miel doré. Une concentration inégalée en lipides et en gaz aromatiques volatils.',
        metricLabel: 'Viscosité',
        metricValue: 'Maximale',
      },
      {
        id: 'dense-nectar',
        x: 52,
        y: 60,
        title: 'Le Nectar Noir',
        subtitle: 'Complexité Moléculaire',
        description: 'Une explosion d’arômes concentrés qui tapissent le palais pendant plus de 30 minutes après la dégustation.',
        metricLabel: 'Longueur en Bouche',
        metricValue: '> 30 min',
      },
      {
        id: 'basalt-cup',
        x: 18,
        y: 50,
        title: 'La Porcelaine Basalte',
        subtitle: 'Écrin Minimaliste Haute Ébénisterie',
        description: 'Murs épais à haute inertie thermique maintenant le ristretto à son apogée organoleptique de la première à la dernière goutte.',
        metricLabel: 'Inertie',
        metricValue: 'Thermo-Scellée',
      },
    ],
  },
  {
    id: 'flat-white-soie',
    pieceNumber: '05',
    title: 'Le Flat White Nacre & Soie',
    subtitle: 'La Toile d’Artisan • Double Ristretto Austral',
    rarityTag: 'ORFEVRERIE DU LATTE ART',
    heritageStory:
      'Un double ristretto intense nappé d’un voile microscopique de lait texturé sans séparation d’écume. Une surface tendue et brillante comme un tissu de nacre sur lequel s’exprime le barista orfèvre.',
    image: '/images/coffees/flat-white.jpg',
    volume: '160 ml Toile Soyeuse',
    vesselMaterial: 'Céramique Terracotta & Émail Doré',
    idealTemperature: '65°C Équilibre Soyeux',
    caffeineIndex: '130 mg Double Cœur',
    olfactoryPyramid: {
      head: 'Micro-bulles Lactées & Zeste de Noix de Macadamia',
      heart: 'Crème Brûlée & Pralin Noisette Croustillant',
      base: 'Double Shot Bourbon & Sucre Roux',
    },
    craftsmanshipMetrics: [
      { label: 'Base Café', value: 'Double Ristretto 40ml' },
      { label: 'Nappe Supérieure', value: 'Fine couche 2mm' },
      { label: 'Texture Lait', value: 'Wet-Paint Microfoam' },
      { label: 'Profil Gustatif', value: 'Intense mais Soyeux' },
    ],
    hotspots: [
      {
        id: 'flat-surface',
        x: 50,
        y: 36,
        title: 'La Surface de Nacre',
        subtitle: 'Tension Superficielle Parfaite',
        description: 'Couche de microfoam d’une finesse extrême (2mm) parfaitement intégrée au café pour délivrer le shot dès la première gorgée.',
        metricLabel: 'Épaisseur Voile',
        metricValue: '2 mm',
      },
      {
        id: 'double-shot-core',
        x: 50,
        y: 65,
        title: 'L’Infusion Double Ristretto',
        subtitle: 'Cœur Corsé & Suave',
        description: 'Apporte deux fois plus de corps aromatique qu’un latte traditionnel, avec un équilibre remarquable entre lait et caféine.',
        metricLabel: 'Extraction',
        metricValue: 'Double Ristretto',
      },
      {
        id: 'terracotta-rim',
        x: 82,
        y: 52,
        title: 'L’Écrin Terracotta',
        subtitle: 'Chaleur Organique',
        description: 'Bord fin et délicat au contact des lèvres pour une sensation de dégustation pure et sans friction.',
        metricLabel: 'Bordure',
        metricValue: 'Finesse 2mm',
      },
    ],
  },
];

export default function BrewLab() {
  const [selectedPieceIndex, setSelectedPieceIndex] = useState<number>(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  const activePiece = JEWEL_COLLECTION[selectedPieceIndex];
  const activeHotspot = activePiece.hotspots.find((h) => h.id === activeHotspotId) || null;

  const handleNext = () => {
    setSelectedPieceIndex((prev) => (prev + 1) % JEWEL_COLLECTION.length);
    setActiveHotspotId(null);
  };

  const handlePrev = () => {
    setSelectedPieceIndex((prev) => (prev - 1 + JEWEL_COLLECTION.length) % JEWEL_COLLECTION.length);
    setActiveHotspotId(null);
  };

  return (
    <section
      id="brew-lab"
      className="relative w-full bg-espresso text-milk-foam py-28 md:py-36 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30 overflow-hidden"
    >
      {/* Living Atmospheric Luxury Spotlight & Floating Amber Light Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Radial Ambient Gallery Spotlight */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-[radial-gradient(circle,rgba(204,151,94,0.12)_0%,rgba(37,15,12,0)_70%)] blur-[120px] rounded-full" />
        <div className="absolute bottom-10 left-1/4 w-[500px] h-[500px] bg-roasted-coffee/20 blur-[150px] rounded-full" />

        {/* Ambient Gallery Micro-Dust Particles */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(14)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: '100%', opacity: 0 }}
              animate={{
                y: '-20%',
                opacity: [0, 0.5, 0.3, 0],
                x: [(i % 2 === 0 ? -1 : 1) * (i * 10), (i % 2 === 0 ? 1 : -1) * (i * 15)],
              }}
              transition={{
                duration: 16 + (i % 4) * 3,
                repeat: Infinity,
                delay: i * 1.2,
                ease: 'linear',
              }}
              style={{
                left: `${(i * 7.5) % 95}%`,
                width: i % 2 === 0 ? '2px' : '3px',
                height: i % 2 === 0 ? '2px' : '3px',
              }}
              className="rounded-full bg-golden-caramel"
            />
          ))}
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto">
        {/* Master Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-golden-caramel/35 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-[0.25em] text-golden-caramel backdrop-blur-md mb-4 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-pulse" />
            <span>HAUTE CAFÉOLOGIE • PIÈCES DE COLLECTION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl text-milk-foam font-normal tracking-tight leading-[1.08]"
          >
            The Curated Jewels of{' '}
            <span className="italic text-warm-crema font-light block sm:inline">
              Haute Caféologie.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-warm-crema/85 font-light text-base sm:text-lg leading-relaxed"
          >
            Présentées comme des œuvres d’art et des pièces de haute joaillerie. Touchez les balises
            interactives pour scruter la matière, la température et l’orfèvrerie de chaque chef-d’œuvre.
          </motion.p>

          {/* Piece Navigation Ribbon / Miniature Showcase Selector */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap justify-center items-center gap-3"
          >
            {JEWEL_COLLECTION.map((piece, idx) => {
              const isSelected = selectedPieceIndex === idx;
              return (
                <button
                  key={piece.id}
                  onClick={() => {
                    setSelectedPieceIndex(idx);
                    setActiveHotspotId(null);
                  }}
                  className={`group relative px-4 py-2 rounded-full font-mono text-xs transition-all duration-300 flex items-center gap-2 border ${
                    isSelected
                      ? 'border-golden-caramel bg-golden-caramel/20 text-milk-foam shadow-[0_0_25px_rgba(204,151,94,0.35)] scale-105'
                      : 'border-roasted-coffee/60 bg-chocolate/40 text-warm-crema/80 hover:border-golden-caramel/40 hover:text-milk-foam'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all ${
                      isSelected ? 'bg-golden-caramel scale-125' : 'bg-roasted-coffee group-hover:bg-golden-caramel/60'
                    }`}
                  />
                  <span className="text-[11px] text-golden-caramel font-semibold">N° {piece.pieceNumber}</span>
                  <span className="tracking-wider">{piece.title}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* ========================================================================= */}
        {/* MAIN JEWELRY SHOWCASE: The Central Floating Masterpiece & Inspection Deck  */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* LEFT COLUMN: The Suspended Art Piece & Interactive Tactile Hotspots (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-golden-caramel/35 bg-gradient-to-b from-[#2e140f]/90 via-espresso/95 to-[#1c0a08]/95 p-6 sm:p-8 lg:p-9 backdrop-blur-2xl shadow-[0_25px_60px_-10px_rgba(0,0,0,0.85)] relative overflow-hidden">
            {/* Top Bar of the Art Pedestal */}
            <div className="flex items-center justify-between pb-5 mb-6 border-b border-roasted-coffee/60 relative z-20">
              <div className="flex items-center gap-2.5">
                <Gem className="h-4 w-4 text-golden-caramel" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-golden-caramel font-semibold">
                  PIÈCE UNIQUE N° {activePiece.pieceNumber} • ÉCRIN D’ART
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-warm-crema/85 bg-chocolate/70 border border-golden-caramel/40 px-3 py-1 rounded-full">
                  {activePiece.rarityTag}
                </span>
              </div>
            </div>

            {/* Central Art Pedestal with Image & Floating Pulsing Hotspots */}
            <div
              data-protected-asset="true"
              className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden border border-golden-caramel/45 shadow-[0_25px_60px_rgba(0,0,0,0.85)] bg-espresso group select-none flex items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePiece.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activePiece.image}
                    alt={activePiece.title}
                    fill
                    draggable={false}
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none select-none"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Chiaroscuro Atmospheric Vignette Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-espresso/35 via-transparent to-espresso/35 pointer-events-none" />

              {/* Protective Shield */}
              <div aria-hidden="true" className="absolute inset-0 z-10 pointer-events-none select-none" />

              {/* Top Hint: Hotspot Guide */}
              <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-2 rounded-full bg-espresso/90 border border-golden-caramel/40 px-3 py-1 font-mono text-[11px] text-golden-caramel backdrop-blur-md shadow-md">
                <Eye className="h-3.5 w-3.5 text-golden-caramel" />
                <span>Cliquez sur les balises dorées</span>
              </div>

              {/* Navigation Arrows on the Art Piece */}
              <div className="absolute inset-y-0 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
                <button
                  onClick={handlePrev}
                  aria-label="Previous jewel piece"
                  className="pointer-events-auto p-2.5 rounded-full bg-espresso/80 border border-golden-caramel/40 text-warm-crema hover:text-golden-caramel hover:border-golden-caramel transition-all backdrop-blur-md shadow-md active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next jewel piece"
                  className="pointer-events-auto p-2.5 rounded-full bg-espresso/80 border border-golden-caramel/40 text-warm-crema hover:text-golden-caramel hover:border-golden-caramel transition-all backdrop-blur-md shadow-md active:scale-95"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* THE 3 INTERACTIVE TACTILE HOTSPOTS */}
              {activePiece.hotspots.map((spot) => {
                const isActive = activeHotspotId === spot.id;

                return (
                  <div
                    key={spot.id}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
                  >
                    <button
                      onClick={() => setActiveHotspotId(isActive ? null : spot.id)}
                      aria-label={`Inspect ${spot.title}`}
                      className="group/btn relative flex items-center justify-center p-2 focus:outline-none"
                    >
                      {/* Pulsing Beacon Rings */}
                      <span className="absolute h-9 w-9 rounded-full border border-golden-caramel/60 animate-ping opacity-60 pointer-events-none" />
                      <span className="absolute h-6 w-6 rounded-full bg-golden-caramel/25 group-hover/btn:scale-125 transition-transform duration-300" />

                      {/* Center Golden Jewel Pin */}
                      <span
                        className={`relative h-4 w-4 rounded-full border-2 transition-all duration-300 flex items-center justify-center shadow-[0_0_15px_rgba(204,151,94,0.8)] ${
                          isActive
                            ? 'bg-milk-foam border-golden-caramel scale-125'
                            : 'bg-golden-caramel border-espresso group-hover/btn:scale-110'
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-espresso" />
                      </span>
                    </button>

                    {/* Interactive Reveal Tooltip Bubble */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 5, scale: 0.95 }}
                          transition={{ duration: 0.25 }}
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 sm:w-72 p-4 rounded-2xl bg-espresso/95 border border-golden-caramel/60 shadow-[0_15px_40px_rgba(0,0,0,0.9)] backdrop-blur-xl text-left z-40 pointer-events-auto"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-golden-caramel font-semibold">
                              {spot.subtitle}
                            </span>
                            <span className="text-xs font-mono font-bold text-milk-foam bg-chocolate/80 border border-golden-caramel/40 px-2 py-0.5 rounded-full">
                              {spot.metricValue}
                            </span>
                          </div>
                          <h4 className="font-serif text-lg text-milk-foam font-normal mb-1.5">
                            {spot.title}
                          </h4>
                          <p className="text-warm-crema/85 text-xs font-light leading-relaxed">
                            {spot.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Bottom Pedestal Details: Material, Volume & Temp */}
            <div className="grid grid-cols-3 gap-3 pt-5 mt-5 border-t border-roasted-coffee/60 font-mono text-xs text-warm-crema">
              <div className="border-r border-roasted-coffee/60 pr-2">
                <span className="block text-[9.5px] uppercase text-golden-caramel tracking-wider">
                  Volume Précis
                </span>
                <span className="text-milk-foam font-semibold truncate block">{activePiece.volume}</span>
              </div>
              <div className="border-r border-roasted-coffee/60 pr-2">
                <span className="block text-[9.5px] uppercase text-golden-caramel tracking-wider">
                  Température Idéale
                </span>
                <span className="text-milk-foam font-semibold truncate block">{activePiece.idealTemperature}</span>
              </div>
              <div>
                <span className="block text-[9.5px] uppercase text-golden-caramel tracking-wider">
                  Écrin Artisanal
                </span>
                <span className="text-milk-foam font-semibold truncate block">{activePiece.vesselMaterial}</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: The Jewel Dossier, Olfactory Pyramid & Master Specs (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-golden-caramel/35 bg-gradient-to-b from-[#2e140f]/90 via-espresso/95 to-[#1c0a08]/95 p-6 sm:p-8 lg:p-9 backdrop-blur-2xl shadow-[0_25px_60px_-10px_rgba(0,0,0,0.85)]">
            <div>
              {/* Dossier Header */}
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-roasted-coffee/60">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-golden-caramel" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-golden-caramel font-semibold">
                    DOSSIER D’EXPERTISE D’ART
                  </span>
                </div>
                <span className="font-mono text-[11px] text-warm-crema/70">
                  {activePiece.caffeineIndex}
                </span>
              </div>

              {/* Title & Narrative Story */}
              <div className="mb-6">
                <span className="block font-mono text-xs uppercase tracking-[0.2em] text-warm-crema/75 mb-1.5">
                  {activePiece.subtitle}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-milk-foam font-normal tracking-tight mb-3">
                  {activePiece.title}
                </h3>
                <p className="text-warm-crema/85 text-sm sm:text-base font-light leading-relaxed">
                  {activePiece.heritageStory}
                </p>
              </div>

              {/* 4 Craftsmanship Metrics Box */}
              <div className="grid grid-cols-2 gap-2.5 p-3.5 mb-6 rounded-2xl border border-roasted-coffee/70 bg-espresso/70 backdrop-blur-md font-mono text-xs">
                {activePiece.craftsmanshipMetrics.map((metric) => (
                  <div key={metric.label} className="border-l-2 border-golden-caramel/50 pl-2.5 py-1">
                    <span className="block text-[9.5px] uppercase text-warm-crema/60 tracking-wider">
                      {metric.label}
                    </span>
                    <span className="text-milk-foam font-semibold text-xs">{metric.value}</span>
                  </div>
                ))}
              </div>

              {/* The Olfactory Pyramid (Notes de Tête, Cœur, Fond) */}
              <div className="rounded-2xl border border-roasted-coffee/60 bg-espresso/70 p-4 sm:p-5 backdrop-blur-md mb-6">
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.2em] text-golden-caramel mb-3">
                  PYRAMIDE OLFACTIVE • HAUTE PARFUMERIE
                </span>

                <div className="space-y-3 font-mono text-xs">
                  <div className="flex flex-col border-b border-roasted-coffee/50 pb-2">
                    <span className="text-[9.5px] uppercase text-golden-caramel/80 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel" />
                      Notes de Tête (Première Impression)
                    </span>
                    <span className="text-milk-foam font-sans text-sm mt-0.5">
                      {activePiece.olfactoryPyramid.head}
                    </span>
                  </div>

                  <div className="flex flex-col border-b border-roasted-coffee/50 pb-2">
                    <span className="text-[9.5px] uppercase text-golden-caramel/80 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-burnt-caramel" />
                      Notes de Cœur (Corps &amp; Émulsion)
                    </span>
                    <span className="text-milk-foam font-sans text-sm mt-0.5">
                      {activePiece.olfactoryPyramid.heart}
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-[9.5px] uppercase text-golden-caramel/80 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-roasted-coffee" />
                      Notes de Fond (Persistance en Bouche)
                    </span>
                    <span className="text-milk-foam font-sans text-sm mt-0.5">
                      {activePiece.olfactoryPyramid.base}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Certificate of Authenticity Seal */}
            <div className="pt-5 border-t border-roasted-coffee/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-golden-caramel" />
                <span className="font-mono text-xs uppercase tracking-wider text-warm-crema/80">
                  Certificat d’Authenticité CREMA
                </span>
              </div>
              <span className="font-serif italic text-xs text-golden-caramel font-light">
                Atelier N. Ben Othmen
              </span>
            </div>
          </div>
        </div>

        {/* Master Signature Banner at Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 sm:mt-20 text-center max-w-3xl mx-auto rounded-3xl border border-golden-caramel/40 bg-gradient-to-b from-[#2D120D] to-espresso p-8 sm:p-10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] backdrop-blur-xl"
        >
          <div className="h-11 w-11 rounded-full border border-golden-caramel/50 flex items-center justify-center mx-auto mb-4 bg-chocolate/60 text-golden-caramel shadow-[0_0_20px_rgba(204,151,94,0.3)]">
            <Gem className="h-5 w-5 text-golden-caramel" />
          </div>

          <span className="font-mono text-xs uppercase tracking-[0.25em] text-golden-caramel block mb-2">
            L’ÉCRIN CREMA • ARTISANAT SANS COMPROMIS
          </span>

          <h3 className="font-serif text-3xl sm:text-4xl text-milk-foam font-normal mb-3">
            &ldquo;L’Or Liquide Façonné par la Main de l’Artisan.&rdquo;
          </h3>

          <p className="text-warm-crema/80 font-light text-sm sm:text-base leading-relaxed">
            Chaque création de notre maison est conçue comme un joyau éphémère. Température, minéralité
            de l’eau et cuisson des grains s’allient pour offrir une expérience sensorielle rare.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
