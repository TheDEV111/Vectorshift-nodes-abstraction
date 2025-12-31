import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { inputStyles } from '../styles/inputStyles';
import { MdInput } from 'react-icons/md';

export const InputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  return (
    <BaseNode
      title="Input"
      icon={MdInput}
      selected={selected}
      handles={[
        {
          type: 'source',
          position: Position.Right,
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
            value={inputType} 
            onChange={handleTypeChange}
            style={inputStyles.select}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}
