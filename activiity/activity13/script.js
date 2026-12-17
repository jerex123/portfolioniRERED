/* ========================================
   1. INITIALIZE THE MAP
======================================== */

// Create the Leaflet map
const map = L.map("mymap");

// Set OpenStreetMap as the tile layer
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);


/* ========================================
   2. PINNED LOCATIONS
======================================== */

// Store all locations in an array
const locations = [

    {
        id: "1",
        name: "Northern Bukidnon State College",
        description: "Educational institution in Manolo Fortich, Bukidnon.",
        lat: 8.3601644,
        lng: 124.8683384,
        zoom: 18,
        type: "school"
    },

    {
        id: "2",
        name: "Jollibee Manolo Fortich",
        description: "Jollibee branch in Manolo Fortich, Bukidnon.",
        lat: 8.3674375,
        lng: 124.8654375,
        zoom: 18,
        type: "restaurant"
    },

    {
        id: "3",
        name: "Our Lady of Immaculate Conception Parish Church",
        description: "Roman Catholic church..",
        lat: 8.368593888447721,
        lng: 124.86579096119075,
        zoom: 18,
        type: "church"
    },

    {
        id: "4",
        name: "Balay ni Wanwan",
        description: "Gilig",
        lat: 8.423905563257819,
        lng: 124.81157769621531,
        zoom: 18,
        type: "house"
    },

    {
        id: "5",
        name: "Manolo Fortich National High School",
        description: "The high school of Manolo Fortich",
        lat: 8.3690208807966,
        lng: 124.8627366992806,
        zoom: 18,
        type: "highSchool"
    },

    {
        id: "6",
        name: "Del-Monte Pineapple Monument",
        description: "The famous big pineapple monument in Camp Philips",
        lat: 8.330406271291219,
        lng: 124.81427313362833,
        zoom: 18,
        type: "landmark"
    },

    {
        id: "7",
        name: "My House",
        description: "Balay ni raineir",
        lat: 8.419909334339609, 
        lng: 124.81297120133922,
        zoom: 18,
        type: "friend2"
    },

    {
        id: "8",
        name: "Municipal Hall",
        description: "The municipal hall of Manolo Fortich",
        lat: 8.371743092787833,
        lng: 124.85643984885469,
        zoom: 18,
        type: "municipal"
    },

    {
        id: "9",
        name: "Balay ni Lian",
        description: "Balay nila lian nga daghan og doggy",
        lat: 8.420647738123371, 
        lng: 124.81183400965716,
        zoom: 18,
        type: "friend"
    },


    {
        id: "10",
        name: "Balay ni Garban",
        description: "Balay ni brian nga among ga tambayan",
        lat: 8.422169363925045,
        lng: 124.81188821518535,
        zoom: 18,
        type: "campsite"
    },
     
    {
        id: "11",
        name: "Balay ni Dodong",
        description: "dodong bayot",
        lat: 8.42266893527143,
        lng: 124.81457933489045,
        zoom: 18,
        type: "friend"
    },

       {
        id: "12",
        name: "Balay ni Bryle",
        description: "Bojii",
        lat: 8.34769592304101,
        lng: 124.81386592619036,
        zoom: 18,
        type: "friend"
    },


    


];


/* ========================================
   3. CUSTOM MARKER ICONS
======================================== */

// NBSC marker icon
const nbscIcon = L.divIcon({

    className: "",
    html: '<div class="nbsc-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

// Jollibee marker icon
const jollibeeIcon = L.divIcon({

    className: "",
    html: '<div class="jollibee-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

//Church marker icon
const churchIcon = L.divIcon({

    className: "",
    html: '<div class="church-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

const houseIcon = L.divIcon({

    className: "",
    html: '<div class="house-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

const highSchoolIcon = L.divIcon({

    className: "",
    html: '<div class="highSchool-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

const pineappleIcon = L.divIcon({

    className: "",
    html: '<div class="pineapple-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

const friend2Icon = L.divIcon({

    className: "",
    html: '<div class="friend2-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

const municipalIcon = L.divIcon({

    className: "",
    html: '<div class="municipal-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

const friendIcon = L.divIcon({

    className: "",
    html: '<div class="friend-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});

const BootcampIcon = L.divIcon({

    className: "",
    html: '<div class="Bootcamp-marker"></div>',
    iconSize: [25, 25],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]

});


/* ========================================
   4. CREATE MAP MARKERS
======================================== */

// Store marker references
const markers = [];

// Get the dropdown element
const locationDropdown =
    document.getElementById("locationDropdown");

// Create a marker for every location
locations.forEach(function (location) {

    // Select the appropriate marker icon
    let selectedIcon;

    if (location.type === "school") {
        selectedIcon = nbscIcon;
    }
    else if (location.type === "restaurant") {
        selectedIcon = jollibeeIcon;
    }
    else if (location.type === "church") {
        selectedIcon = churchIcon;
    } else if (location.type === "house") {
        selectedIcon = houseIcon;
    }
    else if (location.type === "highSchool") {
        selectedIcon = highSchoolIcon;
    }
    else if (location.type === "landmark") {
        selectedIcon = pineappleIcon;
    }
    else if (location.type === "friend2") {
        selectedIcon = friend2Icon;
    }
    else if (location.type === "municipal") {
        selectedIcon = municipalIcon;
    }
    else if (location.type === "friend") {
        selectedIcon = friendIcon;
    }
    else if (location.type === "Bootcamp") {
        selectedIcon = BootcampIcon;
    }
    else {
        selectedIcon = nbscIcon;
    }

    // Create marker
    const marker = L.marker(
        [location.lat, location.lng],
        {
            icon: selectedIcon
        }
    ).addTo(map);

    // Create popup content
    const popupContent = `
        <div>
            <div class="popup-title">
                ${location.name}
            </div>

            <p>${location.description}</p>

            <small>
                Latitude: ${location.lat}<br>
                Longitude: ${location.lng}
            </small>
        </div>
    `;

    // Attach popup to marker
    marker.bindPopup(popupContent);

    // Save marker and location information
    markers.push({
        marker: marker,
        location: location
    });

    // Add location to dropdown
    const option = document.createElement("option");

    option.value = location.id;
    option.textContent = location.name;

    if (locationDropdown) {
        locationDropdown.appendChild(option);
    }

});


/* ========================================
   5. DISPLAY ALL LOCATIONS
======================================== */

// Get all marker coordinates
const locationBounds = L.latLngBounds(
    locations.map(function (location) {
        return [location.lat, location.lng];
    })
);

// Automatically adjust map to show all markers
map.fitBounds(locationBounds, {
    padding: [60, 60],
    maxZoom: 15
});


/* ========================================
   6. FUNCTION TO FIND A LOCATION
======================================== */

function findLocation(locationId) {

    // Find selected location
    const selected = markers.find(function (item) {
        return item.location.id === locationId;
    });

    // Stop if location does not exist
    if (!selected) {
        return;
    }

    // Get selected location coordinates
    const lat = selected.location.lat;
    const lng = selected.location.lng;
    const zoom = selected.location.zoom;

    // Move map to the selected location
    map.flyTo(
        [lat, lng],
        zoom,
        {
            animate: true,
            duration: 1.5
        }
    );

    // Open the selected marker popup
    selected.marker.openPopup();

}


/* ========================================
   7. LOCATION DROPDOWN
======================================== */

// Detect dropdown selection
if (locationDropdown) locationDropdown.addEventListener("change", function () {

    const locationId = this.value;

    // Find and display selected location
    if (locationId !== "") {
        findLocation(locationId);
    }

});


/* ========================================
   8. SEARCH PINNED LOCATIONS
======================================== */

// Get search elements
const searchInput =
    document.getElementById("locationSearch");

const searchResults =
    document.getElementById("searchResults");

const clearSearch =
    document.getElementById("clearSearch");


// Search when the user types
if (searchInput && searchResults) searchInput.addEventListener("input", function () {

    // Get search keyword
    const searchText = this.value.toLowerCase().trim();

    // Clear previous results
    searchResults.innerHTML = "";

    // Hide results if input is empty
    if (searchText === "") {
        searchResults.style.display = "none";
        return;
    }

    // Search location names and descriptions
    const filteredLocations = markers.filter(function (item) {

        const name =
            item.location.name.toLowerCase();

        const description =
            item.location.description.toLowerCase();

        return (
            name.includes(searchText) ||
            description.includes(searchText)
        );

    });


    // Display message if no location is found
    if (filteredLocations.length === 0) {

        const noResult = document.createElement("div");

        noResult.className = "no-results";
        noResult.textContent = "No pinned location found.";

        searchResults.appendChild(noResult);

        searchResults.style.display = "block";

        return;
    }


    // Display matching locations
    filteredLocations.forEach(function (item) {

        const result = document.createElement("div");

        result.className = "search-result-item";
        result.textContent = item.location.name;

        // Select a search result
        result.addEventListener("click", function () {

            // Zoom to selected location
            findLocation(item.location.id);

            // Update dropdown selection
            if (locationDropdown) {
                locationDropdown.value = item.location.id;
            }

            // Display selected location in search bar
            searchInput.value = item.location.name;

            // Hide search results
            searchResults.style.display = "none";

        });

        searchResults.appendChild(result);

    });

    // Show search results
    searchResults.style.display = "block";

});


/* ========================================
   9. CLEAR SEARCH
======================================== */

if (clearSearch && searchInput && searchResults) clearSearch.addEventListener("click", function () {

    // Clear search field
    searchInput.value = "";

    // Hide search results
    searchResults.style.display = "none";

    // Remove previous search results
    searchResults.innerHTML = "";

    // Return focus to search field
    searchInput.focus();

});


/* ========================================
   10. HIDE SEARCH RESULTS
======================================== */

// Hide results when clicking outside search area
document.addEventListener("click", function (event) {

    if (searchResults && !event.target.closest(".search-container")) {

        searchResults.style.display = "none";

    }

});


/* ========================================
   11. ZOOM OUT BUTTON
======================================== */

const zoomOutBtn =
    document.getElementById("zoomOutBtn");

if (zoomOutBtn) zoomOutBtn.addEventListener("click", function () {

    // Zoom out one level
    map.zoomOut();

});


/* ========================================
   12. SHOW ALL LOCATIONS BUTTON
======================================== */

const showAllBtn =
    document.getElementById("showAllBtn");

if (showAllBtn) showAllBtn.addEventListener("click", function () {

    // Display all pinned locations
    map.fitBounds(locationBounds, {
        padding: [60, 60],
        maxZoom: 15
    });

    // Reset dropdown
    if (locationDropdown) {
        locationDropdown.value = "";
    }

    // Clear search
    if (searchInput && searchResults) {
        searchInput.value = "";
        searchResults.innerHTML = "";
        searchResults.style.display = "none";
    }

});


/* ========================================
   13. RESPONSIVE MAP
======================================== */

// Refresh map dimensions after page loads
window.addEventListener("load", function () {

    map.invalidateSize();

});

// Refresh map dimensions when window resizes
window.addEventListener("resize", function () {

    map.invalidateSize();

});

map.on("click", function (e) {
    L.popup()
        .setLatLng(e.latlng)
        .setContent(`lat: ${e.latlng.lat}<br>lng: ${e.latlng.lng}`)
        .openOn(map);
});