import { Handle } from 'reactflow';
import { useState } from 'react';

export const BaseNode = ({ 
  title, 
  children, 
  handles = [],
  width = 200, 
  height = 80,
  style = {},
  icon: Icon,
  selected = false
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const containerStyle = {
    width, 
    backgroundColor: '#ffffff',
    border: selected ? '2px solid #486581' : '1px solid #e2e8f0',
    borderRadius: '8px',
    boxShadow: isHovered 
      ? '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' 
      : isDragging
      ? '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
      : '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    transform: isDragging ? 'scale(1.02)' : 'scale(1)',
    transition: 'all 0.2s ease',
    cursor: isDragging ? 'grabbing' : 'grab',
    ...style
  };

  if (height !== 'auto') {
    containerStyle.minHeight = height;
  }

  return (
    <div 
      style={containerStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
    >
      {handles.map((handle, index) => (
        <Handle
          key={handle.id || `handle-${index}`}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={{
            width: '12px',
            height: '12px',
            backgroundColor: '#3b82f6',
            border: '2px solid white',
            transition: 'all 0.2s ease',
            ...handle.style
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.3)';
            e.target.style.backgroundColor = '#2563eb';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.backgroundColor = '#3b82f6';
          }}
        />
      ))}
      
      <div style={{
        padding: '8px 16px',
        borderBottom: selected ? '1px solid #486581' : '1px solid #e2e8f0',
        backgroundColor: selected ? '#627d98' : '#f8fafc',
        borderTopLeftRadius: '7px',
        borderTopRightRadius: '7px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'all 0.2s ease'
      }}>
        {Icon && <Icon style={{ color: selected ? '#ffffff' : '#486581', fontSize: '16px' }} />}
        <span style={{
          fontSize: '14px',
          fontWeight: 500,
          color: selected ? '#ffffff' : '#1e293b'
        }}>{title}</span>
      </div>
      
      <div style={{ padding: '12px 16px' }}>
        {children}
      </div>
    </div>
  );
};
