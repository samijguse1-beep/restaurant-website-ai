import React, { useCallback, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import { Clock, Compass, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${RESTAURANT_INFO.coordinates.lat},${RESTAURANT_INFO.coordinates.lng}`;

const AddisMapInner: React.FC = () => {
  const map = useMap();
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleRecenter = useCallback(() => {
    if (!map) return;
    map.panTo(RESTAURANT_INFO.coordinates);
    map.setZoom(15);
    setInfoOpen(true);
  }, [map]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#EFEAE3] p-6 text-center">
        <MapPin className="w-8 h-8 text-[#9B2C1B] mb-3" />
        <h3 className="font-display text-2xl font-semibold text-[#1C1714]">
          {RESTAURANT_INFO.name}
        </h3>
        <p className="mt-2 text-sm text-[#544941] max-w-sm">
          {RESTAURANT_INFO.streetAddress}
        </p>
        <a
          href={GOOGLE_MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#9B2C1B] hover:bg-[#7F2315] rounded-lg transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        defaultCenter={RESTAURANT_INFO.coordinates}
        defaultZoom={15}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={RESTAURANT_INFO.coordinates}
          onClick={() => setInfoOpen(true)}
          title={RESTAURANT_INFO.name}
        >
          <Pin
            background="#9B2C1B"
            borderColor="#5C180E"
            glyphColor="#FAF8F5"
            scale={1.2}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={270}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#1C1714]">
              <p className="font-semibold text-sm">{RESTAURANT_INFO.name}</p>
              <p className="text-xs text-[#544941] mt-1">
                {RESTAURANT_INFO.neighborhood}, {RESTAURANT_INFO.city}
              </p>
              <p className="text-xs text-[#6E6257] mt-1 tabular-nums">
                Open daily: {RESTAURANT_INFO.hoursDaily}
              </p>
              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-[#9B2C1B] hover:underline"
              >
                Get Directions
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      <button
        type="button"
        onClick={handleRecenter}
        aria-label="Recenter map on Addis Taste Restaurant"
        className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1C1714] bg-white/95 hover:bg-white border border-[#D8CEC3] rounded-lg shadow-sm transition-colors"
      >
        <Compass className="w-3.5 h-3.5 text-[#9B2C1B]" />
        Recenter Pin
      </button>
    </div>
  );
};

export const LocationMapSection: React.FC = () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  return (
    <section id="location" className="py-16 sm:py-24 bg-[#F3EFEA] border-b border-[#E7E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Location & Visiting Details */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#E7E0D8] rounded-xl p-6 sm:p-8">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#9B2C1B] mb-2">
                Visit Us in Addis Ababa
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1714]">
                In the Heart of Bole Medhanialem
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#544941]">
                Set along a quiet tree-lined side street off Cameroon Street, Addis Taste is
                an easy stop for lunch meetings, family dinners, and evening coffee rituals.
              </p>

              <div className="mt-8 divide-y divide-[#EFEAE3] border-y border-[#EFEAE3]">
                <div className="py-4 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#9B2C1B] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-[#1C1714]">Street Address</p>
                    <p className="mt-0.5 text-sm text-[#544941]">
                      {RESTAURANT_INFO.streetAddress}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#9B2C1B] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-[#1C1714]">Dining & Buna Hours</p>
                    <p className="mt-0.5 text-sm text-[#544941] tabular-nums">
                      Kitchen: Daily, {RESTAURANT_INFO.hoursDaily}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6E6257] tabular-nums">
                      Coffee Ceremony: {RESTAURANT_INFO.coffeeCeremonyHours}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Navigation className="w-5 h-5 text-[#9B2C1B] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-[#1C1714]">
                      Arrival & Valet Courtyard
                    </p>
                    <p className="mt-0.5 text-sm text-[#544941]">
                      Complimentary gated courtyard parking available for dining guests, plus
                      step-free garden access.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1C1714] hover:bg-[#342B25] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Get Directions on Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Interactive Google Map Container (explicit height to avoid 0x0 collapse) */}
          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#E7E0D8] bg-[#EFEAE3] h-[380px] sm:h-[440px] lg:h-auto lg:min-h-[480px]">
            {apiKey ? (
              <APIProvider
                apiKey={apiKey}
                libraries={['marker']}
                language="en"
                region="ET"
              >
                <AddisMapInner />
              </APIProvider>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                <MapPin className="w-8 h-8 text-[#9B2C1B] mb-3" />
                <h3 className="font-display text-2xl font-semibold text-[#1C1714]">
                  {RESTAURANT_INFO.name}
                </h3>
                <p className="mt-2 text-sm text-[#544941] max-w-sm">
                  {RESTAURANT_INFO.streetAddress}
                </p>
                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#9B2C1B] hover:bg-[#7F2315] rounded-lg transition-colors"
                >
                  View Location on Google Maps
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
