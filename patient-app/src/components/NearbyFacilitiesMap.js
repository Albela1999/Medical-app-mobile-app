import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Building, Activity, FlaskConical, MapPin, Phone, Star, Navigation } from 'lucide-react';

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different facility types
const hospitalIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="14" fill="#3b82f6" stroke="white" stroke-width="2"/>
      <path d="M16 8 L16 24 M8 16 L24 16" stroke="white" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `),
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
});

const clinicIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="14" fill="#10b981" stroke="white" stroke-width="2"/>
      <rect x="11" y="11" width="10" height="10" fill="white" rx="1"/>
      <path d="M16 13 L16 19 M13 16 L19 16" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `),
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
});

const diagnosticIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="14" fill="#8b5cf6" stroke="white" stroke-width="2"/>
      <circle cx="16" cy="14" r="5" fill="none" stroke="white" stroke-width="2"/>
      <rect x="14" y="18" width="4" height="6" fill="white"/>
    </svg>
  `),
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
});

const userIcon = new L.Icon({
  iconUrl: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="14" fill="#ef4444" stroke="white" stroke-width="2"/>
      <path d="M16 10 L16 22 M16 22 L12 18 M16 22 L20 18" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `),
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32]
});

// Component to update map view when center changes
function ChangeMapView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  return null;
}

const NearbyFacilitiesMap = ({ onFacilitySelect }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [facilities, setFacilities] = useState([]);
  const [radius, setRadius] = useState(5000); // Default 5km in meters
  const [loading, setLoading] = useState(true);
  const [locationError, setLocationError] = useState('');
  const [selectedTypes, setSelectedTypes] = useState({
    HOSPITAL: true,
    CLINIC: true,
    DIAGNOSTIC_CENTER: true
  });

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      setLocationError('');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userPos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(userPos);
          setLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          let errorMsg = '';
          switch(error.code) {
            case error.PERMISSION_DENIED:
              errorMsg = 'Location permission denied. Please enable location access.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMsg = 'Location information unavailable.';
              break;
            case error.TIMEOUT:
              errorMsg = 'Location request timed out.';
              break;
            default:
              errorMsg = 'Unable to get your location.';
          }
          setLocationError(errorMsg);
          // Default to Delhi
          setUserLocation({ lat: 28.6139, lng: 77.2090 });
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
      setUserLocation({ lat: 28.6139, lng: 77.2090 });
      setLoading(false);
    }
  }, []);

  // Fetch nearby facilities when location or radius changes
  useEffect(() => {
    if (userLocation) {
      fetchNearbyFacilities();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userLocation, radius]);

  const fetchNearbyFacilities = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/v1/facilities/nearby?` +
        `latitude=${userLocation.lat}&longitude=${userLocation.lng}&radiusMeters=${radius}`
      );
      
      if (response.ok) {
        const data = await response.json();
        setFacilities(data.data || data || []);
      } else {
        console.error('Failed to fetch facilities');
        setFacilities([]);
      }
    } catch (error) {
      console.error('Error fetching facilities:', error);
      setFacilities([]);
    }
  };

  const getFacilityIcon = (type) => {
    switch (type) {
      case 'HOSPITAL': return hospitalIcon;
      case 'CLINIC': return clinicIcon;
      case 'DIAGNOSTIC_CENTER': return diagnosticIcon;
      default: return hospitalIcon;
    }
  };

  const getFacilityColor = (type) => {
    switch (type) {
      case 'HOSPITAL': return 'bg-blue-500';
      case 'CLINIC': return 'bg-green-500';
      case 'DIAGNOSTIC_CENTER': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const filteredFacilities = facilities.filter(f => selectedTypes[f.facilityType]);

  const radiusOptions = [
    { label: '2 km', value: 2000 },
    { label: '5 km', value: 5000 },
    { label: '10 km', value: 10000 },
    { label: '15 km', value: 15000 },
    { label: '20 km', value: 20000 }
  ];

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50 rounded-lg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white">
        <h3 className="text-lg font-bold flex items-center">
          <MapPin className="h-5 w-5 mr-2" />
          Nearby Healthcare Facilities
        </h3>
        <p className="text-sm text-blue-100 mt-1">
          {filteredFacilities.length} facilities found within {radius / 1000} km
        </p>
      </div>

      {/* Error Alert */}
      {locationError && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 m-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">{locationError}</p>
            </div>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="p-4 border-b space-y-3">
        {/* Radius Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Navigation className="h-4 w-4 inline mr-1" />
            Search Radius
          </label>
          <div className="flex gap-2 flex-wrap">
            {radiusOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setRadius(option.value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  radius === option.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Facility Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Type</label>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedTypes(prev => ({ ...prev, HOSPITAL: !prev.HOSPITAL }))}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1 transition-colors ${
                selectedTypes.HOSPITAL
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Building className="h-4 w-4" />
              Hospitals
            </button>
            <button
              onClick={() => setSelectedTypes(prev => ({ ...prev, CLINIC: !prev.CLINIC }))}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1 transition-colors ${
                selectedTypes.CLINIC
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Activity className="h-4 w-4" />
              Clinics
            </button>
            <button
              onClick={() => setSelectedTypes(prev => ({ ...prev, DIAGNOSTIC_CENTER: !prev.DIAGNOSTIC_CENTER }))}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1 transition-colors ${
                selectedTypes.DIAGNOSTIC_CENTER
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <FlaskConical className="h-4 w-4" />
              Diagnostics
            </button>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="flex-1" style={{ minHeight: '400px' }}>
        {userLocation && (
          <MapContainer
            center={[userLocation.lat, userLocation.lng]}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
          >
            <ChangeMapView center={[userLocation.lat, userLocation.lng]} zoom={13} />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {/* User Location Marker */}
            <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
              <Popup>
                <div className="text-center">
                  <strong>Your Location</strong>
                </div>
              </Popup>
            </Marker>

            {/* Radius Circle */}
            <Circle
              center={[userLocation.lat, userLocation.lng]}
              radius={radius}
              pathOptions={{ color: 'blue', fillColor: 'blue', fillOpacity: 0.1 }}
            />

            {/* Facility Markers */}
            {filteredFacilities.map((facility) => (
              facility.latitude && facility.longitude && (
                <Marker
                  key={facility.facilityId}
                  position={[parseFloat(facility.latitude), parseFloat(facility.longitude)]}
                  icon={getFacilityIcon(facility.facilityType)}
                  eventHandlers={{
                    click: () => {
                      if (onFacilitySelect) {
                        onFacilitySelect(facility);
                      }
                    }
                  }}
                >
                  <Popup>
                    <div className="p-2 min-w-[200px]">
                      <h4 className="font-bold text-gray-900 mb-2">{facility.facilityName}</h4>
                      <div className="space-y-1 text-sm">
                        <p className="flex items-center text-gray-600">
                          <span className={`inline-block w-2 h-2 rounded-full mr-2 ${getFacilityColor(facility.facilityType)}`}></span>
                          {facility.facilityType.replace('_', ' ')}
                        </p>
                        {facility.phone && (
                          <p className="flex items-center text-gray-600">
                            <Phone className="h-3 w-3 mr-2" />
                            {facility.phone}
                          </p>
                        )}
                        {facility.averageRating && (
                          <p className="flex items-center text-gray-600">
                            <Star className="h-3 w-3 mr-2 fill-yellow-400 text-yellow-400" />
                            {facility.averageRating} ({facility.totalReviews} reviews)
                          </p>
                        )}
                        <p className="text-gray-500 text-xs mt-1">
                          {facility.city}, {facility.state}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          if (onFacilitySelect) {
                            onFacilitySelect(facility);
                          }
                        }}
                        className="mt-3 w-full bg-blue-600 text-white px-3 py-1.5 rounded text-sm hover:bg-blue-700 transition-colors"
                      >
                        View Doctors
                      </button>
                    </div>
                  </Popup>
                </Marker>
              )
            ))}
          </MapContainer>
        )}
      </div>

      {/* Facilities List */}
      <div className="border-t p-4 max-h-48 overflow-y-auto bg-gray-50">
        <h4 className="font-semibold text-gray-900 mb-3 text-sm">Facilities in your area:</h4>
        <div className="space-y-2">
          {filteredFacilities.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">
              No facilities found within {radius / 1000} km radius
            </p>
          ) : (
            filteredFacilities.map((facility) => (
              <div
                key={facility.facilityId}
                onClick={() => {
                  if (onFacilitySelect) {
                    onFacilitySelect(facility);
                  }
                }}
                className="p-2 bg-white rounded border hover:border-blue-500 cursor-pointer transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-sm text-gray-900">{facility.facilityName}</p>
                    <p className="text-xs text-gray-500">{facility.city}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${getFacilityColor(facility.facilityType)} text-white`}>
                    {facility.facilityType.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NearbyFacilitiesMap;
