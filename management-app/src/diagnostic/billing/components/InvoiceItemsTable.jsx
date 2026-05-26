import React from "react";

export default function InvoiceItemsTable({ items, setItems }) {

  const addItem = () => {
    setItems([
      ...items,
      {
        serviceName: "",
        serviceType: "LAB_TEST",
        quantity: 1,
        unitPrice: 0
      }
    ]);
  };

  const updateItem = (index, field, value) => {
    const updated = [...items];
    if (field === 'quantity' || field === 'unitPrice') {
      updated[index][field] = parseFloat(value) || 0;
    } else {
      updated[index][field] = value;
    }
    setItems(updated);
  };

  return (
    <div>
      <h4 className="font-medium mb-2">Invoice Items</h4>

      {items.map((item, i) => (
        <div key={i} className="grid grid-cols-4 gap-2 mb-2">
          <input
            className="border p-2"
            placeholder="Service"
            onChange={(e) =>
              updateItem(i, "serviceName", e.target.value)
            }
          />
          <input
            type="number"
            className="border p-2"
            placeholder="Qty"
            onChange={(e) =>
              updateItem(i, "quantity", e.target.value)
            }
          />
          <input
            type="number"
            className="border p-2"
            placeholder="Price"
            onChange={(e) =>
              updateItem(i, "unitPrice", e.target.value)
            }
          />
          <span className="p-2">
            ₹{item.quantity * item.unitPrice || 0}
          </span>
        </div>
      ))}

      <button
        className="text-blue-600 mt-2"
        onClick={addItem}
      >
        + Add Item
      </button>
    </div>
  );
}
