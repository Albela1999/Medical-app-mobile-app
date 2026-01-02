import { statusClasses } from "../utils/testRequestStatusClasses";

export default function TestRequestStatusBadge({ status }) {
  return (
    <span className={`px-2 py-1 rounded-full text-xs ${statusClasses[status]}`}>
      {status}
    </span>
  );
}
