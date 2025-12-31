import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { inputStyles } from '../styles/inputStyles';
import { MdTextFields } from 'react-icons/md';

export const TextNode = ({ id, data, selected }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  useEffect(() => {
    const regex = /\{\{\s*(\w+)\s*\}\}/g;
    const matches = [...currText.matchAll(regex)];
    const uniqueVars = [...new Set(matches.map(match => match[1]))];
    setVariables(uniqueVars);
  }, [currText]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const dynamicHandles = variables.map((varName, index) => ({
    type: 'target',
    position: Position.Left,
    id: `${id}-${varName}`,
    style: { 
      top: `${((index + 1) * 100) / (variables.length + 1)}%` 
    }
  }));

  const outputHandle = {
    type: 'source',
    position: Position.Right,
    id: `${id}-output`
  };

  return (
    <BaseNode
      title="Text"
      icon={MdTextFields}
      selected={selected}
      handles={[...dynamicHandles, outputHandle]}
      height="auto"
    >
      <label style={inputStyles.label}>
        <span style={inputStyles.labelText}>Text</span>
        <textarea
          ref={textareaRef}
          value={currText} 
          onChange={handleTextChange}
          style={{
            ...inputStyles.input,
            minHeight: '60px',
            resize: 'none',
            overflow: 'hidden',
            fontFamily: 'inherit'
          }}
          placeholder="Type text with variables like {{ name }}"
        />
      </label>
      {variables.length > 0 && (
        <div style={{ 
          marginTop: '8px',
          fontSize: '11px',
          color: '#64748b'
        }}>
          <strong>Variables:</strong> {variables.join(', ')}
        </div>
      )}
    </BaseNode>
  );
}
