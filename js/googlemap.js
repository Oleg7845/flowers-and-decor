document.addEventListener("DOMContentLoaded", () => {
    const mapContainer = document.querySelector(".map-container");
    const map = mapContainer?.querySelector(".googlemap");
    const overlay = mapContainer?.querySelector(".map-overlay");
    const loadButton = mapContainer?.querySelector("#load-map");

    if (!map || !overlay || !loadButton) {
        return;
    }

    loadButton.addEventListener("click", () => {
        const mapUrl = map.dataset.src;

        if (!mapUrl) {
            return;
        }

        // Load Google Maps only after the visitor's action.
        map.src = mapUrl;

        // Hide the overlay.
        overlay.hidden = true;
    });
});
