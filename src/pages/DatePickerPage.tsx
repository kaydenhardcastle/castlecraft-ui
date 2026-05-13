import { useState } from 'react';
import DatePicker from '../components/DatePicker/DatePicker';
import CodeBlock from '../components/CodeBlock/CodeBlock';
import {
  ComponentPage,
  ComponentSection,
  PreviewRow,
} from '../components/ComponentPage/ComponentPage';

const usageCode = `import DatePicker from './components/DatePicker/DatePicker'

const [date, setDate] = useState<Date | null>(null)

// Basic
<DatePicker label="Start date" value={date} onChange={setDate} />

// With min/max
<DatePicker
  label="Pick a future date"
  value={date}
  onChange={setDate}
  min={new Date()}
/>

// Disabled
<DatePicker label="Archived date" value={date} onChange={setDate} disabled />`;

const componentCode = `interface DatePickerProps {
  label?: string
  value?: Date | null
  onChange?: (date: Date) => void
  min?: Date
  max?: Date
  placeholder?: string
  disabled?: boolean
  className?: string
}

export default function DatePicker({ label, value, onChange, min, max, ... }) {
  const [open, setOpen] = useState(false)
  const [cursor, setCursor] = useState({ year, month }) // tracks displayed month

  // click-outside via useEffect + pointerdown
  // Escape key closes popover
  // Renders a 7-column grid: day-name headers + day buttons
  // isDisabledDay checks against min/max props
}`;

const cssCode = `.date-picker {
  display: inline-flex;
  flex-direction: column;
  gap: 6px;
  position: relative;

  &__trigger {
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    min-width: 200px;
    padding: 9px 12px;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: var(--bg);
    cursor: pointer;

    &--open { border-color: var(--accent); box-shadow: 0 0 0 3px ...; }
  }

  &__popover {
    position: absolute;
    top: calc(100% + 6px);
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 14px;
    width: 252px;
    animation: dp-in 0.12s ease;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 2px;
  }

  &__day--selected { background: var(--accent); color: #fff; }
  &__day--today    { color: var(--accent); font-weight: 600; }
  &__day--disabled { opacity: 0.3; cursor: not-allowed; }
}`;

export default function DatePickerPage() {
  const [date1, setDate1] = useState<Date | null>(null);
  const [date2, setDate2] = useState<Date | null>(null);

  return (
    <ComponentPage
      title="Date Picker"
      description="A dependency-free calendar popover. Supports min/max constraints, keyboard navigation, click-outside close, and smooth open animation."
    >
      <ComponentSection title="Basic">
        <PreviewRow>
          <DatePicker label="Start date" value={date1} onChange={setDate1} />
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="With Min Date">
        <PreviewRow>
          <DatePicker
            label="Pick a future date"
            value={date2}
            onChange={setDate2}
            min={new Date()}
            placeholder="Future dates only"
          />
        </PreviewRow>
      </ComponentSection>

      <ComponentSection title="Disabled">
        <PreviewRow>
          <DatePicker label="Archived date" value={new Date(2024, 0, 15)} onChange={() => {}} disabled />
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
