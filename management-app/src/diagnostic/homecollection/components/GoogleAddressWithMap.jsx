// import { GoogleMap, Marker, Autocomplete, useJsApiLoader } from "@react-google-maps/api";
// import { useRef, useState } from "react";

// const containerStyle = {
//   width: "100%",
//   height: "250px",
//   borderRadius: "10px",
// };

// const defaultCenter = {
//   lat: 19.0760,
//   lng: 72.8777,
// };

// export default function GoogleAddressWithMap({ onChange }) {
//   const autoRef = useRef(null);
//   const [center, setCenter] = useState(defaultCenter);

//   const { isLoaded } = useJsApiLoader({
//     googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_KEY,
//     libraries: ["places"],
//   });

//   if (!isLoaded) {
//     return (
//       <div className="h-[250px] flex items-center justify-center text-gray-500">
//         Loading map…
//       </div>
//     );
//   }

//   const handlePlaceChanged = () => {
//     const place = autoRef.current.getPlace();
//     if (!place?.geometry) return;

//     const location = {
//       lat: place.geometry.location.lat(),
//       lng: place.geometry.location.lng(),
//     };

//     setCenter(location);

//     onChange({
//       patientAddress: place.formatted_address,
//       latitude: location.lat,
//       longitude: location.lng,
//     });
//   };

//   return (
//     <div className="space-y-3">
//       <Autocomplete
//         onLoad={(ref) => (autoRef.current = ref)}
//         onPlaceChanged={handlePlaceChanged}
//       >
//         <input
//           type="text"
//           placeholder="Search address"
//           className="w-full border p-2 rounded"
//         />
//       </Autocomplete>

//       <GoogleMap
//         mapContainerStyle={containerStyle}
//         center={center}
//         zoom={15}
//       >
//         <Marker
//           position={center}
//           draggable
//           onDragEnd={(e) =>
//             onChange({
//               latitude: e.latLng.lat(),
//               longitude: e.latLng.lng(),
//             })
//           }
//         />
//       </GoogleMap>
//     </div>
//   );
// }
