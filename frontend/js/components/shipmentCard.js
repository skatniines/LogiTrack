
const icons = {
    total: `<svg viewBox="0 0 24 24"><path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/></svg>`,
    transit: `<svg viewBox="0 0 24 24"><path d="M3 5h11v12H3z"/><path d="M14 9h4l3 4v4h-7z"/><circle cx="7.5" cy="19" r="2"/><circle cx="17.5" cy="19" r="2"/></svg>`,
    delivered: `<svg viewBox="0 0 24 24"><path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7"/><path d="m9 13 2 2 4-4"/></svg>`,
    delayed: `<svg viewBox="0 0 24 24"><path d="M12 3 2 21h20L12 3Z"/><path d="M12 9v5"/><path d="M12 18h.01"/></svg>`,
    pending: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`
};

// Traduire les statuts pour l'affichage
export function getStatusLabel(status) {
    const labels = {
        IN_TRANSIT: "En transit",
        DELIVERED: "Livré",
        DELAYED: "En retard",
        PENDING: "En attente"
    };

    return labels[status] || status;
}

// Créer une ligne du tableau
export function createShipmentRow(shipment) {
    const row = document.createElement("tr");

    const values = [
        shipment.trackingNumber,
        shipment.recipient,
        shipment.carrier,
        getStatusLabel(shipment.status),
        formatDate(shipment.estimatedDelivery),
        shipment.isPriority ? "★ Oui" : "Non"
    ];

    values.forEach((value, index) => {
        const cell = document.createElement("td");
        cell.textContent = value || "—";

        if (index === 3) {
            const status = document.createElement("span");
            status.className = `status ${shipment.status}`;
            status.textContent = getStatusLabel(shipment.status);

            cell.textContent = "";
            cell.appendChild(status);
        }

        row.appendChild(cell);
    });

    // Bouton pour ouvrir les détails
    const actionCell = document.createElement("td");
    const button = document.createElement("button");

    button.textContent = "Voir";
    button.className = "button-secondary";
    button.dataset.id = shipment.id;
    button.dataset.action = "view";

    actionCell.appendChild(button);
    row.appendChild(actionCell);

    return row;
}

// Afficher les expéditions dans un tableau
export function renderShipments(container, shipments) {
    container.textContent = "";

    const table = document.createElement("table");
    table.className = "shipments-table";

    const headers = [
        "N° de suivi",
        "Destinataire",
        "Transporteur",
        "Statut",
        "Livraison estimée",
        "Priorité",
        "Actions"
    ];

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    headers.forEach(header => {
        const th = document.createElement("th");
        th.textContent = header;
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);

    const tbody = document.createElement("tbody");

    shipments.forEach(shipment => {
        tbody.appendChild(createShipmentRow(shipment));
    });

    table.appendChild(thead);
    table.appendChild(tbody);

    container.appendChild(table);
}

// Afficher une date au format français
export function formatDate(date) {
    if (!date) {
        return "—";
    }

    return new Date(date).toLocaleDateString("fr-FR");
}

// Créer une carte statistique avec son icône
export function createStatCard(title, value, type = "total") {
    const card = document.createElement("article");
    card.className = `stat-card ${type}`;

    const icon = document.createElement("div");
    icon.className = "stat-icon";
    icon.innerHTML = icons[type] || icons.total;

    const heading = document.createElement("h3");
    heading.textContent = title;

    const number = document.createElement("p");
    number.textContent = value;

    card.appendChild(icon);
    card.appendChild(heading);
    card.appendChild(number);

    return card;
}
