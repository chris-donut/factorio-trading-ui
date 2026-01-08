import { useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  ConnectionMode,
  NodeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useGraphStore } from '@/stores/graphStore';
import AgentNode from '@/components/Nodes/AgentNode';
import ResourcePoolNode from '@/components/Nodes/ResourcePoolNode';

// Define custom node types
const nodeTypes: NodeTypes = {
  agent: AgentNode,
  'resource-pool': ResourcePoolNode,
};

const GraphCanvas = () => {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    setSelectedNode,
  } = useGraphStore();

  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: any) => {
      setSelectedNode(node);
    },
    [setSelectedNode]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        connectionMode={ConnectionMode.Loose}
        fitView
        className="bg-gray-50"
      >
        <Background />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            if (node.type === 'agent') {
              const state = node.data.state;
              if (state === 'running') return '#10b981';
              if (state === 'error') return '#ef4444';
              if (state === 'processing') return '#3b82f6';
              return '#6b7280';
            }
            if (node.type === 'resource-pool') return '#10b981';
            return '#6b7280';
          }}
        />
      </ReactFlow>
    </div>
  );
};

export default GraphCanvas;
