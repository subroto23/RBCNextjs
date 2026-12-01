import SmartImage from "./SmartImage";

/**
 * Shows the whole image without cropping: the picture is contained in its box
 * and a blurred, zoomed copy fills the empty space behind it.
 * The parent must be `relative` with a fixed size or aspect ratio.
 */
const FitImage = ({ src, alt = "", sizes, priority, className = "" }) => (
  <>
    <SmartImage src={src} alt="" aria-hidden fill sizes="64px" quality={30} priority={priority} className="scale-110 object-cover opacity-70 blur-xl" fallbackLabel="" />
    <SmartImage src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-contain ${className}`} />
  </>
);

export default FitImage;
