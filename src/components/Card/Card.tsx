import './Card.scss';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outline' | 'flat';
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export default function Card({
  variant = 'default',
  header,
  footer,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={['card', `card--${variant}`, className].filter(Boolean).join(' ')}
      {...props}
    >
      {header && <div className="card__header">{header}</div>}
      {children && <div className="card__body">{children}</div>}
      {footer && <div className="card__footer">{footer}</div>}
    </div>
  );
}
