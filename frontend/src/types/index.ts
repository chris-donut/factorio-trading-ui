export type NodeState = 'idle' | 'running' | 'error' | 'processing';

export type NodeType = 'agent' | 'resource-pool' | 'aggregator' | 'filter';

export type ConnectionType = 'data-flow' | 'capital-allocation' | 'dependency';

export interface AgentConfig {
  paper_trading: boolean;
  initial_capital: number;
  kelly_fraction: number;
  max_position_pct: number;
  max_total_exposure_pct: number;
  min_edge_threshold: number;
  min_confidence: number;
  prediction_interval_seconds: number;
}

export interface AgentNodeData {
  label: string;
  state: NodeState;
  config: AgentConfig;
  capital: number;
  pnl: number;
  exposure: number;
  position_count: number;
}

export interface ResourcePoolNodeData {
  label: string;
  total_capital: number;
  allocated: number;
  available: number;
}

export interface Workflow {
  id: string;
  name: string;
  description?: string;
  graph_json: {
    nodes: any[];
    edges: any[];
    viewport: any;
  };
  created_at: string;
  updated_at: string;
}

export interface Trade {
  id: string;
  agent_instance_id: string;
  market_id: string;
  market_question: string;
  side: 'yes' | 'no';
  size_usd: number;
  price: number;
  predicted_probability?: number;
  edge?: number;
  pnl?: number;
  executed_at: string;
}

export interface PortfolioMetrics {
  total_capital: number;
  allocated: number;
  available: number;
  total_pnl: number;
  daily_pnl: number;
  total_exposure: number;
  active_positions: number;
}

export interface WebSocketEvent {
  type: 'agent_state' | 'trade_executed' | 'prediction_made' | 'portfolio_updated';
  data: any;
}
