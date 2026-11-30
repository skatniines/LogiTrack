
import {
    getShipments,
    getShipmentById,
    createShipment,
    updateShipment,
    deleteShipment
} from "./api/shipmentsApi.js";

import {
    renderShipments,
    createStatCard
} from "./components/shipmentCard.js";

import {
    fillShipmentDetails,
    openDetailModal,
    closeDetailModal,
    openNewModal,
    closeNewModal
} from "./components/shipmentModal.js";

import { store } from "./state/store.js";
import { debounce } from "./utils/debounce.js";
import { saveFilters, getFilters } from "./utils/storage.js";

// Nombre d'expéditions affichées par page
const ITEMS_PER_PAGE = 5;

let currentPage = 1;


// ELEMENTS HTML
const shipmentsContainer = document.getElementById("shipments-container");
const statisticsContainer = document.getElementById("statistics-container");
const recentContainer = document.getElementById("recent-shipments-container");
const paginationContainer = document.getElementById("pagination-container");

const searchInput = document.getElementById("search-input");
const statusFilter = document.getElementById("status-filter");
const carrierFilter = document.getElementById("carrier-filter");
const sortFilter = document.getElementById("sort-filter");


// CHARGER LES EXPEDITIONS
async function loadShipments() {
    try {
        const shipments = await getShipments();

        store.setShipments(shipments);

        displayStatistics(shipments);
        displayRecentShipments(shipments);
        fillCarrierFilter(shipments);
        applyFilters();

    } catch (error) {
        console.error(error);

        shipmentsContainer.textContent =
            "Impossible de charger les expéditions. Vérifiez que le serveur fonctionne.";

        statisticsContainer.textContent = "";
    }
}


// AFFICHER LES STATISTIQUES
function displayStatistics(shipments) {
    statisticsContainer.textContent = "";

    // Uniformiser les statuts pour faciliter leur comparaison
    function normalizeStatus(status) {
        return status
            .toUpperCase()
            .trim()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[\s-]+/g, "_");
    }

    // Compter les expéditions selon leur statut
    function countStatus(statuses) {
        return shipments.filter(item =>
            statuses.includes(normalizeStatus(item.status))
        ).length;
    }

    const total = shipments.length;
    const transit = countStatus(["IN_TRANSIT", "EN_TRANSIT"]);
    const delivered = countStatus(["DELIVERED", "LIVRE", "LIVRAISON"]);
    const delayed = countStatus(["DELAYED", "EN_RETARD", "RETARD"]);
    const pending = countStatus(["PENDING", "EN_ATTENTE", "ATTENTE"]);

    const cards = [
        createStatCard("Total colis", total, "total"),
        createStatCard("En transit", transit, "transit"),
        createStatCard("Livrés", delivered, "delivered"),
        createStatCard("En retard", delayed, "delayed"),
        createStatCard("En attente", pending, "pending")
    ];

    cards.forEach(card => {
        statisticsContainer.appendChild(card);
    });
}


// AFFICHER LES 3 DERNIERES EXPEDITIONS
function displayRecentShipments(shipments) {
    recentContainer.textContent = "";

    const recentShipments = shipments.slice(0, 3);

    renderShipments(recentContainer, recentShipments);
}


// REMPLIR LE FILTRE DES TRANSPORTEURS
function fillCarrierFilter(shipments) {
    const selectedCarrier = store.filters.carrier;

    carrierFilter.textContent = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Tous les transporteurs";
    carrierFilter.appendChild(defaultOption);

    const carriers = [...new Set(shipments.map(item => item.carrier))];

    carriers.forEach(carrier => {
        const option = document.createElement("option");
        option.value = carrier;
        option.textContent = carrier;
        carrierFilter.appendChild(option);
    });

    carrierFilter.value = selectedCarrier;
}


// APPLIQUER LES FILTRES
function applyFilters() {
    let shipments = [...store.getShipments()];

    const search = store.filters.search.toLowerCase();

    // Recherche par numéro de suivi ou destinataire
    if (search) {
        shipments = shipments.filter(item =>
            item.trackingNumber.toLowerCase().includes(search) ||
            item.recipient.toLowerCase().includes(search)
        );
    }

    // Filtre par statut
    if (store.filters.status) {
        shipments = shipments.filter(item =>
            item.status === store.filters.status
        );
    }

    // Filtre par transporteur
    if (store.filters.carrier) {
        shipments = shipments.filter(item =>
            item.carrier === store.filters.carrier
        );
    }

    // Tri par date ou priorité
    if (store.filters.sort === "priority") {
        shipments.sort((a, b) => Number(b.isPriority) - Number(a.isPriority));
    } else {
        shipments.sort((a, b) =>
            new Date(a.estimatedDelivery) - new Date(b.estimatedDelivery)
        );
    }

    displayPagination(shipments);
}


// AFFICHER LA PAGINATION
function displayPagination(shipments) {
    paginationContainer.textContent = "";

    const totalPages = Math.ceil(shipments.length / ITEMS_PER_PAGE);

    if (totalPages === 0) {
        shipmentsContainer.textContent = "Aucune expédition trouvée.";
        return;
    }

    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const visibleShipments = shipments.slice(start, start + ITEMS_PER_PAGE);

    renderShipments(shipmentsContainer, visibleShipments);

    for (let page = 1; page <= totalPages; page++) {
        const button = document.createElement("button");

        button.textContent = page;

        if (page === currentPage) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            currentPage = page;
            applyFilters();
        });

        paginationContainer.appendChild(button);
    }
}


// ENREGISTRER UN FILTRE
function updateFilter(name, value) {
    store.setFilter(name, value);

    saveFilters(store.filters);

    currentPage = 1;
    applyFilters();
}


// RESTAURER LES FILTRES
function restoreFilters() {
    const filters = getFilters();

    store.filters = filters;

    searchInput.value = filters.search;
    statusFilter.value = filters.status;
    sortFilter.value = filters.sort;
}


// NAVIGATION ENTRE LES PAGES
document.querySelectorAll("[data-page]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const pageName = link.dataset.page;

        document.querySelectorAll(".page").forEach(page => {
            page.classList.remove("active");
        });

        document.querySelectorAll(".nav-link").forEach(navLink => {
            navLink.classList.remove("active");
        });

        document.getElementById(pageName).classList.add("active");

        document.querySelectorAll(`.nav-link[data-page="${pageName}"]`)
            .forEach(navLink => navLink.classList.add("active"));

        window.location.hash = pageName;
    });
});


// RECHERCHE AVEC DEBOUNCE
searchInput.addEventListener("input", debounce(() => {
    updateFilter("search", searchInput.value);
}, 300));


// CHANGEMENT DES FILTRES
statusFilter.addEventListener("change", () => {
    updateFilter("status", statusFilter.value);
});

carrierFilter.addEventListener("change", () => {
    updateFilter("carrier", carrierFilter.value);
});

sortFilter.addEventListener("change", () => {
    updateFilter("sort", sortFilter.value);
});


// OUVRIR LE FORMULAIRE DE CREATION
document.getElementById("new-shipment-button").addEventListener("click", () => {
    document.getElementById("new-shipment-form").reset();
    document.getElementById("new-shipment-error").textContent = "";
    openNewModal();
});


// FERMER LE FORMULAIRE DE CREATION
document.getElementById("close-new-dialog").addEventListener("click", closeNewModal);
document.getElementById("cancel-new-dialog").addEventListener("click", closeNewModal);


// CREER UNE EXPEDITION
document.getElementById("new-shipment-form").addEventListener("submit", async event => {
    event.preventDefault();

    const shipment = {
        trackingNumber: `TRK-${Date.now()}`,
        recipient: document.getElementById("new-recipient").value.trim(),
        destinationCity: document.getElementById("new-city").value.trim(),
        carrier: document.getElementById("new-carrier").value,
        status: document.getElementById("new-status").value,
        departureDate: document.getElementById("new-departure-date").value,
        estimatedDelivery: document.getElementById("new-estimated-delivery").value,
        isPriority: document.getElementById("new-priority").checked,
        internalNotes: document.getElementById("new-notes").value.trim()
    };

    try {
        await createShipment(shipment);

        closeNewModal();
        await loadShipments();

    } catch (error) {
        document.getElementById("new-shipment-error").textContent = error.message;
    }
});


// DELEGATION D'EVENEMENTS POUR LES BOUTONS VOIR
document.addEventListener("click", async event => {
    const button = event.target.closest('[data-action="view"]');

    if (!button) {
        return;
    }

    try {
        const shipment = await getShipmentById(button.dataset.id);

        fillShipmentDetails(shipment);
        openDetailModal();

    } catch (error) {
        alert(error.message);
    }
});


// FERMER LA FENETRE DE DETAIL
document.getElementById("close-detail-dialog").addEventListener("click", closeDetailModal);
document.getElementById("cancel-detail-dialog").addEventListener("click", closeDetailModal);


// MODIFIER UNE EXPEDITION
document.getElementById("shipment-detail-form").addEventListener("submit", async event => {
    event.preventDefault();

    const id = document.getElementById("detail-id").value;

    const shipment = {
        status: document.getElementById("detail-status").value,
        isPriority: document.getElementById("detail-priority").checked,
        internalNotes: document.getElementById("detail-notes").value.trim()
    };

    try {
        await updateShipment(id, shipment);

        closeDetailModal();
        await loadShipments();

    } catch (error) {
        document.getElementById("detail-error").textContent = error.message;
    }
});


// SUPPRIMER UNE EXPEDITION
document.getElementById("delete-shipment-button").addEventListener("click", async () => {
    const id = document.getElementById("detail-id").value;

    const confirmation = confirm("Voulez-vous vraiment supprimer cette expédition ?");

    if (!confirmation) {
        return;
    }

    try {
        await deleteShipment(id);

        closeDetailModal();
        await loadShipments();

    } catch (error) {
        document.getElementById("detail-error").textContent = error.message;
    }
});


// DEMARRAGE DE L'APPLICATION
restoreFilters();
loadShipments();
