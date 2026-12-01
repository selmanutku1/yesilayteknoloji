import React, { useCallback, useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, Compass, Layers, Loader2, MapPin } from 'lucide-react';

interface HeadquartersMapProps {
  officeName: string;
  officeAddress: string;
  officeDistrict: string;
  officePhone: string;
  officeHours: string;
}

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedPlace {
  id?: string;
  displayName: string;
  formattedAddress: string;
  location: LatLngLiteral;
  googleMapsURI?: string;
}

// Broad Istanbul viewport used only while Places API (New) resolves the exact headquarters pin
const ISTANBUL_VIEWPORT_CENTER: LatLngLiteral = {
  lat: 41.0082,
  lng: 28.9784,
};

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

function isQuotaError(err: unknown): boolean {
  const text =
    err instanceof Error
      ? `${err.name} ${err.message}`
      : typeof err === 'object' && err !== null
        ? JSON.stringify(err)
        : String(err);
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('OverQuotaMapError') ||
    text.includes('QuotaExceededError') ||
    text.includes('429')
  );
}

interface HeadquartersMapInnerProps extends HeadquartersMapProps {
  mapTypeId: 'roadmap' | 'hybrid';
  onToggleMapType: () => void;
  fallbackMapsUrl: string;
}

const HeadquartersMapInner: React.FC<HeadquartersMapInnerProps> = ({
  officeName,
  officeAddress,
  officeDistrict,
  officePhone,
  officeHours,
  mapTypeId,
  onToggleMapType,
  fallbackMapsUrl,
}) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [resolving, setResolving] = useState(true);
  const [lookupError, setLookupError] = useState(false);

  // Resolve verified headquarters location via Places API (New) Place.searchByText
  // Ref: https://developers.google.com/maps/documentation/javascript/place-search?utm_campaign=gmp_mcp_codeassist_v1_aistudio
  useEffect(() => {
    if (!placesLib) return;

    let cancelled = false;

    const resolveHeadquarters = async () => {
      setResolving(true);
      setLookupError(false);
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: 'Türkiye Yeşilay Cemiyeti Genel Merkezi Sepetçiler Kasrı İstanbul',
          fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          language: 'tr',
          region: 'TR',
          maxResultCount: 1,
        });

        if (cancelled) return;

        const match = places?.[0];
        if (match?.location) {
          const lat =
            typeof match.location.lat === 'function'
              ? match.location.lat()
              : Number(match.location.lat);
          const lng =
            typeof match.location.lng === 'function'
              ? match.location.lng()
              : Number(match.location.lng);

          if (Number.isFinite(lat) && Number.isFinite(lng)) {
            setResolvedPlace({
              id: match.id ?? undefined,
              displayName: match.displayName || officeName,
              formattedAddress:
                match.formattedAddress || `${officeAddress} ${officeDistrict}`,
              location: { lat, lng },
              googleMapsURI: match.googleMapsURI ?? undefined,
            });
            setInfoOpen(true);
            return;
          }
        }
        setLookupError(true);
      } catch (err) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError(true);
      } finally {
        if (!cancelled) {
          setResolving(false);
        }
      }
    };

    void resolveHeadquarters();

    return () => {
      cancelled = true;
    };
  }, [placesLib, officeName, officeAddress, officeDistrict]);

  // Smoothly focus map camera once Places API (New) returns verified coordinates
  useEffect(() => {
    if (!map || !resolvedPlace?.location) return;
    map.panTo(resolvedPlace.location);
    map.setZoom(16);
  }, [map, resolvedPlace]);

  const handleRecenter = useCallback(() => {
    if (!map || !resolvedPlace?.location) return;
    map.panTo(resolvedPlace.location);
    map.setZoom(16);
    setInfoOpen(true);
  }, [map, resolvedPlace]);

  const directionsUrl = resolvedPlace?.googleMapsURI ?? fallbackMapsUrl;

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-[340px] w-full flex-col items-center justify-center rounded-2xl border border-emerald-950/10 bg-[#FAFDFB] p-6 text-center sm:h-[420px]">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E7F6ED] text-[#0E7A43]">
          <MapPin className="h-6 w-6" />
        </span>
        <p className="mt-4 font-display text-[17px] font-bold text-[#0D211B]">
          Harita şu anda yüklenemiyor
        </p>
        <p className="mt-1.5 max-w-sm text-[13.5px] leading-relaxed text-[#4C625A]">
          Genel merkez konumunu doğrudan Google Haritalar üzerinde görüntüleyebilirsiniz.
        </p>
        <a
          href={fallbackMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#04241C] px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#0B4B36]"
        >
          <span>Google Haritalar’da Aç</span>
          <ArrowUpRight className="h-4 w-4 text-[#22E575]" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-emerald-950/12 bg-[#ECF5EF] shadow-[0_14px_38px_rgba(4,36,28,0.08)] sm:h-[420px] lg:h-full lg:min-h-[430px]">
      <GoogleMap
        className="h-full w-full"
        defaultCenter={ISTANBUL_VIEWPORT_CENTER}
        defaultZoom={12}
        mapId="DEMO_MAP_ID"
        mapTypeId={mapTypeId}
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      >
        {resolvedPlace?.location && (
          <>
            <AdvancedMarker
              ref={markerRef}
              position={resolvedPlace.location}
              title={resolvedPlace.displayName}
              onClick={() => setInfoOpen((prev) => !prev)}
            >
              <Pin
                background="#0E7A43"
                borderColor="#04241C"
                glyphColor="#22E575"
                scale={1.15}
              />
            </AdvancedMarker>

            {infoOpen && marker && (
              <InfoWindow
                anchor={marker}
                maxWidth={270}
                onCloseClick={() => setInfoOpen(false)}
              >
                <div className="p-1 text-left font-sans text-[#0D211B]">
                  <p className="text-[10.5px] font-bold tracking-[0.1em] text-[#0E7A43]">
                    GENEL MERKEZ
                  </p>
                  <p className="mt-0.5 font-display text-[14px] font-extrabold leading-snug text-[#0D211B]">
                    {resolvedPlace.displayName}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-[#425951]">
                    {resolvedPlace.formattedAddress}
                  </p>
                  <p className="mt-1.5 text-[11.5px] font-medium text-[#5B7068]">
                    {officeHours} · Tel: {officePhone}
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-bold text-[#0E7A43] hover:text-[#04241C]"
                  >
                    <span>Yol Tarifi Al</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </InfoWindow>
            )}
          </>
        )}
      </GoogleMap>

      {/* Compact Top-Left Map Controls */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onToggleMapType}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-950/12 bg-white/95 px-3 py-1.5 text-[12px] font-bold text-[#04241C] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#04241C] hover:text-white cursor-pointer"
        >
          <Layers className="h-3.5 w-3.5 text-[#0E7A43]" />
          <span>{mapTypeId === 'roadmap' ? 'Uydu' : 'Harita'}</span>
        </button>

        {resolvedPlace?.location && (
          <button
            type="button"
            onClick={handleRecenter}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-950/12 bg-white/95 px-3 py-1.5 text-[12px] font-bold text-[#04241C] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#04241C] hover:text-white cursor-pointer"
          >
            <Compass className="h-3.5 w-3.5 text-[#0E7A43]" />
            <span>Merkeze Odakla</span>
          </button>
        )}
      </div>

      {/* Subtle Loading Indicator While Places API Resolves Headquarters */}
      {resolving && (
        <div className="pointer-events-none absolute right-3 bottom-3 z-10 inline-flex items-center gap-2 rounded-full border border-emerald-950/10 bg-white/95 px-3.5 py-1.5 text-[12px] font-semibold text-[#04241C] shadow-sm backdrop-blur-sm">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0E7A43]" />
          <span>Konum doğrulanıyor...</span>
        </div>
      )}

      {/* Non-blocking Fallback Pill if Place Lookup Returns Empty */}
      {!resolving && lookupError && (
        <div className="absolute right-3 bottom-3 left-3 z-10 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-950/10 bg-white/95 px-3.5 py-2.5 text-[12px] text-[#30473F] shadow-sm backdrop-blur-sm">
          <span>Konum pini alınamadı. Haritayı doğrudan açabilirsiniz.</span>
          <a
            href={fallbackMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-[#0E7A43] hover:text-[#04241C]"
          >
            <span>Haritada Aç</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </div>
  );
};

export const HeadquartersMap: React.FC<HeadquartersMapProps> = (props) => {
  const [mapTypeId, setMapTypeId] = useState<'roadmap' | 'hybrid'>('roadmap');

  const fallbackMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${props.officeAddress} ${props.officeDistrict}`
  )}`;

  const handleToggleMapType = useCallback(() => {
    setMapTypeId((prev) => (prev === 'roadmap' ? 'hybrid' : 'roadmap'));
  }, []);

  if (!MAPS_API_KEY) {
    return (
      <div className="flex h-[340px] w-full flex-col items-center justify-center rounded-2xl border border-emerald-950/10 bg-[#FAFDFB] p-6 text-center sm:h-[420px]">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E7F6ED] text-[#0E7A43]">
          <MapPin className="h-6 w-6" />
        </span>
        <p className="mt-4 font-display text-[17px] font-bold text-[#0D211B]">
          Harita yapılandırması bekleniyor
        </p>
        <p className="mt-1.5 max-w-sm text-[13.5px] leading-relaxed text-[#4C625A]">
          Genel merkez konumunu haritada görmek için aşağıdaki bağlantıyı kullanabilirsiniz.
        </p>
        <a
          href={fallbackMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#04241C] px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#0B4B36]"
        >
          <span>Google Haritalar’da Aç</span>
          <ArrowUpRight className="h-4 w-4 text-[#22E575]" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['places', 'marker']}
      language="tr"
      region="TR"
    >
      <HeadquartersMapInner
        {...props}
        mapTypeId={mapTypeId}
        onToggleMapType={handleToggleMapType}
        fallbackMapsUrl={fallbackMapsUrl}
      />
    </APIProvider>
  );
};
