import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to handle map clicks and place markers
function LocationMarker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });

  return position === null ? null : (
    <Marker position={position}>
      <Popup>
        <div className="text-sm">
          <strong>Selected Location</strong><br />
          Lat: {position.lat.toFixed(6)}<br />
          Lng: {position.lng.toFixed(6)}
        </div>
      </Popup>
    </Marker>
  );
}

const LocationMapPicker = ({ onLocationSelect, initialPosition }) => {
  const [currentPosition, setCurrentPosition] = useState(null);
  const [selectedPosition, setSelectedPosition] = useState(initialPosition || null);
  const [loading, setLoading] = useState(true);
  const [geocode, setGeocode] = useState('');
  const [locationError, setLocationError] = useState('');

  // Get user's current location on component mount
  useEffect(() => {
    if (navigator.geolocation) {
      setLocationError('');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setCurrentPosition(pos);
          if (!initialPosition) {
            setSelectedPosition(pos);
            const geocodeStr = `${pos.lat.toFixed(6)},${pos.lng.toFixed(6)}`;
            setGeocode(geocodeStr);
            if (onLocationSelect) {
              onLocationSelect({
                latitude: pos.lat,
                longitude: pos.lng,
                geocode: geocodeStr
              });
            }
          }
          setLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          let errorMsg = '';
          switch(error.code) {
            case error.PERMISSION_DENIED:
              errorMsg = 'Location permission denied. Please enable location access in your browser.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMsg = 'Location information unavailable. Using default location (Delhi).';
              break;
            case error.TIMEOUT:
              errorMsg = 'Location request timed out. Using default location (Delhi).';
              break;
            default:
              errorMsg = 'Unknown error getting location. Using default location (Delhi).';
          }
          setLocationError(errorMsg);
          
          // Default to India (New Delhi) if geolocation fails
          const defaultPos = { lat: 28.6139, lng: 77.2090 };
          setCurrentPosition(defaultPos);
          if (!initialPosition) {
            setSelectedPosition(defaultPos);
            const geocodeStr = `${defaultPos.lat.toFixed(6)},${defaultPos.lng.toFixed(6)}`;
            setGeocode(geocodeStr);
            if (onLocationSelect) {
              onLocationSelect({
                latitude: defaultPos.lat,
                longitude: defaultPos.lng,
                geocode: geocodeStr
              });
            }
          }
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      setLocationError('Geolocation is not supported by your browser. Using default location (Delhi).');
      const defaultPos = { lat: 28.6139, lng: 77.2090 };
      setCurrentPosition(defaultPos);
      if (!initialPosition) {
        setSelectedPosition(defaultPos);
        const geocodeStr = `${defaultPos.lat.toFixed(6)},${defaultPos.lng.toFixed(6)}`;
        setGeocode(geocodeStr);
        if (onLocationSelect) {
          onLocationSelect({
            latitude: defaultPos.lat,
            longitude: defaultPos.lng,
            geocode: geocodeStr
          });
        }
      }
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPosition]);

  // Update geocode when position changes
  const updateGeocode = (position) => {
    if (position) {
      const geocodeStr = `${position.lat.toFixed(6)},${position.lng.toFixed(6)}`;
      setGeocode(geocodeStr);
      if (onLocationSelect) {
        onLocationSelect({
          latitude: position.lat,
          longitude: position.lng,
          geocode: geocodeStr
        });
      }
    }
  };

  // Handle position change from map click
  const handlePositionChange = (newPosition) => {
    setSelectedPosition(newPosition);
    updateGeocode(newPosition);
  };

  // Use current location button handler
  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      setLocationError('');
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setCurrentPosition(pos);
          setSelectedPosition(pos);
          updateGeocode(pos);
          setLoading(false);
          setLocationError('');
        },
        (error) => {
          console.error('Error getting location:', error);
          let errorMsg = '';
          switch(error.code) {
            case error.PERMISSION_DENIED:
              errorMsg = 'Location permission denied. Please enable location access in your browser settings.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMsg = 'Location information unavailable. Please check your device settings.';
              break;
            case error.TIMEOUT:
              errorMsg = 'Location request timed out. Please try again.';
              break;
            default:
              errorMsg = 'Unable to get your location. Please try again.';
          }
          setLocationError(errorMsg);
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      setLocationError('Geolocation is not supported by your browser.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8 bg-gray-50 rounded-lg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Location Error Alert */}
      {locationError && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">{locationError}</p>
              <p className="text-xs text-yellow-600 mt-1">You can manually select your location by clicking on the map or use the "Use Current Location" button to try again.</p>
            </div>
          </div>
        </div>
      )}

      {/* Map Container */}
      <div className="relative rounded-lg overflow-hidden border-2 border-gray-300 shadow-lg">
        <MapContainer
          center={currentPosition || { lat: 28.6139, lng: 77.2090 }}
          zoom={13}
          style={{ height: '400px', width: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker 
            position={selectedPosition} 
            setPosition={handlePositionChange} 
          />
        </MapContainer>
      </div>

      {/* Location Info Display */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Selected Coordinates
          </h4>
          {selectedPosition ? (
            <div className="text-sm space-y-1">
              <p><span className="font-medium">Latitude:</span> {selectedPosition.lat.toFixed(6)}</p>
              <p><span className="font-medium">Longitude:</span> {selectedPosition.lng.toFixed(6)}</p>
            </div>
          ) : (
            <p className="text-sm text-gray-600">Click on the map to select a location</p>
          )}
        </div>

        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h4 className="font-semibold text-green-900 mb-2 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Geocode
          </h4>
          {geocode ? (
            <div className="text-sm">
              <p className="font-mono bg-white px-2 py-1 rounded border border-green-300">
                {geocode}
              </p>
              <p className="text-xs text-gray-600 mt-1">This will be stored in the database</p>
            </div>
          ) : (
            <p className="text-sm text-gray-600">No location selected</p>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleUseCurrentLocation}
          className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Use Current Location
        </button>
      </div>

      {/* Instructions */}
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-yellow-700">
              <strong>Instructions:</strong> Click anywhere on the map to pinpoint your facility's exact location. 
              You can also use the "Use Current Location" button to automatically set your current position.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationMapPicker;
