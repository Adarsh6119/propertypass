const CENTER_LAT = 25.3176;
const CENTER_LNG = 82.9739;

export function getZone(lat, lng) {
    if (!lat || !lng) return "Central Varanasi";

    const dLat = lat - CENTER_LAT;
    const dLng = lng - CENTER_LNG;

    if (Math.abs(dLat) > Math.abs(dLng)) {
        return dLat > 0 ? "North Varanasi" : "South Varanasi";
    } else {
        return dLng > 0 ? "East Varanasi" : "West Varanasi";
    }
}

export function groupLocalitiesByZone(localities) {
    const grouped = {
        "North Varanasi": [],
        "South Varanasi": [],
        "East Varanasi": [],
        "West Varanasi": [],
        "Central Varanasi": []
    };

    localities.forEach(loc => {
        const zone = getZone(loc.lat, loc.lng);
        if (grouped[zone]) {
            grouped[zone].push(loc);
        }
    });

    // Remove empty zones
    return Object.keys(grouped).reduce((acc, key) => {
        if (grouped[key].length > 0) {
            acc[key] = grouped[key];
        }
        return acc;
    }, {});
}
