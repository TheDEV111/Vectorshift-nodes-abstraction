import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { inputStyles } from '../styles/inputStyles';
import { MdCallMerge } from 'react-icons/md';

export const AggregatorNode = ({ id, data, selected }) => {
  const [method, setMethod] = useState(data?.method || 'merge');

  return (
    <BaseNode
      title="Aggregator"
      icon={MdCallMerge}
      selected={selected}
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input1`,
          style: { top: '30%' }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input2`,
          style: { top: '50%' }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input3`,
          style: { top: '70%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-output`
        }
      ]}
    >
      <label style={inputStyles.label}>
        <span style={inputStyles.labelText}>Method</span>
        <select 
          value={method} 
          onChange={(e) => setMethod(e.target.value)}
          style={inputStyles.select}
        >
          <option value="merge">Merge</option>
          <option value="concat">Concatenate</option>
          <option value="join">Join</option>
        </select>
      </label>
    </BaseNode>
  );
};
