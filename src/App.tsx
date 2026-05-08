import { 
  ChangeEvent,
  useState, 
  useRef,
  ReactNode
} from 'react';
import { 
  Network, 
  FileText, 
  Layers, 
  BookOpen, 
  Quote, 
  FileSearch, 
  Book, 
  Plus, 
  Settings, 
  HelpCircle, 
  Printer, 
  Download, 
  Share2, 
  Target, 
  Beaker, 
  Users, 
  Trophy, 
  Brain, 
  MessageSquare,
  Search,
  Maximize2,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzePDF, AnalysisResult } from './services/geminiService';

const MOCK_RESULT: AnalysisResult = {
  title: "Análisis Académico Activo",
  subtitle: "Resultados estructurados tras el escaneo profundo de \"Impacto de la IA en la Educación Superior: Una Revisión Sistemática (2020-2024)\".",
  objective: "Analizar críticamente la adopción de herramientas de inteligencia artificial generativa en currículos de STEM en universidades latinoamericanas.",
  methodology: {
    type: "CUALITATIVA",
    details: "Estudio longitudinal descriptivo con triangulación de datos procedentes de repositorios institucionales.",
    tags: ["CUALITATIVA", "REVISIÓN DOCUMENTAL"]
  },
  sample: {
    title: "42 Artículos",
    description: "Publicados en revistas indexadas (Q1/Q2) entre enero de 2020 y diciembre de 2023."
  },
  results: {
    points: [
      { id: "01", text: "Resistencia docente moderada (64%)." },
      { id: "02", text: "Mejora del 15% en comprensión lectora." }
    ]
  },
  stats: {
    theories: 7,
    citations: 156,
    categories: 12,
    confidence: 98
  },
  mindMap: {
    centralNode: "Impacto IA Educación",
    branches: [
      { id: "b1", label: "Modelos Cognitivos", color: "bg-primary-container" },
      { id: "b2", label: "Brecha Digital", color: "bg-secondary-container" },
      { id: "b3", label: "Ética Algorítmica", color: "bg-tertiary-mint/20 text-[#913800]" },
      { id: "b4", label: "Evaluación Auto.", color: "bg-quaternary-orange/20 text-[#913800]" }
    ]
  }
};

export default function App() {
  const [result, setResult] = useState<AnalysisResult>(MOCK_RESULT);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const analysis = await analyzePDF(file);
      setResult(analysis);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Hubo un error al analizar el PDF. Asegúrate de tener configurada la API KEY.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-bg-lavender font-sans selection:bg-primary-container selection:text-white">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-full w-72 flex-col border-r border-surface-border bg-surface-container-low p-8 lg:flex">
        <div className="mb-12 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-indigo text-white shadow-lg">
            <Network size={24} />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-primary-indigo">ScholarMind</span>
        </div>

        <nav className="flex flex-1 flex-col gap-2">
          <div className="mb-4">
            <p className="font-serif text-xl font-semibold text-primary-indigo">Análisis de PDF</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#777588]">INVESTIGACIÓN ACTIVA</p>
          </div>

          <SidebarLink icon={<Network size={20} />} label="MAPA VISUAL" active />
          <SidebarLink icon={<FileText size={20} />} label="FICHA" />
          <SidebarLink icon={<Layers size={20} />} label="CATEGORÍAS" />
          <SidebarLink icon={<Quote size={20} />} label="TEORÍAS" />
          <SidebarLink icon={<FileSearch size={20} />} label="ESTUDIOS CITADOS" />
          <SidebarLink icon={<BookOpen size={20} />} label="SÍNTESIS" />
          <SidebarLink icon={<Book size={20} />} label="REFERENCIA APA" />
        </nav>

        <div className="mt-8 flex flex-col gap-6">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-indigo py-4 font-bold text-white shadow-lg transition-all hover:scale-[1.02] hover:brightness-110 active:scale-95"
          >
            <Plus size={20} className="transition-transform group-hover:rotate-90" />
            <span>Subir Nuevo PDF</span>
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            className="hidden" 
            accept=".pdf"
          />

          <div className="flex flex-col gap-4 border-t border-surface-border pt-6 text-[#464556]">
            <button className="flex items-center gap-3 text-sm font-medium transition-colors hover:text-primary-indigo">
              <Settings size={18} />
              <span>Configuración</span>
            </button>
            <button className="flex items-center gap-3 text-sm font-medium transition-colors hover:text-primary-indigo">
              <HelpCircle size={18} />
              <span>Ayuda</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72">
        {/* Header */}
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-surface-border bg-surface/80 px-10 py-4 backdrop-blur-md">
          <div className="flex items-center gap-4 lg:hidden">
            <span className="font-serif text-2xl font-bold text-primary-indigo">SM</span>
          </div>
          
          <div className="hidden items-center gap-4 lg:flex">
             <h1 className="font-serif text-2xl text-[#12101f]">Mapa Mental · Estado del Arte</h1>
          </div>

          <div className="flex items-center gap-3">
            <HeaderButton icon={<FileText size={18} />} />
            <HeaderButton icon={<Download size={18} />} />
            <HeaderButton icon={<Share2 size={18} />} />
            <div className="ml-2 h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" 
                alt="Profile" 
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </header>

        <div className="p-10">
          {/* Hero Section */}
          <section className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl"
            >
              <h2 className="mb-2 font-serif text-4xl font-bold leading-tight text-[#12101f]">
                {loading ? "Analizando documento..." : result.title}
              </h2>
              <p className="text-lg text-[#464556]">
                {loading ? "Por favor espera mientras la IA procesa el paper..." : result.subtitle}
              </p>
            </motion.div>

            <div className="flex gap-3">
              <button className="flex items-center gap-2 rounded-xl bg-primary-indigo px-6 py-3 font-bold text-white shadow-md transition-all hover:scale-105 active:scale-95">
                <Printer size={18} />
                <span>Imprimir / Guardar PDF</span>
              </button>
              <button className="flex items-center gap-2 rounded-xl border border-surface-border bg-white px-5 py-3 font-bold text-primary-indigo transition-all hover:bg-surface-container active:scale-95">
                <Download size={18} />
                <span>JSON</span>
              </button>
            </div>
          </section>

          {/* Tabs */}
          <div className="mb-8 flex w-max gap-1 rounded-2xl bg-surface-container p-1 shadow-inner">
            <Tab active>Mapa visual</Tab>
            <Tab>Ficha</Tab>
            <Tab>Categorías</Tab>
            <Tab>Teorías</Tab>
            <Tab>Estudios citados</Tab>
            <Tab>Síntesis</Tab>
            <Tab>Citar (APA 7)</Tab>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-12 gap-8">
            {/* Mind Map Canvas */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="canvas-bg col-span-12 overflow-hidden rounded-[32px] border border-surface-border bg-white p-4 shadow-sm xl:col-span-8 h-[600px] relative flex items-center justify-center"
            >
              <div className="relative h-full w-full flex items-center justify-center">
                {/* Visual Representation of Mind Map */}
                <div className="relative h-[300px] w-[300px]">
                  {/* Lines SVG */}
                  <svg className="absolute inset-[-150px] h-[600px] w-[600px]" viewBox="0 0 600 600">
                    <line x1="300" y1="300" x2="100" y2="100" stroke="#412de7" strokeWidth="2" strokeDasharray="6 4" className="opacity-40" />
                    <line x1="300" y1="300" x2="500" y2="100" stroke="#b22448" strokeWidth="2" className="opacity-40" />
                    <line x1="300" y1="300" x2="500" y2="500" stroke="#00c9a7" strokeWidth="2" className="opacity-40" />
                    <line x1="300" y1="300" x2="100" y2="500" stroke="#ff9f45" strokeWidth="2" className="opacity-40" />
                  </svg>
                  
                  {/* Central Node */}
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="absolute left-1/2 top-1/2 z-10 flex h-44 w-44 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary-indigo p-6 text-center text-sm font-bold text-white shadow-2xl ring-8 ring-indigo-100"
                  >
                    {result.mindMap.centralNode}
                  </motion.div>

                  {/* Branches */}
                  {result.mindMap.branches.map((branch, i) => {
                    const pos = [
                      "top-[-100px] left-[-100px]",
                      "top-[-100px] right-[-100px]",
                      "bottom-[-100px] right-[-100px]",
                      "bottom-[-100px] left-[-100px]"
                    ][i % 4];
                    
                    return (
                      <motion.div
                        key={branch.id}
                        initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        whileHover={{ scale: 1.1 }}
                        className={`absolute ${pos} flex h-36 w-36 items-center justify-center rounded-full border-4 border-white ${branch.color} p-4 text-center text-sm font-bold shadow-xl`}
                      >
                        {branch.label}
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Canvas Controls */}
              <div className="absolute bottom-8 right-8 flex flex-col gap-2">
                <CanvasControlButton icon={<ZoomIn size={18} />} />
                <CanvasControlButton icon={<ZoomOut size={18} />} />
                <CanvasControlButton icon={<Maximize2 size={18} />} />
              </div>
            </motion.div>

            {/* Side Info Cards */}
            <div className="col-span-12 flex flex-col gap-6 xl:col-span-4">
              <InfoCard
                icon={<Target className="text-primary-indigo" />}
                title="OBJETIVO DE INVESTIGACIÓN"
                content={result.objective}
              />

              <InfoCard
                icon={<Beaker className="text-secondary-red" />}
                title="METODOLOGÍA"
                tags={result.methodology.tags}
                content={result.methodology.details}
              />

              <InfoCard
                icon={<Users className="text-tertiary-mint" />}
                title="MUESTRA / CORPUS"
                headline={result.sample.title}
                content={result.sample.description}
              />

              <InfoCard
                icon={<Trophy className="text-quaternary-orange" />}
                title="RESULTADOS CLAVE"
                list={result.results.points}
              />
            </div>
          </div>

          {/* Footer Stats Bar */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatBarItem 
              icon={<Brain className="text-primary-indigo/40" />} 
              label="TEORÍAS DETECTADAS" 
              value={result.stats.theories.toString().padStart(2, '0')} 
              color="text-primary-indigo"
            />
            <StatBarItem 
              icon={<Quote className="text-secondary-red/40" />} 
              label="CITAS RELEVANTES" 
              value={result.stats.citations.toString()} 
              color="text-secondary-red"
            />
            <StatBarItem 
              icon={<Layers className="text-tertiary-mint/40" />} 
              label="CATEGORÍAS" 
              value={result.stats.categories.toString()} 
              color="text-tertiary-mint"
            />
            <StatBarItem 
              icon={null} 
              label="NIVEL CONFIANZA" 
              value={`${result.stats.confidence}%`} 
              color="text-quaternary-orange"
              extra={
                <div className="h-10 w-10 overflow-hidden">
                  <svg className="h-full w-full rotate-[-90deg]">
                    <circle cx="20" cy="20" r="16" fill="none" stroke="#f0ecfa" strokeWidth="4" />
                    <circle cx="20" cy="20" r="16" fill="none" stroke="#ff9f45" strokeWidth="4" strokeDasharray="100" strokeDashoffset={100 - result.stats.confidence} strokeLinecap="round" />
                  </svg>
                </div>
              }
            />
          </div>
        </div>
      </main>

      {/* FAB */}
      <button className="fixed bottom-10 right-10 flex h-16 w-16 items-center justify-center rounded-full bg-primary-indigo text-white shadow-2xl transition-all hover:scale-110 active:scale-95">
        <MessageSquare size={28} />
      </button>

      {/* Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm"
          >
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary-indigo border-t-transparent" />
              <p className="font-serif text-2xl font-bold text-primary-indigo">Analizando artículo...</p>
              <p className="max-w-xs text-sm text-[#777588]">IA procesando estructura teórica y metodológica del documento</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SidebarLink({ icon, label, active = false }: { icon: ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`flex items-center gap-3 rounded-xl px-4 py-3 font-bold transition-all hover:translate-x-1 ${active ? 'bg-primary-container text-white shadow-md' : 'text-[#464556] hover:bg-surface-container-high'}`}>
      {icon}
      <span className="text-[11px] tracking-widest">{label ? label : ''}</span>
    </button>
  );
}

function HeaderButton({ icon }: { icon: ReactNode }) {
  return (
    <button className="flex h-10 w-10 items-center justify-center rounded-full text-[#464556] transition-all hover:bg-surface-container active:scale-90">
      {icon}
    </button>
  );
}

function Tab({ children, active = false }: { children: ReactNode, active?: boolean }) {
  return (
    <button className={`rounded-xl px-6 py-2 text-sm font-bold transition-all ${active ? 'bg-white text-primary-indigo shadow-sm' : 'text-[#464556] hover:bg-surface-variant'}`}>
      {children}
    </button>
  );
}

function CanvasControlButton({ icon }: { icon: ReactNode }) {
  return (
    <button className="flex h-11 w-11 items-center justify-center rounded-full border border-surface-border bg-white shadow-sm transition-all hover:bg-surface-container hover:scale-105 active:scale-90">
      {icon}
    </button>
  );
}

function InfoCard({ icon, title, content, headline, list, tags }: { 
  icon: ReactNode, 
  title: string, 
  content?: string, 
  headline?: string, 
  list?: { id: string; text: string }[],
  tags?: string[]
}) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="rounded-[24px] border border-surface-border bg-white p-7 shadow-sm transition-all"
    >
      <div className="mb-4 flex items-center gap-3">
        {icon}
        <span className="text-[11px] font-bold tracking-widest text-[#777588]">{title}</span>
      </div>
      
      {headline && <p className="mb-2 font-serif text-3xl font-bold text-[#12101f]">{headline}</p>}
      
      {tags && (
        <div className="mb-3 flex flex-wrap gap-2">
          {tags.map(tag => (
            <span key={tag} className="rounded-full bg-secondary-container/10 px-3 py-1 text-[10px] font-bold text-secondary-red">
              {tag}
            </span>
          ))}
        </div>
      )}

      {content && <p className="text-sm leading-relaxed text-[#464556]">{content}</p>}

      {list && (
        <ul className="flex flex-col gap-3">
          {list.map(item => (
            <li key={item.id} className="flex gap-3 text-sm leading-relaxed text-[#464556]">
              <span className="font-bold text-quaternary-orange">{item.id}.</span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

function StatBarItem({ icon, label, value, color, extra }: { icon: ReactNode, label: string, value: string, color: string, extra?: ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-surface-border bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        {icon && <div className="text-4xl">{icon}</div>}
        <div>
          <p className="text-[10px] font-bold tracking-widest text-[#777588]">{label}</p>
          <p className={`font-serif text-3xl font-bold ${color}`}>{value}</p>
        </div>
      </div>
      {extra}
    </div>
  );
}
