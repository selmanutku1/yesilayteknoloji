import React from 'react';
import aboutVisionSilhouette from '../assets/images/bg_about_vision_silhouette_1796104315476.jpg';
import collaborationsSilhouette from '../assets/images/bg_collaborations_silhouette_1796104094164.jpg';
import servicesSilhouette from '../assets/images/bg_services_silhouette_1796104092245.jpg';
import sepetcilerBuilding from '../assets/images/hero_sepetciler_clean_1796103673693.jpg';

export type HeaderSilhouetteVariant =
  | 'building'
  | 'heritage'
  | 'collaborations'
  | 'services';

interface PageHeaderSilhouetteProps {
  variant: HeaderSilhouetteVariant;
  subtle?: boolean;
}

const VARIANT_CONFIG: Record<
  HeaderSilhouetteVariant,
  {
    src: string;
    imgClass: string;
    subtleImgClass: string;
    scrim: string;
    maskImage?: string;
  }
> = {
  building: {
    src: sepetcilerBuilding,
    imgClass:
      'object-cover object-right opacity-[0.34] mix-blend-luminosity scale-[1.03]',
    subtleImgClass:
      'object-cover object-right opacity-[0.24] mix-blend-luminosity scale-[1.03]',
    scrim:
      'linear-gradient(90deg, #04241C 0%, rgba(4, 36, 28, 0.94) 36%, rgba(4, 36, 28, 0.52) 68%, rgba(4, 36, 28, 0.34) 100%)',
  },
  heritage: {
    src: aboutVisionSilhouette,
    imgClass: 'object-cover object-right opacity-[0.68]',
    subtleImgClass: 'object-cover object-right opacity-[0.38]',
    scrim:
      'linear-gradient(90deg, #04241C 0%, #04241C 46%, rgba(4, 36, 28, 0.42) 64%, rgba(4, 36, 28, 0.14) 100%)',
    maskImage:
      'linear-gradient(90deg, transparent 0%, transparent 46%, rgba(0, 0, 0, 0.85) 58%, black 72%)',
  },
  collaborations: {
    src: collaborationsSilhouette,
    imgClass: 'object-cover object-right opacity-[0.68]',
    subtleImgClass: 'object-cover object-right opacity-[0.38]',
    scrim:
      'linear-gradient(90deg, #04241C 0%, rgba(4, 36, 28, 0.92) 38%, rgba(4, 36, 28, 0.28) 70%, rgba(4, 36, 28, 0.14) 100%)',
  },
  services: {
    src: servicesSilhouette,
    imgClass: 'object-cover object-right opacity-[0.64]',
    subtleImgClass: 'object-cover object-right opacity-[0.30]',
    scrim:
      'linear-gradient(90deg, #04241C 0%, rgba(4, 36, 28, 0.90) 38%, rgba(4, 36, 28, 0.32) 72%, rgba(4, 36, 28, 0.18) 100%)',
  },
};

export const PageHeaderSilhouette: React.FC<PageHeaderSilhouetteProps> = ({
  variant,
  subtle = false,
}) => {
  const cfg = VARIANT_CONFIG[variant];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <img
        src={cfg.src}
        alt=""
        referrerPolicy="no-referrer"
        style={
          cfg.maskImage
            ? {
                maskImage: cfg.maskImage,
                WebkitMaskImage: cfg.maskImage,
              }
            : undefined
        }
        className={`h-full w-full ${subtle ? cfg.subtleImgClass : cfg.imgClass}`}
      />

      {/* Emerald atmospheric tint for monochrome building silhouette */}
      {variant === 'building' && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 78% 44%, rgba(34, 229, 117, 0.20) 0%, rgba(4, 36, 28, 0.10) 58%, rgba(4, 36, 28, 0) 100%)',
          }}
        />
      )}

      {/* Smooth directional scrim guaranteeing crisp white headline contrast */}
      <div
        className="absolute inset-0"
        style={{ background: cfg.scrim }}
      />

      {/* Subtle top & bottom edge feathering into #04241C */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(4, 36, 28, 0.55) 0%, rgba(4, 36, 28, 0) 24%, rgba(4, 36, 28, 0) 76%, rgba(4, 36, 28, 0.72) 100%)',
        }}
      />
    </div>
  );
};
