/**
 * Easy Access Configuration Page
 * Keyless access and remote handover setup
 */

/**
 * EasyAccessPage Component
 */
const EasyAccessPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-4 lg:pt-16 lg:pb-32 pb-24">
      <div className="w-full lg:max-w-3xl 3xl:max-w-[1090px] px-4 lg:px-6">
        <div className="lg:bg-white lg:rounded-lg lg:shadow-sm lg:border lg:border-gray-200">
          <div className="px-0 lg:px-6 pt-0 lg:pt-4 pb-4 lg:pb-6 lg:border-b border-gray-200">
            <h1
              className="text-[28px] lg:text-xl 3xl:text-[32px] font-bold text-[#026786] font-museo"
              style={{ lineHeight: '1.4', letterSpacing: '-0.03125rem' }}
            >
              Easy Access Setup
            </h1>
            <p
              className="text-[18px] lg:text-base 3xl:text-xl text-gray-900 font-museo font-medium mt-1"
              style={{ lineHeight: '1.5' }}
            >
              Configure keyless entry and remote handover options for your vehicle
            </p>
          </div>

          <div className="px-0 lg:px-6 py-6 space-y-8">
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-6 border-l-4 border-primary">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1 font-museo">
                    Great Progress!
                  </h3>
                  <p className="text-sm text-gray-700 font-museo">
                    You&apos;ve successfully configured your subscription plan and device settings.
                    The Easy Access configuration will be completed during vehicle onboarding.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-primary transition-all">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-museo">Keyless Entry</h3>
                <p className="text-sm text-gray-600 font-museo leading-relaxed">
                  Enable secure smartphone-based access for your guests. No physical key exchange
                  required.
                </p>
                <div className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                  <span className="font-museo">Coming soon</span>
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>

              <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-primary transition-all">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-museo">Remote Handover</h3>
                <p className="text-sm text-gray-600 font-museo leading-relaxed">
                  Allow guests to start trips instantly through the app without meeting in person.
                </p>
                <div className="mt-4 inline-flex items-center text-sm font-medium text-primary">
                  <span className="font-museo">Coming soon</span>
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex gap-3">
                <svg
                  className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-blue-900 mb-1 font-museo">
                    Next Steps
                  </h4>
                  <p className="text-sm text-blue-800 font-museo">
                    Our team will contact you to complete the Easy Access setup and vehicle
                    inspection. This typically takes 1-2 business days.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="button"
                className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors font-museo"
              >
                Save & Continue
              </button>
              <button
                type="button"
                className="flex-1 px-6 py-3 bg-white text-gray-700 border-2 border-gray-300 rounded-lg font-semibold hover:border-primary hover:text-primary transition-colors font-museo"
              >
                Save as Draft
              </button>
            </div>

            <div className="text-center pt-4">
              <p className="text-sm text-gray-600 font-museo">
                Need help?{' '}
                <a href="#contact" className="text-primary font-semibold hover:underline">
                  Contact our support team
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EasyAccessPage;
