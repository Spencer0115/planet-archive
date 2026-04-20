import React, { useState, useCallback } from 'react';
import { Globe, BookOpen, Star, RotateCw, Box, Search, Heart, Info, X, ArrowLeft, MapPin, Zap, Layers, Maximize } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SPECIES_OF_THE_DAY, INITIAL_ARCHIVE, Species } from './speciesData';
import { fetchRandomSpecies } from './geminiService';

export default function App() {
  const [activeTab, setActiveTab] = useState<'globe' | 'logbook' | 'collections'>('globe');
  const [luckySpecies, setLuckySpecies] = useState<Species | null>(null);
  const [isLuckyLoading, setIsLuckyLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [view, setView] = useState<'explorer' | 'detail' | 'fullscreen-globe'>('explorer');
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);

  const handleLuckyDip = useCallback(async () => {
    setIsLuckyLoading(true);
    setShowModal(true);
    try {
      const result = await fetchRandomSpecies();
      setLuckySpecies(result);
    } catch (error) {
      console.error("Failed to fetch species:", error);
      const fallback = INITIAL_ARCHIVE[Math.floor(Math.random() * INITIAL_ARCHIVE.length)];
      setLuckySpecies(fallback);
    } finally {
      setIsLuckyLoading(false);
    }
  }, []);

  const openDetail = (species: Species) => {
    setSelectedSpecies(species);
    setView('detail');
    setShowModal(false);
  };

  const backToGlobe = () => {
    setView('explorer');
    setSelectedSpecies(null);
  };

  if (view === 'detail' && selectedSpecies) {
    return <SpeciesDetail species={selectedSpecies} onBack={backToGlobe} />;
  }

  if (view === 'fullscreen-globe') {
    return <FullscreenGlobeView onBack={backToGlobe} onSelectSpecies={openDetail} />;
  }

  return (
    <div className="min-h-screen w-full bg-terra-bg text-terra-ink pb-32">
      {/* Top Header */}
      <header className="px-10 py-8 flex justify-between items-center max-w-7xl mx-auto">
        <div>
          <h1 className="serif italic text-4xl text-terra-primary">TerraExplorer</h1>
          <p className="text-[10px] uppercase tracking-[0.2em] font-semibold mt-1 opacity-60">Educational Collective</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-terra-primary/50 group-focus-within:text-terra-primary transition-colors">
              <Search size={16} />
            </div>
            <input 
              type="text" 
              placeholder="Search archives..." 
              className="bg-terra-surface border border-terra-border pl-12 pr-4 py-2.5 rounded-full text-sm focus:outline-none focus:border-terra-primary focus:ring-1 focus:ring-terra-primary transition-all w-64 text-terra-ink placeholder:text-terra-ink/30 shadow-inner"
            />
          </div>
          <div className="w-11 h-11 rounded-full border border-terra-border flex items-center justify-center cursor-pointer hover:bg-terra-surface transition-colors ml-2 shadow-sm text-terra-primary">
            <Heart size={18} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-10">
        <AnimatePresence mode="wait">
          {activeTab === 'globe' && (
            <motion.div 
              key="globe-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-12 gap-8 max-w-7xl mx-auto content-start"
            >
              <header className="col-span-12 mb-6">
                <h2 className="serif text-5xl">Good morning, <span className="italic">Explorer</span>.</h2>
                <p className="text-terra-primary mt-2">Explore the wonders of our natural world today.</p>
              </header>

              {/* Planetary View Card */}
              <div className="col-span-12 lg:col-span-8 bg-terra-surface rounded-xl card-shadow border border-terra-border p-10 relative flex flex-col globe-mesh min-h-[450px]">
                <button 
                  onClick={() => setView('fullscreen-globe')}
                  className="absolute top-10 right-10 w-12 h-12 rounded-full border border-terra-border flex items-center justify-center text-terra-primary hover:bg-terra-primary hover:text-terra-bg transition-all hover:scale-105 active:scale-95 shadow-sm"
                  aria-label="Enter Interactive Globe"
                >
                  <Maximize size={20} />
                </button>

                <span className="text-[11px] uppercase tracking-widest font-bold opacity-40 mb-2 block">Feature Navigation</span>
                <h3 className="serif text-4xl mb-8">Planetary View</h3>
                
                <div className="flex-grow flex items-center justify-center">
                  <div className="w-72 h-72 rounded-full border border-terra-primary/20 bg-terra-bg/50 relative flex items-center justify-center shadow-xl">
                    <div className="absolute w-5 h-5 bg-terra-accent rounded-full ring-8 ring-terra-accent/20 transition-all cursor-pointer" style={{ top: '60px', left: '110px' }}></div>
                    <div className="absolute w-3 h-3 bg-terra-primary rounded-full cursor-pointer" style={{ bottom: '80px', right: '60px' }}></div>
                    <motion.div 
                      className="w-56 h-56 border border-dashed border-terra-primary/40 rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    />
                    <div className="absolute text-[10px] bg-terra-surface border border-terra-border px-3 py-1.5 rounded-full shadow-sm text-terra-ink" style={{ top: '20px', right: '-20px' }}>Galapagos Is.</div>
                  </div>
                </div>
              </div>

              {/* Species Spotlight Card */}
              <motion.div 
                whileHover={{ y: -4 }}
                onClick={() => openDetail(SPECIES_OF_THE_DAY)}
                className="col-span-12 lg:col-span-4 bg-terra-primary rounded-xl p-10 text-terra-bg flex flex-col justify-between overflow-hidden relative min-h-[450px] cursor-pointer group shadow-2xl"
              >
                <div className="z-10">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[11px] uppercase tracking-widest font-bold opacity-60 mb-2 block">Daily Species Spotlight</span>
                      <h3 className="serif text-4xl mb-6 italic group-hover:underline decoration-terra-bg/30">{SPECIES_OF_THE_DAY.name}</h3>
                    </div>
                    <div className="bg-white/20 p-3 rounded-full">
                      <Star fill="currentColor" size={20} />
                    </div>
                  </div>
                  <p className="text-base leading-relaxed opacity-90">{SPECIES_OF_THE_DAY.description}</p>
                </div>

                <div className="bg-white/10 p-6 rounded-lg mt-6 z-10 backdrop-blur-sm border border-white/5">
                  <div className="flex justify-between items-end">
                    <div className="text-sm">
                      <p className="opacity-70 mb-1 font-medium text-terra-bg">Region</p>
                      <p className="font-bold text-terra-bg">{SPECIES_OF_THE_DAY.region}</p>
                    </div>
                    <div className="text-sm text-right">
                      <p className="opacity-70 mb-1 font-medium text-terra-bg">Status</p>
                      <p className="font-bold text-terra-accent">{SPECIES_OF_THE_DAY.status}</p>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -right-20 -bottom-10 opacity-5 font-serif text-[240px] italic select-none pointer-events-none group-hover:scale-110 transition-transform duration-1000">
                  Species
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'collections' && (
            <motion.div
              key="collections-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-7xl mx-auto content-start"
            >
              <header className="mb-10 flex justify-between items-end">
                <div>
                  <h2 className="serif text-5xl">Curated <span className="italic text-terra-primary">Collections</span></h2>
                  <p className="text-terra-ink/60 mt-4 text-lg max-w-2xl">Thematically categorized archives linking our most fascinating species. Uncover evolutionary connections.</p>
                </div>
                <button className="text-sm uppercase tracking-widest font-bold text-terra-primary border-b border-terra-primary pb-1 hover:text-terra-accent hover:border-terra-accent transition-colors">
                  View All
                </button>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: "Endangered Masters", count: 24, img: "https://picsum.photos/seed/endangered/600/400" },
                  { title: "Deep Sea Giants", count: 18, img: "https://picsum.photos/seed/ocean/600/400" },
                  { title: "Avian Architects", count: 32, img: "https://picsum.photos/seed/birds/600/400" },
                  { title: "Bioluminescence", count: 12, img: "https://picsum.photos/seed/glow/600/400" },
                  { title: "Desert Flora", count: 45, img: "https://picsum.photos/seed/desert/600/400" },
                  { title: "Predators of the Apex", count: 19, img: "https://picsum.photos/seed/tiger/600/400" }
                ].map((collection, idx) => (
                  <motion.div
                    key={collection.title}
                    whileHover={{ y: -4 }}
                    className="group relative h-[320px] rounded-xl overflow-hidden cursor-pointer"
                  >
                    <img src={collection.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 mix-blend-luminosity hover:mix-blend-normal group-hover:opacity-100" referrerPolicy="no-referrer" alt={collection.title}/>
                    <div className="absolute inset-0 bg-gradient-to-t from-terra-bg/90 via-terra-bg/30 to-transparent flex flex-col justify-end p-6">
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest font-bold opacity-60 mb-2">{collection.count} Species</p>
                          <h3 className="serif text-2xl group-hover:text-terra-primary transition-colors">{collection.title}</h3>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-terra-border/50 bg-terra-bg/50 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 text-terra-primary">
                          <ArrowLeft size={18} className="rotate-135" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'logbook' && (
            <motion.div
              key="logbook-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-24 h-24 bg-terra-surface rounded-full flex items-center justify-center border border-terra-border mb-8 shadow-inner">
                <BookOpen size={40} className="text-terra-primary/50" />
              </div>
              <h2 className="serif text-5xl mb-4 italic">Your Logbook is Empty</h2>
              <p className="text-terra-ink/60 text-lg mb-8 max-w-lg">
                As you discover species and encounter new lifeforms through the globe or the Lucky Dip, 
                you can save them to your personal research logbook.
              </p>
              <button 
                onClick={() => setActiveTab('globe')}
                className="bg-terra-surface border border-terra-border px-8 py-4 rounded-full text-sm font-semibold flex items-center gap-3 hover:bg-terra-primary hover:text-terra-bg transition-colors shadow-sm"
              >
                Return to the Globe <Globe size={18} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Bottom Navigation */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-terra-surface/80 backdrop-blur-xl px-4 py-3 rounded-full border border-white/5 shadow-2xl flex items-center gap-2"
        >
          <FloatingNavItem icon={<Globe size={20} />} label="Globe" active={activeTab === 'globe'} onClick={() => setActiveTab('globe')} />
          <FloatingNavItem icon={<BookOpen size={20} />} label="Logbook" active={activeTab === 'logbook'} onClick={() => setActiveTab('logbook')} />
          <div className="w-px h-8 bg-terra-border/50 mx-2"></div>
          <FloatingNavItem icon={<Box size={20} />} label="Collections" active={activeTab === 'collections'} onClick={() => setActiveTab('collections')} />
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLuckyDip}
            className="ml-2 w-12 h-12 bg-terra-primary rounded-full flex items-center justify-center text-terra-bg shadow-lg shadow-terra-primary/30"
          >
            <Zap size={20} fill="currentColor" />
          </motion.button>
        </motion.div>
      </div>

      {/* Lucky Dip Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-terra-bg rounded-xl max-w-2xl w-full p-12 relative card-shadow border border-terra-border overflow-hidden"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-8 right-8 p-3 hover:bg-terra-primary/10 rounded-full transition-colors text-terra-ink"
                aria-label="Close"
              >
                <X size={24} />
              </button>

              {isLuckyLoading ? (
                <div className="flex flex-col items-center justify-center py-20 space-y-6 text-center">
                  <div className="w-16 h-16 border-4 border-terra-primary/20 border-t-terra-primary rounded-full animate-spin"></div>
                  <p className="serif text-2xl italic text-terra-primary">Consulting the natural archives...</p>
                </div>
              ) : luckySpecies ? (
                <div className="space-y-10">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-60 px-4 py-1.5 bg-terra-surface rounded-full inline-block mb-4 text-terra-primary border border-terra-border">
                      {luckySpecies.type} Discovery
                    </span>
                    <h2 className="serif text-5xl mb-3 leading-tight">{luckySpecies.name}</h2>
                    <p className="serif italic text-2xl text-terra-primary/70">{luckySpecies.scientificName}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-8">
                    <div className="bg-terra-surface p-8 rounded-lg border border-terra-border shadow-sm">
                      <p className="text-[11px] uppercase tracking-widest opacity-50 mb-2 font-bold">Natural Habitat</p>
                      <p className="font-bold text-xl">{luckySpecies.region}</p>
                    </div>
                    <div className="bg-terra-surface p-8 rounded-lg border border-terra-border shadow-sm">
                      <p className="text-[11px] uppercase tracking-widest opacity-50 mb-2 font-bold">Conservation Status</p>
                      <p className={`font-bold text-xl ${luckySpecies.status === 'Extinct' ? 'text-red-700' : luckySpecies.status === 'Critically Endangered' ? 'text-red-500' : 'text-terra-primary'}`}>
                        {luckySpecies.status}
                      </p>
                    </div>
                  </div>

                  <p className="text-xl leading-relaxed opacity-80 line-clamp-3">{luckySpecies.description}</p>

                  <div className="flex items-center gap-6 pt-6">
                    <button 
                      onClick={() => openDetail(luckySpecies)}
                      className="bg-terra-primary text-terra-bg flex-grow py-5 rounded-lg font-bold flex items-center justify-center gap-3 hover:scale-[1.02] transition-all shadow-lg active:scale-95"
                    >
                      <BookOpen size={20} /> Full Species Report
                    </button>
                    <button className="border border-terra-border p-5 rounded-lg hover:bg-terra-surface transition-all active:scale-95 text-terra-primary">
                      <Heart size={24} />
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Decorative Mesh */}
              <div className="absolute -bottom-10 -left-10 w-60 h-60 globe-mesh opacity-20 pointer-events-none rounded-full"></div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FloatingNavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`px-6 py-3 rounded-full flex items-center gap-3 transition-all duration-300 relative ${active ? 'bg-terra-primary text-terra-bg shadow-sm' : 'text-terra-ink/60 hover:text-terra-ink hover:bg-white/5'}`}
    >
      <span className={active ? 'text-terra-bg' : 'text-inherit'}>{icon}</span>
      <span className="text-sm font-bold tracking-tight">{label}</span>
      {active && <motion.div layoutId="nav-glow" className="absolute inset-0 bg-white/5 rounded-full" />}
    </button>
  );
}

function SpeciesDetail({ species, onBack }: { species: Species, onBack: () => void }) {
  return (
    <div className="min-h-screen w-full bg-terra-bg overflow-x-hidden text-terra-ink pb-20">
      {/* Header Bar */}
      <nav className="sticky top-0 z-40 bg-terra-bg/90 backdrop-blur-md border-b border-terra-border px-10 py-6 flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-3 text-terra-primary font-bold hover:opacity-70 transition-opacity group"
        >
          <div className="p-2 bg-terra-surface rounded-full group-hover:bg-terra-primary group-hover:text-terra-bg transition-all">
            <ArrowLeft size={20} />
          </div>
          Back to Globe
        </button>
        <div className="flex gap-4">
          <button className="p-3 border border-terra-border rounded-full hover:bg-terra-surface transition-colors shadow-sm"><Star size={20} /></button>
          <button className="p-3 border border-terra-border rounded-full hover:bg-terra-surface transition-colors shadow-sm"><Heart size={20} /></button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-8 mt-12 space-y-16">
        {/* Hero Section */}
        <section className="relative w-full h-[600px] rounded-xl overflow-hidden shadow-2xl group border border-terra-border">
          <img 
            src={species.heroImage || `https://picsum.photos/seed/${species.name}/1200/600`}
            alt={species.name}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-terra-bg via-terra-bg/20 to-transparent flex flex-col justify-end p-16">
            <div className="mb-6">
              <span className="bg-terra-primary text-terra-bg px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-xl">
                {species.scientificName}
              </span>
            </div>
            <h1 className="serif text-terra-ink text-8xl mb-10 leading-none">{species.name}</h1>
            <div className="flex gap-10">
              <div className="bg-terra-surface/80 backdrop-blur-xl px-8 py-5 rounded-lg border border-terra-border min-w-[150px] shadow-xl">
                <p className="text-terra-ink/40 text-[10px] uppercase font-bold tracking-widest mb-2">Conservation</p>
                <p className="text-terra-primary text-xl font-bold">{species.status}</p>
              </div>
              <div className="bg-terra-surface/80 backdrop-blur-xl px-8 py-5 rounded-lg border border-terra-border min-w-[150px] shadow-xl">
                <p className="text-terra-ink/40 text-[10px] uppercase font-bold tracking-widest mb-2">Lifespan</p>
                <p className="text-terra-primary text-xl font-bold">{species.lifespan}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Info Grid */}
        <div className="grid grid-cols-12 gap-10">
          {/* Classification */}
          <div className="col-span-12 md:col-span-4 bg-terra-surface rounded-xl p-10 border border-terra-border shadow-sm h-fit">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-terra-primary text-terra-bg rounded-lg flex items-center justify-center shadow-lg shadow-terra-primary/20">
                <Layers size={24} />
              </div>
              <h3 className="serif text-3xl font-semibold">Classification</h3>
            </div>
            <div className="space-y-6 text-base">
              <DataRow label="Kingdom" value={species.classification.kingdom} />
              <DataRow label="Phylum" value={species.classification.phylum} />
              <DataRow label="Class" value={species.classification.class} />
              <DataRow label="Order" value={species.classification.order} />
              <DataRow label="Family" value={species.classification.family} />
            </div>
          </div>

          {/* Habitat */}
          <div className="col-span-12 md:col-span-8 bg-terra-surface rounded-xl p-12 border border-terra-border relative overflow-hidden flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-terra-primary/10 rounded-lg flex items-center justify-center text-terra-primary border border-terra-primary/20">
                  <MapPin size={24} />
                </div>
                <h3 className="serif text-5xl font-semibold">Native Habitat</h3>
              </div>
              <p className="text-2xl leading-relaxed text-terra-ink/90 max-w-2xl mb-10 serif italic">
                "{species.habitatDescription}"
              </p>
              <div className="flex flex-wrap gap-3">
                {species.habitatTags.map(tag => (
                  <span key={tag} className="bg-terra-bg border border-terra-border px-8 py-3 rounded-full text-sm font-bold shadow-sm text-terra-primary">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="absolute right-0 top-0 w-80 h-full opacity-10 pointer-events-none">
              <div className="w-full h-full globe-mesh"></div>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-12 gap-10 items-stretch">
          <div className="col-span-12 lg:col-span-12 bg-terra-surface rounded-xl p-16 border border-terra-border shadow-sm flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-grow order-2 md:order-1">
              <h3 className="serif text-5xl mb-8 leading-tight">{species.storyTitle}</h3>
              <p className="text-xl leading-relaxed mb-10 text-terra-ink/70 italic">
                {species.storyContent}
              </p>
              <div className="space-y-6">
                <div className="flex gap-6 items-start">
                  <div className="w-10 h-10 rounded-full bg-terra-primary/10 flex items-center justify-center text-terra-primary shrink-0 shadow-sm border border-terra-primary/20">
                    <Zap size={18} />
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-bold uppercase tracking-widest mb-1 opacity-40">Behavior Insight</p>
                    <p className="text-lg opacity-70">Significant behavioral pattern often observed in seasonal cycles throughout the migration path.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-80 h-[500px] bg-terra-bg rounded-xl overflow-hidden shrink-0 border border-terra-border shadow-2xl order-1 md:order-2">
              <img src="https://picsum.photos/seed/map/400/600" className="w-full h-full object-cover opacity-60 mix-blend-screen transition-transform duration-1000 hover:scale-110" alt="Map Region" />
            </div>
          </div>

          {/* Fun Facts */}
          <div className="col-span-12 bg-terra-primary rounded-xl p-16 text-terra-bg grid grid-cols-1 md:grid-cols-2 gap-16 items-start shadow-xl">
            <div>
               <h3 className="serif text-5xl mb-10 text-terra-bg">Fun Facts</h3>
               <p className="text-terra-bg/60 mb-8 italic">Fascinating tidbits about {species.name} that might surprise you.</p>
            </div>
            <ul className="space-y-8 flex-grow">
              {species.funFacts.map((fact, i) => (
                <li key={i} className="flex gap-6 items-start">
                  <div className="w-2 h-2 rounded-full bg-terra-bg mt-3 shrink-0 opacity-40"></div>
                  <p className="text-xl leading-relaxed text-terra-bg/90">{fact}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Life Cycle */}
        {species.lifeCycle && (
          <section className="pt-20">
            <h3 className="serif text-6xl mb-12 text-center italic text-terra-primary">The Life Cycle</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {species.lifeCycle.map((stage, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-terra-surface rounded-xl p-6 border border-terra-border shadow-lg group hover:shadow-2xl transition-all"
                >
                  <div className="aspect-square rounded-lg overflow-hidden mb-6 shadow-inner border border-terra-border">
                    <img 
                      src={stage.imageUrl} 
                      alt={stage.label} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-center font-bold text-lg py-2 uppercase tracking-widest opacity-40 group-hover:opacity-100 group-hover:text-terra-primary transition-all">{stage.label}</p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="bg-terra-surface rounded-xl p-20 text-center text-terra-ink relative overflow-hidden shadow-2xl mt-20 border border-terra-border">
          <div className="relative z-10">
            <h2 className="serif text-8xl mb-8 leading-tight">Help Preserve the <span className="text-terra-primary">{species.name}</span></h2>
            <p className="text-2xl opacity-70 max-w-3xl mx-auto mb-16 leading-relaxed serif italic underline decoration-terra-primary/20 underline-offset-8">
              "By supporting native environments and creating awareness, we can ensure the majestical journey of the {species.name} continues for generations."
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-terra-primary text-terra-bg px-16 py-7 rounded-full font-bold text-lg tracking-widest uppercase hover:opacity-90 transition-all shadow-2xl shadow-terra-primary/20"
            >
              Start Your Conservation Journal
            </motion.button>
          </div>
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="w-full h-full globe-mesh scale-150 rotate-12"></div>
          </div>
        </section>
      </main>
    </div>
  );
}

function DataRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between border-b border-terra-border pb-4 group hover:border-terra-primary transition-colors">
      <span className="uppercase text-[11px] font-bold opacity-30 group-hover:opacity-100 tracking-widest text-terra-primary transition-opacity">{label}</span>
      <span className="font-bold text-terra-ink text-lg">{value}</span>
    </div>
  );
}

function FullscreenGlobeView({ onBack, onSelectSpecies }: { onBack: () => void, onSelectSpecies: (s: Species) => void }) {
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  const regionDots = [
    { id: 'North America', top: '25%', left: '20%' },
    { id: 'South America', top: '65%', left: '30%' },
    { id: 'Africa', top: '55%', left: '55%' },
    { id: 'Asia', top: '30%', left: '75%' },
    { id: 'Oceania', top: '75%', left: '85%' },
  ];

  const filteredSpecies = activeRegion 
    ? INITIAL_ARCHIVE.filter(s => s.region === activeRegion)
    : [];

  return (
    <div className="fixed inset-0 bg-terra-bg z-50 text-terra-ink overflow-hidden flex flex-col md:flex-row">
      <button 
        onClick={onBack}
        className="absolute top-10 left-10 z-50 flex items-center gap-3 text-terra-primary font-bold hover:opacity-70 transition-opacity group"
      >
        <div className="p-2 bg-terra-surface rounded-full group-hover:bg-terra-primary group-hover:text-terra-bg transition-all">
          <ArrowLeft size={20} />
        </div>
        Exit Full Globe
      </button>

      {/* Interactive Globe Area */}
      <div className="flex-grow relative flex items-center justify-center p-10 mt-20 md:mt-0">
        <div className="relative w-full max-w-2xl aspect-square rounded-full border border-terra-primary/20 bg-terra-surface shadow-[0_0_100px_rgba(142,182,155,0.1)] flex items-center justify-center overflow-hidden globe-mesh">
          <motion.div 
            className="absolute inset-0 border-[4px] border-dashed border-terra-primary/10 rounded-full scale-90"
            animate={{ rotate: -360 }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="absolute inset-0 border border-dashed border-terra-accent/20 rounded-full scale-75"
            animate={{ rotate: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          />
          
          <div className="absolute inset-0 bg-gradient-to-tr from-terra-bg/80 to-transparent rounded-full pointer-events-none" />

          {/* Interactive Region Dots */}
          {regionDots.map(dot => (
            <div 
              key={dot.id}
              className="absolute group z-10 flex flex-col items-center justify-center"
              style={{ top: dot.top, left: dot.left, transform: 'translate(-50%, -50%)' }}
            >
              <button 
                onClick={() => setActiveRegion(dot.id)}
                className={`w-6 h-6 rounded-full ring-8 transition-all relative ${
                  activeRegion === dot.id 
                    ? 'bg-terra-accent ring-terra-accent/30 scale-125' 
                    : 'bg-terra-primary ring-terra-primary/10 hover:scale-110 hover:bg-terra-accent'
                }`}
              >
                {activeRegion === dot.id && (
                  <motion.div layoutId="active-ring" className="absolute -inset-4 border border-terra-accent rounded-full animate-ping opacity-50" />
                )}
              </button>
              <span className={`mt-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                activeRegion === dot.id ? 'bg-terra-accent text-terra-bg' : 'bg-terra-surface text-terra-primary border border-terra-border opacity-0 group-hover:opacity-100'
              }`}>
                {dot.id}
              </span>
            </div>
          ))}
        </div>
        
        {/* Instructions */}
        {!activeRegion && (
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center pointer-events-none">
            <p className="serif text-3xl mb-2">Select a Region</p>
            <p className="text-terra-primary/60">Click coordinates on the globe to discover local species.</p>
          </div>
        )}
      </div>

      {/* Side Panel for Region Species */}
      <AnimatePresence>
        {activeRegion && (
          <motion.div 
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-full md:w-[450px] bg-terra-surface border-l border-terra-border h-full flex flex-col shadow-2xl z-40 shrink-0"
          >
            <div className="p-10 border-b border-terra-border relative overflow-hidden">
              <div className="absolute -right-10 -top-10 opacity-5 pointer-events-none">
                <Globe size={200} />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-40 mb-2 block text-terra-primary">Archived Data</span>
              <h2 className="serif text-5xl mb-2">{activeRegion}</h2>
              <p className="text-terra-ink/60">{filteredSpecies.length} species found in current database.</p>
            </div>

            <div className="flex-grow overflow-y-auto p-10 space-y-6">
              {filteredSpecies.map(species => (
                <motion.div 
                  key={species.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-terra-bg rounded-xl border border-terra-border overflow-hidden cursor-pointer group hover:border-terra-primary transition-all flex h-32"
                  onClick={() => onSelectSpecies(species)}
                >
                  <div className="w-1/3 h-full bg-terra-surface overflow-hidden shrink-0">
                    <img 
                      src={species.heroImage} 
                      alt={species.name} 
                      className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-110 transition-all duration-700" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-4 flex flex-col justify-center flex-grow">
                    <h4 className="font-bold text-lg leading-tight mb-1 group-hover:text-terra-primary transition-colors">{species.name}</h4>
                    <p className="text-xs text-terra-ink/50 italic mb-3">{species.scientificName}</p>
                    <div className="flex justify-between items-center mt-auto">
                      <span className={`text-[9px] uppercase font-bold tracking-widest px-2 py-1 rounded-sm ${
                        species.status === 'Extinct' ? 'bg-red-900/40 text-red-400' :
                        species.status === 'Critically Endangered' ? 'bg-red-900/20 text-red-300' :
                        species.status === 'Endangered' ? 'bg-orange-900/40 text-orange-400' :
                        'bg-terra-primary/10 text-terra-primary'
                      }`}>
                        {species.status}
                      </span>
                      <ArrowLeft size={14} className="rotate-135 text-terra-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </motion.div>
              ))}

              {filteredSpecies.length === 0 && (
                <div className="text-center py-20 opacity-50">
                  <Search size={40} className="mx-auto mb-4 opacity-50" />
                  <p>No cataloged species in this region yet.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}



