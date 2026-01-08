import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { AgentNodeData } from '@/types';
import { cn, formatCurrency } from '@/lib/utils';
import { Activity, AlertCircle, Circle, Play, Square } from 'lucide-react';

const AgentNode = ({ data, selected }: NodeProps<AgentNodeData>) => {
  const getStatusIcon = () => {
    switch (data.state) {
      case 'running':
        return <Activity className="w-4 h-4 text-green-500 animate-pulse" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'processing':
        return <Activity className="w-4 h-4 text-blue-500 animate-spin" />;
      default:
        return <Circle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusClass = () => {
    switch (data.state) {
      case 'running':
        return 'border-green-500 bg-green-50';
      case 'error':
        return 'border-red-500 bg-red-50';
      case 'processing':
        return 'border-blue-500 bg-blue-50';
      default:
        return 'border-gray-400 bg-gray-50';
    }
  };

  const pnlColor = data.pnl >= 0 ? 'text-green-600' : 'text-red-600';

  return (
    <div
      className={cn(
        'px-4 py-3 rounded-lg border-2 bg-white shadow-md transition-all min-w-[200px]',
        getStatusClass(),
        selected && 'ring-2 ring-blue-500'
      )}
    >
      {/* Handles */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 !bg-blue-500"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 !bg-blue-500"
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {getStatusIcon()}
          <span className="font-semibold text-sm">{data.label}</span>
        </div>
      </div>

      {/* Metrics */}
      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span className="text-gray-600">Capital:</span>
          <span className="font-medium">{formatCurrency(data.capital)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">PnL:</span>
          <span className={cn('font-medium', pnlColor)}>
            {formatCurrency(data.pnl)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Exposure:</span>
          <span className="font-medium">{formatCurrency(data.exposure)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Positions:</span>
          <span className="font-medium">{data.position_count}</span>
        </div>
      </div>

      {/* Status badge */}
      <div className="mt-2 text-xs text-center">
        <span
          className={cn(
            'px-2 py-0.5 rounded-full',
            data.state === 'running' && 'bg-green-100 text-green-700',
            data.state === 'error' && 'bg-red-100 text-red-700',
            data.state === 'processing' && 'bg-blue-100 text-blue-700',
            data.state === 'idle' && 'bg-gray-100 text-gray-700'
          )}
        >
          {data.state.toUpperCase()}
        </span>
      </div>
    </div>
  );
};

export default memo(AgentNode);
