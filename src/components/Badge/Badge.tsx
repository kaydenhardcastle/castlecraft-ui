import './Badge.scss';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  dot?: boolean;
}

export default function Badge({
  variant = 'default',
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={['badge', `badge--${variant}`, className].filter(Boolean).join(' ')}
      {...props}
    >
      {dot && <span className="badge__dot" />}
      {children}
    </span>
  );
}
