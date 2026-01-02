# Location Map Picker Implementation Guide

## Overview
This implementation adds interactive map functionality with geocoding to the Hospital Management Facility Registration form. It allows facilities to pinpoint their exact location on a map and stores the coordinates (latitude, longitude, and geocode) in the database.

## Features Implemented

### 1. **Interactive Map Component** (`LocationMapPicker.js`)
- **Real-time Location Detection**: Automatically detects user's current location
- **Click-to-Pin**: Users can click anywhere on the map to set facility location
- **Visual Markers**: Shows selected location with a marker and popup
- **Geocode Generation**: Automatically generates geocode in format: `latitude,longitude`
- **Coordinates Display**: Shows latitude and longitude in a user-friendly format
- **Use Current Location Button**: Quick action to set current GPS location

### 2. **Database Schema Updates**
Added three new columns to `healthcare_providers.facilities` table:
- `latitude` (DECIMAL 10,8): Stores latitude coordinate (-90 to 90)
- `longitude` (DECIMAL 11,8): Stores longitude coordinate (-180 to 180)
- `geocode` (VARCHAR 50): Stores formatted geocode string

**Indexes created for performance**:
- `idx_facilities_location`: Composite index on (latitude, longitude)
- `idx_facilities_geocode`: Index on geocode column

### 3. **Form Integration**
- Integrated into `FacilityRegistration.js` in the Address section
- Form validation ensures location is selected before submission
- Location data automatically included in registration payload

## Technology Stack

### Frontend Dependencies
```json
{
  "leaflet": "^1.9.4",
  "react-leaflet": "^4.2.1"
}
```

### Map Provider
- **OpenStreetMap**: Free, open-source map tiles
- No API key required
- Global coverage

## Implementation Details

### Component Structure
```
management-app/
├── src/
│   ├── components/
│   │   └── LocationMapPicker.js    # Reusable map picker component
│   └── pages/
│       └── FacilityRegistration.js  # Integrated form
└── public/
    └── index.html                   # Leaflet CSS CDN link
```

### Data Flow
1. User opens Facility Registration form
2. Map component loads with current location (if permission granted)
3. User can:
   - Click on map to select exact location
   - Use "Current Location" button for GPS coordinates
   - Fill in address details manually
4. Component automatically updates form state with:
   - `latitude`: Decimal coordinate
   - `longitude`: Decimal coordinate
   - `geocode`: Formatted string (lat,lng)
5. On form submission, all location data is sent to backend
6. Backend stores in PostgreSQL database

### Form Data Structure
```javascript
{
  facilityName: "City Hospital",
  addressLine1: "123 Main Street",
  city: "Mumbai",
  state: "Maharashtra",
  pincode: "400001",
  latitude: 19.076090,      // NEW
  longitude: 72.877426,     // NEW
  geocode: "19.076090,72.877426"  // NEW
  // ... other fields
}
```

### Database Storage
```sql
INSERT INTO healthcare_providers.facilities (
  facility_name,
  address_line1,
  city,
  state,
  pincode,
  latitude,
  longitude,
  geocode,
  -- other fields...
) VALUES (
  'City Hospital',
  '123 Main Street',
  'Mumbai',
  'Maharashtra',
  '400001',
  19.076090,
  72.877426,
  '19.076090,72.877426'
  -- other values...
);
```

## Usage Instructions

### For End Users

1. **Navigate to Facility Registration**:
   - Go to Hospital Management App
   - Click "Register Here"
   - Select facility type (Hospital/Clinic/Diagnostic Center)

2. **Fill Address Details**:
   - Enter address line 1, city, state, pincode
   - Scroll to "Pinpoint Facility Location on Map" section

3. **Set Location on Map**:
   - **Option A**: Click "Use Current Location" button for automatic GPS positioning
   - **Option B**: Click directly on the map to pinpoint exact location
   - The map will show a marker at selected position

4. **Verify Coordinates**:
   - Check the "Selected Coordinates" box showing latitude/longitude
   - Verify the "Geocode" box showing the combined coordinate string

5. **Complete Registration**:
   - Fill remaining form fields
   - Accept consent checkboxes
   - Click "Submit Registration"

### For Developers

#### Reusing the LocationMapPicker Component

```javascript
import LocationMapPicker from '../components/LocationMapPicker';

function MyForm() {
  const [locationData, setLocationData] = useState({
    latitude: null,
    longitude: null,
    geocode: ''
  });

  const handleLocationSelect = (data) => {
    setLocationData({
      latitude: data.latitude,
      longitude: data.longitude,
      geocode: data.geocode
    });
  };

  return (
    <LocationMapPicker 
      onLocationSelect={handleLocationSelect}
      initialPosition={null} // or { lat: 28.6139, lng: 77.2090 }
    />
  );
}
```

#### Component Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `onLocationSelect` | Function | Yes | Callback when location is selected |
| `initialPosition` | Object | No | Initial map center: `{ lat, lng }` |

#### Callback Data Structure
```javascript
{
  latitude: 19.076090,     // Number
  longitude: 72.877426,    // Number
  geocode: "19.076090,72.877426"  // String
}
```

## Migration Script

To add geocode support to an existing database, run:

```bash
psql -U postgres -d medical_management_system -f database/add_geocode_to_facilities.sql
```

Or using full path:
```bash
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d medical_management_system -f "path\to\add_geocode_to_facilities.sql"
```

## API Integration

The backend API endpoint should accept the location data:

```javascript
// Example API Request
POST http://localhost:8081/api/v1/auth/register/facility
Content-Type: application/json

{
  "facilityName": "City Hospital",
  "addressLine1": "123 Main Street",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400001",
  "latitude": 19.076090,
  "longitude": 72.877426,
  "geocode": "19.076090,72.877426",
  // ... other registration fields
}
```

## Features Comparison with OpenStreet Implementation

| Feature | OpenStreet App | Management App |
|---------|----------------|----------------|
| Map Library | Leaflet + React-Leaflet | Leaflet + React-Leaflet |
| Current Location | ✅ Yes | ✅ Yes |
| Click to Pin | ✅ Yes | ✅ Yes |
| Geocode Generation | ✅ Yes | ✅ Yes |
| Database Storage | PostgreSQL (location_app.locations) | PostgreSQL (healthcare_providers.facilities) |
| Marker Popup | ✅ Yes | ✅ Yes |
| Coordinate Display | ✅ Yes | ✅ Yes |
| Form Integration | Standalone page | Embedded in registration form |

## Benefits

1. **Accurate Location Data**: Exact GPS coordinates instead of just text address
2. **Better Search**: Enable proximity-based searches (find nearby facilities)
3. **Map Integration**: Display facilities on maps in patient/doctor apps
4. **Navigation**: Direct integration with Google Maps/Apple Maps for directions
5. **Compliance**: Geographic data for regulatory reporting
6. **Analytics**: Location-based insights and service area mapping

## Future Enhancements

### Potential Features to Add:
1. **Reverse Geocoding**: Auto-fill address from coordinates
2. **Address Autocomplete**: Search and select addresses
3. **Service Area**: Draw coverage radius on map
4. **Multiple Locations**: Support for facilities with multiple branches
5. **Street View**: Integrate Google Street View
6. **Driving Directions**: Show route from user to facility
7. **Clustering**: Group nearby facilities on map view

### Advanced Query Examples:

```sql
-- Find facilities within 5km radius
SELECT 
  facility_name,
  latitude,
  longitude,
  geocode,
  (6371 * acos(
    cos(radians(user_lat)) * cos(radians(latitude)) * 
    cos(radians(longitude) - radians(user_lng)) + 
    sin(radians(user_lat)) * sin(radians(latitude))
  )) AS distance_km
FROM healthcare_providers.facilities
WHERE latitude IS NOT NULL 
  AND longitude IS NOT NULL
HAVING distance_km <= 5
ORDER BY distance_km;
```

## Troubleshooting

### Map Not Loading
- Check browser console for errors
- Verify Leaflet CSS is loaded in `index.html`
- Check network tab for tile loading issues

### Location Permission Denied
- User must grant browser location permission
- Fallback to default location (New Delhi) if denied
- Users can still manually click on map

### Marker Not Showing
- Ensure marker icon URLs are accessible
- Check browser console for 404 errors
- Icons loaded from CDN: `cdnjs.cloudflare.com`

### Database Errors
- Run migration script to add columns
- Check PostgreSQL user permissions
- Verify connection string in backend

## Support & Resources

- **Leaflet Documentation**: https://leafletjs.com/
- **React-Leaflet**: https://react-leaflet.js.org/
- **OpenStreetMap**: https://www.openstreetmap.org/
- **PostgreSQL PostGIS**: For advanced geospatial queries

## License
This implementation follows the same license as the parent Medical Management System project.

---

**Implementation Date**: November 18, 2025  
**Version**: 1.0.0  
**Status**: ✅ Production Ready
