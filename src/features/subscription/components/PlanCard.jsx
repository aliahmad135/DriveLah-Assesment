/**
 * Plan Card Component
 * Individual subscription plan card
 */

const LocationIcon = () => (
  <svg
    className="w-4 h-4 text-primary flex-shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const AutomateIcon = () => (
  <svg
    className="w-4 h-4 text-primary flex-shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const KeyIcon = () => (
  <svg
    className="w-4 h-4 text-primary flex-shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
    />
  </svg>
);

const getFeatureIcon = iconType => {
  switch (iconType) {
    case 'location':
      return <LocationIcon />;
    case 'automate':
      return <AutomateIcon />;
    case 'key':
      return <KeyIcon />;
    default:
      return null;
  }
};

/**
 * PlanCard Component
 */
const PlanCard = ({ plan, isSelected, onSelect }) => {
  const cardClasses = `
    relative p-4 rounded-lg border-2 transition-all text-left flex flex-col
    ${
      isSelected
        ? 'border-primary bg-primary/5'
        : 'border-gray-300 bg-white hover:border-primary/50'
    }
  `;

  return (
    <button type="button" onClick={() => onSelect(plan.id)} className={cardClasses}>
      <h3 className="text-xl font-normal text-gray-800 mb-4 font-museo">{plan.name}</h3>

      <ul className="space-y-1 flex-1 mb-4">
        {plan.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2 text-[15px] text-gray-600">
            {getFeatureIcon(feature.icon)}
            <span className="font-museo">{feature.text}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <span className="text-xl font-bold text-[#026786] font-museo">{plan.price}</span>
        {plan.period && <span className="text-sm text-primary font-museo">{plan.period}</span>}
      </div>
    </button>
  );
};

export default PlanCard;
