/**
 * Subscription Plans Page
 * Main subscription selection interface
 */
import { useSubscription } from '../../core/store/SubscriptionContext';
import PlanSelector from './components/PlanSelector';
import AddOnOptions from './components/AddOnOptions';
import PaymentForm from './components/PaymentForm';

/**
 * SubscriptionPlans Component
 */
const SubscriptionPlans = () => {
  const { membershipData, choosePlan, modifyAddOn } = useSubscription();

  return (
    <div className="min-h-screen bg-gray-50 py-4 lg:pt-16 lg:pb-32 pb-24">
      <div className="w-full lg:max-w-3xl 3xl:max-w-[1090px] px-4 lg:px-6">
        <div className="lg:bg-white lg:rounded-lg lg:shadow-sm lg:border lg:border-gray-200">
          <div className="px-0 lg:px-6 pt-0 lg:pt-4 pb-4 lg:pb-6 lg:border-b border-gray-200">
            <h1
              className="text-[28px] lg:text-xl 3xl:text-[32px] font-bold text-[#026786] font-museo"
              style={{ lineHeight: '1.4', letterSpacing: '-0.03125rem' }}
            >
              Subscription plan
            </h1>
            <p
              className="text-[18px] lg:text-base 3xl:text-xl text-gray-900 font-museo font-medium mt-1"
              style={{ lineHeight: '1.5' }}
            >
              Select the ideal subscription plan for your listing.
            </p>
          </div>

          <div className="px-0 lg:px-6 py-6 space-y-6">
            <PlanSelector selectedPlanId={membershipData.selectedPlan} onPlanSelect={choosePlan} />

            <div className="-mx-0 lg:-mx-6 border-t border-gray-200" />

            <AddOnOptions selectedAddOns={membershipData.addOns} onToggleAddOn={modifyAddOn} />

            <div className="-mx-0 lg:-mx-6 border-t border-gray-200" />

            <PaymentForm />

            <div className="-mx-0 lg:-mx-6 border-t border-gray-200" />

            <div>
              <div className="text-lg lg:text-lg 3xl:text-[20px] font-museo">
                <span className="text-gray-800">Learn more about the plans here - </span>
                <a href="#what-plan" className="text-primary font-bold hover:underline underline">
                  What is the right plan for me?
                </a>
              </div>

              <p className="text-base lg:text-lg 3xl:text-[20px] text-gray-800 font-museo mt-2">
                You will be able to switch between plans easily later as well. Speak to our host
                success team if you need any clarifications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlans;
