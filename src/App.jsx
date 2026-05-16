import { useCallback, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import ModuleView from './components/ModuleView';
import data from './data.json';
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize, 
  X, 
  Layers, 
  Hand, 
  MousePointer2 
} from 'lucide-react';

const getZoomFactor = (text, group) => {
  const lower = text.toLowerCase();
  const title = group.querySelector(':scope > title')?.textContent?.trim().toLowerCase();

  if (title === 'entity' || lower.includes('aplikacij') || lower.includes('applik')) {
    return 8;
  }

  if (lower.includes('modul')) {
    return 2;
  }

  return 1.5;
};

const SvgExplorer = () => {
  const [currentSvg, setCurrentSvg] = useState('poslovne_funkcije_ALL.svg');
  const [svgContent, setSvgContent] = useState('');
  const [selectedNode, setSelectedNode] = useState(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const transformComponentRef = useRef(null);
  const svgRef = useRef(null);
  const pointerStartRef = useRef(null);
  const didDragRef = useRef(false);

  useEffect(() => {
    fetch(`/${currentSvg}`)
      .then(res => res.text())
      .then(text => {
        let processed = text.replace(/width="[^"]+"/, 'width="100%"');
        processed = processed.replace(/height="[^"]+"/, 'height="100%"');
        setSvgContent(processed);
      });
  }, [currentSvg]);

  const closePanel = useCallback(() => {
    setIsPanelOpen(false);
    if (transformComponentRef.current && typeof transformComponentRef.current.resetTransform === 'function') {
      transformComponentRef.current.resetTransform();
    }
  }, []);

  const handleNodeClick = useCallback((e, text, group) => {
    // Find matching data node
    const findNode = (nodes, name) => {
      for (const n of nodes) {
        if (n.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(n.name.toLowerCase())) {
          return n;
        }
        if (n.children) {
          const found = findNode(n.children, name);
          if (found) return found;
        }
      }
      return null;
    };

    const node = findNode([data], text) || { name: text };
    setSelectedNode(node);
    setIsPanelOpen(true);

    if (transformComponentRef.current) {
      const { zoomToElement } = transformComponentRef.current;
      const zoomFactor = getZoomFactor(text, group);
      zoomToElement(group, zoomFactor, 1000, 'easeOut');
    }
  }, []);

  // Event delegation for clicks inside the SVG
  useEffect(() => {
    if (!svgContent) return;
    const container = svgRef.current;
    if (!container) return;

    const handlePointerDown = (e) => {
      pointerStartRef.current = { x: e.clientX, y: e.clientY };
      didDragRef.current = false;
    };

    const handlePointerUp = (e) => {
      if (!pointerStartRef.current) return;

      const deltaX = e.clientX - pointerStartRef.current.x;
      const deltaY = e.clientY - pointerStartRef.current.y;
      didDragRef.current = Math.hypot(deltaX, deltaY) > 5;
      pointerStartRef.current = null;
    };

    const handleClick = (e) => {
      if (didDragRef.current) {
        didDragRef.current = false;
        return;
      }

      const group = e.target.closest('g');
      if (group) {
        e.stopPropagation();
        const tspanText = Array.from(group.querySelectorAll('tspan'))
          .map(t => t.textContent)
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
        const finalText = tspanText || group.textContent.trim();
        handleNodeClick(e, finalText, group);
        return;
      }
      // Clicked on background – close panel and reset view
      closePanel();
    };

    container.addEventListener('pointerdown', handlePointerDown);
    container.addEventListener('pointerup', handlePointerUp);
    container.addEventListener('click', handleClick);
    return () => {
      container.removeEventListener('pointerdown', handlePointerDown);
      container.removeEventListener('pointerup', handlePointerUp);
      container.removeEventListener('click', handleClick);
    };
  }, [svgContent, closePanel, handleNodeClick]);

  const toggleSvg = () => {
    setCurrentSvg(currentSvg === 'poslovne_funkcije.svg' ? 'poslovne_funkcije_ALL.svg' : 'poslovne_funkcije.svg');
    setIsPanelOpen(false);
  };

  return (
    <div className="relative w-full h-screen min-h-[-webkit-fill-available] bg-[#1a1f2c] overflow-hidden">
      
      <TransformWrapper
        key={currentSvg}
        ref={transformComponentRef}
        initialScale={1}
        minScale={0.1}
        maxScale={12}
        centerOnInit={true}
        limitToBounds={false}
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            {/* Toolbar */}
            <div className="absolute bottom-8 left-8 flex space-x-3 z-30">
              <button 
                onClick={() => zoomIn()} 
                className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-white hover:bg-white/20 transition-all shadow-xl"
                title="Zoom In"
              >
                <ZoomIn className="w-5 h-5" />
              </button>
              <button 
                onClick={() => zoomOut()} 
                className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-white hover:bg-white/20 transition-all shadow-xl"
                title="Zoom Out"
              >
                <ZoomOut className="w-5 h-5" />
              </button>
              <button 
                onClick={() => resetTransform()} 
                className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-white hover:bg-white/20 transition-all shadow-xl"
                title="Reset View"
              >
                <Maximize className="w-5 h-5" />
              </button>
              
              <div className="w-px h-10 bg-white/10 mx-2 self-center"></div>

              <button 
                onClick={toggleSvg} 
                className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-white hover:bg-white/20 transition-all shadow-xl flex items-center space-x-2 px-6"
              >
                <Layers className="w-5 h-5" />
                <span className="text-sm font-medium">Promijeni prikaz</span>
              </button>
            </div>

            <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full">
              <div 
                ref={svgRef} 
                className="w-full h-full cursor-grab active:cursor-grabbing svg-container"
                dangerouslySetInnerHTML={{ __html: svgContent }}
              />
            </TransformComponent>
          </>
        )}
      </TransformWrapper>

      {/* Side Panel */}
      <AnimatePresence>
        {isPanelOpen && selectedNode && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-0 right-0 w-full md:w-[450px] lg:w-[550px] h-full bg-[#1e2533] border-l border-white/10 z-50 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-xl font-bold text-white truncate pr-4">{selectedNode.name}</h2>
              <button onClick={closePanel} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-6 h-6 text-white/70" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              <ModuleView module={selectedNode} onBack={closePanel} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Left Branding & Banner */}
      <div className="absolute top-8 left-8 z-10 pointer-events-none flex flex-col space-y-3">
        <h1 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 drop-shadow-md tracking-tight">
          PIS - Poslovni informacijski sustavi
        </h1>
        <div className="inline-flex items-center space-x-3 px-6 py-3 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-white/80 text-sm font-medium w-fit shadow-xl">
          <div className={`w-2 h-2 rounded-full animate-pulse ${currentSvg === 'poslovne_funkcije_ALL.svg' ? 'bg-green-400' : 'bg-blue-400'}`}></div>
          <span>{currentSvg === 'poslovne_funkcije.svg' ? 'Krovni pregled sustava' : 'Detaljni prikaz svih funkcija'}</span>
        </div>
      </div>

      {/* Manual hint & Citation */}
      <div className="absolute top-8 right-8 flex flex-col items-end space-y-2 z-10">
        <div className="flex items-center space-x-2 text-white/50 text-xs bg-black/20 px-3 py-1.5 rounded-lg border border-white/5 backdrop-blur-sm">
          <Hand className="w-3 h-3" />
          <span>Povucite za micanje</span>
          <span className="mx-1">|</span>
          <MousePointer2 className="w-3 h-3" />
          <span>Kotačić za zoom</span>
        </div>
        <div className="text-[10px] text-white/30 italic max-w-[200px] text-right leading-tight pr-1">
          Izvor: Panian & Ćurko ed. 2010. Poslovni informacijski sustavi. Element, Zagreb
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-[#1a1f2c] text-white">
      <SvgExplorer />
    </div>
  );
}

export default App;
