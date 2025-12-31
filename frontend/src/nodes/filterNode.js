import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { inputStyles } from '../styles/inputStyles';
import { FaFilter } from 'react-icons/fa';

export const FilterNode = ({ id, data, selected }) => {
  const [condition, setCondition] = useState(data?.condition || 'equals');

  return (
    <BaseNode
      title="Filter"
      icon={FaFilter}
      selected={selected}
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-input`
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-pass`,
          style: { top: '40%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-fail`,
          style: { top: '60%' }
        }
      ]}
    >
      <label style={inputStyles.label}>
        <span style={inputStyles.labelText}>Condition</span>
        <select 
          value={condition} 
          onChange={(e) => setCondition(e.target.value)}
          style={inputStyles.select}
        >
          <option value="equals">Equals</option>
          <option value="contains">Contains</option>
          <option value="greater">Greater than</option>
        </select>
      </label>
    </BaseNode>
  );
};
