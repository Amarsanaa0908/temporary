'use client';

import { useCallback, useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import { Modal } from '@/ui';
import { apiList, callGet } from '@/axios/api';

let LOCATION;

const FindLocation = () => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  const findLocation = useCallback(({ ssid }) => {
    if (mapRef.current) return; // Аль хэдийн үүссэн бол зогсооно

    const defaultCenter = [106.927267, 47.91303];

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
            maxzoom: 19,
            minzoom: 0,
          },
        },
        layers: [
          {
            id: 'raster-layer',
            type: 'raster',
            source: 'custom-raster',
          },
        ],
      },
      center: defaultCenter,
      zoom: 16.8,
      maxZoom: 19,
      attributionControl: false,
    });

    mapRef.current = map;

    // Map controller
    // mapRef.current.addControl(new maplibregl.NavigationControl(), 'top-right');

    // Try geolocation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;

          map.setCenter([lng, lat]);
          map.setZoom(16.8);

          if (!markerRef.current) {
            markerRef.current = new maplibregl.Marker()
              .setLngLat([lng, lat])
              .addTo(map);
          }

          LOCATION = { lat, lng };

          Modal.warning({
            width: 520,
            content:
              'Газрын зураг дээр таны одоогийн байршлыг харуулж байгаа бөгөөд ажлын газрын байршлаа зөв сонгож хадгална уу!',
            yesText: 'Ойлголоо',
            hideNoButton: true,
            yesOnClick: Modal.hide,
          });
        },
        () => {
          map.setCenter(defaultCenter);
          map.setZoom(16.8);

          Modal.warning({
            title: null,
            content: 'Таны одоогийн байршлыг авч чадсангүй.',
            yesText: 'Ойлголоо',
            widthFit: true,
            hideNoButton: true,
            yesOnClick: Modal.hide,
          });
        }
      );
    }

    map.on('click', (e) => {
      const { lng, lat } = e.lngLat;

      if (!markerRef.current) {
        markerRef.current = new maplibregl.Marker()
          .setLngLat([lng, lat])
          .addTo(map);
      } else {
        markerRef.current.setLngLat([lng, lat]);
      }

      LOCATION = { lat, lng };
    });
  }, []);

  useEffect(() => {
    callGet(apiList.imap).then((res) => {
      if (res?.data) {
        findLocation({ ssid: res.data });
      }
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markerRef.current = null;
      }
    };
  }, [findLocation]);

  return (
    <div
      ref={mapContainerRef}
      className='w-[80vw] lg:w-[800px] h-[68vh] grid place-content-center border rounded-lg'
    >
      <span className='load_spinner w-6' />
    </div>
  );
};

export function getLocation() {
  return LOCATION;
}

export default FindLocation;
