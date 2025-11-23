/**
 * Plan Selector Component
 * Grid of subscription plan options
 */
import PlanCard from './PlanCard';

const AVAILABLE_PLANS = [
  {
    id: 'just-mates',
    name: 'Just mates',
    price: 'Free',
    features: [
      { text: 'Bring your own GPS', icon: 'location' },
      { text: 'Mileage reporting to be done by you', icon: 'automate' },
      { text: 'In-person key handover to guests', icon: 'key' },
    ],
  },
  {
    id: 'good-mates',
    name: 'Good mates',
    price: '$10',
    period: '/month',
    features: [
      { text: 'Primary GPS included', icon: 'location' },
      { text: 'Automated mileage calculations', icon: 'automate' },
      { text: 'In-person key handover to guests', icon: 'key' },
    ],
  },
  {
    id: 'best-mates',
    name: 'Best mates',
    price: '$30',
    period: '/month',
    features: [
      { text: 'Keyless access technology', icon: 'location' },
      { text: 'Automated mileage calculations', icon: 'automate' },
      { text: 'Remote handover to guests', icon: 'key' },
    ],
  },
];

const PlanSelector = ({ selectedPlanId, onPlanSelect }) => {
  return (
    <div>
      <h2 className="text-[20px] lg:text-lg 3xl:text-[22px] font-medium text-gray-800 mb-4 font-museo">
        Select your plan
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {AVAILABLE_PLANS.map(plan => (
          <PlanCard
            key={plan.id}
            plan={plan}
            isSelected={selectedPlanId === plan.id}
            onSelect={onPlanSelect}
          />
        ))}
      </div>
    </div>
  );
};

export default PlanSelector;
