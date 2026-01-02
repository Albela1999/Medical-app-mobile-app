// import { Autocomplete } from "@react-google-maps/api";
// import { useRef } from "react";

// export default function AddressPicker({ onSelect }) {
//   const autoRef = useRef(null);

//   const onLoad = (autocomplete) => {
//     autoRef.current = autocomplete;
//   };

//   const onPlaceChanged = () => {
//     const place = autoRef.current.getPlace();

//     if (!place || !place.formatted_address) return;

//     const location = place.geometry?.location;

//     onSelect({
//       address: place.formatted_address,
//       lat: location?.lat(),
//       lng: location?.lng(),
//     });
//   };

//   return (
//     <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
//       <input
//         type="text"
//         placeholder="Search full address"
//         className="w-full border p-2 rounded"
//       />
//     </Autocomplete>
//   );
// }
