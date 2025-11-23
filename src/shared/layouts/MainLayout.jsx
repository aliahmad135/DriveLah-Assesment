/**
 * Main Application Layout
 * Handles page structure, navigation, and routing
 */
import { useState } from 'react';
import { useNavigation } from '../../core/store/NavigationContext';
import AppHeader from '../components/AppHeader';
import NavigationSidebar from '../components/NavigationSidebar';
import { ChevronDownIcon } from '../ui/icons';

import SubscriptionPlans from '../../features/subscription';
import DeviceConfiguration from '../../features/devices';
import EasyAccessPage from '../../features/access';

const WORKFLOW_MENU = [
  { stepId: 'location', stepLabel: 'Location' },
  { stepId: 'about', stepLabel: 'About' },
  { stepId: 'features', stepLabel: 'Features' },
  { stepId: 'rules', stepLabel: 'Rules' },
  { stepId: 'pricing', stepLabel: 'Pricing' },
  { stepId: 'promotion', stepLabel: 'Promotion' },
  { stepId: 'pictures', stepLabel: 'Pictures' },
  { stepId: 'insurance', stepLabel: 'Insurance' },
  { stepId: 'subscription', stepLabel: 'Subscription' },
  { stepId: 'device', stepLabel: 'Device' },
  { stepId: 'easy-access', stepLabel: 'Easy Access' },
];

/**
 * Main Layout Component
 */
const MainLayout = () => {
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const { activeStep, proceedToNext } = useNavigation();

  const handleMenuToggle = () => {
    setMobileMenuVisible(!mobileMenuVisible);
  };

  const handleMenuClose = () => {
    setMobileMenuVisible(false);
  };

  const shouldShowNext = activeStep === 'device' || activeStep === 'subscription';

  const renderActivePage = () => {
    switch (activeStep) {
      case 'subscription':
        return <SubscriptionPlans />;
      case 'device':
        return <DeviceConfiguration />;
      case 'easy-access':
        return <EasyAccessPage />;
      default:
        return <SubscriptionPlans />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AppHeader onMenuToggle={handleMenuToggle} />

      <div className="lg:hidden bg-gray-50 px-4 py-3">
        <div className="relative">
          <div
            className="w-full h-[54px] px-4 py-2 border border-[#E6E6E6] rounded-lg text-gray-800 font-medium bg-white text-[20px] font-museo flex items-center cursor-default"
            aria-label="Current workflow step"
          >
            {WORKFLOW_MENU.find(item => item.stepId === activeStep)?.stepLabel || 'Subscription'}
          </div>

          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
            <ChevronDownIcon className="w-6 h-6 text-gray-400" />
          </div>
        </div>
      </div>

      <div className="flex lg:ml-[330px] 3xl:ml-[310px]">
        <div className="hidden lg:block lg:mt-10">
          <NavigationSidebar visible={mobileMenuVisible} handleClose={handleMenuClose} />
        </div>

        <main className="flex-1 w-full lg:min-h-[calc(100vh-4rem)]" role="main">
          {renderActivePage()}
        </main>
      </div>

      {shouldShowNext && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
          <div className="px-4 py-4 lg:px-74 3xl:px-82 flex justify-center lg:justify-end">
            <button
              type="button"
              onClick={proceedToNext}
              className="w-full lg:w-auto px-8 lg:px-30 py-3 bg-yellow-300 hover:bg-yellow-400 text-gray-800 font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
              aria-label="Proceed to next step"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainLayout;
