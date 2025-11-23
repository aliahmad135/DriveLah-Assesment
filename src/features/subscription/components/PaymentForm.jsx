/**
 * Payment Form Component
 * Credit card details input form
 */
import { useRef } from 'react';
import {
  formatCardNumber,
  formatExpiryDate,
  formatCVC,
  isCardNumberComplete,
  isExpiryComplete,
} from '../../../core/utils/formatters';

/**
 * PaymentForm Component
 */
const PaymentForm = () => {
  const cardNumberInputRef = useRef(null);
  const expiryInputRef = useRef(null);
  const cvcInputRef = useRef(null);

  const handleCardNumberInput = event => {
    const formatted = formatCardNumber(event.target.value);
    event.target.value = formatted;

    if (isCardNumberComplete(formatted)) {
      expiryInputRef.current?.focus();
    }
  };

  const handleExpiryInput = event => {
    const formatted = formatExpiryDate(event.target.value);
    event.target.value = formatted;

    if (isExpiryComplete(formatted)) {
      cvcInputRef.current?.focus();
    }
  };

  const handleCVCInput = event => {
    event.target.value = formatCVC(event.target.value);
  };

  return (
    <div>
      <h2 className="text-base lg:text-lg 3xl:text-[22px] font-medium text-gray-800 mb-4 font-museo">
        Add card details
      </h2>

      <div className="mb-6 max-w-full lg:max-w-[60%]">
        <div className="flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-3 border border-gray-300 rounded-lg bg-white">
          <svg
            className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="2" />
            <path d="M2 10h20" strokeWidth="2" />
          </svg>

          <input
            ref={cardNumberInputRef}
            type="text"
            placeholder="1234 5678 1234 5678"
            maxLength="19"
            onInput={handleCardNumberInput}
            className="flex-1 outline-none text-sm lg:text-base 3xl:text-[18px] text-gray-800 font-museo placeholder:text-[#B2B2B2] min-w-0"
            aria-label="Card number"
          />

          <input
            ref={expiryInputRef}
            type="text"
            placeholder="MM/YY"
            maxLength="5"
            onInput={handleExpiryInput}
            className="w-16 lg:w-20 outline-none text-sm lg:text-base 3xl:text-[18px] text-gray-800 font-museo placeholder:text-[#B2B2B2]"
            aria-label="Expiry date"
          />

          <input
            ref={cvcInputRef}
            type="text"
            placeholder="CVC"
            maxLength="3"
            onInput={handleCVCInput}
            className="w-12 lg:w-16 outline-none text-sm lg:text-base 3xl:text-[18px] text-gray-800 font-museo placeholder:text-[#B2B2B2]"
            aria-label="Security code"
          />
        </div>

        <p className="text-[15px] lg:text-sm 3xl:text-[15px] text-[#B2B2B2] font-museo mt-2">
          You will not be charged right now. Subscription will only start once your listing is
          published and live.
        </p>
      </div>
    </div>
  );
};

export default PaymentForm;
