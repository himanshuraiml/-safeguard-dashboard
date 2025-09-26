# Safeguard AI Dashboard

A production-ready AI-powered React dashboard for women and children cyber safety monitoring. Built with React 18, TypeScript, Tailwind CSS, and Recharts.

## 🚀 Features

- **AI-Powered Protection**: Intelligent threat detection and prevention for family safety
- **Full-viewport Dashboard**: Clean, modern interface optimized for cyber safety monitoring
- **Real-time Safety Monitoring**: Live safety alerts with severity indicators and auto-refresh
- **Detailed Incident Reports**: Click on any safety alert to view comprehensive incident details including affected users, platforms, actions taken, and safety recommendations
- **Interactive Charts**: Family activity overview and safety threat breakdown with Recharts
- **Mobile Reporting Interface**: Demo of React Native mobile app for incident reporting
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Performance Optimized**: Memoized components, disabled animations, stable layouts
- **Accessible**: WCAG AA compliant with keyboard navigation and ARIA labels
- **Family-Focused**: Designed specifically for protecting women and children online

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Lucide React** for icons
- **Vitest** for testing
- **Vite** for development and building

## 📱 Mobile App Integration

The dashboard includes a demo of the companion React Native mobile app that allows women and children to:

- **Report Cyber Incidents**: Submit detailed reports about cyberbullying, inappropriate contact, privacy violations, and emergency situations
- **Track Report Status**: Monitor the progress of submitted reports
- **Get Emergency Help**: Quick access to crisis resources and emergency contacts
- **Anonymous Reporting**: Option to submit reports without identifying information

Access the mobile app demo at: `http://localhost:5173/mobile-app-demo`

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm run test

# Run tests with coverage
npm run test:coverage
```

## 📱 Mobile App (React Native)

A complete React Native implementation guide is provided in `REACT_NATIVE_IMPLEMENTATION.md` for creating the companion mobile app. The mobile app allows users to:

- Report incidents with photo evidence
- Access emergency resources
- Track report status
- Get safety tips and guidance

The mobile app integrates with the same API endpoints as the dashboard, ensuring seamless data synchronization.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Dashboard.tsx           # Main dashboard component
│   ├── KpiCard.tsx            # Reusable KPI card component
│   ├── ProgressBar.tsx        # Progress indicator component
│   ├── RealTimeAlerts.tsx     # Sticky safety alerts sidebar
│   └── charts/
│       ├── TrafficChart.tsx   # Line chart for family activity data
│       └── IncidentsChart.tsx # Pie chart for safety threats
  ├── ReportIncident.tsx     # Mobile app incident reporting interface
  ├── MyReports.tsx          # Mobile app reports tracking
  ├── MobileReportingApp.tsx # Complete mobile app demo
  └── AlertDetailModal.tsx   # Detailed incident information modal
├── services/
│   └── api.ts                 # API service layer with mock data
├── hooks/
│   └── useInterval.ts         # Custom hook for intervals
├── utils/
│   └── format.ts             # Utility functions for formatting
├── types/
│   └── index.ts              # TypeScript type definitions
└── __tests__/
    ├── setup.ts              # Test configuration
    ├── Dashboard.test.tsx    # Dashboard component tests
    ├── RealTimeAlerts.test.tsx
    └── ProgressBar.test.tsx
```

## 🔧 Integration

### Drop into Existing React App

1. Copy the `src/components`, `src/services`, `src/hooks`, `src/utils`, and `src/types` folders
2. Install required dependencies:
   ```bash
   npm install recharts date-fns lucide-react
   ```
3. Import and use the Dashboard component:
   ```tsx
   import { Dashboard } from './components/Dashboard';
   
   function App() {
     return <Dashboard />;
   }
   ```

### Real API Integration

Replace mock API with real endpoints in `src/services/api.ts`:

```typescript
// Toggle this flag to use real API
export const USE_MOCK_API = false;

// Update these endpoints to match your API
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://your-safety-api.com';

export const realApiService = {
  async getDashboardMetrics(): Promise<ApiResponse<DashboardMetrics>> {
    const response = await fetch(`${API_BASE_URL}/api/safety/metrics`, {
      headers: {
        'Authorization': `Bearer ${getAuthToken()}`,
        'Content-Type': 'application/json',
      },
    });
    return response.json();
  },
  // ... other endpoints
};
```

### Expected API Responses

#### GET /api/safety/metrics
```json
{
  "data": {
    "safetyLevel": "Safe",
    "safetyProgress": 85,
    "safeContacts": 1250,
    "blockedThreats": 47,
    "activeGuardians": 890
  },
  "status": "success"
}
```

#### GET /api/safety/activity?range=24h
```json
{
  "data": [
    {
      "timestamp": "2024-01-15T10:00:00Z",
      "users": 8500,
      "threats": 12
    }
  ],
  "status": "success"
}
```

#### GET /api/safety/alerts
```json
{
  "data": [
    {
      "id": "alert-1",
      "title": "Suspicious contact request blocked",
      "timeISO": "2024-01-15T09:45:00Z",
      "severity": "HIGH"
    }
  ],
  "status": "success"
}
```

## 🧪 Testing

The dashboard includes comprehensive tests:

```bash
# Run all tests
npm run test

# Run specific test file
npm run test Dashboard.test.tsx

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

### Test Coverage

- ✅ Family safety dashboard renders and updates on refresh
- ✅ Real-time safety alerts display and sort correctly
- ✅ Progress bar shows correct values and handles edge cases
- ✅ Error handling and loading states
- ✅ Accessibility features

## 🎨 Customization

### Styling

The dashboard uses Tailwind CSS with a family-friendly design system:

```css
/* Custom CSS variables can be added to src/index.css */
:root {
  --color-primary: #ec4899;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
}
```

### Chart Themes

Customize chart colors in the chart components:

```typescript
// In TrafficChart.tsx
<Line stroke="#ec4899" strokeWidth={2} />
<Line stroke="#10b981" strokeWidth={2} />
```

## 🚀 Performance Features

- **Memoized Components**: All data processing is memoized with `useMemo`
- **Stable Layouts**: Fixed heights prevent layout shifts
- **Optimized Re-renders**: Strategic use of `useCallback`
- **Disabled Animations**: Charts don't animate to improve performance
- **Efficient Updates**: Real-time safety alerts limit to 50 items max

## ♿ Accessibility

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **ARIA Labels**: Comprehensive labeling for screen readers
- **Color Contrast**: WCAG AA compliant color combinations
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Screen Reader Support**: Chart data summaries for non-visual users

## 🌐 Browser Support

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## 📝 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new features
4. Ensure all tests pass
5. Submit a pull request

## 📞 Support

For questions about family cyber safety or dashboard support, please open an issue on the repository.

## 💝 Mission

Safeguard AI is designed to leverage artificial intelligence to protect vulnerable populations online, particularly women and children, by providing intelligent real-time monitoring, threat detection, and safety analytics. Our goal is to create safer digital spaces for families through advanced AI-powered protection.