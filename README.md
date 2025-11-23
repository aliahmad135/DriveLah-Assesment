# 🚗 DriveLah Assessment Project

> Modern vehicle subscription and device management platform built with React 19, Vite, and Tailwind CSS.

---

## 📖 Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Installation Guide](#installation-guide)
- [Application Walkthrough](#application-walkthrough)
- [Technical Architecture](#technical-architecture)
- [Component Documentation](#component-documentation)
- [Styling & Theming](#styling--theming)
- [Data Persistence](#data-persistence)
- [Browser Compatibility](#browser-compatibility)
- [Development Workflow](#development-workflow)
- [Project Insights](#project-insights)

---

## Overview

**DriveLah** is a comprehensive vehicle management system that streamlines the process of subscribing to car-sharing services and configuring connected devices. The application features an intuitive multi-step form interface with real-time data persistence and responsive design optimized for both mobile and desktop experiences.

### What Makes This Special?

```
✨ Zero page reloads - All data persists automatically
🎨 Pixel-perfect design - Matches Figma specs at 1536px and 1920px
📱 Mobile optimized - Touch-friendly with adaptive layouts
🔧 Modular architecture - Feature-based organization for scalability
⚡ Lightning fast - Vite-powered development and builds
```

---

## Live Demo

**Development Server:**

```bash
npm run dev
```

Access at: `http://localhost:5173`

**Production Build:**

```bash
npm run build && npm run preview
```

---

## Installation Guide

### System Requirements

| Requirement | Version                             |
| ----------- | ----------------------------------- |
| Node.js     | ≥ 18.0.0                            |
| npm         | ≥ 9.0.0                             |
| Browser     | Modern (Chrome/Firefox/Safari/Edge) |

### Quick Start

```bash
# Navigate to project
cd drivelah-assessment

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

| Command            | Purpose                           |
| ------------------ | --------------------------------- |
| `npm run dev`      | Start development server with HMR |
| `npm run build`    | Create optimized production build |
| `npm run preview`  | Preview production build locally  |
| `npm run lint`     | Run ESLint code analysis          |
| `npm run lint:fix` | Auto-fix ESLint issues            |
| `npm run format`   | Format code with Prettier         |

---

## Application Walkthrough

### 🎯 User Journey

The application guides users through a logical three-stage process:

#### Stage 1: Subscription Selection

- Select from three membership tiers (Free, $10/mo, $30/mo)
- Add optional features (BYO GPS device, insurance)
- Enter payment card details with smart auto-formatting

#### Stage 2: Device Configuration

- Configure up to 4 connected devices (GPS trackers, lockboxes)
- Toggle device ownership status
- Upload device photos with instant preview
- Enter device serial numbers for owned equipment

#### Stage 3: Easy Access Setup

- Review keyless entry options
- Configure remote handover preferences
- Finalize setup and save all configurations

### 🎨 Visual Experience

**Desktop (1920px+)**

- Sidebar navigation with completion indicators
- Card-based content layout with consistent spacing
- Larger typography for improved readability
- Enhanced spacing between interactive elements

**Desktop (1536px)**

- Balanced layout optimized for standard screens
- Comfortable reading distances
- Standard font sizing throughout

**Mobile (< 1024px)**

- Full-screen layouts without card containers
- Centered branding with hamburger icon
- Step selector dropdown (display-only)
- Optimized touch targets and spacing

---

## Technical Architecture

### Technology Stack

```javascript
{
  "frontend": {
    "framework": "React 19.0",
    "bundler": "Vite 6.2",
    "styling": "Tailwind CSS 3.4"
  },
  "state": {
    "solution": "React Context API",
    "contexts": 3,
    "customHooks": 4
  },
  "quality": {
    "linter": "ESLint 9",
    "formatter": "Prettier 3"
  }
}
```

### Folder Organization

```
src/
│
├── 📂 core/                    # Foundation layer
│   ├── services/               # External integrations
│   │   └── storage.service.js  # Browser storage wrapper
│   ├── store/                  # Global state providers
│   │   ├── DeviceManagementContext.jsx
│   │   ├── SubscriptionContext.jsx
│   │   └── NavigationContext.jsx
│   └── utils/                  # Core utilities
│       ├── validators.js
│       └── formatters.js
│
├── 📂 features/                # Business logic modules
│   ├── subscription/           # Plan selection module
│   │   ├── index.jsx
│   │   └── components/
│   │       ├── PlanSelector.jsx
│   │       ├── PlanCard.jsx
│   │       ├── AddOnOptions.jsx
│   │       └── CardDetailsForm.jsx
│   ├── devices/                # Device management module
│   │   ├── index.jsx
│   │   └── components/
│   │       ├── DeviceItem.jsx
│   │       ├── ImageUploader.jsx
│   │       └── SwitchToggle.jsx
│   └── access/                 # Access configuration module
│       └── index.jsx
│
├── 📂 shared/                  # Reusable components
│   ├── components/
│   │   ├── AppHeader.jsx
│   │   ├── BrandLogo.jsx
│   │   ├── NavigationSidebar.jsx
│   │   └── ProgressAction.jsx
│   ├── layouts/
│   │   └── MainLayout.jsx
│   └── ui/
│       └── icons.jsx
│
├── 📂 hooks/                   # Custom React hooks
│   ├── useLocalStorage.js
│   ├── useSubscription.js
│   ├── useDeviceManager.js
│   └── useNavigation.js
│
├── 📂 utils/                   # App-wide utilities
│   └── constants.js
│
├── App.jsx                     # Root component
├── main.jsx                    # Application entry
└── index.css                   # Global styles
```

### State Architecture

**Three Context Pattern:**

1. **DeviceManagementContext**
   - Manages device configurations
   - Handles image uploads
   - Tracks device ownership toggles

2. **SubscriptionContext**
   - Stores plan selections
   - Manages add-on preferences
   - Handles card payment details

3. **NavigationContext**
   - Tracks current workflow step
   - Manages step completion status
   - Controls navigation flow

**Benefits:**

- Clear separation of concerns
- Easier testing and maintenance
- Prevents unnecessary re-renders
- Scalable for future features

---

## Component Documentation

### Key Components Breakdown

#### `MainLayout.jsx`

**Purpose:** Application shell with header, sidebar, and content area

**Responsive Behavior:**

- Desktop: Fixed sidebar + scrollable content
- Mobile: Collapsible hamburger menu + full-width content

#### `ImageUploader.jsx`

**Features:**

- Drag-and-drop support
- File type validation (JPEG, PNG, GIF, WebP)
- 5MB size limit enforcement
- Hover overlay with actions:
  - 👁️ Preview (opens in new tab)
  - 🗑️ Remove

#### `CardDetailsForm.jsx`

**Smart Features:**

- Auto-spaces card numbers: `1234 5678 9012 3456`
- Auto-slash expiry dates: `MM/YY`
- Auto-focus progression: Card → Expiry → CVC
- Real-time input formatting

#### `NavigationSidebar.jsx`

**Visual States:**

- ✅ Completed: White checkmark in blue circle
- 🔵 Active: Primary color text + vertical accent line
- ⚪ Incomplete: Gray text, no indicator

---

## Styling & Theming

### Color Palette

```css
/* Primary Branding */
--primary: #1cb5b4; /* Teal accent */
--primary-dark: #0e8b8a; /* Hover states */
--primary-text: #026786; /* Text emphasis */
--primary-selected: #00a3ad; /* Active states */

/* Grays */
--gray-50: #fcfcfc; /* App background */
--gray-200: #e6e6e6; /* Borders */
--gray-600: #666666; /* Secondary text */
--gray-800: #333333; /* Primary text */
```

### Typography System

**Font Family:** MuseoSansRounded

| Weight | Usage                        |
| ------ | ---------------------------- |
| 300    | Labels, captions             |
| 500    | Body text, descriptions      |
| 700    | Subheadings, emphasized text |
| 900    | Headings, active navigation  |

**Responsive Font Sizes:**

| Element       | Mobile | Desktop (1536px) | Large (1920px) |
| ------------- | ------ | ---------------- | -------------- |
| Page Title    | 28px   | 20px             | 32px           |
| Description   | 18px   | 16px             | 20px           |
| Input Fields  | 20px   | 16px             | 20px           |
| Labels        | 16px   | 14px             | 16px           |
| Sidebar Items | -      | 18px             | 22px           |

### Custom Breakpoints

```javascript
screens: {
  'xs': '480px',      // Extra small devices
  'sm': '640px',      // Small devices
  'md': '768px',      // Medium devices
  'lg': '1024px',     // Large devices (desktop start)
  'xl': '1280px',     // Extra large
  '2xl': '1536px',    // Standard large desktop
  '3xl': '1920px',    // Extra large desktop (custom)
  '4xl': '2560px',    // Ultra-wide displays
}
```

### Tailwind Extensions

The project includes extensive Tailwind customizations:

- 🎨 **200+ custom colors** across 8 color families
- 📏 **Extended spacing scale** for precise layouts
- 🎭 **Custom animations** (fade, slide, bounce variants)
- 🎯 **Box shadows** (subtle, medium, strong, colored)
- 📦 **Grid templates** for complex layouts
- 🔄 **Transform utilities** for interactive elements

---

## Data Persistence

### Local Storage Strategy

All user data is automatically saved to browser storage with zero configuration required.

**Storage Keys:**

```javascript
'drivelah_membership_plan'; // Subscription + card details
'drivelah_vehicle_devices'; // Device configurations + images
'drivelah_active_step'; // Current workflow position
```

**Data Structures:**

```typescript
// Membership Plan
interface SubscriptionData {
  selectedPlan: 'just-mates' | 'good-mates' | 'best-mates';
  addOns: {
    byoSecondaryGPS: boolean;
    betweenTripInsurance: boolean;
  };
  cardDetails: {
    cardNumber: string; // Format: "1234 5678 9012 3456"
    monthYear: string; // Format: "MM/YY"
    cvc: string;
    cardHolder: string;
  };
}

// Vehicle Devices
interface DeviceConfig {
  id: number;
  deviceType: string; // "Primary GPS" | "Secondary GPS" | etc.
  serial: string;
  ownDevice: boolean; // Toggle state
  photo: string | null; // Base64 or object URL
  photoName: string | null;
}

type DeviceList = DeviceConfig[];
```

### Storage Service Layer

The `storage.service.js` provides:

- ✅ Error handling for quota exceeded
- ✅ JSON serialization/deserialization
- ✅ Null safety checks
- ✅ Console warnings for failures

**Example Usage:**

```javascript
import StorageService from '@/core/services/storage.service';

// Save data
StorageService.save('key', data);

// Retrieve data
const data = StorageService.get('key');

// Remove data
StorageService.remove('key');
```

---

## Browser Compatibility

### Tested Browsers

| Browser | Version | Status             |
| ------- | ------- | ------------------ |
| Chrome  | 120+    | ✅ Fully supported |
| Firefox | 121+    | ✅ Fully supported |
| Safari  | 17+     | ✅ Fully supported |
| Edge    | 120+    | ✅ Fully supported |

### Required Features

- CSS Grid & Flexbox
- ES6+ JavaScript
- LocalStorage API
- File API (for image uploads)
- CSS Custom Properties

---

## Development Workflow

### Code Quality Tools

**ESLint Configuration:**

```javascript
{
  plugins: ['react', 'react-hooks', 'react-refresh'],
  rules: {
    'react/prop-types': 'warn',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn'
  }
}
```

**Prettier Configuration:**

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100
}
```

### Performance Optimizations

- ⚡ **Lazy Loading:** Future route-based code splitting ready
- 🎯 **Memoization:** useCallback/useMemo for expensive operations
- 🖼️ **Image Optimization:** URL.createObjectURL for instant previews
- 📦 **Bundle Optimization:** Tree-shaking enabled via Vite
- 🔄 **Re-render Control:** Context split prevents unnecessary updates

### Accessibility Features

- ♿ **Semantic HTML:** Proper heading hierarchy and landmarks
- ⌨️ **Keyboard Navigation:** Full keyboard support
- 🏷️ **ARIA Labels:** Screen reader friendly
- 🎨 **Color Contrast:** WCAG 2.1 AA compliant
- 🔍 **Focus Indicators:** Clear visual focus states

---

## Project Insights

### Design Decisions

**Why Context API over Redux?**

- Simpler setup for medium-sized apps
- No additional dependencies
- Built-in React feature
- Sufficient for this use case

**Why Feature-Based Structure?**

- Easier to locate related code
- Scales better than component/container split
- Encourages modular thinking
- Simplifies future feature additions

**Why LocalStorage over Backend?**

- Assessment requirement
- Instant persistence without server
- Works offline
- Simple implementation

### Key Learning Points

This project showcases:

1. **Modern React Patterns (2024)**
   - Function components with hooks
   - Custom hook abstractions
   - Context composition
   - Controlled form inputs

2. **Production-Ready Practices**
   - Code splitting potential
   - Error boundary ready
   - Proper prop validation
   - Consistent code style

3. **Responsive Design Mastery**
   - Mobile-first CSS
   - Breakpoint-specific layouts
   - Touch-optimized interactions
   - Fluid typography

4. **State Management Strategies**
   - Single source of truth
   - Unidirectional data flow
   - Separation of concerns
   - Performance optimization

5. **Developer Experience**
   - Hot Module Replacement (HMR)
   - Fast refresh with Vite
   - Linting and formatting
   - Clear folder structure

### Future Enhancements

Potential improvements for production:

- 🔐 **Authentication:** User login system
- 🌐 **API Integration:** Backend connectivity
- 🧪 **Testing:** Jest + React Testing Library
- 📊 **Analytics:** User behavior tracking
- 🌍 **i18n:** Multi-language support
- 📱 **PWA:** Offline functionality
- 🎨 **Themes:** Dark mode toggle
- ♿ **A11y Audit:** WCAG 2.1 AAA compliance

---

## 📞 Contact & Support

**Project Type:** Technical Assessment

**Purpose:** Frontend Engineering Evaluation

**Status:** Completed ✅

---

## 📜 License

This project is created for assessment purposes and is not licensed for commercial use.

---

<div align="center">

**Built with ❤️ using React + Vite + Tailwind CSS**

[Back to Top ↑](#-drivelah-assessment-project)

</div>
