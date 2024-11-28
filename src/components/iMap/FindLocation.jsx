'use client';

import { useCallback, useEffect, useRef } from 'react';
import Leaflet from 'leaflet';
import { apiList, callGet } from '@/axios/api';
import { useAlert } from '@/context/AlertContext';

let LOCATION;

const FindLocation = () => {
  const { showAlert, hideAlert } = useAlert();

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

      showAlert({
        content:
          'Газрын зураг дээр таны одоогийн байршлыг харуулж байгаа бөгөөд ажлын газрын байршлаа зөв сонгож хадгална уу!',
        yesText: 'Хаах',
        onYes: () => hideAlert(),
        hiddenNoButton: true,
      });
    });

    map.on('locationerror', () => {
      const defaultLatLng = [47.91303, 106.927267];

      map.setView(defaultLatLng, 13);

      showAlert({
        title: 'Таны одоогийн байршлыг авч чадсангүй.',
        yesText: 'Ойлголоо',
        onYes: () => hideAlert(),
        borderColor: 'red',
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
      {/* {loading && (
        <div className='absolute w-full h-full flex justify-center items-center rounded-4.5 bg-gray-400/20 backdrop-blur-[1px]'>
          <span className='load_spinner w-6' />
        </div>
      )} */}
    </div>
  );
};

export function getLocation() {
  return LOCATION;
}

export default FindLocation;
