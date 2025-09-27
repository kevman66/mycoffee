// import React, { useEffect, useState } from "react";

// // Service functions for API calls
// import { getHarvests, addHarvest, updateHarvest, deleteHarvest } from "../services/harvestService";

// export default function HarvestTable() {
//   const [harvests, setHarvests] = useState([]);
//   const [newHarvest, setNewHarvest] = useState({ crop_variety: "", weight_kg: "" });

//   // Fetch harvests from backend on component mount
//   useEffect(() => {
//     fetchHarvests();
//   }, []);

//   const fetchHarvests = async () => {
//     const data = await getHarvests();
//     setHarvests(data);
//   };

//   const handleAdd = async () => {
//     if (!newHarvest.crop_variety || !newHarvest.weight_kg) return;
//     await addHarvest(newHarvest);
//     setNewHarvest({ crop_variety: "", weight_kg: "" });
//     fetchHarvests();
//   };

//   const handleDelete = async (id) => {
//     await deleteHarvest(id);
//     fetchHarvests();
//   };

//   const handleEdit = async (id) => {
//     const updatedWeight = prompt("Enter new weight in kg:");
//     if (updatedWeight) {
//       await updateHarvest(id, { weight_kg: updatedWeight });
//       fetchHarvests();
//     }
//   };

//   return (
//     <div>
//       <h2>Harvest Records</h2>

//       {/* Add new harvest */}
//       <div style={{ marginBottom: "1rem" }}>
//         <input
//           type="text"
//           placeholder="Crop Variety"
//           value={newHarvest.crop_variety}
//           onChange={(e) => setNewHarvest({ ...newHarvest, crop_variety: e.target.value })}
//         />
//         <input
//           type="number"
//           placeholder="Weight (kg)"
//           value={newHarvest.weight_kg}
//           onChange={(e) => setNewHarvest({ ...newHarvest, weight_kg: e.target.value })}
//         />
//         <button onClick={handleAdd}>Add Harvest</button>
//       </div>

//       {/* Harvest table */}
//       <table border="1" cellPadding="5">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Crop Variety</th>
//             <th>Weight (kg)</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {harvests.map((h) => (
//             <tr key={h.id}>
//               <td>{h.id}</td>
//               <td>{h.crop_variety}</td>
//               <td>{h.weight_kg}</td>
//               <td>
//                 <button onClick={() => handleEdit(h.id)}>Edit</button>
//                 <button onClick={() => handleDelete(h.id)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { getHarvests, addHarvest, updateHarvest, deleteHarvest } from "../services/harvestService";

export default function HarvestTable() {
  const [harvests, setHarvests] = useState([]);
  const [newHarvest, setNewHarvest] = useState({
    farmer_name: "",
    trees: "",
    weight_kg: "",
    moisture: ""
  });

  useEffect(() => {
    fetchHarvests();
  }, []);

  const fetchHarvests = async () => {
    const data = await getHarvests();
    setHarvests(data);
  };

  const handleAdd = async () => {
    const { farmer_name, trees, weight_kg, moisture } = newHarvest;
    if (!farmer_name || !trees || !weight_kg || !moisture) return;
    await addHarvest({
      farmer_name,
      trees: parseInt(trees),
      weight_kg: parseFloat(weight_kg),
      moisture: parseFloat(moisture)
    });
    setNewHarvest({ farmer_name: "", trees: "", weight_kg: "", moisture: "" });
    fetchHarvests();
  };

  const handleDelete = async (id) => {
    await deleteHarvest(id);
    fetchHarvests();
  };

  const handleEdit = async (id) => {
    const updatedWeight = prompt("Enter new weight in kg:");
    const updatedMoisture = prompt("Enter new moisture:");
    if (updatedWeight && updatedMoisture) {
      await updateHarvest(id, { weight_kg: parseFloat(updatedWeight), moisture: parseFloat(updatedMoisture) });
      fetchHarvests();
    }
  };

  return (
    <div>
      <h2>Harvest Records</h2>
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Farmer Name"
          value={newHarvest.farmer_name}
          onChange={(e) => setNewHarvest({ ...newHarvest, farmer_name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Trees"
          value={newHarvest.trees}
          onChange={(e) => setNewHarvest({ ...newHarvest, trees: e.target.value })}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Weight (kg)"
          value={newHarvest.weight_kg}
          onChange={(e) => setNewHarvest({ ...newHarvest, weight_kg: e.target.value })}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Moisture"
          value={newHarvest.moisture}
          onChange={(e) => setNewHarvest({ ...newHarvest, moisture: e.target.value })}
        />
        <button onClick={handleAdd}>Add Harvest</button>
      </div>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Farmer Name</th>
            <th>Trees</th>
            <th>Weight (kg)</th>
            <th>Moisture</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {harvests.map((h) => (
            <tr key={h.id}>
              <td>{h.id}</td>
              <td>{h.farmer_name}</td>
              <td>{h.trees}</td>
              <td>{h.weight_kg}</td>
              <td>{h.moisture}</td>
              <td>
                <button onClick={() => handleEdit(h.id)}>Edit</button>
                <button onClick={() => handleDelete(h.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}