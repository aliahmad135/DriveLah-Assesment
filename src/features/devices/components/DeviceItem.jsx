/**
 * Device Item Component
 * Represents a single device entry with configuration options
 */
import SwitchToggle from '../../../shared/components/SwitchToggle';
import ImageUploader from './ImageUploader';
import { useDeviceManager } from '../../../core/store/DeviceManagementContext';

/**
 * DeviceItem Component
 */
const DeviceItem = ({ device, itemNumber, isLast = false }) => {
  const { modifyDevice, switchDeviceOwnership, attachDevicePhoto, removeDevicePhoto } =
    useDeviceManager();

  const handleSerialChange = event => {
    modifyDevice(device.id, { serial: event.target.value });
  };

  const shouldShowSerial = device.ownDevice;
  const shouldShowImageUpload = device.ownDevice;

  return (
    <div className="relative">
      <div className="py-4 lg:py-6 first:pt-0">
        <h3 className="text-[22px] lg:text-lg 3xl:text-[22px] font-semibold 3xl:font-medium text-gray-700 mb-4 font-museo">
          Device {itemNumber}
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-[16px] lg:text-sm 3xl:text-base font-medium 3xl:font-light text-gray-600 mb-2 font-museo">
                Device type
              </label>
              <input
                type="text"
                value={device.deviceType}
                readOnly
                className="w-full h-[54px] px-3 lg:px-4 py-2 lg:py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 cursor-not-allowed text-[20px] lg:text-base 3xl:text-xl font-museo font-medium"
                aria-label={`Device type: ${device.deviceType}`}
              />
            </div>

            {shouldShowSerial && (
              <div>
                <label
                  htmlFor={`serial-${device.id}`}
                  className="block text-[16px] lg:text-sm 3xl:text-base font-medium 3xl:font-light text-gray-600 mb-2 font-museo"
                >
                  Serial number
                </label>
                <input
                  id={`serial-${device.id}`}
                  type="text"
                  value={device.serial}
                  onChange={handleSerialChange}
                  placeholder="Enter the serial number of the device"
                  className="w-full h-[54px] px-3 lg:px-4 py-2 lg:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-gray-400 text-[20px] lg:text-base 3xl:text-xl 3xl:placeholder:text-xl font-museo font-medium bg-white"
                />
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <label
                  htmlFor={`toggle-${device.id}`}
                  className="block text-[20px] lg:text-sm 3xl:text-xl font-medium text-gray-800 mb-1 font-museo"
                >
                  Bringing your own device?
                </label>
              </div>
              <SwitchToggle
                active={device.ownDevice}
                onToggle={() => switchDeviceOwnership(device.id)}
              />
            </div>

            <div>
              <p className="text-base text-gray-500 leading-relaxed font-museo font-medium">
                Toggle this on if you&apos;re bringing your own device. Leave it off if Drive mate
                is to provide the device.
              </p>
            </div>

            {shouldShowImageUpload && (
              <ImageUploader
                deviceId={device.id}
                currentPhoto={device.photo}
                photoName={device.photoName}
                onUpload={attachDevicePhoto}
                onRemove={removeDevicePhoto}
              />
            )}
          </div>
        </div>
      </div>

      {!isLast && (
        <div className="absolute left-0 right-0 bottom-0 border-b border-gray-200 -mx-6 lg:-mx-6" />
      )}
    </div>
  );
};

export default DeviceItem;
