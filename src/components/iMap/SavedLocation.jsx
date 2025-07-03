'use client';

import { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import { apiList, callGet } from '@/axios/api';

const SavedLocation = ({ initialLat, initialLng, heightCSS = 'h-[600px]' }) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    callGet(apiList.imap).then((res) => {
      if (res?.data) {
        const ssid = res.data;

        if (mapInstanceRef.current) {
          // Update center
          mapInstanceRef.current.setCenter([initialLng, initialLat]);
          mapInstanceRef.current.setZoom(16.8);

          // Map controller
          // mapInstanceRef.current.addControl(
          //   new maplibregl.NavigationControl(),
          //   'top-right'
          // );

          // Remove existing marker
          const existingMarker = document.getElementById('marker');
          if (existingMarker) existingMarker.remove();

          // Add marker again
          const markerEl = document.createElement('div');
          markerEl.id = 'marker';
          markerEl.style.backgroundImage =
            'url(https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png)';
          markerEl.style.width = '26px';
          markerEl.style.height = '42px';
          markerEl.style.backgroundSize = 'contain';

          new maplibregl.Marker(markerEl)
            .setLngLat([initialLng, initialLat])
            .setPopup(new maplibregl.Popup().setText('Таны хадгалсан байршил'))
            .addTo(mapInstanceRef.current);
        } else {
          const map = new maplibregl.Map({
            container: mapContainerRef.current,
            style: {
              version: 8,
              sources: {
                'custom-raster': {
                  type: 'raster',
                  tiles: [
                    `https://cloudgis.mn/map/v1/tilemap/std/{z}/{x}/{y}?ssid=${ssid}`,
                  ],
                  tileSize: 256,
                },
              },
              layers: [
                {
                  id: 'custom-raster-layer',
                  type: 'raster',
                  source: 'custom-raster',
                },
              ],
            },
            center: [initialLng, initialLat],
            zoom: 16.8,
            attributionControl: false,
          });

          mapInstanceRef.current = map;

          // Disable interactions
          map.scrollZoom.disable();
          map.dragPan.disable();
          map.dragRotate.disable();
          map.doubleClickZoom.disable();

          // Add marker
          const markerEl = document.createElement('div');
          markerEl.id = 'marker';
          markerEl.style.backgroundImage =
            'url(https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png)';
          markerEl.style.width = '25px';
          markerEl.style.height = '41px';
          markerEl.style.backgroundSize = 'contain';

          new maplibregl.Marker(markerEl)
            .setLngLat([initialLng, initialLat])
            .setPopup(new maplibregl.Popup().setText('Таны хадгалсан байршил'))
            .addTo(map);
        }
      }
    });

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
      className={[
        'w-full grid place-content-center border rounded-lg',
        heightCSS,
      ].join(' ')}
    >
      <span className='load_spinner w-6' />
    </div>
  );
};

export default SavedLocation;
