/**
 * Navigation & Flow State Management
 * Manages multi-step workflow navigation
 */
import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const NavigationContext = createContext(undefined);

const WORKFLOW_STEPS = {
  SUBSCRIPTION: 'subscription',
  DEVICE: 'device',
  ACCESS: 'easy-access',
};

const INITIAL_COMPLETED = [
  'location',
  'about',
  'features',
  'rules',
  'pricing',
  'promotion',
  'pictures',
  'insurance',
];

/**
 * Navigation Flow Provider
 */
export const NavigationProvider = ({ children }) => {
  const [activeStep, setActiveStep] = useState(WORKFLOW_STEPS.SUBSCRIPTION);
  const [finishedSteps, setFinishedSteps] = useState(new Set(INITIAL_COMPLETED));

  /**
   * Mark current step as complete and move forward
   */
  const proceedToNext = useCallback(() => {
    switch (activeStep) {
      case WORKFLOW_STEPS.SUBSCRIPTION:
        setFinishedSteps(prev => new Set([...prev, activeStep]));
        setActiveStep(WORKFLOW_STEPS.DEVICE);
        break;
      case WORKFLOW_STEPS.DEVICE:
        setFinishedSteps(prev => new Set([...prev, activeStep]));
        setActiveStep(WORKFLOW_STEPS.ACCESS);
        break;
      default:
        break;
    }
  }, [activeStep]);

  /**
   * Jump to specific step
   */
  const jumpToStep = useCallback(stepId => {
    setActiveStep(stepId);
  }, []);

  /**
   * Check if step is completed
   */
  const isStepComplete = useCallback(stepId => finishedSteps.has(stepId), [finishedSteps]);

  /**
   * Get current active step
   */
  const getCurrentStep = useCallback(() => activeStep, [activeStep]);

  const value = useMemo(
    () => ({
      activeStep,
      finishedSteps,
      proceedToNext,
      jumpToStep,
      isStepComplete,
      getCurrentStep,
    }),
    [activeStep, finishedSteps, proceedToNext, jumpToStep, isStepComplete, getCurrentStep]
  );

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
};

/**
 * Hook to access navigation state
 */
export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider');
  }
  return context;
};

// Export step constants
export { WORKFLOW_STEPS };
