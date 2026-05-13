import { useState } from 'react';
import './Tooltip.scss';

interface TooltipProps {
  content: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  children: React.ReactElement;
}

export default function Tooltip({ content, position = 'top', children }: TooltipProps) {
  const [visible, setVisible] = useState(false);

  return (
    <span
      className="tooltip-wrapper"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      <span
        className={['tooltip', `tooltip--${position}`, visible && 'tooltip--visible']
          .filter(Boolean)
          .join(' ')}
        role="tooltip"
      >
        {content}
      </span>
    </span>
  );
}
