/**
 * Device Configuration Page
 * Main page for managing vehicle devices
 */
import DeviceItem from './components/DeviceItem';
import { useDeviceManager } from '../../core/store/DeviceManagementContext';

/**
 * DeviceConfiguration Component
 */
const DeviceConfiguration = () => {
  const { vehicleDevices } = useDeviceManager();

  return (
    <div className="min-h-screen bg-gray-50 py-4 lg:pt-16 lg:pb-32 pb-24">
      <div className="w-full lg:max-w-3xl 3xl:max-w-[1090px] px-4 lg:px-6">
        <div className="lg:bg-white lg:rounded-lg lg:shadow-sm lg:border lg:border-gray-200">
          <div className="px-0 lg:px-6 pt-0 lg:pt-4 pb-4 lg:pb-6 lg:border-b border-gray-200">
            <h1
              className="text-[28px] lg:text-xl 3xl:text-[32px] font-bold text-[#026786] font-museo"
              style={{ lineHeight: '1.4', letterSpacing: '-0.03125rem' }}
            >
              Device management
            </h1>
            <p
              className="text-[18px] lg:text-base 3xl:text-xl text-gray-900 font-museo font-medium mt-1"
              style={{ lineHeight: '1.5' }}
            >
              Add details of the device, if any already installed on your car
            </p>
          </div>

          <div className="px-0 lg:px-6 py-6">
            <div className="space-y-0">
              {vehicleDevices.map((device, idx) => (
                <DeviceItem
                  key={device.id}
                  device={device}
                  itemNumber={idx + 1}
                  isLast={idx === vehicleDevices.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceConfiguration;
