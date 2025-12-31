import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { inputStyles } from '../styles/inputStyles';
import { MdStickyNote2 } from 'react-icons/md';

export const NoteNode = ({ id, data, selected }) => {
  const [note, setNote] = useState(data?.note || 'Add your notes here...');

  return (
    <BaseNode
      title="Note"
      icon={MdStickyNote2}
      selected={selected}
      handles={[]}
      height="auto"
    >
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        style={{
          ...inputStyles.input,
          minHeight: '80px',
          resize: 'vertical',
          fontFamily: 'inherit',
          fontSize: '13px'
        }}
        placeholder="Add comments, documentation, or notes about your pipeline..."
      />
    </BaseNode>
  );
};
