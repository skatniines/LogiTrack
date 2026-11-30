
const STORAGE_KEY = "logitrack-filters";

// Enregistrer les filtres
export function saveFilters(filters) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
}

// Récupérer les filtres
export function getFilters() {
    const savedFilters = localStorage.getItem(STORAGE_KEY);

    if (savedFilters) {
        return JSON.parse(savedFilters);
    }

    return {
        search: "",
        status: "",
        carrier: "",
        sort: "date"
    };
}
