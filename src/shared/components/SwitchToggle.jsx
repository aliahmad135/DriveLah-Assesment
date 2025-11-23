/**
 * Toggle Switch Component
 * Reusable switch control for binary options
 */

/**
 * SwitchToggle Component
 * @param {boolean} active - Current state
 * @param {function} onToggle - Toggle handler
 * @param {boolean} isDisabled - Disable state
 */
const SwitchToggle = ({ active = false, onToggle, isDisabled = false }) => {
  const handleClick = () => {
    if (!isDisabled && onToggle) {
      onToggle(!active);
    }
  };

  // Base classes
  const containerClasses = `
    relative inline-flex h-6 w-11 items-center rounded-full
    transition-colors duration-200 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
    ${active ? 'bg-primary' : 'bg-gray-300'}
    ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
  `;

  const knobClasses = `
    inline-block h-4 w-4 transform rounded-full bg-white
    transition-transform duration-200 ease-in-out
    ${active ? 'translate-x-6' : 'translate-x-1'}
  `;

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isDisabled}
      className={containerClasses}
      role="switch"
      aria-checked={active}
      aria-label="Toggle switch"
    >
      <span className={knobClasses} aria-hidden="true" />
    </button>
  );
};

export default SwitchToggle;
