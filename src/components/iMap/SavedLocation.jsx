'use client';

import { useEffect, useRef } from 'react';
import Leaflet from 'leaflet';
import { apiList, callGet } from '@/axios/api';

// Fix marker icons
delete Leaflet.Icon.Default.prototype._getIconUrl;
Leaflet.Icon.Default.mergeOptions({
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const SavedLocation = ({ initialLat, initialLng }) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null); // Reference to the Leaflet map instance

  useEffect(() => {
    callGet(apiList.imap).then((res) => {
      if (res?.data) {
        const ssid = res.data;

        // If the map instance already exists, update its view
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([initialLat, initialLng], 18);

          // Update marker
          const existingMarker = mapInstanceRef.current._layers?.markerLayer;

          if (existingMarker) {
            existingMarker.setLatLng([initialLat, initialLng]);
          } else {
            // Add marker if it doesn't exist
            const marker = Leaflet.marker([initialLat, initialLng]).addTo(
              mapInstanceRef.current
            );
            marker.bindPopup('Таны хадгалсан байршил').openPopup();
          }
        } else {
          // Create the map instance
          const map = Leaflet.map(mapContainerRef.current, {
            layers: [
              Leaflet.tileLayer(
                `https://cloudgis.mn/map/v1/tilemap/std/{z}/{x}/{y}?ssid=${ssid}`
              ),
            ],
          }).setView([initialLat, initialLng], 18);

          // Save the map instance to the ref
          mapInstanceRef.current = map;

          // Disable map interactions
          map.dragging.disable();
          map.touchZoom.disable();
          map.doubleClickZoom.disable();
          map.scrollWheelZoom.disable();
          map.boxZoom.disable();
          map.keyboard.disable();

          // Add marker
          const marker = Leaflet.marker([initialLat, initialLng]).addTo(map);
          marker.bindPopup('Таны хадгалсан байршил').openPopup();
        }
      }
    });

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [initialLat, initialLng]);

  return (
    <div
      ref={mapContainerRef}
      className='w-full h-[600px] grid place-content-center border rounded-lg'
    >
      <span className='load_spinner w-6' />
    </div>
  );
};

export default SavedLocation;
