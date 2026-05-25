import React, { useEffect, useState } from "react";
import { getLabTests } from "../api/labApi";
import LabStats from "../components/LabStats";
import LabCard from "../components/LabCard";
import AddLabTestModal from "../components/AddLabTestModal";

export default function LabList() {

  const [tests, setTests] = useState([]);

  const [open, setOpen] = useState(false);

  // EDIT MODE
  const [editingTest, setEditingTest] =
    useState(null);

  /* -----------------------------------------
     LOAD TESTS
  ----------------------------------------- */
  const loadTests = async () => {

    try {

      const result =
        await getLabTests();

      console.log(
        "Lab Tests:",
        result
      );

      setTests(
        Array.isArray(result)
          ? result
          : []
      );

    } catch (err) {

      console.error(
        "Failed loading tests:",
        err
      );

      setTests([]);
    }
  };

  /* -----------------------------------------
     INITIAL LOAD
  ----------------------------------------- */
  useEffect(() => {

    loadTests();

  }, []);

  return (
    <div className="p-6">

      {/* HEADER */}
      <div className="flex justify-between mb-4">

        <h2 className="text-xl font-semibold">
          Laboratory Tests
        </h2>

        <button
          className="
            bg-purple-600
            text-white
            px-4
            py-2
            rounded
            hover:bg-purple-700
          "
          onClick={() => setOpen(true)}
        >
          + Order Test
        </button>
      </div>

      {/* STATS */}
      <LabStats tests={tests} />

      {/* LAB TEST LIST */}
      <div className="
        mt-6
        space-y-4
        max-h-[65vh]
        overflow-y-auto
        pr-2
      ">

        {tests.length === 0 ? (

          <div className="
            text-gray-500
            text-center
            mt-10
          ">
            No lab tests found.
          </div>

        ) : (

          tests.map((t, index) => (

            <LabCard
              key={
                t?.test_id ||
                t?.id ||
                index
              }

              test={t}

              onEdit={(test) =>
                setEditingTest(test)
              }

              onDeleteSuccess={
                loadTests
              }
            />
          ))
        )}
      </div>

      {/* CREATE MODAL */}
      <AddLabTestModal
        isOpen={open}

        onClose={() =>
          setOpen(false)
        }

        onSuccess={() => {

          setOpen(false);

          loadTests();
        }}
      />

      {/* EDIT MODAL */}
      {editingTest && (

        <AddLabTestModal
          isOpen={true}

          editData={editingTest}

          onClose={() =>
            setEditingTest(null)
          }

          onSuccess={() => {

            setEditingTest(null);

            loadTests();
          }}
        />
      )}
    </div>
  );
}