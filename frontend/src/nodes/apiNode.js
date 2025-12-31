import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { inputStyles } from '../styles/inputStyles';
import { MdApi } from 'react-icons/md';

export const APINode = ({ id, data, selected }) => {
  const [url, setUrl] = useState(data?.url || 'https://api.example.com');

  return (
    <BaseNode
      title="API"
      icon={MdApi}
      selected={selected}
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-trigger`
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-response`
        }
      ]}
    >
      <label style={inputStyles.label}>
        <span style={inputStyles.labelText}>URL</span>
        <input 
          type="text" 
          value={url} 
          onChange={(e) => setUrl(e.target.value)}
          style={inputStyles.input}
        />
      </label>
    </BaseNode>
  );
};
