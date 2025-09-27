import axios from "axios";

const API_URL = "http://127.0.0.1:8000/mycoffeeapp/harvests/";

// export const getHarvests = async () => {
//     const response = await axios.get(API_URL);
//     return response.data;
// };

// export const addHarvest = async (harvest) => {
//     const response = await axios.post(API_URL, harvest);
//     return response.data;
// };

export async function getHarvests() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function addHarvest(data) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateHarvest(id, data) {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteHarvest(id) {
  await fetch(`${API_URL}${id}/`, { method: "DELETE" });
}