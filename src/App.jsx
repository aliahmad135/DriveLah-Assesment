/**
 * Main Application Entry Point
 * Provides global state and renders root layout
 */
import { SubscriptionProvider } from './core/store/SubscriptionContext';
import { DeviceManagementProvider } from './core/store/DeviceManagementContext';
import { NavigationProvider } from './core/store/NavigationContext';
import MainLayout from './shared/layouts/MainLayout';

function App() {
  return (
    <NavigationProvider>
      <SubscriptionProvider>
        <DeviceManagementProvider>
          <MainLayout />
        </DeviceManagementProvider>
      </SubscriptionProvider>
    </NavigationProvider>
  );
}

export default App;
