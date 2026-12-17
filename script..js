
/* =========================================
   PROFESSIONAL PORTFOLIO
   IMAGE PICKER + LEAFLET MAP
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       1. IMAGE PICKER
    ========================================= */

    var boxes = document.querySelectorAll(".placeholder");

    var picker = document.createElement("input");
    picker.type = "file";
    picker.accept = "image/*";
    picker.style.display = "none";

    document.body.appendChild(picker);

    var chosenBox = null;

    boxes.forEach(function (box) {

        box.addEventListener("click", function () {

            chosenBox = box;
            picker.click();

        });

    });

    picker.addEventListener("change", function () {

        var file = picker.files[0];

        if (!file || !chosenBox) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            picker.value = "";
            return;
        }

        var reader = new FileReader();

        reader.onload = function () {

            var img = document.createElement("img");

            img.src = reader.result;
            img.alt = "Portfolio image";

            chosenBox.innerHTML = "";
            chosenBox.appendChild(img);

            picker.value = "";
            chosenBox = null;

        };

        reader.readAsDataURL(file);

    });


    /* =========================================
       2. CONTACT PAGE MAP
    ========================================= */

    var mapElement = document.getElementById("experience-map");

    if (!mapElement) return;

    var statusElement = document.getElementById("map-status");
    var searchForm = document.getElementById("place-search");
    var searchInput = document.getElementById("place-search-input");
    var searchOptions = document.getElementById("place-search-options");


    /* =========================================
       3. LOCATIONS
    ========================================= */

    var places = [

        {
            name: "Northern Bukidnon State College",
            latitude: 8.359620,
            longitude: 124.868080
        },

        {
            name: "Jollibee Manolo Fortich",
            latitude: 8.3673813,
            longitude: 124.8653005
        },

        {
            name: "Manolo Fortich Municipal Police Station",
            latitude: 8.371300,
            longitude: 124.857900
        },

        {
            name: "Manolo Fortich Fire Station",
            latitude: 8.368650,
            longitude: 124.860620
        },

        {
            name: "Manolo Fortich Parish Church",
            latitude: 8.367950,
            longitude: 124.864800
        },

        {
            name: "Manolo Fortich Municipal Hall",
            latitude: 8.371730,
            longitude: 124.856430
        },

        {
            name: "Pizzakid Manolo Fortich",
            latitude: 8.357463,
            longitude: 124.865266
        },

        {
            name: "Del Monte Golf Course",
            latitude: 8.377820,
            longitude: 124.837210
        },

        {
            name: "Manolo Fortich Centennial Plaza",
            latitude: 8.367500,
            longitude: 124.865600
        },

        {
            name: "My Home",
            latitude: 8.348083,
            longitude: 124.820861
        },

        {
            name: "Damilag Barangay Hall",
            latitude: 8.352538,
            longitude: 124.812672
        },

        {
            name: "DEARBC Homes",
            latitude: 8.348830,
            longitude: 124.811070
        },

        {
            name: "Pine Coop Store",
            latitude: 8.322544,
            longitude: 124.810063
        }

    ];


    /* =========================================
       4. CHECK LEAFLET
    ========================================= */

    if (typeof L === "undefined") {

        if (statusElement) {
            statusElement.textContent =
                "Map library not loaded. Check your internet connection.";
        }

        console.error("Leaflet is not loaded.");

        return;

    }


    /* =========================================
       5. CREATE MAP
    ========================================= */

    var map = L.map(mapElement, {
        scrollWheelZoom: false,
        zoomControl: true
    });


    /* =========================================
       6. OPENSTREETMAP
    ========================================= */

    var tileLayer = L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(map);

    tileLayer.on("tileerror", function () {
        if (statusElement) {
            statusElement.textContent =
                "Map tiles failed to load. Check your internet connection.";
        }
    });


    /* =========================================
       7. ADD MARKERS
    ========================================= */

    var markers = [];

    places.forEach(function (place) {

        var marker = L.marker([
            place.latitude,
            place.longitude
        ]).addTo(map);

        marker.bindPopup(
            "<strong>" + place.name + "</strong>"
        );

        marker.on("click", function () {

            if (statusElement) {
                statusElement.textContent =
                    "Showing: " + place.name;
            }

        });

        markers.push({
            place: place,
            marker: marker
        });


        /* SEARCH SUGGESTIONS */

        if (searchOptions) {

            var option = document.createElement("option");

            option.value = place.name;

            searchOptions.appendChild(option);

        }

    });


    /* =========================================
       8. SHOW ALL PLACES
    ========================================= */

    function showAllPlaces() {

        if (!markers.length) return;

        var bounds = L.latLngBounds(
            markers.map(function (entry) {
                return [
                    entry.place.latitude,
                    entry.place.longitude
                ];
            })
        );

        map.invalidateSize();

        map.fitBounds(bounds, {
            padding: [35, 35],
            maxZoom: 15
        });

    }


    /* =========================================
       9. INITIAL VIEW
    ========================================= */

    showAllPlaces();

    window.addEventListener("load", function () {

        map.invalidateSize();

        showAllPlaces();

    });

    window.addEventListener("resize", function () {

        map.invalidateSize();

    });


    /* =========================================
       10. SEARCH
    ========================================= */

    if (searchForm && searchInput) {

        searchForm.addEventListener("submit", function (event) {

            event.preventDefault();

            var query = searchInput.value
                .trim()
                .toLowerCase();

            if (!query) {

                if (statusElement) {
                    statusElement.textContent =
                        "Please enter a location to search.";
                }

                searchInput.focus();

                return;

            }


            /* EXACT MATCH */

            var result = markers.find(function (entry) {

                return entry.place.name.toLowerCase() === query;

            });


            /* PARTIAL MATCH */

            if (!result) {

                result = markers.find(function (entry) {

                    return entry.place.name
                        .toLowerCase()
                        .includes(query);

                });

            }


            /* NOT FOUND */

            if (!result) {

                if (statusElement) {
                    statusElement.textContent =
                        "Location not found. Please select a suggestion.";
                }

                return;

            }


            /* MOVE MAP */

            map.flyTo([
                result.place.latitude,
                result.place.longitude
            ], 17, {
                animate: true,
                duration: 1.5
            });


            /* OPEN POPUP */

            result.marker.openPopup();


            /* STATUS */

            if (statusElement) {
                statusElement.textContent =
                    "Showing: " + result.place.name;
            }

        });

    }


    /* =========================================
       11. MAP STATUS
    ========================================= */

    if (statusElement) {
        statusElement.textContent =
            places.length + " locations available on the map.";
    }


    /* =========================================
       12. LEAFLET MAP SIZE FIX
    ========================================= */

    setTimeout(function () {

        map.invalidateSize();

        showAllPlaces();

    }, 300);

});
