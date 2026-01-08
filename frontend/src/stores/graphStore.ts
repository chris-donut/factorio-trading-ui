import { create } from 'zustand';
import { Node, Edge, OnNodesChange, OnEdgesChange, applyNodeChanges, applyEdgeChanges } from 'reactflow';
import { AgentNodeData, ResourcePoolNodeData, Workflow } from '@/types';

interface GraphStore {
  nodes: Node[];
  edges: Edge[];
  selectedNode: Node | null;
  workflows: Workflow[];
  currentWorkflow: Workflow | null;

  // Node operations
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  addNode: (node: Node) => void;
  updateNode: (nodeId: string, data: Partial<AgentNodeData | ResourcePoolNodeData>) => void;
  deleteNode: (nodeId: string) => void;
  setSelectedNode: (node: Node | null) => void;

  // Workflow operations
  setWorkflows: (workflows: Workflow[]) => void;
  setCurrentWorkflow: (workflow: Workflow | null) => void;
  loadWorkflow: (workflow: Workflow) => void;
  saveWorkflow: () => Promise<void>;
  createNewWorkflow: () => void;
}

export const useGraphStore = create<GraphStore>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  workflows: [],
  currentWorkflow: null,

  setNodes: (nodes) => set({ nodes }),

  setEdges: (edges) => set({ edges }),

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  addNode: (node) => {
    set({ nodes: [...get().nodes, node] });
  },

  updateNode: (nodeId, data) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } }
          : node
      ),
    });
  },

  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((node) => node.id !== nodeId),
      edges: get().edges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId
      ),
    });
  },

  setSelectedNode: (node) => set({ selectedNode: node }),

  setWorkflows: (workflows) => set({ workflows }),

  setCurrentWorkflow: (workflow) => set({ currentWorkflow: workflow }),

  loadWorkflow: (workflow) => {
    set({
      currentWorkflow: workflow,
      nodes: workflow.graph_json.nodes,
      edges: workflow.graph_json.edges,
    });
  },

  saveWorkflow: async () => {
    const { nodes, edges, currentWorkflow } = get();

    const workflowData = {
      name: currentWorkflow?.name || 'Untitled Workflow',
      description: currentWorkflow?.description,
      graph_json: {
        nodes,
        edges,
        viewport: { x: 0, y: 0, zoom: 1 },
      },
    };

    try {
      const url = currentWorkflow
        ? `/api/workflows/${currentWorkflow.id}`
        : '/api/workflows';

      const method = currentWorkflow ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(workflowData),
      });

      if (response.ok) {
        const savedWorkflow = await response.json();
        set({ currentWorkflow: savedWorkflow });
      }
    } catch (error) {
      console.error('Failed to save workflow:', error);
    }
  },

  createNewWorkflow: () => {
    set({
      nodes: [],
      edges: [],
      currentWorkflow: null,
      selectedNode: null,
    });
  },
}));
