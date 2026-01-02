// src/clinic/emr/pages/ClinicEmrPage.jsx
import React, { useState } from "react";
import EmrList from "./EmrList";
import AddEmr from "./AddEmr";
import EditEmr from "./EditEmr";
import ViewEmr from "./ViewEmr";

/**
 * ClinicEmrPage manages the list + Add/Edit/View panels.
 * It uses refreshKey to force EmrList to reload when Add/Edit/Delete occur.
 */
export default function ClinicEmrPage() {
  const [mode, setMode] = useState("list"); // list | add | edit | view
  const [selected, setSelected] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const openAdd = () => { setMode("add"); setSelected(null); };
  const openEdit = (rec) => { setSelected(rec); setMode("edit"); };
  const openView = (rec) => { setSelected(rec); setMode("view"); };

  const closePanel = () => { setMode("list"); setSelected(null); };

  const handleSaved = () => {
    setRefreshKey(k => k + 1);
  };

  return (
    <div>
      {mode === "list" && <EmrList onAdd={openAdd} onEdit={openEdit} onView={openView} refreshKey={refreshKey} />}

      {mode === "add" && <AddEmr open={true} onClose={closePanel} onSaved={() => { handleSaved(); closePanel(); }} />}
      {mode === "edit" && selected && <EditEmr id={selected.id} open={true} onClose={closePanel} onSaved={() => { handleSaved(); closePanel(); }} />}
      {mode === "view" && selected && <ViewEmr id={selected.id} open={true} onClose={closePanel} />}
    </div>
  );
}
