import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { inputStyles } from '../styles/inputStyles';
import { SiOpenai } from 'react-icons/si';

export const LLMNode = ({ id, data, selected }) => {
  return (
    <BaseNode
      title="LLM"
      icon={SiOpenai}
      selected={selected}
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-system`,
          style: { top: `${100/3}%` }
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-prompt`,
          style: { top: `${200/3}%` }
        },
        {
          type: 'source',
          position: Position.Right,
          id: `${id}-response`
        }
      ]}
    >
      <p style={inputStyles.text}>This is a LLM.</p>
    </BaseNode>
  );
}
