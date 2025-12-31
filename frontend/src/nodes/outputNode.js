import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { inputStyles } from '../styles/inputStyles';
import { MdOutput } from 'react-icons/md';

export const OutputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  return (
    <BaseNode
      title="Output"
      icon={MdOutput}
      selected={selected}
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-value`
        }
      ]}
    >
      <div style={inputStyles.container}>
        <label style={inputStyles.label}>
          <span style={inputStyles.labelText}>Name</span>
          <input 
            type="text" 
            value={currName} 
            onChange={handleNameChange}
            style={inputStyles.input}
          />
        </label>
        <label style={inputStyles.label}>
          <span style={inputStyles.labelText}>Type</span>
          <select 
            value={outputType} 
            onChange={handleTypeChange}
            style={inputStyles.select}
          >
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}
