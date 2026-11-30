import { getStatusLabel, formatDate } from "./shipmentCard.js";

//Show information in the window.
export function fillShipmentDetails(shipment) {
    document.getElementById("detail-id").value = shipment.id;

    document.getElementById("detail-tracking-number").textContent =
        shipment.trackingNumber;

    document.getElementById("detail-recipient").textContent =
        shipment.recipient;

    document.getElementById("detail-city").textContent =
        shipment.destinationCity;

    document.getElementById("detail-carrier").textContent =
        shipment.carrier;

    document.getElementById("detail-departure").textContent =
        formatDate(shipment.departureDate);

    document.getElementById("detail-delivery").textContent =
        formatDate(shipment.estimatedDelivery);

    document.getElementById("detail-status").value =
        shipment.status;

    document.getElementById("detail-priority").checked =
        shipment.isPriority;

    document.getElementById("detail-notes").value =
        shipment.internalNotes || "";

    document.getElementById("detail-error").textContent = "";
}

// open the detail window
export function openDetailModal() {
    document.getElementById("shipment-detail-dialog").showModal();
}

// close the detail window
export function closeDetailModal() {
    document.getElementById("shipment-detail-dialog").close();
}

// open the creation window
export function openNewModal() {
    document.getElementById("new-shipment-dialog").showModal();
}

// close the  creation window
export function closeNewModal() {
    document.getElementById("new-shipment-dialog").close();
}