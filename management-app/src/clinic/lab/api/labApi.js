import apiClient from "../../../utils/api";

const BASE = "/clinic/lab";

/* -----------------------------------------
   GET TEST TYPES
----------------------------------------- */
export const getTestTypes = async () => {
  const res = await apiClient.get(`${BASE}/test-types`, {
    headers: { Accept: "application/xml" },
  });

  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(res.data, "application/xml");
  const items = xmlDoc.getElementsByTagName("item");

  return Array.from(items).map((node) => ({
    testTypeId: Number(
      node.getElementsByTagName("testTypeId")[0]?.textContent
    ),
    testName: node.getElementsByTagName("testName")[0]?.textContent,
    baseCost: Number(
      node.getElementsByTagName("baseCost")[0]?.textContent
    ),
  }));
};

/* -----------------------------------------
   GET LAB TEST LIST ✅ FIXED
----------------------------------------- */
export const getLabTests = async () => {
  const res = await apiClient.get(`${BASE}/tests`, {
    headers: { Accept: "application/xml" },
  });

  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(res.data, "application/xml");
  const items = xmlDoc.getElementsByTagName("item");

  return Array.from(items).map((node) => ({
    // ✅ KEEP UUID AS STRING
    test_id: node.getElementsByTagName("testId")[0]?.textContent,
    patient_name: node.getElementsByTagName("patientName")[0]?.textContent,
    test_type: node.getElementsByTagName("testType")[0]?.textContent,
    charged_cost: Number(
      node.getElementsByTagName("chargedCost")[0]?.textContent
    ),
    status: node.getElementsByTagName("status")[0]?.textContent,
  }));
};

/* -----------------------------------------
   CREATE LAB TEST
----------------------------------------- */
export const createLabTest = async (data) => {
  const res = await apiClient.post(`${BASE}/tests`, data);
  return res.data;
};

/* -----------------------------------------
   UPDATE LAB TEST
----------------------------------------- */
export const updateLabTest = async (id, data) => {
  const res = await apiClient.put(`${BASE}/tests/${id}`, data);
  return res.data;
};

/* -----------------------------------------
   DELETE LAB TEST
----------------------------------------- */
export const deleteLabTest = async (id) => {
  await apiClient.delete(`${BASE}/tests/${id}`);
};
