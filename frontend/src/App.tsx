import { useEffect, useState } from 'react';
import { ReactFlowProvider } from 'reactflow';
import GraphCanvas from '@/components/Graph/GraphCanvas';
import { useWebSocket } from '@/hooks/useWebSocket';
import { useGraphStore } from '@/stores/graphStore';
import { Plus, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RalphWiggumMini } from '@/components/RalphWiggum';

function App() {
  const { isConnected } = useWebSocket();
  const { nodes, addNode, saveWorkflow } = useGraphStore();
  const [nodeCounter, setNodeCounter] = useState(1);

  // Listen to WebSocket events
  useEffect(() => {
    // TODO: Subscribe to agent state updates, trades, etc.
  }, []);

  const handleAddAgentNode = () => {
    const newNode = {
      id: `agent-${nodeCounter}`,
      type: 'agent',
      position: { x: 100 + nodeCounter * 20, y: 100 + nodeCounter * 20 },
      data: {
        label: `Agent ${nodeCounter}`,
        state: 'idle' as const,
        config: {
          paper_trading: true,
          initial_capital: 1000,
          kelly_fraction: 0.25,
          max_position_pct: 0.1,
          max_total_exposure_pct: 0.5,
          min_edge_threshold: 0.02,
          min_confidence: 0.6,
          prediction_interval_seconds: 900,
        },
        capital: 1000,
        pnl: 0,
        exposure: 0,
        position_count: 0,
      },
    };
    addNode(newNode);
    setNodeCounter(nodeCounter + 1);
  };

  const handleAddResourcePool = () => {
    const newNode = {
      id: `pool-${nodeCounter}`,
      type: 'resource-pool',
      position: { x: 100, y: 100 + nodeCounter * 20 },
      data: {
        label: `Capital Pool ${nodeCounter}`,
        total_capital: 10000,
        allocated: 0,
        available: 10000,
      },
    };
    addNode(newNode);
    setNodeCounter(nodeCounter + 1);
  };

  const handleSave = async () => {
    await saveWorkflow();
    console.log('Workflow saved!');
  };

  return (
    <div className="w-screen h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-gray-800 text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold">Factorio Trading UI</h1>
          <div className="flex items-center gap-2">
            <div
              className={cn(
                'w-2 h-2 rounded-full',
                isConnected ? 'bg-green-500' : 'bg-red-500'
              )}
            />
            <span className="text-sm">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex gap-2">
          <button
            onClick={handleAddAgentNode}
            className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded text-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Agent
          </button>
          <button
            onClick={handleAddResourcePool}
            className="flex items-center gap-2 px-3 py-1.5 bg-green-600 hover:bg-green-700 rounded text-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Pool
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-3 py-1.5 bg-gray-600 hover:bg-gray-700 rounded text-sm transition-colors"
          >
            <Save className="w-4 h-4" />
            Save
          </button>
        </div>
      </div>

      {/* Main Canvas */}
      <div className="flex-1">
        <ReactFlowProvider>
          <GraphCanvas />
        </ReactFlowProvider>
      </div>

      {/* Status Bar */}
      <div className="bg-gray-100 border-t px-4 py-2 text-sm text-gray-600">
        <div className="flex justify-between items-center">
          <span>{nodes.length} nodes</span>
          <RalphWiggumMini tradingMode={true} />
          <span>Ready</span>
        </div>
      </div>
    </div>
  );
}

export default App;
