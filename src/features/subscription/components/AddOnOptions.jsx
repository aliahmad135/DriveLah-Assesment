/**
 * Add-On Options Component
 * Subscription add-on selection
 */

const ADDON_OPTIONS = [
  {
    id: 'byoSecondaryGPS',
    displayName: 'BYO secondary GPS - $5/month',
    dataKey: 'byoSecondaryGPS',
    isDisabled: false,
  },
  {
    id: 'betweenTripInsurance',
    displayName: 'Between trip insurance',
    badge: 'Coming soon',
    dataKey: 'betweenTripInsurance',
    isDisabled: true,
  },
];

/**
 * AddOnOptions Component
 */
const AddOnOptions = ({ selectedAddOns, onToggleAddOn }) => {
  return (
    <div>
      <h2 className="text-base lg:text-lg 3xl:text-[22px] font-medium text-gray-800 mb-4 font-museo">
        Select add-ons for your subscription
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {ADDON_OPTIONS.map(addon => {
          const isChecked = selectedAddOns[addon.dataKey] || false;

          return (
            <div
              key={addon.id}
              className={`relative flex items-center justify-between h-[54px] px-4 bg-white border border-gray-300 rounded-lg ${
                addon.isDisabled ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'
              }`}
            >
              {addon.badge && (
                <span className="absolute -top-3 left-4 bg-[#E8E8E8] text-black text-[12px] px-2 py-1 rounded font-museo">
                  {addon.badge}
                </span>
              )}

              <p className="text-base lg:text-base 3xl:text-[20px] font-museo text-[#026786]">
                {addon.displayName}
              </p>

              <button
                type="button"
                onClick={() => !addon.isDisabled && onToggleAddOn(addon.dataKey)}
                disabled={addon.isDisabled}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                  isChecked ? 'border-primary bg-primary' : 'border-primary bg-white'
                } ${addon.isDisabled ? 'cursor-not-allowed' : ''}`}
                aria-label={`Toggle ${addon.displayName}`}
                aria-checked={isChecked}
                role="radio"
              >
                {isChecked && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AddOnOptions;
