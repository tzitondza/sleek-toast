# sleek-toast

### A lightweight, cross-framework toast animation system for **React Native**, **React**, and **Next.js**

Beautiful, modern toast notifications with **pulse**, **slide**, **fade** animations, theming, queueing, and full programmatic control.

---

## Features

- Works in **React Native**, **React**, and **Next.js**  
- Pulse / Slide / Fade animations  
- Global toast management via **Context Provider**  
- Fully customizable colors, icons, positions  
- Automatic queue handling  
- Supports gestures, tap to close  
- Small footprint & tree-shakable  
- Works with Expo, RN CLI, Vite, Next.js, CRA  
- Written in TypeScript with full types included

---

## Installation

```bash
npm install sleek-toast
# or
yarn add sleek-toast
```

---

## Setup

Wrap your app with the provider.

### **React Native**
```tsx
import { ToastProvider } from "sleek-toast";

export default function App() {
  return (
    <ToastProvider>
      <YourNavigation />
    </ToastProvider>
  );
}
```

### **React / Next.js**
```tsx
import { ToastProvider } from "sleek-toast";

export default function RootLayout({ children }) {
  return (
    <ToastProvider>
      {children}
    </ToastProvider>
  );
}
```

---

## Usage

### Show a toast anywhere:

```tsx
import { useToast } from "sleek-toast";

export default function Example() {
  const { showToast } = useToast();

  return (
    <button
      onClick={() =>
        showToast({
          message: "Saved successfully!",
          type: "success",
          animationType: "pulse",
        })
      }
    >
      Show Toast
    </button>
  );
}
```

---

## Animation Types

| Type  | Description |
|-------|-------------|
| `pulse` | Subtle pulsing effect (default) |
| `slide` | Slide in/out from top or bottom |
| `fade`  | Smooth fade in/out |

---

## Customization

```tsx
showToast({
  message: "Custom styled!",
  color: "#292929",   // Background color
  textColor: "#fff",  // Text color
  icon: <StarIcon />, // Optional icon
});
```

You can also control `duration`, `position`, and `onPress`.

---

## API Reference

### `showToast(options: ToastOptions)`

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `message` | `string` | required | Text content |
| `type` | `"success" | "error" | "info" | "warning" | "custom"` | `"info"` | Predefined style |
| `duration` | `number` | `2000` | How long toast shows (ms) |
| `position` | `"top" | "bottom" | "center"` | `"bottom"` | Placement on screen |
| `animationType` | `"pulse" | "slide" | "fade"` | `"pulse"` | Animation style |
| `color` | `string` | varies | Background color |
| `textColor` | `string` | `#fff` | Text color |
| `icon` | `JSX.Element` | none | Optional icon |
| `onPress` | `() => void` | none | Tap handler |

---

## Example Files

The repository includes an examples/ folder with ready-to-use files:

- **BasicUsage.tsx** – simple toast usage  
- **CustomAnimations.tsx** – pulse, slide, fade demos  
- **QueueDemo.tsx** – multiple toast queue handling  

Copy these into your project or **Expo Snack** to test live.

---

## Contributing

PRs, bug reports, and feature requests are welcome.  
Please follow the code of conduct and standard commit messages.

---

## License

MIT © Lindelwa Hlawe