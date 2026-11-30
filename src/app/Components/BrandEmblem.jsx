import { PROFILE } from '../../data/portfolio';

export default function BrandEmblem({ size = 42, className = '' }) {
  return (
    <img
      src={PROFILE.brandLogo}
      alt="Sellami S-Owl Emblem"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={className}
    />
  );
}
