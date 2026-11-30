//Key used to find the filters
const STORAGE_KEY = "logitrack-filters";

// Save filters in the browser
export function saveFilters(filters) {

    // Change the object into JSON text and save it
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
}

// Get saved filters
export function getFilters() {
     // Find filters in the browser
    const savedFilters = localStorage.getItem(STORAGE_KEY);

// If filters exist, change them into an object
    if (savedFilters) {
        return JSON.parse(savedFilters);
    }
    
 // If not, return default filters
    return {
        search: "",
        status: "",
        carrier: "",
        sort: "date"
    };
}
