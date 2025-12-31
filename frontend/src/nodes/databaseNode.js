import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { inputStyles } from '../styles/inputStyles';
import { FaDatabase } from 'react-icons/fa';

export const DatabaseNode = ({ id, data, selected }) => {
  const [operation, setOperation] = useState(data?.operation || 'read');

  return (
    <BaseNode
      title="Database"
      icon={FaDatabase}
      selected={selected}
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-query`,
          style: { top: '33%' }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-data`,
          style: { top: '66%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-result`
        }
      ]}
    >
      <label style={inputStyles.label}>
        <span style={inputStyles.labelText}>Operation</span>
        <select 
          value={operation} 
          onChange={(e) => setOperation(e.target.value)}
          style={inputStyles.select}
        >
          <option value="read">Read</option>
          <option value="write">Write</option>
          <option value="update">Update</option>
          <option value="delete">Delete</option>
        </select>
      </label>
    </BaseNode>
  );
};
