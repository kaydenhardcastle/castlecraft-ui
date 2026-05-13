import { createContext, useContext, useId, useRef, useState } from 'react';
import './Tabs.scss';

interface TabsContextValue {
  activeValue: string;
  setActiveValue: (v: string) => void;
  baseId: string;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('Tab components must be used inside <Tabs>');
  return ctx;
}

interface TabsProps {
  defaultValue: string;
  value?: string;
  onChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

export function Tabs({ defaultValue, value, onChange, children, className }: TabsProps) {
  const [internal, setInternal] = useState(defaultValue);
  const baseId = useId();
  const activeValue = value ?? internal;

  function setActiveValue(v: string) {
    if (!value) setInternal(v);
    onChange?.(v);
  }

  return (
    <TabsContext.Provider value={{ activeValue, setActiveValue, baseId }}>
      <div className={['tabs', className].filter(Boolean).join(' ')}>{children}</div>
    </TabsContext.Provider>
  );
}

interface TabListProps {
  children: React.ReactNode;
  className?: string;
}

export function TabList({ children, className }: TabListProps) {
  const listRef = useRef<HTMLDivElement>(null);

  function handleKeyDown(e: React.KeyboardEvent) {
    const tabs = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])');
    if (!tabs) return;
    const arr = Array.from(tabs);
    const focused = document.activeElement as HTMLButtonElement;
    const idx = arr.indexOf(focused);
    if (idx === -1) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      arr[(idx + 1) % arr.length].focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      arr[(idx - 1 + arr.length) % arr.length].focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      arr[0].focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      arr[arr.length - 1].focus();
    }
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      className={['tabs__list', className].filter(Boolean).join(' ')}
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  );
}

interface TabProps {
  value: string;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Tab({ value, disabled, children, className }: TabProps) {
  const { activeValue, setActiveValue, baseId } = useTabsContext();
  const isActive = activeValue === value;

  return (
    <button
      role="tab"
      aria-selected={isActive}
      aria-controls={`${baseId}-panel-${value}`}
      id={`${baseId}-tab-${value}`}
      tabIndex={isActive ? 0 : -1}
      disabled={disabled}
      className={['tabs__tab', isActive && 'tabs__tab--active', className].filter(Boolean).join(' ')}
      onClick={() => !disabled && setActiveValue(value)}
    >
      {children}
    </button>
  );
}

interface TabPanelProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export function TabPanel({ value, children, className }: TabPanelProps) {
  const { activeValue, baseId } = useTabsContext();
  if (activeValue !== value) return null;

  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      className={['tabs__panel', className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}
