'use client';

import { useCallback, useEffect, useRef } from 'react';
import Leaflet from 'leaflet';
import { Modal } from '@/ui';
import { apiList, callGet } from '@/axios/api';

let LOCATION;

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

const FindLocation = () => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null); // Ref to store the map instance
  const positionRef = useRef(null); // Ref to store the marker instance

  const findLocation = useCallback(({ ssid }) => {
    if (mapRef.current) return; // Map is already initialized, do nothing

    const map = Leaflet.map(mapContainerRef.current, {
      layers: [
        Leaflet.tileLayer(
          `https://cloudgis.mn/map/v1/tilemap/std/{z}/{x}/{y}?ssid=${ssid}`
        ),
      ],
    }).locate({ setView: true });

    mapRef.current = map; // Store map instance in ref

    map.on('locationfound', (e) => {
      const { lat } = e.latlng;
      const { lng } = e.latlng;

      if (!positionRef.current) {
        positionRef.current = Leaflet.marker([lat, lng]).addTo(map);
      }

      LOCATION = e.latlng;

      Modal.warning({
        width: 520,
        content:
          'Газрын зураг дээр таны одоогийн байршлыг харуулж байгаа бөгөөд ажлын газрын байршлаа зөв сонгож хадгална уу!',
        yesText: 'Ойлголоо',
        hideNoButton: true,
        yesOnClick: Modal.hide,
      });
    });

    map.on('locationerror', () => {
      const defaultLatLng = [47.91303, 106.927267];

      map.setView(defaultLatLng, 13);

      Modal.warning({
        title: null,
        content: 'Таны одоогийн байршлыг авч чадсангүй.',
        yesText: 'Ойлголоо',
        widthFit: true,
        hideNoButton: true,
        yesOnClick: Modal.hide,
      });
    });

    map.on('click', (e) => {
      const { lat } = e.latlng;
      const { lng } = e.latlng;

      if (!positionRef.current) {
        positionRef.current = Leaflet.marker([lat, lng]).addTo(map);
      } else {
        positionRef.current.setLatLng([lat, lng]);
      }

      LOCATION = e.latlng;
    });
  }, []);

  useEffect(() => {
    callGet(apiList.imap).then((res) => {
      if (res?.data) {
        const ssid = res.data;

        findLocation({ ssid });
      }
    });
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
