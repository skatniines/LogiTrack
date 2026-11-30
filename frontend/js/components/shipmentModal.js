
import { getStatusLabel, formatDate } from "./shipmentCard.js";

// Afficher les informations dans la fenêtre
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

// Ouvrir la fenêtre de détail
export function openDetailModal() {
    document.getElementById("shipment-detail-dialog").showModal();
}

// Fermer la fenêtre de détail
export function closeDetailModal() {
    document.getElementById("shipment-detail-dialog").close();
}

// Ouvrir la fenêtre de création
export function openNewModal() {
    document.getElementById("new-shipment-dialog").showModal();
}

// Fermer la fenêtre de création
export function closeNewModal() {
    document.getElementById("new-shipment-dialog").close();
}
