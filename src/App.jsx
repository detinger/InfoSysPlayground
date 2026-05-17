import { useCallback, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import ModuleView from './components/ModuleView';
import RadialTree from './components/RadialTree';
import data from './data.json';
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize, 
  X, 
  Hand, 
  MousePointer2 
} from 'lucide-react';

const getRadialZoomFactor = (node) => {
  if (node.tier === 'sub_entity') {
    return 9;
  }

  if (node.tier === 'entity') {
    return 8;
  }

  if (node.tier === 'module' || node.tier === 'module_group') {
    return 4.5;
  }

  if (node.tier === 'ips') {
    return 2.8;
  }

  return 1.5;
};

const RadialExplorer = () => {
  const [selectedNode, setSelectedNode] = useState(null);
  const [selectedName, setSelectedName] = useState(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const transformComponentRef = useRef(null);
  const pointerStartRef = useRef(null);
  const didDragRef = useRef(false);

  const closePanel = useCallback(() => {
    setIsPanelOpen(false);
    setSelectedName(null);
    if (transformComponentRef.current && typeof transformComponentRef.current.resetTransform === 'function') {
      transformComponentRef.current.resetTransform();
    }
  }, []);

  const handleRadialNodeClick = useCallback((node, element) => {
    setSelectedNode(node);
    setSelectedName(node.name);
    setIsPanelOpen(true);

    if (transformComponentRef.current && element) {
      const { zoomToElement } = transformComponentRef.current;
      zoomToElement(element, getRadialZoomFactor(node), 1000, 'easeOut');
    }
  }, []);

  const handleCanvasPointerDown = useCallback((e) => {
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    didDragRef.current = false;
  }, []);

  const handleCanvasPointerUp = useCallback((e) => {
    if (!pointerStartRef.current) return;

    const deltaX = e.clientX - pointerStartRef.current.x;
    const deltaY = e.clientY - pointerStartRef.current.y;
    didDragRef.current = Math.hypot(deltaX, deltaY) > 5;
    pointerStartRef.current = null;
  }, []);

  const handleRadialBackgroundClick = useCallback(() => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }

    closePanel();
  }, [closePanel]);

  return (
    <div className="relative w-full h-screen min-h-[-webkit-fill-available] bg-[#1a1f2c] overflow-hidden">
      
      <TransformWrapper
        ref={transformComponentRef}
        initialScale={1.25}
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
            </div>

            <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full">
              <div
                className="w-full h-full cursor-grab active:cursor-grabbing"
                onPointerDown={handleCanvasPointerDown}
                onPointerUp={handleCanvasPointerUp}
                onClick={handleRadialBackgroundClick}
              >
                <RadialTree
                  data={data}
                  selectedName={selectedName}
                  onNodeClick={handleRadialNodeClick}
                />
              </div>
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
      <RadialExplorer />
    </div>
  );
}

export default App;
