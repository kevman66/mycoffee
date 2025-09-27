import React, { useEffect, useState } from "react";
import { getHarvests, addHarvest } from "../services/harvestService";

function HarvestList() {
    const [harvests, setHarvests] = useState([]);

    useEffect(() => {
        getHarvests().then(data => setHarvests(data));
    }, []);

    return (
        <div>
            <h1>Harvest Records</h1>
            <ul>
                {harvests.map(h => (
                    <li key={h.id}>{h.crop_variety} - {h.weight_kg} kg</li>
                ))}
            </ul>
        </div>
    );
}

export default HarvestList;