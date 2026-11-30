
export const store = {
    shipments: [],

    filters: {
        search: "",
        status: "",
        carrier: "",
        sort: "date"
    },

    // Enregistrer les expéditions
    setShipments(shipments) {
        this.shipments = shipments;
    },

    // Modifier un filtre
    setFilter(name, value) {
        this.filters[name] = value;
    },

    // Récupérer les expéditions
    getShipments() {
        return this.shipments;
    }
};
