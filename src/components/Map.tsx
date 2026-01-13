'use client';

import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';

export default function RestaurantMap() {
  const position = { lat: 51.1278, lng: 17.0601 }; // Jurija Gagarina 5, Wrocław coordinates
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="w-full h-[400px] bg-muted flex items-center justify-center rounded-lg">
        <p className="text-muted-foreground">Google Maps API Key is missing.</p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <div style={{ height: '400px', width: '100%' }} className="rounded-lg overflow-hidden shadow-md">
        <Map
          defaultCenter={position}
          defaultZoom={16}
          mapId="oazja_map"
          gestureHandling={'greedy'}
          disableDefaultUI={true}
        >
          <AdvancedMarker position={position} title={'Restauracja Oazja'} />
        </Map>
      </div>
    </APIProvider>
  );
}
