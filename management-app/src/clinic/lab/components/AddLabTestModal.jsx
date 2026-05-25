import React, { useEffect, useState } from "react";

import { getAllPatients }
from "../../patients/api/clinicPatientApi";

import {
  getTestTypes,
  createLabTest,
  updateLabTest,
} from "../api/labApi";

export default function AddLabTestModal({
  isOpen,
  onClose,
  onSuccess,
  editData,
}) {

  const isEdit = !!editData;

  const [patients, setPatients] =
    useState([]);

  const [types, setTypes] =
    useState([]);

  const [patientUuid, setPatientUuid] =
    useState("");

  const [testTypeId, setTestTypeId] =
    useState("");

  const [cost, setCost] =
    useState("");

  const [status, setStatus] =
    useState("Pending");

  /* ------------------------------------
     LOAD DATA
  ------------------------------------ */
  useEffect(() => {

    if (!isOpen) return;

    load();

    if (editData) {

      setCost(
        editData.charged_cost
      );

      setStatus(
        editData.status
      );

    } else {

      resetForm();
    }

  }, [isOpen, editData]);

  const load = async () => {

    try {

      const p =
        await getAllPatients();

      const t =
        await getTestTypes();

      setPatients(
        p?.data || p || []
      );

      setTypes(
        t?.data || t || []
      );

    } catch (err) {

      console.error(
        "Loading error:",
        err
      );
    }
  };

  const resetForm = () => {

    setPatientUuid("");

    setTestTypeId("");

    setCost("");

    setStatus("Pending");
  };

  /* ------------------------------------
     SUBMIT
  ------------------------------------ */
  const handleSubmit = async () => {

    try {

      if (isEdit) {

        await updateLabTest(
          editData.test_id,
          {
            chargedCost:
              Number(cost),

            status,
          }
        );

      } else {

        if (
          !patientUuid ||
          !testTypeId
        ) {

          alert(
            "Please select both patient and test type."
          );

          return;
        }

        const payload = {

          // ✅ REQUIRED
          facilityId:
            localStorage.getItem(
              "facility_id"
            ),

          // ✅ REQUIRED
          patientUuid,

          // ✅ REQUIRED
          testTypeId:
            Number(testTypeId),

          // ✅ REQUIRED
          chargedCost:
            Number(cost),
        };

        console.log(
          "LAB PAYLOAD =>",
          payload
        );

        await createLabTest(
          payload
        );
      }

      onSuccess();

      onClose();

    } catch (err) {

      console.error(
        "Save failed:",
        err.response?.data || err
      );

      alert(
        "Operation failed"
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="
      fixed
      inset-0
      bg-black
      bg-opacity-40
      flex
      items-center
      justify-center
      z-50
    ">

      <div className="
        bg-white
        p-6
        rounded-lg
        shadow-md
        w-96
      ">

        <h2 className="
          text-lg
          font-semibold
          mb-4
        ">
          {isEdit
            ? "Edit Lab Test"
            : "Order New Lab Test"}
        </h2>

        {/* CREATE MODE ONLY */}
        {!isEdit && (
          <>

            {/* PATIENT */}
            <label className="block mb-2">
              Patient
            </label>

            <select
              className="
                w-full
                p-2
                border
                rounded
                mb-4
              "
              value={patientUuid}
              onChange={(e) =>
                setPatientUuid(
                  e.target.value
                )
              }
            >

              <option value="">
                Select Patient
              </option>

              {patients.map((p) => (

                <option
                  key={
                    p.patient_uuid
                  }
                  value={
                    p.patient_uuid
                  }
                >
                  {p.first_name}
                  {" "}
                  {p.last_name}
                </option>
              ))}
            </select>

            {/* TEST TYPE */}
            <label className="block mb-2">
              Test Type
            </label>

            <select
              className="
                w-full
                p-2
                border
                rounded
                mb-4
              "
              value={testTypeId}
              onChange={(e) => {

                const id =
                  e.target.value;

                setTestTypeId(id);

                const selected =
                  types.find(
                    (t) =>
                      String(
                        t.testTypeId
                      ) === id
                  );

                setCost(
                  selected?.baseCost || ""
                );
              }}
            >

              <option value="">
                Select Test Type
              </option>

              {types.map((t) => (

                <option
                  key={
                    t.testTypeId
                  }
                  value={
                    t.testTypeId
                  }
                >
                  {t.testName}
                </option>
              ))}
            </select>
          </>
        )}

        {/* COST */}
        <label className="block mb-2">
          Charged Cost
        </label>

        <input
          className="
            w-full
            p-2
            border
            rounded
            mb-4
          "
          value={cost}
          onChange={(e) =>
            setCost(
              e.target.value
            )
          }
        />

        {/* STATUS */}
        {isEdit && (
          <>

            <label className="block mb-2">
              Status
            </label>

            <select
              className="
                w-full
                p-2
                border
                rounded
                mb-4
              "
              value={status}
              onChange={(e) =>
                setStatus(
                  e.target.value
                )
              }
            >

              <option value="Pending">
                Pending
              </option>

              <option value="Sample Collected">
                Sample Collected
              </option>

              <option value="Completed">
                Completed
              </option>

              <option value="Cancelled">
                Cancelled
              </option>
            </select>
          </>
        )}

        {/* BUTTONS */}
        <div className="
          flex
          justify-end
          gap-3
          mt-4
        ">

          <button
            className="
              px-4
              py-2
              border
              rounded
            "
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="
              px-4
              py-2
              bg-purple-600
              text-white
              rounded
            "
            onClick={handleSubmit}
          >
            {isEdit
              ? "Update"
              : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
}