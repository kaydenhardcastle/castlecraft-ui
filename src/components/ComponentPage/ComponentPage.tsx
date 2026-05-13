import './ComponentPage.scss';

interface ComponentPageProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

interface ComponentSectionProps {
  title?: string;
  children: React.ReactNode;
}

interface PreviewRowProps extends React.HTMLAttributes<HTMLDivElement> {
  grid?: boolean;
  alignCenter?: boolean;
}

export function ComponentPage({ title, description, children }: ComponentPageProps) {
  return (
    <div className="component-page">
      <div className="component-section">
        <h1>{title}</h1>
        <p className="component-description">{description}</p>
      </div>
      {children}
    </div>
  );
}

export function ComponentSection({ title, children }: ComponentSectionProps) {
  return (
    <div className="component-section">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}

export function PreviewRow({ grid, alignCenter, className, children, ...props }: PreviewRowProps) {
  return (
    <div
      className={[
        'preview-row',
        grid && 'preview-row--grid',
        alignCenter && 'preview-row--align-center',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}
