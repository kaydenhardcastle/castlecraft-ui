import { Tabs, TabList, Tab, TabPanel } from '../components/Tabs/Tabs';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const usageCode = `import { Tabs, TabList, Tab, TabPanel } from './components/Tabs/Tabs'

// Uncontrolled
<Tabs defaultValue="overview">
  <TabList>
    <Tab value="overview">Overview</Tab>
    <Tab value="details">Details</Tab>
    <Tab value="locked" disabled>Locked</Tab>
  </TabList>
  <TabPanel value="overview">Overview content</TabPanel>
  <TabPanel value="details">Details content</TabPanel>
</Tabs>

// Controlled
const [tab, setTab] = useState('a')
<Tabs value={tab} onChange={setTab} defaultValue="a">
  ...
</Tabs>`;

const componentCode = `import { createContext, useContext, useId, useRef, useState } from 'react'

interface TabsContextValue {
  activeValue: string
  setActiveValue: (v: string) => void
  baseId: string
}

const TabsContext = createContext<TabsContextValue | null>(null)

export function Tabs({ defaultValue, value, onChange, children, className }) {
  const [internal, setInternal] = useState(defaultValue)
  const baseId = useId()
  const activeValue = value ?? internal

  function setActiveValue(v: string) {
    if (!value) setInternal(v)
    onChange?.(v)
  }

  return (
    <TabsContext.Provider value={{ activeValue, setActiveValue, baseId }}>
      <div className={['tabs', className].filter(Boolean).join(' ')}>{children}</div>
    </TabsContext.Provider>
  )
}

export function TabList({ children, className }) {
  const listRef = useRef<HTMLDivElement>(null)

  function handleKeyDown(e: React.KeyboardEvent) {
    const tabs = listRef.current?.querySelectorAll('[role="tab"]:not([disabled])')
    if (!tabs) return
    const arr = Array.from(tabs) as HTMLButtonElement[]
    const idx = arr.indexOf(document.activeElement as HTMLButtonElement)
    if (idx === -1) return
    if (e.key === 'ArrowRight') { e.preventDefault(); arr[(idx + 1) % arr.length].focus() }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); arr[(idx - 1 + arr.length) % arr.length].focus() }
  }

  return <div ref={listRef} role="tablist" className="tabs__list" onKeyDown={handleKeyDown}>{children}</div>
}

export function Tab({ value, disabled, children }) {
  const { activeValue, setActiveValue, baseId } = useContext(TabsContext)
  const isActive = activeValue === value
  return (
    <button
      role="tab"
      aria-selected={isActive}
      aria-controls={\`\${baseId}-panel-\${value}\`}
      id={\`\${baseId}-tab-\${value}\`}
      tabIndex={isActive ? 0 : -1}
      disabled={disabled}
      className={['tabs__tab', isActive && 'tabs__tab--active'].filter(Boolean).join(' ')}
      onClick={() => !disabled && setActiveValue(value)}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { activeValue, baseId } = useContext(TabsContext)
  if (activeValue !== value) return null
  return (
    <div role="tabpanel" id={\`\${baseId}-panel-\${value}\`} className="tabs__panel">
      {children}
    </div>
  )
}`;

const cssCode = `.tabs {
  display: flex;
  flex-direction: column;

  &__list {
    display: flex;
    gap: 2px;
    border-bottom: 1px solid var(--border);
  }

  &__tab {
    position: relative;
    bottom: -1px;
    padding: 9px 16px;
    font-size: 14px;
    font-weight: 500;
    color: var(--text);
    background: none;
    border: none;
    border-radius: 6px 6px 0 0;
    cursor: pointer;
    transition: color 0.15s, background 0.15s;

    &:hover:not(:disabled):not(.tabs__tab--active) {
      color: var(--text-h);
      background: var(--accent-bg);
    }

    &--active {
      color: var(--accent);
      border: 1px solid var(--border);
      border-bottom-color: var(--bg);
      background: var(--bg);
    }

    &:disabled { opacity: 0.4; cursor: not-allowed; }
  }

  &__panel {
    padding: 20px 0;
    animation: tabs-fade-in 0.15s ease;
  }
}

@keyframes tabs-fade-in {
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
}`;

const panelStyle: React.CSSProperties = {
  background: 'var(--accent-bg)',
  borderRadius: 8,
  padding: '16px 20px',
  color: 'var(--text)',
  fontSize: 14,
};

export default function TabsPage() {
  return (
    <ComponentPage
      title="Tabs"
      description="Compound component for switching between content panels. Keyboard-navigable via arrow keys, fully accessible with ARIA roles, supports disabled tabs."
    >
      <ComponentSection title="Default">
        <PreviewRow>
          <Tabs defaultValue="overview">
            <TabList>
              <Tab value="overview">Overview</Tab>
              <Tab value="details">Details</Tab>
              <Tab value="settings">Settings</Tab>
            </TabList>
            <TabPanel value="overview">
              <div style={panelStyle}>The overview tab content lives here.</div>
            </TabPanel>
            <TabPanel value="details">
              <div style={panelStyle}>Detailed information goes in this panel.</div>
            </TabPanel>
            <TabPanel value="settings">
              <div style={panelStyle}>Adjust your settings in this panel.</div>
            </TabPanel>
          </Tabs>
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="With Disabled Tab">
        <PreviewRow>
          <Tabs defaultValue="active">
            <TabList>
              <Tab value="active">Active</Tab>
              <Tab value="preview">Preview</Tab>
              <Tab value="locked" disabled>Locked</Tab>
            </TabList>
            <TabPanel value="active">
              <div style={panelStyle}>This tab is active and accessible.</div>
            </TabPanel>
            <TabPanel value="preview">
              <div style={panelStyle}>Preview content shown here.</div>
            </TabPanel>
          </Tabs>
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="Usage">
        <CodeBlock code={usageCode} language="tsx" />
      </ComponentSection>

      <ComponentSection title="Component">
        <CodeBlock code={componentCode} language="tsx" />
      </ComponentSection>

      <ComponentSection title="CSS">
        <CodeBlock code={cssCode} language="scss" />
      </ComponentSection>
    </ComponentPage>
  );
}
