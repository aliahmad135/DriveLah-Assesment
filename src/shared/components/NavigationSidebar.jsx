/**
 * Navigation Sidebar Component
 * Displays workflow step navigation with completion status
 */
import { CheckIcon } from '../ui/icons';
import { useNavigation } from '../../core/store/NavigationContext';

const NAV_MENU_ITEMS = [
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
 * Navigation Sidebar
 */
const NavigationSidebar = ({ visible, handleClose }) => {
  const { activeStep, isStepComplete } = useNavigation();

  const handleMenuClick = () => {
    if (window.innerWidth < 1024) {
      handleClose();
    }
  };

  return (
    <>
      {visible && (
        <aside
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={handleClose}
          aria-hidden="true"
        />
      )}

      <nav
        className={`
          fixed lg:static top-0 left-0 h-screen z-40
          w-40 lg:w-[150px] 3xl:w-[200px] bg-gray-50
          transition-transform duration-300 ease-in-out
          ${visible ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
        aria-label="Workflow navigation"
      >
        <div className="py-14 h-full overflow-y-auto pl-4 pr-0">
          <ul className="space-y-2 3xl:space-y-3">
            {NAV_MENU_ITEMS.map(menuItem => {
              const isCurrent = menuItem.stepId === activeStep;
              const hasCompleted = isStepComplete(menuItem.stepId);

              let itemClasses = `
                flex items-center w-full text-left py-3 pr-8 3xl:pr-2
                transition-colors relative font-museo
                3xl:text-[22px]
              `;

              if (isCurrent) {
                itemClasses += ' font-black border-l-4 border-[#00A3AD] pl-3 -ml-4 text-[#00A3AD]';
              } else if (hasCompleted) {
                itemClasses += ' font-bold text-[#026786]';
              } else {
                itemClasses += ' font-medium text-gray-400';
              }

              return (
                <li key={menuItem.stepId}>
                  <button
                    type="button"
                    className={itemClasses}
                    onClick={handleMenuClick}
                    aria-current={isCurrent ? 'step' : undefined}
                  >
                    <span className="text-sm 3xl:text-[22px] flex-1 whitespace-nowrap">
                      {menuItem.stepLabel}
                    </span>

                    {hasCompleted && (
                      <div
                        className="absolute right-0 w-5 h-5 bg-[#026786] rounded-full flex items-center justify-center flex-shrink-0"
                        aria-label="Completed"
                      >
                        <CheckIcon className="w-3 h-3 3xl:w-4 3xl:h-4 text-white" />
                      </div>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
};

export default NavigationSidebar;
