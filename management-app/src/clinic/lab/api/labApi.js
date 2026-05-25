import apiClient from "../../../utils/api";

const BASE = "/clinic/lab";

/* -----------------------------------------
   GET TEST TYPES
----------------------------------------- */
export const getTestTypes = async () => {

  const res = await apiClient.get(
    `${BASE}/test-types`
  );

  return res.data;
};

/* -----------------------------------------
   GET LAB TEST LIST
----------------------------------------- */
export const getLabTests = async () => {

  const res = await apiClient.get(
    `${BASE}/tests`
  );

  return res.data;
};

/* -----------------------------------------
   CREATE LAB TEST
----------------------------------------- */
export const createLabTest = async (
  data
) => {

  const res = await apiClient.post(
    `${BASE}/tests`,
    data
  );

  return res.data;
};

/* -----------------------------------------
   UPDATE LAB TEST
----------------------------------------- */
export const updateLabTest = async (
  id,
  data
) => {

  const res = await apiClient.put(
    `${BASE}/tests/${id}`,
    data
  );

  return res.data;
};

/* -----------------------------------------
   DELETE LAB TEST
----------------------------------------- */
export const deleteLabTest = async (
  id
) => {

  await apiClient.delete(
    `${BASE}/tests/${id}`
  );
};