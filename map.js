
/* ==========================================
   JEREX MADERAL PORTFOLIO
   LEAFLET INTERACTIVE LOCATION MAP
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. MAP CONFIGURATION
    // ======================================

    const mapElement = document.getElementById("experience-map");

    if (!mapElement) {
        console.warn("Map container not found.");
        return;
    }

    if (typeof L === "undefined") {
        console.error("Leaflet was not loaded.");
        mapElement.innerHTML = "Map failed to load. Please check your internet connection.";
        return;
    }

    const mapCenter = [8.359970, 124.868487];

    const map = L.map("experience-map", {
        center: mapCenter,
        zoom: 15,
        minZoom: 12,
        maxZoom: 20,
        zoomControl: true,
        scrollWheelZoom: false
    });

    // ======================================
    // 2. OPENSTREETMAP
    // ======================================

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19
    }).addTo(map);

    // ======================================
    // 3. LOCATION DATA
    // Coordinates: [latitude, longitude]
    // ======================================

    const locations = [
        {
            id: 1,
            name: "Lingion",
            description: "Lingion, Manolo Fortich.",
            coordinates: null
        },
        {
            id: 2,
            name: "Jollibee",
            description: "Jollibee, Manolo Fortich.",
            coordinates: [8.367381, 124.865300]
        },
        {
            id: 3,
            name: "Police Station",
            description: "Manolo Fortich Municipal Police Station.",
            coordinates: [8.371300, 124.857900]
        },
        {
            id: 4,
            name: "NBSC",
            description: "Northern Bukidnon State College.",
            coordinates: [8.359970, 124.868487]
        },
        {
            id: 5,
            name: "Municipal Hall",
            description: "Manolo Fortich Municipal Hall.",
            coordinates: [8.371730, 124.856430]
        },
        {
            id: 6,
            name: "Fire Station",
            description: "Manolo Fortich Fire Station.",
            coordinates: [8.368650, 124.860620]
        },
        {
            id: 7,
            name: "Parish Church",
            description: "Manolo Fortich Parish Church.",
            coordinates: [8.367950, 124.864800]
        },
        {
            id: 8,
            name: "Centennial Plaza",
            description: "Manolo Fortich Centennial Plaza.",
            coordinates: [8.367500, 124.865600]
        },
        {
            id: 9,
            name: "Pizzakid",
            description: "Pizzakid, Manolo Fortich.",
            coordinates: [8.357463, 124.865266]
        },
        {
            id: 10,
            name: "Del Monte Golf Course",
            description: "Del Monte Golf Course.",
            coordinates: [8.377820, 124.837210]
        }
    ];

    // ======================================
    // 4. CREATE MARKERS
    // ======================================

    const markers = {};
    const markerGroup = L.featureGroup().addTo(map);

    locations.forEach(function (location) {

        if (
            !Array.isArray(location.coordinates) ||
            location.coordinates.length !== 2
        ) {
            console.warn("Coordinates not added yet:", location.name);
            return;
        }

        const lat = Number(location.coordinates[0]);
        const lng = Number(location.coordinates[1]);

        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
            return;
        }

        const marker = L.marker([lat, lng]);

        marker.bindPopup(`
            <div class="location-popup">
                <strong>${escapeMapHTML(location.name)}</strong>
                <p>${escapeMapHTML(location.description)}</p>
            </div>
        `);

        marker.addTo(markerGroup);

        markers[location.name.toLowerCase()] = marker;
    });

    // ======================================
    // 5. SEARCH ELEMENTS
    // ======================================

    const searchInput = document.getElementById("place-search-input");
    const searchForm = document.getElementById("place-search");
    const suggestionList = document.getElementById("place-search-options");

    // Add available locations to suggestions
    if (suggestionList) {
        locations.forEach(function (location) {
            const option = document.createElement("option");
            option.value = location.name;
            suggestionList.appendChild(option);
        });
    }

    // ======================================
    // 6. SEARCH LOCATION
    // ======================================

    function searchLocation() {

        if (!searchInput) return;

        const searchValue = searchInput.value.trim().toLowerCase();

        if (!searchValue) {
            setMapStatus("Please enter a location name.");
            return;
        }

        const foundLocation = locations.find(function (location) {
            return location.name.toLowerCase() === searchValue;
        });

        if (!foundLocation) {
            setMapStatus("Location not found. Please try another name.");
            return;
        }

        const marker = markers[searchValue];

        if (!marker) {
            setMapStatus(
                foundLocation.name + " is listed, but its coordinates are not available yet."
            );
            return;
        }

        map.flyTo(marker.getLatLng(), 18, {
            duration: 1.5
        });

        marker.openPopup();

        setMapStatus("Showing: " + foundLocation.name);
    }

    // Search form
    if (searchForm) {
        searchForm.addEventListener("submit", function (event) {
            event.preventDefault();
            searchLocation();
        });
    }

    // ======================================
    // 7. MAP STATUS
    // ======================================

    function setMapStatus(message) {
        const status = document.getElementById("map-status");

        if (status) {
            status.textContent = message;
        }
    }

    // ======================================
    // 8. FIT MAP TO MARKERS
    // ======================================

    if (markerGroup.getLayers().length > 0) {

        map.fitBounds(markerGroup.getBounds(), {
            padding: [40, 40],
            maxZoom: 15
        });

        setMapStatus("Interactive map loaded successfully.");
    } else {
        map.setView(mapCenter, 15);
        setMapStatus("Map loaded. No location markers available.");
    }

    // ======================================
    // 9. MAP DISPLAY FIX
    // ======================================

    setTimeout(function () {
        map.invalidateSize();
    }, 300);

    window.addEventListener("resize", function () {
        map.invalidateSize();
    });

    console.log("Leaflet map initialized successfully!");

});

// ==========================================
// 10. SAFE HTML TEXT
// ==========================================

function escapeMapHTML(value) {

    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
