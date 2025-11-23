/**
 * Brand Logo Component
 * Displays application branding
 */

const BrandLogo = ({ size = 'h-10' }) => {
  return <img src="/logo.png" alt="Drivelah" className={size} loading="lazy" />;
};

export default BrandLogo;
