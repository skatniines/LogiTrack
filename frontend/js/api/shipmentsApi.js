const API_URL = "http://localhost:3000/api/v1";

// Récupérer toutes les expéditions
export async function getShipments() {
    const response = await fetch(`${API_URL}/shipments`);

    if (!response.ok) {
        throw new Error("Impossible de récupérer les expéditions");
    }

    const result = await response.json();

    return result.data;
}

// Récupérer une expédition par son identifiant
export async function getShipmentById(id) {
    const response = await fetch(`${API_URL}/shipments/${id}`);

    if (!response.ok) {
        throw new Error("Impossible de récupérer cette expédition");
    }

    const result = await response.json();

    return result.data;
}

// Créer une nouvelle expédition
export async function createShipment(shipment) {
    const response = await fetch(`${API_URL}/shipments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(shipment)
    });

    if (!response.ok) {
        throw new Error("Impossible de créer l'expédition");
    }

    return await response.json();
}

// Modifier une expédition
export async function updateShipment(id, shipment) {
    const response = await fetch(`${API_URL}/shipments/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(shipment)
    });

    if (!response.ok) {
        throw new Error("Impossible de modifier l'expédition");
    }

    return await response.json();
}

// Supprimer une expédition
export async function deleteShipment(id) {
    const response = await fetch(`${API_URL}/shipments/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Impossible de supprimer l'expédition");
    }

    return true;
}
