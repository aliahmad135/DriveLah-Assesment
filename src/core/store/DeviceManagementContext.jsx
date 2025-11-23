/**
 * Device Management State
 * Manages vehicle device configuration and image uploads
 */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const DeviceManagementContext = createContext(undefined);

const DEVICE_DATA_KEY = 'drivelah_vehicle_devices';

const VEHICLE_DEVICE_TYPES = [
  { id: 1, type: 'Primary GPS' },
  { id: 2, type: 'Secondary GPS' },
  { id: 3, type: 'Drive mate Go' },
  { id: 4, type: 'Lockbox' },
];

/**
 * Load devices from storage or return defaults
 */
const initializeDeviceData = () => {
  try {
    const storedData = localStorage.getItem(DEVICE_DATA_KEY);
    if (storedData) {
      return JSON.parse(storedData);
    }
  } catch (error) {
    console.warn('[DeviceManager] Storage read failed:', error.message);
  }

  return VEHICLE_DEVICE_TYPES.map(deviceType => ({
    id: deviceType.id,
    deviceType: deviceType.type,
    serial: '',
    ownDevice: deviceType.id <= 2,
    photo: null,
    photoName: null,
  }));
};

/**
 * Device Management Provider
 */
export const DeviceManagementProvider = ({ children }) => {
  const [vehicleDevices, setVehicleDevices] = useState(initializeDeviceData);

  useEffect(() => {
    try {
      localStorage.setItem(DEVICE_DATA_KEY, JSON.stringify(vehicleDevices));
    } catch (error) {
      console.warn('[DeviceManager] Storage write failed:', error.message);
    }
  }, [vehicleDevices]);

  /**
   * Modify device properties
   */
  const modifyDevice = useCallback((deviceId, changes) => {
    setVehicleDevices(prevDevices =>
      prevDevices.map(device => (device.id === deviceId ? { ...device, ...changes } : device))
    );
  }, []);

  /**
   * Toggle own device flag
   */
  const switchDeviceOwnership = useCallback(deviceId => {
    setVehicleDevices(prevDevices =>
      prevDevices.map(device =>
        device.id === deviceId ? { ...device, ownDevice: !device.ownDevice } : device
      )
    );
  }, []);

  /**
   * Handle image file upload
   */
  const attachDevicePhoto = useCallback(
    (deviceId, imageFile) => {
      if (!imageFile) return;

      const photoUrl = URL.createObjectURL(imageFile);
      modifyDevice(deviceId, {
        photo: photoUrl,
        photoName: imageFile.name,
      });
    },
    [modifyDevice]
  );

  /**
   * Remove device image
   */
  const removeDevicePhoto = useCallback(
    deviceId => {
      const device = vehicleDevices.find(d => d.id === deviceId);
      if (device?.photo) {
        URL.revokeObjectURL(device.photo);
      }
      modifyDevice(deviceId, {
        photo: null,
        photoName: null,
      });
    },
    [vehicleDevices, modifyDevice]
  );

  /**
   * Get device by ID
   */
  const findDevice = useCallback(
    deviceId => vehicleDevices.find(d => d.id === deviceId),
    [vehicleDevices]
  );

  const value = {
    vehicleDevices,
    modifyDevice,
    switchDeviceOwnership,
    attachDevicePhoto,
    removeDevicePhoto,
    findDevice,
  };

  return (
    <DeviceManagementContext.Provider value={value}>{children}</DeviceManagementContext.Provider>
  );
};

/**
 * Hook to access device management
 */
export const useDeviceManager = () => {
  const context = useContext(DeviceManagementContext);
  if (!context) {
    throw new Error('useDeviceManager must be used within DeviceManagementProvider');
  }
  return context;
};
