export const store = {
    shipments: [],

    filters: {
        search: "",
        status: "",
        carrier: "",
        sort: "date"
    },

    setShipments(shipments) {
        this.shipments = shipments;
    },

    setFilter(name, value) {
        this.filters[name] = value;
    },

    getShipments() {
        return this.shipments;
    }
};
