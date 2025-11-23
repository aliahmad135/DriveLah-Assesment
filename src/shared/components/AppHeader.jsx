/**
 * Application Header Component
 * Top navigation bar with responsive layout
 */
import BrandLogo from './BrandLogo';
import { MenuIcon } from '../ui/icons';

const AppHeader = ({ onMenuToggle }) => {
  return (
    <header className="bg-primary text-white shadow-md sticky top-0 z-50">
      <div className="px-4 sm:px-6 lg:px-8 h-[60px] lg:h-16 flex items-center justify-between">
        <div className="flex items-center justify-between w-full lg:w-auto">
          <button
            type="button"
            onClick={onMenuToggle}
            className="lg:hidden p-2 hover:bg-primary-dark rounded-lg transition-colors"
            aria-label="Open navigation menu"
          >
            <MenuIcon className="w-6 h-6" />
          </button>

          <div className="lg:hidden absolute left-1/2 transform -translate-x-1/2">
            <BrandLogo size="h-12" />
          </div>

          <div className="lg:hidden">
            <img
              src="/person.jpg"
              alt="User profile"
              className="w-8 h-8 rounded-full object-cover border-2 border-white"
            />
          </div>

          <div className="hidden lg:block">
            <BrandLogo size="h-10" />
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-8 font-museo" aria-label="Main navigation">
          <a
            href="#learn-more"
            className="hover:text-gray-200 transition-colors text-xs 3xl:text-base font-normal"
          >
            Learn more
          </a>
          <a
            href="#list-car"
            className="hover:text-gray-200 transition-colors text-xs 3xl:text-base font-normal"
          >
            List your car
          </a>
          <a
            href="#inbox"
            className="hover:text-gray-200 transition-colors text-xs 3xl:text-base font-normal"
          >
            Inbox
          </a>

          <img
            src="/person.jpg"
            alt="User profile"
            className="w-10 h-10 rounded-full object-cover border-2 border-white"
          />
        </nav>
      </div>
    </header>
  );
};

export default AppHeader;
