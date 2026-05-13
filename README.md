# castlecraft-ui

Accessible, zero-dependency React component library with built-in dark mode support.

[![npm version](https://img.shields.io/npm/v/castlecraft-ui)](https://www.npmjs.com/package/castlecraft-ui)
[![license](https://img.shields.io/npm/l/castlecraft-ui)](LICENSE)
[![React](https://img.shields.io/badge/react-%3E%3D18-blue)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-ready-blue)](https://www.typescriptlang.org)

## Features

- 16 fully typed components — buttons, forms, overlays, feedback, and more
- Dark mode out of the box — respects `prefers-color-scheme` or a `data-theme` attribute
- Zero runtime dependencies — no UI library bloat
- Accessible by default — ARIA attributes, keyboard navigation, focus management
- Tree-shakable — ESM + CJS dual build

## Installation

```bash
npm install castlecraft-ui
```

Then import the stylesheet once at your app root:

```tsx
import 'castlecraft-ui/styles';
```

## Quick Start

```tsx
import { Button, Input, Modal } from 'castlecraft-ui';
import 'castlecraft-ui/styles';

export default function App() {
  return <Button variant="primary">Get started</Button>;
}
```

## Components

### Button

```tsx
import { Button } from 'castlecraft-ui'

<Button variant="primary" size="md">Save</Button>
<Button variant="outline" disabled>Cancel</Button>
<Button variant="ghost" size="sm">Learn more</Button>
```

| Prop                             | Type                                               | Default     |
| -------------------------------- | -------------------------------------------------- | ----------- |
| `variant`                        | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` | `'primary'` |
| `size`                           | `'sm' \| 'md' \| 'lg'`                             | `'md'`      |
| + all `<button>` HTML attributes |                                                    |             |

---

### Input / Textarea / Select

All three share the same API surface.

```tsx
import { Input, Textarea, Select } from 'castlecraft-ui'

<Input label="Email" type="email" placeholder="you@example.com" />
<Input label="Username" error="Already taken" />
<Input label="Bio" helperText="Keep it short" />

<Textarea label="Description" rows={6} />

<Select label="Country">
  <option value="us">United States</option>
  <option value="uk">United Kingdom</option>
</Select>
```

| Prop                     | Type                   |
| ------------------------ | ---------------------- |
| `label`                  | `string`               |
| `helperText`             | `string`               |
| `error`                  | `string`               |
| `size`                   | `'sm' \| 'md' \| 'lg'` |
| + native HTML attributes |                        |

---

### Toggle / Checkbox / Radio

```tsx
import { Toggle, Checkbox, Radio } from 'castlecraft-ui'

<Toggle label="Enable notifications" defaultChecked />
<Checkbox label="I agree to the terms" />
<Radio label="Option A" name="group" value="a" />
```

---

### Card

```tsx
import { Card } from 'castlecraft-ui';

<Card variant="elevated" header="Title" footer={<Button>Action</Button>}>
  Card content goes here.
</Card>;
```

| Prop      | Type                                             | Default     |
| --------- | ------------------------------------------------ | ----------- |
| `variant` | `'default' \| 'elevated' \| 'outline' \| 'flat'` | `'default'` |
| `header`  | `ReactNode`                                      | —           |
| `footer`  | `ReactNode`                                      | —           |

---

### Modal

```tsx
import { useState } from 'react';
import { Modal, Button } from 'castlecraft-ui';

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm action"
        size="md"
        footer={<Button onClick={() => setOpen(false)}>Done</Button>}
      >
        Are you sure you want to continue?
      </Modal>
    </>
  );
}
```

| Prop      | Type                   |
| --------- | ---------------------- |
| `open`    | `boolean`              |
| `onClose` | `() => void`           |
| `title`   | `string`               |
| `size`    | `'sm' \| 'md' \| 'lg'` |
| `footer`  | `ReactNode`            |

Closes on Escape key press or backdrop click.

---

### Alert

```tsx
import { Alert } from 'castlecraft-ui'

<Alert variant="success" title="Saved!">Your changes have been saved.</Alert>
<Alert variant="error" title="Error" onDismiss={() => {}}>Something went wrong.</Alert>
```

| Prop        | Type                                          |
| ----------- | --------------------------------------------- |
| `variant`   | `'success' \| 'warning' \| 'error' \| 'info'` |
| `title`     | `string`                                      |
| `onDismiss` | `() => void`                                  |

---

### Toast

```tsx
import { useState } from 'react';
import { Toast, Button } from 'castlecraft-ui';

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Show toast</Button>
      <Toast open={open} variant="success" title="Done!" onDismiss={() => setOpen(false)}>
        Your item was created.
      </Toast>
    </>
  );
}
```

Renders in a portal at the bottom-right of the viewport.

---

### Badge

```tsx
import { Badge } from 'castlecraft-ui'

<Badge variant="success">Active</Badge>
<Badge variant="warning" dot />
```

| Prop      | Type                                                       |
| --------- | ---------------------------------------------------------- |
| `variant` | `'default' \| 'success' \| 'warning' \| 'error' \| 'info'` |
| `dot`     | `boolean`                                                  |

---

### Spinner

```tsx
import { Spinner } from 'castlecraft-ui';

<Spinner size="md" />;
```

| Prop   | Type                   |
| ------ | ---------------------- |
| `size` | `'sm' \| 'md' \| 'lg'` |

---

### Tooltip

```tsx
import { Tooltip, Button } from 'castlecraft-ui';

<Tooltip content="Save your changes" position="top">
  <Button>Save</Button>
</Tooltip>;
```

| Prop       | Type                                     | Default |
| ---------- | ---------------------------------------- | ------- |
| `content`  | `string`                                 | —       |
| `position` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` |

---

### DatePicker

```tsx
import { useState } from 'react';
import { DatePicker } from 'castlecraft-ui';

function Example() {
  const [date, setDate] = useState<Date | null>(null);

  return <DatePicker label="Appointment date" value={date} onChange={setDate} min={new Date()} />;
}
```

| Prop          | Type                           |
| ------------- | ------------------------------ |
| `label`       | `string`                       |
| `value`       | `Date \| null`                 |
| `onChange`    | `(date: Date \| null) => void` |
| `min`         | `Date`                         |
| `max`         | `Date`                         |
| `placeholder` | `string`                       |
| `disabled`    | `boolean`                      |

---

### Tabs

```tsx
import { Tabs, TabList, Tab, TabPanel } from 'castlecraft-ui';

<Tabs defaultValue="overview">
  <TabList>
    <Tab value="overview">Overview</Tab>
    <Tab value="settings">Settings</Tab>
    <Tab value="billing" disabled>
      Billing
    </Tab>
  </TabList>

  <TabPanel value="overview">Overview content</TabPanel>
  <TabPanel value="settings">Settings content</TabPanel>
  <TabPanel value="billing">Billing content</TabPanel>
</Tabs>;
```

Supports controlled mode via `value` + `onChange`. Arrow keys, Home, and End navigate between tabs.

## Dark Mode

The library respects the system `prefers-color-scheme` media query automatically. To override explicitly, set a `data-theme` attribute on the root element:

```tsx
// Force dark mode
document.documentElement.setAttribute('data-theme', 'dark');

// Force light mode
document.documentElement.setAttribute('data-theme', 'light');

// Reset to system preference
document.documentElement.removeAttribute('data-theme');
```

All colors are driven by CSS custom properties, making it easy to override individual tokens:

```css
:root {
  --accent: #7c3aed; /* primary brand color */
  --bg: #ffffff; /* surface background */
  --text: #374151; /* body text */
  --text-h: #111827; /* heading text */
  --border: #e5e7eb; /* borders and dividers */
}
```

## TypeScript

Full TypeScript definitions are included. Each component extends its corresponding HTML element's attribute types, so all native props work as expected:

```tsx
import type { ComponentProps } from 'react';
import { Button } from 'castlecraft-ui';

// Works — onClick, aria-label, data-*, etc. are all valid
<Button onClick={handleClick} aria-label="Submit form" data-testid="submit">
  Submit
</Button>;
```

## License

MIT
