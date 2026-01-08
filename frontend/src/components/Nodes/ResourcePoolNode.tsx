import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { ResourcePoolNodeData } from '@/types';
import { cn, formatCurrency, formatPercent } from '@/lib/utils';
import { Wallet } from 'lucide-react';

const ResourcePoolNode = ({ data, selected }: NodeProps<ResourcePoolNodeData>) => {
  const allocationPercent = data.total_capital > 0
    ? data.allocated / data.total_capital
    : 0;

  return (
    <div
      className={cn(
        'px-4 py-3 rounded-lg border-2 bg-white shadow-md transition-all min-w-[220px]',
        'border-green-500 bg-green-50',
        selected && 'ring-2 ring-blue-500'
      )}
    >
      {/* Handles */}
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 !bg-green-500"
      />

      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <Wallet className="w-5 h-5 text-green-600" />
        <span className="font-semibold text-sm">{data.label}</span>
      </div>

      {/* Total Capital */}
      <div className="mb-3">
        <div className="text-xs text-gray-600 mb-1">Total Capital</div>
        <div className="text-lg font-bold text-green-700">
          {formatCurrency(data.total_capital)}
        </div>
      </div>

      {/* Allocation Progress Bar */}
      <div className="mb-2">
        <div className="flex justify-between text-xs text-gray-600 mb-1">
          <span>Allocated</span>
          <span>{formatPercent(allocationPercent)}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-green-600 h-2.5 rounded-full transition-all"
            style={{ width: `${allocationPercent * 100}%` }}
          />
        </div>
      </div>

      {/* Breakdown */}
      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span className="text-gray-600">Allocated:</span>
          <span className="font-medium text-green-700">
            {formatCurrency(data.allocated)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Available:</span>
          <span className="font-medium text-gray-700">
            {formatCurrency(data.available)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default memo(ResourcePoolNode);
