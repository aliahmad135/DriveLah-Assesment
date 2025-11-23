/**
 * Image Uploader Component
 * Handles device image upload with preview and validation
 */
import { useRef } from 'react';
import { validateImageFile } from '../../../core/utils/validators';

/**
 * ImageUploader Component
 */
const ImageUploader = ({ deviceId, currentPhoto, photoName, onUpload, onRemove }) => {
  const fileInputRef = useRef(null);

  // Handle file selection
  const handleFileSelect = event => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    // Validate file
    const { isValid, error } = validateImageFile(selectedFile);
    if (!isValid) {
      alert(error || 'Invalid file selected');
      return;
    }

    // Pass file to parent
    onUpload(deviceId, selectedFile);

    // Clear input
    event.target.value = '';
  };

  // Trigger file input click
  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  // Handle image removal
  const handleRemoval = () => {
    onRemove(deviceId);
  };

  // Handle image preview (open in new tab)
  const handlePreview = () => {
    if (currentPhoto) {
      window.open(currentPhoto, '_blank');
    }
  };

  return (
    <div>
      <label className="block text-[16px] lg:text-sm 3xl:text-base font-medium 3xl:font-light text-gray-600 mb-2 font-museo">
        Upload an image of the device
      </label>

      {currentPhoto ? (
        // Image Preview with Remove and Preview Options
        <div className="relative group">
          <img
            src={currentPhoto}
            alt="Device preview"
            className="w-full h-32 object-cover rounded-lg border border-gray-300"
            loading="lazy"
          />

          {/* Hover Overlay with Buttons */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all rounded-lg flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={handlePreview}
              className="opacity-0 group-hover:opacity-100 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-all"
              aria-label="Preview image"
            >
              Preview
            </button>
            <button
              type="button"
              onClick={handleRemoval}
              className="opacity-0 group-hover:opacity-100 bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-all"
              aria-label="Remove image"
            >
              Remove
            </button>
          </div>

          {/* Filename Display */}
          {photoName && (
            <p className="mt-2 text-xs text-gray-500 truncate" title={photoName}>
              {photoName}
            </p>
          )}
        </div>
      ) : (
        // Upload Button
        <button
          type="button"
          onClick={triggerFileSelect}
          className="w-full lg:w-3/4 h-40 border-2 border-gray-300 rounded-lg hover:border-primary transition-all flex flex-col items-center justify-center gap-2 group bg-white"
          aria-label="Upload device image"
        >
          <span className="text-sm 3xl:text-base underline font-medium text-primary group-hover:text-primary-dark transition-colors">
            Click to upload
          </span>
        </button>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        aria-label="Device image file input"
      />
    </div>
  );
};

export default ImageUploader;
