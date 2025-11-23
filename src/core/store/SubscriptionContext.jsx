/**
 * Subscription State Management
 * Handles membership plan selection and add-on services
 */
import { createContext, useContext, useState, useEffect, useMemo } from 'react';

const SubscriptionContext = createContext(undefined);

const PLAN_STORAGE_KEY = 'drivelah_membership_plan';

/**
 * Available membership tiers
 */
const MEMBERSHIP_TIERS = {
  FREE: 'just-mates',
  STANDARD: 'good-mates',
  PREMIUM: 'best-mates',
};

/**
 * Initialize plan data from localStorage
 */
const loadSavedPlanData = () => {
  try {
    const savedData = localStorage.getItem(PLAN_STORAGE_KEY);
    if (savedData) {
      return JSON.parse(savedData);
    }
  } catch (err) {
    console.error('[SubscriptionContext] Failed to load saved data:', err);
  }

  return {
    selectedPlan: null,
    addOns: {
      byoSecondaryGPS: false,
      betweenTripInsurance: false,
    },
  };
};

/**
 * Subscription Provider Component
 */
export const SubscriptionProvider = ({ children }) => {
  const [planData, setPlanData] = useState(loadSavedPlanData);

  useEffect(() => {
    try {
      localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(planData));
    } catch (err) {
      console.error('[SubscriptionContext] Storage error:', err);
    }
  }, [planData]);

  /**
   * Select a membership plan
   */
  const choosePlan = planId => {
    setPlanData(current => ({
      ...current,
      selectedPlan: planId,
    }));
  };

  /**
   * Toggle add-on service
   */
  const modifyAddOn = addOnId => {
    setPlanData(current => ({
      ...current,
      addOns: {
        ...current.addOns,
        [addOnId]: !current.addOns[addOnId],
      },
    }));
  };

  /**
   * Get current plan selection
   */
  const getCurrentPlan = () => planData.selectedPlan;

  /**
   * Check if add-on is enabled
   */
  const isAddOnActive = addOnId => planData.addOns[addOnId] || false;

  const contextValue = useMemo(
    () => ({
      membershipData: planData,
      choosePlan,
      modifyAddOn,
      getCurrentPlan,
      isAddOnActive,
    }),
    [planData]
  );

  return (
    <SubscriptionContext.Provider value={contextValue}>{children}</SubscriptionContext.Provider>
  );
};

/**
 * Hook to access subscription context
 */
export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within SubscriptionProvider');
  }
  return context;
};

export { MEMBERSHIP_TIERS };
