const supabaseUrl = (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url) || "https://ouqgkytallctnptshefo.supabase.co";
const supabaseAnonKey = (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.anonKey) || "sb_publishable_UDhp6lrRgVppuqH6Uu4Izg_zp7T-_WS";
const supabaseHeaders = {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${supabaseAnonKey}`
};
window.supabaseUrl = supabaseUrl;
window.supabaseAnonKey = supabaseAnonKey;
window.supabaseHeaders = supabaseHeaders;

// Replace all direct Supabase interactions with server-side API calls
// Example: Fetch data from server-side endpoint
async function fetchDataFromServer() {
    try {
        const response = await fetch('http://localhost:3000/api/supabase/data');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data from server:', error);
        return [];
    }
}

// Update other functions to use server-side API instead of direct Supabase calls

const seedItems = [
    {
        assetId: "AST000001",
        fundCluster: "01",
        propertyNo: "PROP-2026-001",
        itemClassification: "Computer Equipment",
        itemBrandModel: "Dell Latitude 5440 Laptop",
        serialNo: "DL-5440-9281",
        acquisitionDate: "2026-02-12",
        accountable: "Maria Santos",
        dateIssue: "2026-02-14",
        status: "Assigned",
        remarks: "Serviceable",
        createdAt: "2026-07-22T00:00:00.000Z",
        updatedAt: "2026-07-22T00:00:00.000Z"
    },
    {
        assetId: "AST000002",
        fundCluster: "01",
        propertyNo: "PROP-2026-002",
        itemClassification: "Office Equipment",
        itemBrandModel: "HP LaserJet Pro Printer",
        serialNo: "HP-LJ-3308",
        acquisitionDate: "2026-03-08",
        accountable: "",
        dateIssue: "",
        status: "Available",
        remarks: "Available",
        createdAt: "2026-07-22T00:00:00.000Z",
        updatedAt: "2026-07-22T00:00:00.000Z"
    }
];

const dom = {
    form: document.querySelector("#itemForm"),
    formTitle: document.querySelector("#formTitle"),
    editingId: document.querySelector("#editingId"),
    assetId: document.querySelector("#assetId"),
    propertyClassification: document.querySelector("#propertyClassification"),
    propertyValue: document.querySelector("#propertyValue"),
    propertyClassificationWarningModal: document.querySelector("#propertyClassificationWarningModal"),
    propertyWarningMessage: document.querySelector("#propertyWarningMessage"),
    propertyWarningCloseBtn: document.querySelector("#propertyWarningCloseBtn"),
    fundCluster: document.querySelector("#fundCluster"),
    inventoryType: document.querySelector("#inventoryType"),
    propertyNo: document.querySelector("#propertyNo"),
    semiExpandableNoError: document.querySelector("#semiExpandableNoError"),
    itemClassification: document.querySelector("#itemClassification"),
    itemBrandModel: document.querySelector("#itemBrandModel"),
    serialNo: document.querySelector("#serialNo"),
    acquisitionDate: document.querySelector("#acquisitionDate"),
    accountable: document.querySelector("#accountable"),
    position: document.querySelector("#position"),
    plantillaPosition: document.querySelector("#plantillaPosition"),
    schoolLevel: document.querySelector("#schoolLevel"),
    semiExpandableNo: document.querySelector("#semiExpandableNo"),
    unitValue: document.querySelector("#unitValue"),
    total: document.querySelector("#total"),
    unitMeasurement: document.querySelector("#unitMeasurement"),
    onHand: document.querySelector("#onHand"),
    location: document.querySelector("#location"),
    mooeMonth: document.querySelector("#mooeMonth"),
    mooeYear: document.querySelector("#mooeYear"),
    dateIssue: document.querySelector("#dateIssue"),
    status: document.querySelector("#status"),
    additionalItem: document.querySelector("#additionalItem"),
    remarks: document.querySelector("#remarks"),
    supplierField: document.querySelector("#supplierField"),
    supplier: document.querySelector("#supplier"),
    propertyImagesInput: document.querySelector("#propertyImagesInput"),
    propertyImagesPreview: document.querySelector("#propertyImagesPreview"),
    propertyImagesStatus: document.querySelector("#propertyImagesStatus"),
    table: document.querySelector("#inventoryTable"),
    icsBulkActions: document.querySelector("#icsBulkActions"),
    icsBulkSelectionCount: document.querySelector("#icsBulkSelectionCount"),
    generateSelectedIcsBtn: document.querySelector("#generateSelectedIcsBtn"),
    clearSelectedIcsBtn: document.querySelector("#clearSelectedIcsBtn"),
    icsBatchReview: document.querySelector("#icsBatchReview"),
    icsBatchItems: document.querySelector("#icsBatchItems"),
    icsBatchIcsNoInput: document.querySelector("#icsBatchIcsNoInput"),
    cancelIcsBatchBtn: document.querySelector("#cancelIcsBatchBtn"),
    emptyState: document.querySelector("#emptyState"),
    pagination: document.querySelector("#inventoryPagination"),
    searchInput: document.querySelector("#searchInput"),
    statusFilter: document.querySelector("#statusFilter"),
    qrCode: document.querySelector("#qrCode"),
    qrTitle: document.querySelector("#qrTitle"),
    qrStatus: document.querySelector("#qrStatus"),
    qrDetails: document.querySelector("#qrDetails"),
    totalItems: document.querySelector("#totalItems"),
    icsGenerated: document.querySelector("#icsGenerated"),
    totalRspi: document.querySelector("#totalRspi"),
    repairItems: document.querySelector("#repairItems"),
    qrItems: document.querySelector("#qrItems"),
    portfolioChart: document.querySelector("#portfolioChart"),
    portfolioLegend: document.querySelector("#portfolioLegend"),
    statusBars: document.querySelector("#statusBars"),
    statusLineChart: document.querySelector("#statusLineChart"),
    statusChartLegend: document.querySelector("#statusChartLegend"),
    qrCoverage: document.querySelector("#qrCoverage"),
    recentAssets: document.querySelector("#recentAssets"),
    accountablePersonChart: document.querySelector("#accountablePersonChart"),
    accountablePersonFilter: document.querySelector("#accountablePersonFilter"),
    accountablePersonCardBody: document.querySelector("#accountablePersonCardBody"),
    accountablePersonTotal: document.querySelector("#accountablePersonTotal"),
    physicalReport: document.querySelector("#physicalReport"),
    allAssetsTable: document.querySelector("#allAssetsTable"),
    assetCount: document.querySelector("#assetCount"),
    assetDatabaseSearch: document.querySelector("#assetDatabaseSearch"),
    reportInventoryType: document.querySelector("#reportInventoryType, #reportType"),
    reportPropertyClassification: document.querySelector("#reportPropertyClassification"),
    reportFundCluster: document.querySelector("#reportFundCluster"),
    reportAsOf: document.querySelector("#reportAsOf"),
    generatePdfBtn: document.querySelector("#generatePdfBtn"),
    certifiedCorrectedBy: document.querySelector("#certifiedCorrectedBy"),
    approvedBy: document.querySelector("#approvedBy"),
    verifiedBy: document.querySelector("#verifiedBy"),
    newItemBtnInline: document.querySelector("#newItemBtnInline"),
    resetFormBtn: document.querySelector("#resetFormBtn"),
    downloadQrBtn: document.querySelector("#downloadQrBtn"),
    openQrLinkBtn: document.querySelector("#openQrLinkBtn"),
    qrPrevBtn: document.querySelector(".qr-prev-button"),
    qrNextBtn: document.querySelector(".qr-next-button"),
    qrHistoryTable: document.querySelector("#qrHistoryTable"),
    qrHistorySearchInput: document.querySelector("#qrHistorySearchInput"),
    qrHistoryPagination: document.querySelector("#qrHistoryPagination"),
    qrHistoryEmptyState: document.querySelector("#qrHistoryEmptyState"),
    icsSlipPagination: document.querySelector("#icsSlipPagination"),
    icsSlipSearchInput: document.querySelector("#icsSlipSearchInput"),
    rspiSlipPagination: document.querySelector("#rspiSlipPagination"),
    rspiSlipSearchInput: document.querySelector("#rspiSlipSearchInput"),
    toast: document.querySelector("#toast"),
    databaseStatus: document.querySelector("#databaseStatus"),
    databaseMessage: document.querySelector("#databaseMessage"),
    schoolLevelChart: document.querySelector("#schoolLevelChart"),
    acquisitionYearChart: document.querySelector("#acquisitionYearChart"),
    acquisitionYearFilter: document.querySelector("#acquisitionYearFilter"),
    acquisitionYearContainer: document.querySelector("#acquisitionYearContainer"),
    acquisitionYearTotal: document.querySelector("#acquisitionYearTotal"),
    acquisitionYearViewAll: document.querySelector("#acquisitionYearViewAll"),
    issuanceYearFilter: document.querySelector("#issuanceYearFilter"),
    issuanceYearContainer: document.querySelector("#issuanceYearContainer"),
    issuanceYearTotal: document.querySelector("#issuanceYearTotal"),
    issuanceYearViewAll: document.querySelector("#issuanceYearViewAll"),
    maintenanceRequestsFilter: document.querySelector("#maintenanceRequestsFilter"),
    maintenanceRequestsContainer: document.querySelector("#maintenanceRequestsContainer"),
    maintenanceRequestsTotal: document.querySelector("#maintenanceRequestsTotal"),
    maintenanceRequestsViewAll: document.querySelector("#maintenanceRequestsViewAll"),
    propertyCategoryFilter: document.querySelector("#propertyCategoryFilter"),
    propertyCategorySvg: document.querySelector("#propertyCategorySvg"),
    propertyCategoryTotal: document.querySelector("#propertyCategoryTotal"),
    propertyCategoryLegend: document.querySelector("#propertyCategoryLegend"),
    propertyCategoryViewAll: document.querySelector("#propertyCategoryViewAll"),
    dateIssueYearChart: document.querySelector("#dateIssueYearChart"),
    acquisitionYearMini: document.querySelector("#acquisitionYearMini"),
    dateIssueYearMini: document.querySelector("#dateIssueYearMini"),
    addClassificationBtn: document.querySelector("#addClassificationBtn"),
    addStatusBtn: document.querySelector("#addStatusBtn"),
    deleteClassificationBtn: document.querySelector("#deleteClassificationBtn"),
    deleteStatusBtn: document.querySelector("#deleteStatusBtn"),
    personnelStatTotal: document.querySelector("#personnelStatTotal"),
    personnelStatElem: document.querySelector("#personnelStatElem"),
    personnelStatSec: document.querySelector("#personnelStatSec"),
    personnelStatAdmin: document.querySelector("#personnelStatAdmin"),
    personnelStatAlive: document.querySelector("#personnelStatAlive")
};

const themeStorageKey = "spis-theme";
const storageKey = "propertyInventoryItems";
const classificationStorageKey = "propertyInventoryClassifications";

let items = [];
let selectedId = null;
let classificationOptions = [];
let statusOptions = [];
let teacherOptions = [];
let signatoryOptions = [];
let signatoryEntries = [];
let managedSignatories = [];
let signatoryLoadFailed = false;
const propertyImageBucket = "property-images";
const propertyImageLimit = 5;
const propertyImageMaxBytes = 3 * 1024 * 1024;
const allowedPropertyImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const propertyImagesByAsset = new Map();
let pendingPropertyImages = [];
let removedPropertyImageIds = new Set();
let primaryPropertyImageKey = "";
let activePropertyImageAssetId = "";
let canOpenClassificationModal = false;
let canOpenStatusModal = false;
let inventoryPage = 1;
const inventoryCustodianSlipStorageKey = "propertyInventoryCustodianSlips";
const rspiReportStorageKey = "propertyInventoryRspiReports";
const qrDownloadHistoryStorageKey = "propertyInventoryQrDownloadHistory";
const qrDownloadedFileNamesStorageKey = "propertyInventoryQrDownloadedFileNames";
let inventoryCustodianSlips = [];
const selectedIcsAssetIds = new Set();
let icsBatchItems = [];
let isIcsBatchMode = false;
const collapsedIcsSlipGroups = new Set();
let rspiReports = [];
let activeRspiReportId = "";
let qrDownloadHistory = [];
let icsSlipPage = 1;
const icsSlipPageSize = 10;
let qrHistoryPage = 1;
const qrHistoryPageSize = 10;
const inventoryRowsPerPage = 12;
let isRefreshingStatusOptions = false;
let isStatusSelectionLocked = false;
let isRefreshingClassificationOptions = false;
let isClassificationSelectionLocked = false;
let usingRemoteBackend = false;

function loadPersistedClassifications() {
    try {
        const raw = localStorage.getItem(classificationStorageKey);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed.map((item) => String(item || "").trim()).filter(Boolean) : [];
    } catch {
        return [];
    }
}

function savePersistedClassifications(options) {
    try {
        localStorage.setItem(classificationStorageKey, JSON.stringify(options || []));
    } catch {
        // ignore storage failures
    }
}

function sortClassificationValues(values) {
    return [...new Set((values || []).map((value) => String(value || "").trim()).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
}

function sortStatusValues(values) {
    return [...new Set((values || []).map((value) => String(value || "").trim()).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
}

function fallbackItems() {
    try {
        const raw = localStorage.getItem(storageKey);
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed) && parsed.length) {
            return parsed.map((item) => ({
                ...item,
                total: item.total != null && item.total !== "" ? formatTotalDisplay(item.total) : ""
            }));
        }
    } catch {
        // ignore parse errors
    }
    return seedItems.map((item) => ({
        ...item,
        total: item.total != null && item.total !== "" ? formatTotalDisplay(item.total) : ""
    }));
}

async function loadClassificationOptions() {
    let remoteClassifications = [];

    try {
        const response = await fetch(`${supabaseUrl}/rest/v1/classifications?select=classification_name`, {
            headers: supabaseHeaders
        });

        if (response.ok) {
            const rows = await response.json();
            remoteClassifications = sortClassificationValues((rows || []).map((row) => String(row.classification_name || row.name || row.label || "").trim()).filter(Boolean));
        } else {
            console.error("Unable to load classification options from Supabase: HTTP", response.status);
        }
    } catch (error) {
        console.error("Unable to load classification options from Supabase:", error);
    }

    classificationOptions = sortClassificationValues([...loadPersistedClassifications(), ...remoteClassifications]);
    populateClassificationOptions(classificationOptions);
    return classificationOptions;
}

function populateStatusOptions(options) {
    isRefreshingStatusOptions = true;
    isStatusSelectionLocked = true;
    const currentValue = (dom.status && dom.status.value || "").trim();
    const values = sortStatusValues(options || []);
    const shouldPreserveValue = currentValue && currentValue !== "__add_new__" && values.includes(currentValue);

    if (currentValue && currentValue !== "__add_new__" && !values.includes(currentValue)) {
        values.unshift(currentValue);
        values.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
    }

    dom.status.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select";
    dom.status.appendChild(placeholder);

    values.forEach((value) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        dom.status.appendChild(option);
    });

    if (shouldPreserveValue) {
        dom.status.value = currentValue;
    } else {
        dom.status.selectedIndex = 0;
        dom.status.value = "";
    }

    window.setTimeout(() => {
        isRefreshingStatusOptions = false;
        isStatusSelectionLocked = false;
    }, 0);
}

async function loadTeacherOptions() {
    teacherOptions = [];

    try {
        const response = await fetch(`${supabaseUrl}/rest/v1/school_teacher?select=teacher_name,plantilla_position,school_level`, {
            headers: supabaseHeaders
        });

        if (!response.ok) throw new Error("Unable to load teacher options from Supabase.");

        const rows = await response.json();
        teacherOptions = (rows || [])
            .map((row) => ({
                name: String(row.teacher_name || row.name || row.full_name || "").trim(),
                position: String(row.plantilla_position || "").trim(),
                plantillaPosition: String(row.plantilla_position || "").trim(),
                schoolLevel: String(row.school_level || row.schoolLevel || row.schoollevel || "").trim()
            }))
            .filter((row) => row.name)
            .sort((first, second) => first.name.localeCompare(second.name, undefined, { sensitivity: "base" }));
    } catch (error) {
        console.error(error);
        teacherOptions = [];
    }

    const currentValue = dom.accountable.value.trim();
    const names = teacherOptions.map((teacher) => teacher.name).filter(Boolean).sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
    const shouldPreserveValue = currentValue && names.includes(currentValue);

    if (currentValue && !names.includes(currentValue)) {
        names.unshift(currentValue);
    }

    dom.accountable.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select teacher";
    dom.accountable.appendChild(placeholder);

    names.forEach((name) => {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        dom.accountable.appendChild(option);
    });

    if (shouldPreserveValue) {
        dom.accountable.value = currentValue;
    } else if (currentValue) {
        dom.accountable.value = currentValue;
    } else {
        dom.accountable.selectedIndex = 0;
        dom.accountable.value = "";
    }

    applySelectedTeacherDetails();
    populateIcsReceivedByDropdown();
}

async function loadSignatoryOptions() {
    signatoryOptions = [];
    signatoryEntries = [];
    managedSignatories = [];
    signatoryLoadFailed = false;

    try {
        let response = await fetch(`${supabaseUrl}/rest/v1/signatories?select=signatory,position,assumption_date&order=signatory.asc`, {
            headers: supabaseHeaders
        });

        if (!response.ok) {
            response = await fetch(`${supabaseUrl}/rest/v1/signatories?select=signatory,position&order=signatory.asc`, {
                headers: supabaseHeaders
            });
        }
        if (!response.ok) throw new Error("Unable to load signatory options from Supabase.");

        const rows = await response.json();
        managedSignatories = (rows || [])
            .map((row) => ({
                name: String(row.signatory || "").trim(),
                position: String(row.position || "").trim(),
                assumptionDate: String(row.assumption_date || "").trim()
            }))
            .filter((entry) => entry.name);
        signatoryEntries = managedSignatories;

        signatoryOptions = [...new Set(signatoryEntries.map((entry) => entry.name))]
            .sort((first, second) => first.localeCompare(second, undefined, { sensitivity: "base" }));
    } catch (error) {
        console.error(error);
        signatoryLoadFailed = true;
    }

    renderManagedSignatories();

    if (signatoryOptions.length === 0) {
        const defaultList = [
            { name: "Dr. Juan Dela Cruz", position: "School Principal IV", assumptionDate: "" },
            { name: "Maria Santos", position: "School Property Custodian", assumptionDate: "" },
            { name: "Engr. Roberto Reyes", position: "Division Property Inspector", assumptionDate: "" },
            { name: "Ana Patricia Cruz", position: "Inventory Committee Chair", assumptionDate: "" },
            { name: "Mark Anthony Mendoza", position: "Supply Officer II", assumptionDate: "" }
        ];
        if (Array.isArray(teacherOptions) && teacherOptions.length) {
            teacherOptions.forEach((teacher) => {
                if (teacher.name && !defaultList.some(e => e.name.toLowerCase() === teacher.name.toLowerCase())) {
                    defaultList.push({ name: teacher.name, position: teacher.position || "Teacher", assumptionDate: "" });
                }
            });
        }
        signatoryEntries = defaultList;
        signatoryOptions = [...new Set(defaultList.map(e => e.name))].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
    }

    [dom.certifiedCorrectedBy, dom.approvedBy, dom.verifiedBy].forEach((select) => {
        if (!select) return;
        const currentValue = select.value;
        select.innerHTML = `<option value="" selected>Select signatory</option>${signatoryOptions
            .map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("")}`;
        if (currentValue && signatoryOptions.includes(currentValue)) {
            select.value = currentValue;
        } else {
            select.value = "";
        }
    });

    populateIcsReceivedFromDropdown();
    populateIcsReceivedByDropdown();
    if (typeof updateReportLiveMeta === "function") {
        updateReportLiveMeta();
    }
    if (typeof populateRspiSignatories === "function") {
        populateRspiSignatories();
    }
}

function renderManagedSignatories() {
    const list = document.getElementById("signatoriesList");
    const status = document.getElementById("signatoryManagementStatus");
    if (!list || !status) return;

    list.replaceChildren();
    if (signatoryLoadFailed) {
        status.textContent = "Unable to load signatories from the database.";
        status.className = "text-xs font-semibold text-red-600 mt-3";
        return;
    }

    status.textContent = managedSignatories.length
        ? `${managedSignatories.length} ${managedSignatories.length === 1 ? "signatory" : "signatories"} saved`
        : "No signatories saved yet.";
    status.className = "text-xs font-semibold text-slate-500 mt-3";

    managedSignatories.forEach((entry) => {
        const row = document.createElement("li");
        row.className = "flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-3 py-2";

        const name = document.createElement("span");
        name.className = "min-w-0 break-words text-sm font-medium text-slate-700";
        name.textContent = entry.position ? `${entry.name} — ${entry.position}` : entry.name;

        const actions = document.createElement("div");
        actions.className = "flex shrink-0 items-center gap-1";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-[#004c87] hover:bg-blue-50";
        editButton.dataset.editSignatory = entry.name;
        editButton.setAttribute("aria-label", `Edit ${entry.name}`);
        editButton.textContent = "Edit";

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "shrink-0 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50";
        removeButton.dataset.deleteSignatory = entry.name;
        removeButton.setAttribute("aria-label", `Remove ${entry.name}`);
        removeButton.textContent = "Remove";

        actions.append(editButton, removeButton);
        row.append(name, actions);
        list.appendChild(row);
    });
}

function beginManagedSignatoryEdit(name) {
    const entry = managedSignatories.find((signatory) => signatory.name === name);
    const list = document.getElementById("signatoriesList");
    if (!entry || !list) return;

    const row = Array.from(list.children).find((item) => (
        item.querySelector("[data-edit-signatory]")?.dataset.editSignatory === name
    ));
    if (!row) return;

    row.replaceChildren();
    row.className = "rounded-lg border border-slate-200 p-3";

    const form = document.createElement("form");
    form.className = "grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)_auto]";
    form.dataset.signatoryEditForm = name;

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.required = true;
    nameInput.maxLength = 160;
    nameInput.value = entry.name;
    nameInput.setAttribute("aria-label", "Signatory name");
    nameInput.className = "w-full";

    const positionInput = document.createElement("input");
    positionInput.type = "text";
    positionInput.maxLength = 160;
    positionInput.value = entry.position || "";
    positionInput.setAttribute("aria-label", "Position");
    positionInput.className = "w-full";

    const assumptionDateInput = document.createElement("input");
    assumptionDateInput.type = "date";
    assumptionDateInput.value = entry.assumptionDate || "";
    assumptionDateInput.setAttribute("aria-label", "Date of Assumption");
    assumptionDateInput.className = "w-full";

    const actions = document.createElement("div");
    actions.className = "flex items-center gap-1";

    const saveButton = document.createElement("button");
    saveButton.type = "submit";
    saveButton.className = "rounded-md px-2 py-1 text-xs font-semibold text-green-700 hover:bg-green-50";
    saveButton.textContent = "Save";

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.className = "rounded-md px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100";
    cancelButton.dataset.cancelSignatoryEdit = "";
    cancelButton.textContent = "Cancel";

    actions.append(saveButton, cancelButton);
    form.append(nameInput, positionInput, assumptionDateInput, actions);
    row.appendChild(form);
    nameInput.focus();
    nameInput.select();
}

async function saveManagedSignatoryEdit(form) {
    if (!form.reportValidity()) return;

    const originalName = form.dataset.signatoryEditForm;
    const entry = managedSignatories.find((signatory) => signatory.name === originalName);
    const status = document.getElementById("signatoryManagementStatus");
    const nameInput = form.querySelector('input[aria-label="Signatory name"]');
    const positionInput = form.querySelector('input[aria-label="Position"]');
    const assumptionDateInput = form.querySelector('input[aria-label="Date of Assumption"]');
    const signatory = (nameInput?.value || "").trim();
    const position = (positionInput?.value || "").trim();
    const assumptionDate = (assumptionDateInput?.value || "").trim();
    if (!entry || !status || !signatory) return;

    if (managedSignatories.some((item) => (
        item.name !== originalName &&
        item.name.localeCompare(signatory, undefined, { sensitivity: "base" }) === 0
    ))) {
        status.textContent = "That signatory is already saved.";
        status.className = "text-xs font-semibold text-red-600 mt-3";
        nameInput?.focus();
        return;
    }

    const saveButton = form.querySelector('button[type="submit"]');
    if (saveButton) saveButton.disabled = true;
    status.textContent = "Updating signatory...";
    status.className = "text-xs font-semibold text-slate-500 mt-3";

    try {
        const filters = new URLSearchParams({ signatory: `eq.${originalName}` });
        const response = await fetch(`${supabaseUrl}/rest/v1/signatories?${filters.toString()}`, {
            method: "PATCH",
            headers: {
                ...supabaseHeaders,
                "Content-Type": "application/json",
                Prefer: "return=minimal"
            },
            body: JSON.stringify({ signatory, position, assumption_date: assumptionDate || null })
        });
        if (!response.ok) {
            throw new Error(`Unable to update signatory (HTTP ${response.status}): ${await response.text()}`);
        }

        await loadSignatoryOptions();
        if (!signatoryLoadFailed) {
            status.textContent = "Signatory updated.";
            status.className = "text-xs font-semibold text-green-600 mt-3";
        }
    } catch (error) {
        console.error(error);
        status.textContent = "Could not update signatory. Check database permissions and try again.";
        status.className = "text-xs font-semibold text-red-600 mt-3";
        if (saveButton) saveButton.disabled = false;
    }
}

async function saveManagedSignatory(event) {
    event.preventDefault();
    const form = document.getElementById("signatoryManagementForm");
    const input = document.getElementById("signatoryNameInput");
    const positionInput = document.getElementById("signatoryPositionInput");
    const assumptionDateInput = document.getElementById("signatoryAssumptionDateInput");
    const button = document.getElementById("saveSignatoryBtn");
    const status = document.getElementById("signatoryManagementStatus");
    const signatory = (input?.value || "").trim();
    const position = (positionInput?.value || "").trim();
    const assumptionDate = (assumptionDateInput?.value || "").trim();
    if (!form || !input || !status || !form.reportValidity() || !signatory) return;

    if (managedSignatories.some((entry) => entry.name.localeCompare(signatory, undefined, { sensitivity: "base" }) === 0)) {
        status.textContent = "That signatory is already saved.";
        status.className = "text-xs font-semibold text-red-600 mt-3";
        input.focus();
        return;
    }

    if (button) button.disabled = true;
    status.textContent = "Saving signatory...";
    status.className = "text-xs font-semibold text-slate-500 mt-3";
    try {
        const response = await fetch(`${supabaseUrl}/rest/v1/signatories`, {
            method: "POST",
            headers: {
                ...supabaseHeaders,
                "Content-Type": "application/json",
                Prefer: "return=representation"
            },
            body: JSON.stringify([{ signatory, position, assumption_date: assumptionDate || null }])
        });
        if (!response.ok) {
            throw new Error(`Unable to save signatory (HTTP ${response.status}): ${await response.text()}`);
        }

        input.value = "";
        if (positionInput) positionInput.value = "";
        if (assumptionDateInput) assumptionDateInput.value = "";
        await loadSignatoryOptions();
        if (!signatoryLoadFailed) {
            status.textContent = "Signatory saved.";
            status.className = "text-xs font-semibold text-green-600 mt-3";
        }
    } catch (error) {
        console.error(error);
        status.textContent = "Could not save signatory. Check database permissions and try again.";
        status.className = "text-xs font-semibold text-red-600 mt-3";
    } finally {
        if (button) button.disabled = false;
    }
}

async function removeManagedSignatory(name) {
    const entry = managedSignatories.find((signatory) => signatory.name === name);
    const status = document.getElementById("signatoryManagementStatus");
    if (!entry || !status) return;

    const confirmed = await showConfirmDialog({
        title: "Remove Signatory",
        message: `Remove ${entry.name} from the signatory list? Existing documents will not be changed.`,
        confirmText: "Remove"
    });
    if (!confirmed) return;

    status.textContent = "Removing signatory...";
    status.className = "text-xs font-semibold text-slate-500 mt-3";
    try {
        const filters = new URLSearchParams({ signatory: `eq.${entry.name}` });
        const response = await fetch(`${supabaseUrl}/rest/v1/signatories?${filters.toString()}`, {
            method: "DELETE",
            headers: supabaseHeaders
        });
        if (!response.ok) {
            throw new Error(`Unable to remove signatory (HTTP ${response.status}): ${await response.text()}`);
        }
        await loadSignatoryOptions();
        if (!signatoryLoadFailed) {
            status.textContent = "Signatory removed.";
            status.className = "text-xs font-semibold text-green-600 mt-3";
        }
    } catch (error) {
        console.error(error);
        status.textContent = "Could not remove signatory. Check database permissions and try again.";
        status.className = "text-xs font-semibold text-red-600 mt-3";
    }
}

function populateIcsReceivedFromDropdown() {
    const select = document.querySelector("#icsReceivedFrom");
    if (!select) return;

    const currentValue = select.value;
    const unavailableOption = signatoryLoadFailed
        ? `<option value="" disabled>Signatories table unavailable</option>`
        : "";
    select.innerHTML = `${unavailableOption}<option value="">Select signatory</option>${signatoryOptions
        .map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("")}`;

    if (currentValue && !signatoryOptions.includes(currentValue)) {
        const customOpt = document.createElement("option");
        customOpt.value = currentValue;
        customOpt.textContent = currentValue;
        select.appendChild(customOpt);
    }
    if (currentValue) select.value = currentValue;
}

function populateIcsReceivedByDropdown() {
    const select = document.querySelector("#icsReceivedBy");
    if (!select) return;

    const currentValue = select.value;
    const allNames = [...new Set(teacherOptions.map((teacher) => teacher.name).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));

    select.innerHTML = `<option value="">Select recipient</option>${allNames
        .map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("")}`;

    if (currentValue && allNames.includes(currentValue)) select.value = currentValue;
}

async function loadInventoryTypeOptions() {
    const currentValue = dom.inventoryType.value.trim();
    let values = [];

    try {
        const response = await fetch(`${supabaseUrl}/rest/v1/inventory_item?select=inventory_item_type`, {
            headers: supabaseHeaders
        });

        if (!response.ok) throw new Error("Unable to load inventory item types from Supabase.");

        const rows = await response.json();
        values = [...new Set((rows || [])
            .map((row) => String(row.inventory_item_type || "").trim())
            .filter(Boolean))]
            .sort((first, second) => first.localeCompare(second, undefined, { sensitivity: "base" }));
    } catch (error) {
        console.error(error);
    }

    if (currentValue && !values.includes(currentValue)) {
        values.unshift(currentValue);
    }

    dom.inventoryType.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select item type";
    dom.inventoryType.appendChild(placeholder);

    values.forEach((value) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        dom.inventoryType.appendChild(option);
    });

    dom.inventoryType.value = currentValue;

    if (typeof loadReportInventoryTypeDropdown === "function") {
        try { loadReportInventoryTypeDropdown(); } catch (e) {}
    }
}

function populateStatusFilterOptions(options) {
    const values = sortStatusValues(options || []);
    dom.statusFilter.innerHTML = "";

    const allOption = document.createElement("option");
    allOption.value = "All";
    allOption.textContent = "All Status";
    dom.statusFilter.appendChild(allOption);

    values.forEach((value) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        dom.statusFilter.appendChild(option);
    });
}

function getStatusValueFromRow(row) {
    if (!row || typeof row !== "object") return "";
    return String(row.status_name || row.status || row.name || row.label || "").trim();
}

async function loadStatusOptions() {
    let remoteStatuses = [];

    try {
        const response = await fetch(`${supabaseUrl}/rest/v1/statuses?select=status_name`, {
            headers: supabaseHeaders
        });

        if (response.ok) {
            const rows = await response.json();
            remoteStatuses = sortStatusValues((rows || []).map((row) => getStatusValueFromRow(row)).filter(Boolean));
        } else {
            console.error("Unable to load status options from Supabase: HTTP", response.status);
        }
    } catch (error) {
        console.error("Unable to load status options from Supabase:", error);
    }

    statusOptions = remoteStatuses;
    populateStatusOptions(statusOptions);
    populateStatusFilterOptions(statusOptions);

    return statusOptions;
}

const defaultIcsEntityName = "Basilan National High School - Night";

async function loadSchoolNameOptions() {
    const entitySelect = document.querySelector("#icsEntityName");
    if (!entitySelect) return [];

    const currentValue = entitySelect.value.trim();
    let schoolNames = [];

    try {
        const response = await fetch(`${supabaseUrl}/rest/v1/school_details?select=school_name&order=school_name.asc`, {
            headers: supabaseHeaders
        });

        if (!response.ok) {
            throw new Error(`Unable to load school names: HTTP ${response.status}`);
        }

        const rows = await response.json();
        schoolNames = [...new Set((rows || [])
            .map((row) => String(row.school_name || "").trim())
            .filter(Boolean))];
    } catch (error) {
        console.warn("Unable to load school names from Supabase, using local school list:", error);
    }

    if (schoolNames.length === 0 && Array.isArray(allSchoolsList) && allSchoolsList.length > 0) {
        schoolNames = [...new Set(allSchoolsList.map((s) => String(s.school_name || "").trim()).filter(Boolean))];
    }
    if (!schoolNames.includes(defaultIcsEntityName)) {
        schoolNames.unshift(defaultIcsEntityName);
    }

    entitySelect.innerHTML = '<option value="">Select school</option>';
    schoolNames.forEach((schoolName) => {
        const option = document.createElement("option");
        option.value = schoolName;
        option.textContent = schoolName;
        entitySelect.appendChild(option);
    });

    if (currentValue && !schoolNames.includes(currentValue)) {
        const legacyOption = document.createElement("option");
        legacyOption.value = currentValue;
        legacyOption.textContent = currentValue;
        entitySelect.appendChild(legacyOption);
    }

    entitySelect.value = currentValue || defaultIcsEntityName;

    const rspiEntitySelect = document.querySelector("#rspiEntityName");
    if (rspiEntitySelect) {
        const curRspiVal = rspiEntitySelect.value.trim();
        rspiEntitySelect.innerHTML = '<option value="">Select school</option>';
        schoolNames.forEach((schoolName) => {
            const opt = document.createElement("option");
            opt.value = schoolName;
            opt.textContent = schoolName;
            rspiEntitySelect.appendChild(opt);
        });
        if (curRspiVal && schoolNames.includes(curRspiVal)) {
            rspiEntitySelect.value = curRspiVal;
        } else if (activeSchoolRecord && activeSchoolRecord.school_name && schoolNames.includes(activeSchoolRecord.school_name)) {
            rspiEntitySelect.value = activeSchoolRecord.school_name;
        } else if (rspiEntitySelect.options.length > 1) {
            rspiEntitySelect.selectedIndex = 1;
        }
    }

    return schoolNames;
}

const defaultSchoolRecord = {
    id: 1,
    school_name: "Geras Integrated School",
    school_id: "500243",
    school_logo_url: "images/geras_logo.png"
};

let allSchoolsList = [{ ...defaultSchoolRecord }];
let currentSchoolId = 1;
let activeSchoolRecord = { ...defaultSchoolRecord };
// Holds the current logo URL for the school being edited (used when no new file is uploaded)
let currentSchoolLogoUrl = "images/geras_logo.png";
// Utility: compress an image file to stay under a size limit (default 500 KB)
async function compressImage(file, maxSizeKB = 500) {
    if (!file.type.startsWith('image/')) return file;
    const img = document.createElement('img');
    const url = URL.createObjectURL(file);
    img.src = url;
    await new Promise((res) => (img.onload = res));
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    // Preserve aspect ratio, limit dimensions to 1024px max for either side
    const maxDim = 1024;
    let { width, height } = img;
    if (width > height && width > maxDim) {
        height = Math.round((height * maxDim) / width);
        width = maxDim;
    } else if (height > maxDim) {
        width = Math.round((width * maxDim) / height);
        height = maxDim;
    }
    canvas.width = width;
    canvas.height = height;
    ctx.drawImage(img, 0, 0, width, height);
    let quality = 0.9;
    let blob = await new Promise((res) => canvas.toBlob(res, file.type, quality));
    // Reduce quality iteratively until under limit or quality too low
    while (blob && blob.size / 1024 > maxSizeKB && quality > 0.2) {
        quality -= 0.1;
        blob = await new Promise((res) => canvas.toBlob(res, file.type, quality));
    }
    URL.revokeObjectURL(url);
    // If still too large, return original file (will be rejected later)
    return blob || file;
}

function updateSchoolDisplayBadges(name, id) {
    if (name) {
        document.querySelectorAll("#sidebarSchoolName, #mobileSchoolName, .school-name-display").forEach((el) => {
            el.textContent = name;
            el.title = name;
        });
    }
    if (id !== undefined && id !== null && id !== "") {
        document.querySelectorAll("#sidebarSchoolId, #mobileSchoolId, .school-id-display").forEach((el) => {
            el.textContent = String(id);
        });
    }
}

function updateActiveBadgeState(school) {
    const badge = document.getElementById("activeSchoolBadge");
    if (!badge) return;
    const isActive = Boolean(
        activeSchoolRecord && school &&
        (activeSchoolRecord.id && school.id ? String(activeSchoolRecord.id) === String(school.id) : activeSchoolRecord.school_name === school.school_name)
    );
    badge.textContent = isActive ? "Active in Sidebar" : "";
    badge.style.display = isActive ? "" : "none";

    // Update sidebar logo if the school is active (or when initializing)
    const logoImg = document.getElementById("sidebarSchoolLogo");
    const mobileLogoImg = document.getElementById("mobileSidebarSchoolLogo");
    if (logoImg) {
        const logoUrl = (school && school.school_logo_url) ? school.school_logo_url : logoImg.getAttribute("data-default-src") || "";
        logoImg.src = logoUrl;
    }
    if (mobileLogoImg) {
        const logoUrl = (school && school.school_logo_url) ? school.school_logo_url : mobileLogoImg.getAttribute("data-default-src") || "";
        mobileLogoImg.src = logoUrl;
    }
    if (isActive) {
        badge.style.display = "inline-flex";
        badge.style.background = "#ecfdf5";
        badge.style.color = "#047857";
        badge.style.border = "1px solid #a7f3d0";
        badge.innerHTML = '<span style="width: 6px; height: 6px; border-radius: 50%; background: #10b981; display: inline-block;"></span> Active in Sidebar';
    } else {
        badge.style.display = "inline-flex";
        badge.style.background = "#f1f5f9";
        badge.style.color = "#64748b";
        badge.style.border = "1px solid #cbd5e1";
        badge.innerHTML = '<span style="width: 6px; height: 6px; border-radius: 50%; background: #94a3b8; display: inline-block;"></span> Not Active in Sidebar';
    }
}

function populateSchoolDropdown() {
    const selector = document.getElementById("schoolSelectDropdown");
    if (!selector) return;

    selector.innerHTML = "";

    if (allSchoolsList.length === 0) {
        const defaultOpt = document.createElement("option");
        defaultOpt.value = "";
        defaultOpt.textContent = "-- No saved schools found --";
        selector.appendChild(defaultOpt);
        return;
    }

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "-- Choose a School --";
    selector.appendChild(placeholder);

    allSchoolsList.forEach((school) => {
        const opt = document.createElement("option");
        opt.value = String(school.id);
        const isActive = activeSchoolRecord && (
            (activeSchoolRecord.id && String(activeSchoolRecord.id) === String(school.id)) ||
            (activeSchoolRecord.school_name === school.school_name)
        );
        opt.textContent = `${school.school_name} (ID: ${school.school_id})${isActive ? " ★ [Active in Sidebar]" : ""}`;
        selector.appendChild(opt);
    });

    if (currentSchoolId) {
        selector.value = String(currentSchoolId);
    } else if (activeSchoolRecord && activeSchoolRecord.id) {
        selector.value = String(activeSchoolRecord.id);
    }
}

function handleSchoolDropdownChange(e) {
    const selectedId = e.target.value;
    const nameInput = document.getElementById("aboutSchoolName");
    const idInput = document.getElementById("aboutSchoolId");
    const statusElem = document.getElementById("schoolDetailsStatus");

    if (!selectedId) {
        handleAddNewSchool();
        return;
    }

        const school = allSchoolsList.find((s) => String(s.id) === String(selectedId));
        if (school) {
            currentSchoolId = school.id;
            if (nameInput) nameInput.value = school.school_name || "";
            if (idInput) idInput.value = school.school_id ?? "";
            updateActiveBadgeState(school);

            // Update logo previews for the selected school
            const logoImg = document.getElementById("sidebarSchoolLogo");
            const mobileLogoImg = document.getElementById("mobileSidebarSchoolLogo");
            const previewImg = document.getElementById("schoolLogoPreview");
            
            const logoToDisplay = school.school_logo_url || "images/geras_logo.png";

            if (previewImg) previewImg.src = logoToDisplay;

            // Populate the selected school's name, ID, and logo image in sidebar
            updateSchoolDisplayBadges(school.school_name, school.school_id);
            if (logoImg) logoImg.src = logoToDisplay;
            if (mobileLogoImg) mobileLogoImg.src = logoToDisplay;

            // Keep the URL for later save operations
            currentSchoolLogoUrl = school.school_logo_url || "";

            const isActive = activeSchoolRecord && (
                (activeSchoolRecord.id && String(activeSchoolRecord.id) === String(school.id)) ||
                (activeSchoolRecord.school_name === school.school_name)
            );

            if (statusElem) {
                statusElem.textContent = isActive
                    ? "✓ Currently displayed in sidebar"
                    : `Loaded ${school.school_name}. Click 'Select for Sidebar' to activate.`;
                statusElem.style.color = isActive ? "#16a34a" : "#475569";
            }
        }
}

function handleSchoolLogoFileChange(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showToast("Please select a valid image file.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function (evt) {
        const dataUrl = evt.target.result;
        currentSchoolLogoUrl = dataUrl;

        const previewImg = document.getElementById("schoolLogoPreview");
        const logoImg = document.getElementById("sidebarSchoolLogo");
        const mobileLogoImg = document.getElementById("mobileSidebarSchoolLogo");

        if (previewImg) previewImg.src = dataUrl;
        if (logoImg) logoImg.src = dataUrl;
        if (mobileLogoImg) mobileLogoImg.src = dataUrl;

        showToast("Logo preview updated!");
    };
    reader.readAsDataURL(file);
}

function handleAddNewSchool() {
    const selector = document.getElementById("schoolSelectDropdown");
    const nameInput = document.getElementById("aboutSchoolName");
    const idInput = document.getElementById("aboutSchoolId");
    const logoInput = document.getElementById("schoolLogoInput");
    const previewImg = document.getElementById("schoolLogoPreview");
    const statusElem = document.getElementById("schoolDetailsStatus");
    const badge = document.getElementById("activeSchoolBadge");

    currentSchoolId = null;
    currentSchoolLogoUrl = "";

    if (selector) selector.value = "";
    if (nameInput) {
        nameInput.value = "";
        nameInput.focus();
    }
    if (idInput) idInput.value = "";
    if (logoInput) logoInput.value = "";
    if (previewImg) previewImg.src = "images/geras_logo.png";

    if (badge) {
        badge.style.display = "inline-flex";
        badge.style.background = "#f1f5f9";
        badge.style.color = "#64748b";
        badge.style.border = "1px solid #cbd5e1";
        badge.innerHTML = '<span style="width: 6px; height: 6px; border-radius: 50%; background: #94a3b8; display: inline-block;"></span> New School Entry';
    }

    if (statusElem) {
        statusElem.textContent = "Enter new school name & ID, select a logo (optional), then click Save Profile.";
        statusElem.style.color = "#004c87";
    }
}

function handleSelectActiveSchool() {
    const nameInput = document.getElementById("aboutSchoolName");
    const idInput = document.getElementById("aboutSchoolId");
    const statusElem = document.getElementById("schoolDetailsStatus");
    const sidebarSchoolCard = document.getElementById("sidebarSchoolInfoCard");

    const schoolName = (nameInput?.value || "").trim();
    const rawSchoolId = (idInput?.value || "").trim();

    if (!schoolName) {
        if (statusElem) {
            statusElem.textContent = "⚠ Please enter or select a School Name";
            statusElem.style.color = "#dc2626";
        }
        nameInput?.focus();
        return;
    }

    if (!rawSchoolId) {
        if (statusElem) {
            statusElem.textContent = "⚠ Please enter or select a School ID";
            statusElem.style.color = "#dc2626";
        }
        idInput?.focus();
        return;
    }

    const parsedId = Number.parseInt(rawSchoolId, 10);
    const schoolId = Number.isNaN(parsedId) ? rawSchoolId : parsedId;

    const matchedSchool = allSchoolsList.find((s) =>
        (currentSchoolId && s.id === currentSchoolId) ||
        (s.school_name.toLowerCase() === schoolName.toLowerCase())
    );

    activeSchoolRecord = {
        id: matchedSchool ? matchedSchool.id : (currentSchoolId || 1),
        school_name: schoolName,
        school_id: schoolId,
        school_logo_url: matchedSchool ? matchedSchool.school_logo_url : ""
    };

    try {
        localStorage.setItem("spis_active_school", JSON.stringify(activeSchoolRecord));
    } catch (e) {
        console.warn("Error caching active school:", e);
    }

    // Update sidebar and mobile header info immediately
    updateSchoolDisplayBadges(activeSchoolRecord.school_name, activeSchoolRecord.school_id);
    if (typeof updateReportLiveMeta === "function") updateReportLiveMeta();
    if (sidebarSchoolCard) {
        sidebarSchoolCard.style.display = "";
    }

    // Update dropdown item labels and active badge
    populateSchoolDropdown();
    updateActiveBadgeState(activeSchoolRecord);

    if (statusElem) {
        statusElem.textContent = "✓ Displaying in sidebar menu";
        statusElem.style.color = "#16a34a";
    }

    renderQr();
    showToast(`${schoolName} is now displayed in the sidebar!`);
}

async function loadSchoolDetails(forceRefresh = false) {
    const schoolNameInput = document.getElementById("aboutSchoolName");
    const schoolIdInput = document.getElementById("aboutSchoolId");
    const statusElem = document.getElementById("schoolDetailsStatus");
    const sidebarSchoolCard = document.getElementById("sidebarSchoolInfoCard");

    // 1. Check local cache for all schools and active school first
    try {
        const cachedSchools = JSON.parse(localStorage.getItem("spis_all_schools") || "null");
        if (Array.isArray(cachedSchools) && cachedSchools.length > 0) {
            allSchoolsList = cachedSchools;
        }
    } catch (e) {
        console.warn("Could not read cached schools list:", e);
    }

    try {
        const cachedActive = JSON.parse(localStorage.getItem("spis_active_school") || "null");
        if (cachedActive) {
            activeSchoolRecord = cachedActive;
        }
    } catch (e) {
        console.warn("Could not read cached active school:", e);
    }

    // Ensure we have at least the default school in allSchoolsList
    if (!allSchoolsList || allSchoolsList.length === 0) {
        allSchoolsList = [{ ...defaultSchoolRecord }];
    }
    if (!activeSchoolRecord) {
        activeSchoolRecord = allSchoolsList[0];
        try {
            localStorage.setItem("spis_active_school", JSON.stringify(activeSchoolRecord));
        } catch (e) {}
    }

    // Update sidebar badges and logos immediately from active school
    updateSchoolDisplayBadges(activeSchoolRecord.school_name, activeSchoolRecord.school_id);
    if (typeof updateReportLiveMeta === "function") updateReportLiveMeta();
    if (sidebarSchoolCard) sidebarSchoolCard.style.display = "";

    const logoImg = document.getElementById("sidebarSchoolLogo");
    const mobileLogoImg = document.getElementById("mobileSidebarSchoolLogo");
    if (logoImg) {
        logoImg.src = activeSchoolRecord.school_logo_url || logoImg.getAttribute("data-default-src") || "images/geras_logo.png";
    }
    if (mobileLogoImg) {
        mobileLogoImg.src = activeSchoolRecord.school_logo_url || mobileLogoImg.getAttribute("data-default-src") || "images/geras_logo.png";
    }

    // Determine target school to display in the form
    let targetSchool = null;
    if (currentSchoolId) {
        targetSchool = allSchoolsList.find((s) => String(s.id) === String(currentSchoolId));
    }
    if (!targetSchool) {
        targetSchool = allSchoolsList.find((s) => activeSchoolRecord && (String(s.id) === String(activeSchoolRecord.id) || s.school_name === activeSchoolRecord.school_name)) || allSchoolsList[0];
    }
    if (targetSchool) {
        currentSchoolId = targetSchool.id;
        if (schoolNameInput && (!schoolNameInput.value || forceRefresh)) schoolNameInput.value = targetSchool.school_name || "";
        if (schoolIdInput && (!schoolIdInput.value || forceRefresh)) schoolIdInput.value = targetSchool.school_id ?? "";
        currentSchoolLogoUrl = targetSchool.school_logo_url || "";
        updateActiveBadgeState(targetSchool);
    }

    // Populate dropdown immediately so it is NEVER empty
    populateSchoolDropdown();

    if (!supabaseUrl || supabaseAnonKey === "YOUR_SUPABASE_ANON_KEY") {
        if (statusElem) {
            statusElem.textContent = "Ready (Offline mode)";
            statusElem.style.color = "#64748b";
        }
        renderQr();
        return activeSchoolRecord;
    }

    // 2. Pull all schools from Supabase
    try {
        if (statusElem) {
            statusElem.textContent = "Loading schools...";
            statusElem.style.color = "#00335e";
        }

        const response = await fetch(`${supabaseUrl}/rest/v1/school_details?select=*&order=school_name.asc`, {
            headers: supabaseHeaders
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const rows = await response.json();
        if (Array.isArray(rows) && rows.length > 0) {
            allSchoolsList = rows;
            try {
                localStorage.setItem("spis_all_schools", JSON.stringify(allSchoolsList));
            } catch (e) {}

            // Keep activeSchoolRecord synced if the record changed in database
            const foundActive = allSchoolsList.find((s) =>
                (activeSchoolRecord.id && String(s.id) === String(activeSchoolRecord.id)) ||
                (s.school_name === activeSchoolRecord.school_name)
            );
            if (foundActive) {
                activeSchoolRecord = foundActive;
            } else {
                activeSchoolRecord = allSchoolsList[0];
            }
            try {
                localStorage.setItem("spis_active_school", JSON.stringify(activeSchoolRecord));
            } catch (e) {}
            updateSchoolDisplayBadges(activeSchoolRecord.school_name, activeSchoolRecord.school_id);
            if (typeof updateReportLiveMeta === "function") updateReportLiveMeta();

            // Update target school
            let updatedTarget = null;
            if (currentSchoolId) {
                updatedTarget = allSchoolsList.find((s) => String(s.id) === String(currentSchoolId));
            }
            if (!updatedTarget) {
                updatedTarget = allSchoolsList.find((s) => activeSchoolRecord && (String(s.id) === String(activeSchoolRecord.id) || s.school_name === activeSchoolRecord.school_name)) || allSchoolsList[0];
            }
            if (updatedTarget) {
                currentSchoolId = updatedTarget.id;
                if (schoolNameInput) schoolNameInput.value = updatedTarget.school_name || "";
                if (schoolIdInput) schoolIdInput.value = updatedTarget.school_id ?? "";
                currentSchoolLogoUrl = updatedTarget.school_logo_url || "";
                updateActiveBadgeState(updatedTarget);
            }
        }

        populateSchoolDropdown();

        if (statusElem) {
            statusElem.textContent = "✓ Ready";
            statusElem.style.color = "#16a34a";
        }

        if (logoImg) {
            const logoUrl = (activeSchoolRecord && activeSchoolRecord.school_logo_url)
                ? activeSchoolRecord.school_logo_url
                : logoImg.getAttribute("data-default-src");
            if (logoUrl) logoImg.src = logoUrl;
        }
        if (mobileLogoImg) {
            const logoUrl = (activeSchoolRecord && activeSchoolRecord.school_logo_url)
                ? activeSchoolRecord.school_logo_url
                : mobileLogoImg.getAttribute("data-default-src");
            if (logoUrl) mobileLogoImg.src = logoUrl;
        }
    } catch (err) {
        console.warn("Failed to load school details from Supabase (using cached):", err);
        populateSchoolDropdown();
        if (statusElem) {
            statusElem.textContent = "Loaded from local cache";
            statusElem.style.color = "#64748b";
        }
    }

    renderQr();
    return activeSchoolRecord;
}

async function saveSchoolDetails(e) {
    if (e && e.preventDefault) e.preventDefault();

    const schoolNameInput = document.getElementById("aboutSchoolName");
    const schoolIdInput = document.getElementById("aboutSchoolId");
    const saveBtn = document.getElementById("saveSchoolDetailsBtn");
    const statusElem = document.getElementById("schoolDetailsStatus");

    const schoolName = (schoolNameInput?.value || "").trim();
    const rawSchoolId = (schoolIdInput?.value || "").trim();

    if (!schoolName) {
        if (statusElem) {
            statusElem.textContent = "⚠ Please enter a School Name";
            statusElem.style.color = "#dc2626";
        }
        schoolNameInput?.focus();
        return;
    }

    if (!rawSchoolId) {
        if (statusElem) {
            statusElem.textContent = "⚠ Please enter a School ID";
            statusElem.style.color = "#dc2626";
        }
        schoolIdInput?.focus();
        return;
    }

    const parsedId = Number.parseInt(rawSchoolId, 10);
    const schoolId = Number.isNaN(parsedId) ? rawSchoolId : parsedId;

    if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.innerHTML = "<span>⏳ Saving...</span>";
    }
    if (statusElem) {
        statusElem.textContent = "Saving school details...";
        statusElem.style.color = "#00335e";
    }

    // Prepare payload; include logo URL if available
    const payload = {
        school_name: schoolName,
        school_id: schoolId,
        school_logo_url: null // will be set after possible upload
    };

    // Handle logo file upload if a new file was selected
    const logoFileInput = document.getElementById("schoolLogoInput");
    if (logoFileInput && logoFileInput.files && logoFileInput.files.length > 0) {
        let file = logoFileInput.files[0];
        const ext = file.name.split('.').pop();
        // Compress the image to stay under 500 KB before upload
        file = await compressImage(file, 500);
        if (file.size > 500 * 1024) {
            if (statusElem) {
                statusElem.textContent = "⚠ Logo exceeds 500 KB after compression";
                statusElem.style.color = "#dc2626";
            }
            // Abort the save operation; re‑enable button & exit
            if (saveBtn) {
                saveBtn.disabled = false;
                saveBtn.innerHTML = "<span>💾 Save</span>";
            }
            return;
        }
        // Rename uploaded file to the school's ID (as stored in `schoolId`).
        // If the ID is numeric, keep it as is; otherwise fallback to a timestamp.
        const baseName = schoolId ? String(schoolId) : `${Date.now()}`;
        const fileName = `${baseName}.${ext}`;
        let dataUrl = "";
        try {
            // Convert the (compressed) image file to a Base64-encoded data URL
            dataUrl = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = (e) => reject(e);
                reader.readAsDataURL(file);
            });

            // Send to server to store the image file locally if custom server is running
            const uploadEndpoint = (window.location.pathname && window.location.pathname.startsWith('/SchoolPropertyInventorySystem'))
                ? '/SchoolPropertyInventorySystem/upload-logo'
                : '/upload-logo';
            const uploadResp = await fetch(uploadEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${window.SUPABASE_AUTH_SESSION?.access_token || ''}`
                },
                body: JSON.stringify({ fileName, dataUrl })
            });
            if (!uploadResp.ok) {
                throw new Error(`Logo upload endpoint returned ${uploadResp.status}`);
            }
            const respJson = await uploadResp.json();
            console.log('🚀 Logo upload response:', respJson);
            const { url } = respJson;
            payload.school_logo_url = url; // relative path to saved image
            currentSchoolLogoUrl = url;
        } catch (err) {
            console.warn("Server logo upload unavailable or failed, using Base64 embedded image:", err);
            // Fallback: Store the Base64 data URL directly so image persists cleanly!
            if (dataUrl) {
                payload.school_logo_url = dataUrl;
                currentSchoolLogoUrl = dataUrl;
            } else if (currentSchoolLogoUrl) {
                payload.school_logo_url = currentSchoolLogoUrl;
            }
        }
    } else {
        // No new file – preserve existing logo URL if we have it
        if (currentSchoolLogoUrl) {
            payload.school_logo_url = currentSchoolLogoUrl;
        }
    }

    if (!supabaseUrl || supabaseAnonKey === "YOUR_SUPABASE_ANON_KEY") {
        const localRecord = {
            id: currentSchoolId || Date.now(),
            school_name: schoolName,
            school_id: schoolId,
            school_logo_url: payload.school_logo_url || currentSchoolLogoUrl || ""
        };
        currentSchoolId = localRecord.id;
        currentSchoolLogoUrl = localRecord.school_logo_url;
        activeSchoolRecord = localRecord;

        const existingIdx = allSchoolsList.findIndex((s) => String(s.id) === String(localRecord.id) || s.school_name === localRecord.school_name);
        if (existingIdx >= 0) {
            allSchoolsList[existingIdx] = localRecord;
        } else {
            allSchoolsList.push(localRecord);
        }

        try {
            localStorage.setItem("spis_active_school", JSON.stringify(activeSchoolRecord));
            localStorage.setItem("spis_all_schools", JSON.stringify(allSchoolsList));
        } catch (e) {}

        updateSchoolDisplayBadges(localRecord.school_name, localRecord.school_id);
        const logoImg = document.getElementById("sidebarSchoolLogo");
        const mobileLogoImg = document.getElementById("mobileSidebarSchoolLogo");
        if (logoImg && localRecord.school_logo_url) logoImg.src = localRecord.school_logo_url;
        if (mobileLogoImg && localRecord.school_logo_url) mobileLogoImg.src = localRecord.school_logo_url;

        if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.innerHTML = "<span>💾 Save</span>";
        }
        if (statusElem) {
            statusElem.textContent = "✓ Saved locally";
            statusElem.style.color = "#16a34a";
        }
        renderQr();
        showToast("School details saved locally!");
        return;
    }

    try {
        let response;

        if (currentSchoolId) {
            response = await fetch(`${supabaseUrl}/rest/v1/school_details?id=eq.${currentSchoolId}`, {
                method: "PATCH",
                headers: {
                    ...supabaseHeaders,
                    "Content-Type": "application/json",
                    "Prefer": "return=representation"
                },
                body: JSON.stringify(payload)
            });
        } else {
            response = await fetch(`${supabaseUrl}/rest/v1/school_details`, {
                method: "POST",
                headers: {
                    ...supabaseHeaders,
                    "Content-Type": "application/json",
                    "Prefer": "return=representation"
                },
                body: JSON.stringify(payload)
            });
        }

        if (!response.ok) {
            const errBody = await response.text();
            throw new Error(`HTTP ${response.status}: ${errBody}`);
        }

        const savedRows = await response.json();
        const savedRecord = Array.isArray(savedRows) && savedRows.length > 0 ? savedRows[0] : null;

        if (savedRecord) {
            currentSchoolId = savedRecord.id;
            // Keep the logo URL in the global variable for future edits
            currentSchoolLogoUrl = savedRecord.school_logo_url || "";

            const existingIdx = allSchoolsList.findIndex((s) => String(s.id) === String(savedRecord.id));
            if (existingIdx >= 0) {
                allSchoolsList[existingIdx] = savedRecord;
            } else {
                allSchoolsList.push(savedRecord);
            }

            try {
                localStorage.setItem("spis_all_schools", JSON.stringify(allSchoolsList));
            } catch (e) {}

            // If the updated school was the active school, update active record and sidebar
            if (activeSchoolRecord && String(activeSchoolRecord.id) === String(savedRecord.id)) {
                activeSchoolRecord = savedRecord;
                try {
                    localStorage.setItem("spis_active_school", JSON.stringify(activeSchoolRecord));
                } catch (e) {}
                updateSchoolDisplayBadges(savedRecord.school_name, savedRecord.school_id);
                // Ensure logo reflects any change
                const logoImg = document.getElementById("sidebarSchoolLogo");
                const mobileLogoImg = document.getElementById("mobileSidebarSchoolLogo");
                if (logoImg) {
                    const logoUrl = savedRecord.school_logo_url || logoImg.getAttribute("data-default-src");
                    logoImg.src = logoUrl;
                }
                if (mobileLogoImg) {
                    const logoUrl = savedRecord.school_logo_url || mobileLogoImg.getAttribute("data-default-src");
                    mobileLogoImg.src = logoUrl;
                }
                renderQr();
            }
        }

        populateSchoolDropdown();
        if (currentSchoolId) {
            const selector = document.getElementById("schoolSelectDropdown");
            if (selector) selector.value = String(currentSchoolId);
        }
        updateActiveBadgeState(savedRecord || { school_name: schoolName, school_id: schoolId });

        if (statusElem) {
            statusElem.textContent = "✓ School details saved successfully";
            statusElem.style.color = "#16a34a";
        }
        showToast("School details saved!");
        await loadSchoolNameOptions();
    } catch (err) {
        console.error("Error saving school details:", err);
        if (statusElem) {
            statusElem.textContent = "⚠ Failed to save: " + err.message;
            statusElem.style.color = "#dc2626";
        }
    } finally {
        if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.innerHTML = "<span>💾 Save</span>";
        }
    }
}

async function deleteClassificationFromSheet(name) {
    if (!supabaseUrl || supabaseAnonKey === "YOUR_SUPABASE_ANON_KEY") {
        throw new Error("Supabase config is incomplete.");
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/classifications?classification_name=eq.${encodeURIComponent(name)}`, {
        method: "DELETE",
        headers: supabaseHeaders
    });

    if (!response.ok) {
        throw new Error("Unable to delete classification from Supabase.");
    }

    return response;
}

async function deleteStatusFromSheet(name) {
    if (!supabaseUrl || supabaseAnonKey === "YOUR_SUPABASE_ANON_KEY") {
        throw new Error("Supabase config is incomplete.");
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/statuses?status_name=eq.${encodeURIComponent(name)}`, {
        method: "DELETE",
        headers: supabaseHeaders
    });

    if (!response.ok) {
        throw new Error("Unable to delete status from Supabase.");
    }

    return response;
}

async function removeStatusOption(value) {
    const normalized = String(value || "").trim();
    if (!normalized) return;

    statusOptions = statusOptions.filter((item) => item.toLowerCase() !== normalized.toLowerCase());
    dom.status.value = "";
    populateStatusOptions(statusOptions);
    populateStatusFilterOptions(statusOptions);

    try {
        const response = await deleteStatusFromSheet(normalized);
        if (response && response.ok) {
            showToast(`Status "${normalized}" deleted.`);
            await loadStatusOptions();
        } else {
            showToast(`Failed to remove status "${normalized}" from Supabase.`);
        }
    } catch (error) {
        console.error(error);
        showToast(`Failed to remove status "${normalized}" from Supabase.`);
    }
}

async function removeClassificationOption(value) {
    const normalized = String(value || "").trim();
    if (!normalized) return;

    classificationOptions = classificationOptions.filter((item) => item.toLowerCase() !== normalized.toLowerCase());
    savePersistedClassifications(classificationOptions);
    dom.itemClassification.value = "";
    populateClassificationOptions(classificationOptions);

    try {
        const response = await deleteClassificationFromSheet(normalized);
        if (response && response.ok) {
            showToast(`Classification "${normalized}" deleted.`);
            await loadClassificationOptions();
        } else {
            showToast(`Failed to remove classification "${normalized}" from Supabase.`);
        }
    } catch (error) {
        console.error(error);
        showToast(`Failed to remove classification "${normalized}" from Supabase.`);
    }
}

function populateClassificationOptions(options) {
    isRefreshingClassificationOptions = true;
    isClassificationSelectionLocked = true;
    const currentValue = dom.itemClassification.value.trim();
    const values = sortClassificationValues(options || []);
    const shouldPreserveValue = currentValue && currentValue !== "__add_new__" && values.includes(currentValue);

    if (currentValue && currentValue !== "__add_new__" && !values.includes(currentValue)) {
        values.unshift(currentValue);
        values.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
    }

    dom.itemClassification.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select classification";
    dom.itemClassification.appendChild(placeholder);

    values.forEach((value) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        dom.itemClassification.appendChild(option);
    });

    if (shouldPreserveValue) {
        dom.itemClassification.value = currentValue;
    } else {
        dom.itemClassification.selectedIndex = 0;
        dom.itemClassification.value = "";
    }

    window.setTimeout(() => {
        isRefreshingClassificationOptions = false;
        isClassificationSelectionLocked = false;
    }, 0);
}

async function loadItems() {
    setDatabaseStatus("Connecting to Supabase...", "Loading inventory records from the backend.");

    try {
        const response = await fetch(`${supabaseUrl}/rest/v1/assets?select=*`, {
            headers: supabaseHeaders
        });

        if (!response.ok) throw new Error("Unable to load inventory from Supabase.");

        const rows = await response.json();
        items = (rows || []).map((row) => ({
            id: row.id,
            dbId: row.id,
            assetId: row.asset_id || row.assetId || "",
            propertyClassification: row.property_classification || row.propertyClassification || "",
            propertyValue: row.property_value || row.propertyValue || "",
            fundCluster: row.fund_cluster || row.fundCluster || "",
            inventoryType: row.inventory_type || row.inventoryType || "",
            inventory_type: row.inventory_type || row.inventoryType || "",
            inventoryItemNo: row.inventory_item_no || row.inventoryItemNo || "",
            propertyNo: row.property_no || row.propertyNo || "",
            itemClassification: row.item_classification || row.itemClassification || "",
            item_classification: row.item_classification || row.itemClassification || "",
            itemBrandModel: row.item_brand_model || row.itemBrandModel || row.item_description || "",
            item_brand_model: row.item_brand_model || row.itemBrandModel || row.item_description || "",
            itemDescription: row.item_description || row.item_brand_model || row.itemBrandModel || "",
            item_description: row.item_description || row.item_brand_model || row.itemBrandModel || "",
            article: row.item_description || row.item_brand_model || row.itemBrandModel || "",
            serialNo: row.serial_no || row.serialNo || "",
            acquisitionDate: row.acquisition_date || row.acquisitionDate || "",
            estimatedUsefulLife: row.est_useful_life ?? row.estimatedUsefulLife ?? "",
            accountable: row.accountable_person || row.accountable || "",
            plantillaPosition: row.plantilla_position || row.plantillaPosition || "",
            schoolLevel: row.school_level || row.schoolLevel || row.schoollevel || "",
            semiExpandableNo: row.semi_expandable_no || row.semiExpandableNo || "",
            unitValue: row.unit_value ?? row.unitValue ?? "",
            total: row.total != null && row.total !== "" ? formatTotalDisplay(row.total) : "",
            unitMeasurement: row.unit_measurement || row.unitMeasurement || "",
            balance: row.balance ?? "",
            onHand: row.on_hand ?? row.onHand ?? "",
            shortageOverageQty: row.shortage_overage_qty ?? row.shortageOverageQty ?? "",
            shortageOverageValue: row.shortage_overage_value ?? row.shortageOverageValue ?? "",
            location: row.location || "",
            mooeMonth: row.mooe_month ?? row.mooeMonth ?? "",
            mooeYear: row.mooe_year ?? row.mooeYear ?? "",
            dateIssue: row.date_issue || row.dateIssue || "",
            status: row.status || "",
            additionalItem: row.additional_item || row.additionalItem || "",
            remarks: row.remarks || "",
            supplier: row.supplier || "",
            createdAt: row.created_at || row.createdAt || "",
            updatedAt: row.updated_at || row.updatedAt || ""
        }));

        usingRemoteBackend = true;
        window.inventoryData = items;
        window.items = items;
        window.supabaseUrl = supabaseUrl;
        window.supabaseAnonKey = supabaseAnonKey;
        window.supabaseHeaders = supabaseHeaders;
        localStorage.setItem(storageKey, JSON.stringify(items));
        try {
            localStorage.setItem("accountablePersonReportEntries", JSON.stringify(getAccountablePersonEntries("all")));
            localStorage.setItem("acquisitionYearReportEntries", JSON.stringify(getYearDistribution("acquisitionDate", "all")));
            localStorage.setItem("issuanceYearReportEntries", JSON.stringify(getYearDistribution("dateIssue", "all")));
            localStorage.setItem("maintenanceRequestsReportEntries", JSON.stringify(getMaintenanceItems("all")));
            localStorage.setItem("propertyCategoryReportEntries", JSON.stringify(getPropertyCategoryEntries("all")));
        } catch (e) {
            console.warn("Could not cache report entries:", e);
        }
        setDatabaseStatus("Connected to Supabase.", `${items.length} records loaded from the backend.`);
        renderReportOptions();
        if (typeof loadReportInventoryTypeDropdown === "function") {
            try { loadReportInventoryTypeDropdown(); } catch(e) {}
        }
        if (typeof renderPhysicalCountReport === "function") {
            try { renderPhysicalCountReport(items); } catch(e) {}
        }
    } catch (error) {
        console.error(error);
        items = fallbackItems();
        usingRemoteBackend = false;
        window.inventoryData = items;
        window.items = items;
        setDatabaseStatus("Local fallback is active.", "Supabase is unavailable right now. Your latest local data is still available.");
        renderReportOptions();
        if (typeof loadReportInventoryTypeDropdown === "function") {
            try { loadReportInventoryTypeDropdown(); } catch(e) {}
        }
        if (typeof renderPhysicalCountReport === "function") {
            try { renderPhysicalCountReport(items); } catch(e) {}
        }
    }
}

function normalizeDate(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toISOString().slice(0, 10);
}

function ensureSelectOption(selectElement, value) {
    const normalized = String(value || "").trim();
    if (!normalized) return;
    if (![...selectElement.options].some((option) => option.value === normalized)) {
        const option = document.createElement("option");
        option.value = normalized;
        option.textContent = normalized;
        selectElement.appendChild(option);
    }
}

async function syncToSheet(action, item) {
    saveLocal();

    if (!supabaseUrl || supabaseAnonKey === "YOUR_SUPABASE_ANON_KEY") {
        setDatabaseStatus("Local fallback is active.", "Add your Supabase anon key in supabase-config.js to persist data remotely.");
        return;
    }

    const payload = {
        asset_id: item.assetId,
        property_classification: item.propertyClassification || "",
        property_value: item.propertyValue || "",
        fund_cluster: item.fundCluster,
        inventory_type: item.inventoryType || "",
        property_no: item.propertyNo,
        item_classification: item.itemClassification,
        item_brand_model: item.itemBrandModel,
        serial_no: item.serialNo,
        acquisition_date: item.acquisitionDate,
        est_useful_life: item.estimatedUsefulLife || null,
        accountable_person: item.accountable,
        plantilla_position: item.plantillaPosition || "",
        school_level: item.schoolLevel || "",
        semi_expandable_no: item.semiExpandableNo || "",
        unit_value: item.unitValue === "" ? null : item.unitValue,
        total: item.total === "" || item.total === null || item.total === undefined ? null : (Number.isFinite(Number(String(item.total).replace(/[^0-9.-]/g, ""))) ? Number(String(item.total).replace(/[^0-9.-]/g, "")) : null),
        unit_measurement: item.unitMeasurement || "",
        on_hand: item.onHand === "" ? null : item.onHand,
        location: item.location || "",
        mooe_month: item.mooeMonth === "" ? null : item.mooeMonth,
        mooe_year: item.mooeYear === "" ? null : item.mooeYear,
        date_issue: item.dateIssue,
        status: item.status,
        additional_item: item.additionalItem || "",
        remarks: item.remarks,
        supplier: isTextbookType(item.inventoryType) ? item.supplier || "" : "",
        created_at: item.createdAt,
        updated_at: item.updatedAt
    };

    const options = {
        method: action === "delete" ? "DELETE" : (action === "update" ? "PATCH" : "POST"),
        headers: {
            ...supabaseHeaders,
            "Content-Type": "application/json",
            Prefer: "return=representation"
        },
        body: JSON.stringify(payload)
    };

    if (action === "delete") {
        const response = await fetch(`${supabaseUrl}/rest/v1/assets?asset_id=eq.${encodeURIComponent(item.assetId)}`, options);
        if (!response.ok) throw new Error("Delete failed with HTTP status " + response.status);
    } else if (action === "update") {
        const response = await fetch(`${supabaseUrl}/rest/v1/assets?asset_id=eq.${encodeURIComponent(item.assetId)}`, options);
        if (!response.ok) throw new Error("Update failed with HTTP status " + response.status);
        const updatedRows = await response.json().catch(() => []);
        if (Array.isArray(updatedRows) && updatedRows.length === 0) {
            throw new Error("Supabase RLS policy blocked the update (0 rows affected). You must run fix-rls-permissions.sql in Supabase SQL Editor to allow public updates.");
        }
    } else {
        const response = await fetch(`${supabaseUrl}/rest/v1/assets`, options);
        if (!response.ok) {
            const errText = await response.text().catch(() => "");
            throw new Error(`Create failed with HTTP status ${response.status}: ${errText}`);
        }
    }

    setDatabaseStatus("Synced to Supabase.", "Changes were sent to the backend database.");
}

function saveLocal() {
    localStorage.setItem(storageKey, JSON.stringify(items));
}

function setDatabaseStatus(status, message) {
    dom.databaseStatus.textContent = status;
    dom.databaseMessage.textContent = message;
}

function formatTotalDisplay(val) {
    if (val === "" || val === null || val === undefined) return "";
    const num = typeof val === "number" ? val : Number(String(val).replace(/[^0-9.-]/g, ""));
    if (!Number.isFinite(num)) return "";
    return num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function updateTotal() {
    const unitValue = Number(dom.unitValue.value);
    const onHand = Number(dom.onHand.value);

    dom.total.value = dom.unitValue.value !== "" && dom.onHand.value !== "" && Number.isFinite(unitValue) && Number.isFinite(onHand)
        ? formatTotalDisplay(unitValue * onHand)
        : "";
}

function setPropertyImagesStatus(message, state = "") {
    if (!dom.propertyImagesStatus) return;
    dom.propertyImagesStatus.textContent = message;
    if (state) dom.propertyImagesStatus.dataset.state = state;
    else delete dom.propertyImagesStatus.dataset.state;
}

function getPropertyImageKey(image) {
    return `existing:${image.id}`;
}

function getPropertyImagePublicUrl(filePath) {
    const encodedPath = String(filePath || "").split("/").map(encodeURIComponent).join("/");
    return `${supabaseUrl}/storage/v1/object/public/${propertyImageBucket}/${encodedPath}`;
}

async function fetchPropertyImageRows(assetId) {
    const query = new URLSearchParams({
        select: "id,asset_id,file_path,is_primary,created_at",
        asset_id: `eq.${assetId}`,
        order: "created_at.asc"
    });
    const response = await fetch(`${supabaseUrl}/rest/v1/asset_images?${query}`, {
        headers: supabaseHeaders
    });
    if (!response.ok) {
        throw new Error(`Unable to load property images (HTTP ${response.status}): ${await response.text()}`);
    }
    const rows = await response.json();
    return rows.map((row) => ({
        id: row.id,
        assetId: row.asset_id,
        filePath: row.file_path,
        publicUrl: getPropertyImagePublicUrl(row.file_path),
        isPrimary: Boolean(row.is_primary),
        createdAt: row.created_at || ""
    }));
}

function isPropertyImageTableUnavailable(error) {
    const message = String(error && error.message ? error.message : error);
    return message.includes("PGRST205") || message.includes("Could not find the table 'public.asset_images'");
}

function getVisiblePropertyImageCount() {
    const existing = (propertyImagesByAsset.get(activePropertyImageAssetId) || [])
        .filter((image) => !removedPropertyImageIds.has(String(image.id))).length;
    return existing + pendingPropertyImages.length;
}

function renderPropertyImagePreviews() {
    const container = dom.propertyImagesPreview;
    if (!container) return;
    container.replaceChildren();

    const images = (propertyImagesByAsset.get(activePropertyImageAssetId) || [])
        .filter((image) => !removedPropertyImageIds.has(String(image.id)))
        .map((image) => ({
            key: getPropertyImageKey(image),
            name: image.filePath.split("/").pop(),
            url: image.publicUrl,
            isPending: false
        }))
        .concat(pendingPropertyImages.map((image) => ({
            key: `pending:${image.key}`,
            name: image.file.name,
            url: image.previewUrl,
            isPending: true
        })));

    if (!primaryPropertyImageKey && images.length) {
        const markedPrimary = (propertyImagesByAsset.get(activePropertyImageAssetId) || [])
            .find((image) => image.isPrimary && !removedPropertyImageIds.has(String(image.id)));
        primaryPropertyImageKey = markedPrimary ? getPropertyImageKey(markedPrimary) : images[0].key;
    }

    images.forEach((image) => {
        const card = document.createElement("article");
        card.className = "property-image-preview-card";

        const preview = document.createElement("img");
        preview.src = image.url;
        preview.alt = `Preview of ${image.name}`;
        preview.loading = "lazy";

        const name = document.createElement("p");
        name.textContent = image.name;
        name.title = image.name;

        const actions = document.createElement("div");
        actions.className = "property-image-preview-actions";

        const primaryButton = document.createElement("button");
        primaryButton.type = "button";
        primaryButton.dataset.imageAction = "primary";
        primaryButton.dataset.imageKey = image.key;
        primaryButton.dataset.primary = String(primaryPropertyImageKey === image.key);
        primaryButton.textContent = primaryPropertyImageKey === image.key ? "Primary" : "Set primary";

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.dataset.imageAction = "remove";
        removeButton.dataset.imageKey = image.key;
        removeButton.textContent = "Remove";

        actions.append(primaryButton, removeButton);
        card.append(preview, name, actions);
        container.appendChild(card);
    });

    if (images.length) {
        setPropertyImagesStatus(`${images.length} of ${propertyImageLimit} images selected. Changes upload when you save the asset.`);
    } else if (!dom.propertyImagesStatus?.dataset.state) {
        setPropertyImagesStatus("Images upload when you save the property record.");
    }

    if (dom.propertyImagesInput) {
        dom.propertyImagesInput.disabled = getVisiblePropertyImageCount() >= propertyImageLimit;
    }
}

function clearPropertyImageDraft() {
    pendingPropertyImages.forEach((image) => URL.revokeObjectURL(image.previewUrl));
    pendingPropertyImages = [];
    removedPropertyImageIds = new Set();
    primaryPropertyImageKey = "";
    activePropertyImageAssetId = "";
    if (dom.propertyImagesInput) dom.propertyImagesInput.value = "";
    setPropertyImagesStatus("Images upload when you save the property record.");
    renderPropertyImagePreviews();
}

async function loadPropertyImages(assetId, forceRefresh = false) {
    const normalizedAssetId = String(assetId || "").trim();
    activePropertyImageAssetId = normalizedAssetId;
    removedPropertyImageIds = new Set();
    primaryPropertyImageKey = "";
    pendingPropertyImages.forEach((image) => URL.revokeObjectURL(image.previewUrl));
    pendingPropertyImages = [];
    if (dom.propertyImagesInput) dom.propertyImagesInput.value = "";

    if (!normalizedAssetId) {
        renderPropertyImagePreviews();
        return;
    }

    if (!forceRefresh && propertyImagesByAsset.has(normalizedAssetId)) {
        primaryPropertyImageKey = (propertyImagesByAsset.get(normalizedAssetId) || [])
            .find((image) => image.isPrimary)
            ? getPropertyImageKey(propertyImagesByAsset.get(normalizedAssetId).find((image) => image.isPrimary))
            : "";
        renderPropertyImagePreviews();
        return;
    }

    setPropertyImagesStatus("Loading saved images...");
    try {
        const images = await fetchPropertyImageRows(normalizedAssetId);
        propertyImagesByAsset.set(normalizedAssetId, images);
        if (activePropertyImageAssetId === normalizedAssetId) {
            const primary = images.find((image) => image.isPrimary);
            primaryPropertyImageKey = primary ? getPropertyImageKey(primary) : "";
            renderPropertyImagePreviews();
        }
    } catch (error) {
        console.error(error);
        if (activePropertyImageAssetId === normalizedAssetId) {
            const message = isPropertyImageTableUnavailable(error)
                ? "Supabase cannot find the asset_images table. Run the updated supabase-setup.sql, then reload this page."
                : "Could not load this asset's photos. Check Supabase setup and try again.";
            setPropertyImagesStatus(message, "error");
        }
    }
}

function handlePropertyImageSelection(event) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const visibleCount = getVisiblePropertyImageCount();
    if (visibleCount + files.length > propertyImageLimit) {
        setPropertyImagesStatus(`Choose no more than ${propertyImageLimit - visibleCount} additional image(s).`, "error");
        event.target.value = "";
        return;
    }

    const invalidFile = files.find((file) => !allowedPropertyImageTypes.has(file.type) || file.size > propertyImageMaxBytes);
    if (invalidFile) {
        const reason = !allowedPropertyImageTypes.has(invalidFile.type)
            ? "Use JPG, PNG, or WebP images only."
            : "Each image must be 3 MB or smaller.";
        setPropertyImagesStatus(`${invalidFile.name}: ${reason}`, "error");
        event.target.value = "";
        return;
    }

    files.forEach((file) => {
        pendingPropertyImages.push({
            key: crypto.randomUUID(),
            file,
            previewUrl: URL.createObjectURL(file)
        });
    });
    if (!primaryPropertyImageKey && pendingPropertyImages.length) {
        primaryPropertyImageKey = `pending:${pendingPropertyImages[0].key}`;
    }
    event.target.value = "";
    renderPropertyImagePreviews();
}

function handlePropertyImagePreviewClick(event) {
    const button = event.target.closest("button[data-image-action]");
    if (!button) return;

    const { imageAction, imageKey } = button.dataset;
    if (imageAction === "primary") {
        primaryPropertyImageKey = imageKey;
        renderPropertyImagePreviews();
        return;
    }

    if (imageAction !== "remove") return;
    if (imageKey.startsWith("pending:")) {
        const pendingKey = imageKey.slice("pending:".length);
        const pending = pendingPropertyImages.find((image) => image.key === pendingKey);
        if (pending) URL.revokeObjectURL(pending.previewUrl);
        pendingPropertyImages = pendingPropertyImages.filter((image) => image.key !== pendingKey);
    } else if (imageKey.startsWith("existing:")) {
        removedPropertyImageIds.add(imageKey.slice("existing:".length));
    }

    if (primaryPropertyImageKey === imageKey) primaryPropertyImageKey = "";
    renderPropertyImagePreviews();
}

function getStorageObjectUrl(filePath) {
    const encodedPath = String(filePath || "").split("/").map(encodeURIComponent).join("/");
    return `${supabaseUrl}/storage/v1/object/${propertyImageBucket}/${encodedPath}`;
}

async function removePropertyImageObjects(filePaths) {
    if (!filePaths.length) return;
    const response = await fetch(`${supabaseUrl}/storage/v1/object/${propertyImageBucket}`, {
        method: "DELETE",
        headers: {
            ...supabaseHeaders,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ prefixes: filePaths })
    });
    if (!response.ok) {
        throw new Error(`Unable to remove property image files (HTTP ${response.status}): ${await response.text()}`);
    }
}

async function savePropertyImageChanges(assetId, changes) {
    const existingImages = await fetchPropertyImageRows(assetId);
    propertyImagesByAsset.set(assetId, existingImages);
    const uploadedImages = [];
    const pendingKeysToIds = new Map();
    const removedImages = existingImages.filter((image) => changes.removedIds.has(String(image.id)));

    try {
        for (const pending of changes.pendingImages) {
            const safeFileName = pending.file.name.normalize("NFKD").replace(/[^\w.-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 120) || "image";
            const filePath = `${assetId}/${crypto.randomUUID()}-${safeFileName}`;
            const uploadResponse = await fetch(getStorageObjectUrl(filePath), {
                method: "POST",
                headers: {
                    ...supabaseHeaders,
                    "Content-Type": pending.file.type,
                    "x-upsert": "false"
                },
                body: pending.file
            });
            if (!uploadResponse.ok) {
                throw new Error(`Unable to upload ${pending.file.name} (HTTP ${uploadResponse.status}): ${await uploadResponse.text()}`);
            }

            uploadedImages.push({ filePath, metadataId: null });
            const metadataResponse = await fetch(`${supabaseUrl}/rest/v1/asset_images`, {
                method: "POST",
                headers: {
                    ...supabaseHeaders,
                    "Content-Type": "application/json",
                    Prefer: "return=representation"
                },
                body: JSON.stringify([{
                    asset_id: assetId,
                    file_path: filePath,
                    is_primary: false
                }])
            });
            if (!metadataResponse.ok) {
                throw new Error(`Image uploaded but its asset record could not be saved (HTTP ${metadataResponse.status}): ${await metadataResponse.text()}`);
            }
            const [metadata] = await metadataResponse.json();
            uploadedImages[uploadedImages.length - 1].metadataId = metadata.id;
            pendingKeysToIds.set(`pending:${pending.key}`, String(metadata.id));
        }

        const survivingImages = existingImages.filter((image) => !changes.removedIds.has(String(image.id)));
        const newImages = uploadedImages.map((image) => ({
            id: image.metadataId,
            filePath: image.filePath
        }));
        const allImages = [...survivingImages, ...newImages];
        const primaryId = changes.primaryKey.startsWith("pending:")
            ? pendingKeysToIds.get(changes.primaryKey)
            : changes.primaryKey.startsWith("existing:")
                ? changes.primaryKey.slice("existing:".length)
                : (allImages[0] ? String(allImages[0].id) : "");

        if (allImages.length) {
            const updateAllQuery = new URLSearchParams({ asset_id: `eq.${assetId}` });
            const clearPrimaryResponse = await fetch(`${supabaseUrl}/rest/v1/asset_images?${updateAllQuery}`, {
                method: "PATCH",
                headers: {
                    ...supabaseHeaders,
                    "Content-Type": "application/json",
                    Prefer: "return=minimal"
                },
                body: JSON.stringify({ is_primary: false })
            });
            if (!clearPrimaryResponse.ok) {
                throw new Error(`Unable to update primary image (HTTP ${clearPrimaryResponse.status}): ${await clearPrimaryResponse.text()}`);
            }

            if (primaryId) {
                const primaryQuery = new URLSearchParams({ id: `eq.${primaryId}` });
                const setPrimaryResponse = await fetch(`${supabaseUrl}/rest/v1/asset_images?${primaryQuery}`, {
                    method: "PATCH",
                    headers: {
                        ...supabaseHeaders,
                        "Content-Type": "application/json",
                        Prefer: "return=minimal"
                    },
                    body: JSON.stringify({ is_primary: true })
                });
                if (!setPrimaryResponse.ok) {
                    throw new Error(`Unable to set the primary property image (HTTP ${setPrimaryResponse.status}): ${await setPrimaryResponse.text()}`);
                }
            }
        }

        if (removedImages.length) {
            await removePropertyImageObjects(removedImages.map((image) => image.filePath));
            const deleteQuery = new URLSearchParams({
                asset_id: `eq.${assetId}`,
                id: `in.(${removedImages.map((image) => image.id).join(",")})`
            });
            const deleteMetadataResponse = await fetch(`${supabaseUrl}/rest/v1/asset_images?${deleteQuery}`, {
                method: "DELETE",
                headers: supabaseHeaders
            });
            if (!deleteMetadataResponse.ok) {
                throw new Error(`Image files removed, but their records could not be deleted (HTTP ${deleteMetadataResponse.status}): ${await deleteMetadataResponse.text()}`);
            }
        }

        const updatedImages = allImages
            .filter((image) => String(image.id) !== "")
            .map((image) => ({
                id: image.id,
                assetId,
                filePath: image.filePath,
                publicUrl: getPropertyImagePublicUrl(image.filePath),
                isPrimary: String(image.id) === String(primaryId),
                createdAt: image.createdAt || ""
            }));
        propertyImagesByAsset.set(assetId, updatedImages);
    } catch (error) {
        if (uploadedImages.length) {
            try {
                const ids = uploadedImages.map((image) => image.metadataId).filter((id) => id != null);
                if (ids.length) {
                    const cleanupQuery = new URLSearchParams({ id: `in.(${ids.join(",")})` });
                    const cleanupResponse = await fetch(`${supabaseUrl}/rest/v1/asset_images?${cleanupQuery}`, {
                        method: "DELETE",
                        headers: supabaseHeaders
                    });
                    if (!cleanupResponse.ok) throw new Error(`Unable to remove uploaded image metadata (HTTP ${cleanupResponse.status}).`);
                }
                await removePropertyImageObjects(uploadedImages.map((image) => image.filePath));
            } catch (cleanupError) {
                console.error("Failed to clean up partially uploaded property images:", cleanupError);
            }
        }
        throw error;
    }
}

async function removePropertyImagesForAsset(assetId) {
    const query = new URLSearchParams({
        select: "id,file_path",
        asset_id: `eq.${assetId}`
    });
    const response = await fetch(`${supabaseUrl}/rest/v1/asset_images?${query}`, {
        headers: supabaseHeaders
    });
    if (!response.ok) {
        throw new Error(`Unable to check for property images before deleting the asset (HTTP ${response.status}): ${await response.text()}`);
    }

    const images = await response.json();
    if (!images.length) {
        propertyImagesByAsset.delete(assetId);
        return;
    }

    await removePropertyImageObjects(images.map((image) => image.file_path));
    const deleteQuery = new URLSearchParams({
        asset_id: `eq.${assetId}`,
        id: `in.(${images.map((image) => image.id).join(",")})`
    });
    const deleteResponse = await fetch(`${supabaseUrl}/rest/v1/asset_images?${deleteQuery}`, {
        method: "DELETE",
        headers: supabaseHeaders
    });
    if (!deleteResponse.ok) {
        throw new Error(`Property image files were removed, but image records could not be deleted (HTTP ${deleteResponse.status}): ${await deleteResponse.text()}`);
    }
    propertyImagesByAsset.delete(assetId);
}

function getFormData() {
    updatePropertyValueClassification();
    const now = new Date().toISOString();
    const existing = items.find((item) => item.assetId === dom.editingId.value);
    const selectedAccountable = dom.accountable.value.trim();
    const matchedTeacher = teacherOptions.find((teacher) =>
        String(teacher.name || "").trim().toLowerCase() === selectedAccountable.toLowerCase()
    );
    const selectedSchoolLevel = String((matchedTeacher && matchedTeacher.schoolLevel) || dom.schoolLevel.value || "").trim();

    return {
        assetId: normalizeAssetId(dom.editingId.value || dom.assetId.value.trim() || createId()),
        propertyClassification: dom.propertyClassification.value,
        propertyValue: dom.propertyValue.value,
        fundCluster: dom.fundCluster.value.trim(),
        inventoryType: dom.inventoryType.value.trim(),
        propertyNo: dom.propertyClassification.value === "PPE" ? dom.propertyNo.value.trim() : "",
        itemClassification: dom.itemClassification.value.trim(),
        itemBrandModel: dom.itemBrandModel.value.trim(),
        serialNo: dom.serialNo.value.trim(),
        acquisitionDate: dom.acquisitionDate.value,
        estimatedUsefulLife: (existing && (existing.estimatedUsefulLife ?? existing.est_useful_life)) || "",
        accountable: dom.accountable.value.trim(),
        plantillaPosition: String((matchedTeacher && (matchedTeacher.plantillaPosition || matchedTeacher.position)) || dom.plantillaPosition.value || "").trim(),
        schoolLevel: selectedSchoolLevel,
        semiExpandableNo: dom.propertyClassification.value === "SEP" ? dom.semiExpandableNo.value.trim() : "",
        unitValue: dom.unitValue.value.trim(),
        total: dom.total.value.trim(),
        unitMeasurement: dom.unitMeasurement.value.trim(),
        onHand: dom.onHand.value.trim(),
        location: dom.location.value.trim(),
        mooeMonth: dom.mooeMonth.value.trim(),
        mooeYear: dom.mooeYear.value.trim(),
        dateIssue: dom.dateIssue.value,
        status: dom.status.value || "",
        additionalItem: dom.additionalItem.value.trim(),
        remarks: dom.remarks.value.trim(),
        supplier: isTextbookType(dom.inventoryType.value) ? dom.supplier.value.trim() : "",
        createdAt: (existing && existing.createdAt) || now,
        updatedAt: now
    };
}

function isTextbookType(value) {
    return String(value || "").trim().toLowerCase() === "textbook";
}

function updateSupplierFieldVisibility() {
    const isTextbook = isTextbookType(dom.inventoryType.value);
    dom.supplierField.hidden = !isTextbook;
    if (!isTextbook) dom.supplier.value = "";
}

function normalizeAssetId(value, fallbackIndex = 1) {
    const trimmed = String(value || "").trim();
    if (!trimmed) return formatAssetId(fallbackIndex);

    if (/^AST\d+$/.test(trimmed)) {
        return `AST${String(Number(trimmed.replace(/^AST/i, ""))).padStart(6, "0")}`;
    }

    const numericMatch = trimmed.match(/^\d+$/);
    if (numericMatch) {
        return formatAssetId(Number(trimmed));
    }

    const legacyMatch = trimmed.match(/^AST[-_]?(\d{4})[-_]?(\d+)$/i);
    if (legacyMatch) {
        return `AST${String(Number(legacyMatch[2])).padStart(6, "0")}`;
    }

    return trimmed;
}

function formatAssetId(sequence) {
    return `AST${String(Number(sequence)).padStart(6, "0")}`;
}

function createId() {
    return formatAssetId(getNextAssetId(items));
}

function getAssetSequence(id) {
    const trimmed = String(id || "").trim();
    if (!trimmed) return null;

    if (/^AST\d+$/.test(trimmed)) {
        return Number(trimmed.replace(/^AST/i, ""));
    }

    const numericMatch = trimmed.match(/^\d+$/);
    if (numericMatch) {
        return Number(trimmed);
    }

    const legacyMatch = trimmed.match(/^AST[-_]?(\d{4})[-_]?(\d+)$/i);
    if (legacyMatch) {
        return Number(legacyMatch[2]);
    }

    return null;
}

function getNextAssetId(items) {
    const sequences = items
        .map((item) => getAssetSequence(item.assetId))
        .filter((value) => Number.isFinite(value));

    if (!sequences.length) {
        return 1;
    }

    return Math.max(...sequences) + 1;
}

function fillForm(item) {
    clearPropertyImageDraft();
    dom.editingId.value = item.assetId;
    dom.assetId.value = item.assetId;
    dom.propertyClassification.value = item.propertyClassification || "";
    updatePropertyNumberFieldVisibility();
    dom.propertyValue.value = item.propertyValue || "";
    updatePropertyValueClassification();
    dom.fundCluster.value = item.fundCluster;
    dom.inventoryType.value = item.inventoryType || "";
    dom.supplier.value = item.supplier || "";
    updateSupplierFieldVisibility();
    dom.propertyNo.value = item.propertyNo;
    ensureSelectOption(dom.itemClassification, item.itemClassification);
    dom.itemClassification.value = item.itemClassification;
    dom.itemBrandModel.value = item.itemBrandModel;
    dom.serialNo.value = item.serialNo;
    dom.acquisitionDate.value = item.acquisitionDate;
    ensureSelectOption(dom.accountable, item.accountable);
    dom.accountable.value = item.accountable;
    applySelectedTeacherDetails();
    dom.plantillaPosition.value = item.plantillaPosition || dom.plantillaPosition.value || "";
    dom.semiExpandableNo.value = item.semiExpandableNo || "";
    updateSemiExpandableNoDuplicateState();
    dom.unitValue.value = item.unitValue ?? "";
    updatePropertyValueClassification();
    dom.unitMeasurement.value = item.unitMeasurement || "";
    dom.onHand.value = item.onHand ?? "";
    updateTotal();
    if (!dom.total.value && item.total !== undefined && item.total !== null && item.total !== "") {
        dom.total.value = formatTotalDisplay(item.total);
    }
    dom.location.value = item.location || "";
    dom.mooeMonth.value = item.mooeMonth ?? "";
    dom.mooeYear.value = item.mooeYear ?? "";
    ensureSelectOption(dom.status, item.status || "");
    dom.status.value = item.status || "";
    dom.dateIssue.value = item.dateIssue;
    dom.additionalItem.value = item.additionalItem || "";
    dom.remarks.value = item.remarks;
    dom.formTitle.textContent = "Edit Property Item";
    void loadPropertyImages(item.assetId, true);
}

function applySelectedTeacherDetails() {
    const selectedTeacher = dom.accountable.value.trim();
    const matchedTeacher = teacherOptions.find((teacher) => teacher.name.toLowerCase() === selectedTeacher.toLowerCase());
    dom.position.value = (matchedTeacher && matchedTeacher.position) || "";
    dom.plantillaPosition.value = (matchedTeacher && (matchedTeacher.plantillaPosition || matchedTeacher.position)) || "";
    dom.schoolLevel.value = (matchedTeacher && matchedTeacher.schoolLevel) || "";
}

function updatePropertyNumberFieldVisibility() {
    const classification = dom.propertyClassification.value;
    const isSep = classification === "SEP";
    const isPpe = classification === "PPE";
    document.getElementById("propertyNumberPlaceholderLabel").hidden = isSep || isPpe;
    document.getElementById("propertyNumberPlaceholder").hidden = isSep || isPpe;
    document.getElementById("semiExpandableNoLabel").hidden = !isSep;
    document.getElementById("propertyNoLabel").hidden = !isPpe;
    dom.semiExpandableNo.hidden = !isSep;
    dom.propertyNo.hidden = !isPpe;
    dom.semiExpandableNo.required = isSep;
    dom.propertyNo.required = isPpe;
    updateSemiExpandableNoDuplicateState();
}

function getNextPropertyNumber(classification) {
    const isSep = classification === "SEP";
    if (!isSep && classification !== "PPE") return "";

    const numberKey = isSep ? "semiExpandableNo" : "propertyNo";
    const snakeNumberKey = isSep ? "semi_expandable_no" : "property_no";
    const currentAssetId = String(dom.editingId.value || "").trim();
    const matchingItems = items
        .filter((item) => {
            if (currentAssetId && String(item.assetId || item.asset_id || "").trim() === currentAssetId) return false;
            const itemClassification = String(item.propertyClassification || item.property_classification || "").trim().toUpperCase();
            const number = String(item[numberKey] || item[snakeNumberKey] || "").trim();
            return number && (!itemClassification || itemClassification === classification);
        })
        .sort((a, b) => {
            const aDate = Date.parse(a.createdAt || a.created_at || "") || 0;
            const bDate = Date.parse(b.createdAt || b.created_at || "") || 0;
            return bDate - aDate;
        });

    const latest = matchingItems[0];
    const latestNumber = String(latest?.[numberKey] || latest?.[snakeNumberKey] || "").trim();
    const match = latestNumber.match(/^(.*?)(\d+)$/);
    if (!match) return "";

    return `${match[1]}${String(Number(match[2]) + 1).padStart(match[2].length, "0")}`;
}

function suggestNextPropertyNumber(input, classification) {
    if (!input || input.value.trim()) return;
    const suggestion = getNextPropertyNumber(classification);
    if (suggestion) input.value = suggestion;
}

function findDuplicateSemiExpandableNo(value, excludedAssetId = "") {
    const normalizedValue = String(value || "").trim().toLocaleLowerCase();
    if (!normalizedValue) return null;

    return items.find((item) => {
        if (excludedAssetId && String(item.assetId || item.asset_id || "") === excludedAssetId) return false;
        const itemNumber = String(item.semiExpandableNo || item.semi_expandable_no || "").trim().toLocaleLowerCase();
        return itemNumber === normalizedValue;
    }) || null;
}

function updateSemiExpandableNoDuplicateState() {
    if (!dom.semiExpandableNo) return false;
    const duplicate = findDuplicateSemiExpandableNo(dom.semiExpandableNo.value, dom.editingId.value);
    const hasDuplicate = Boolean(duplicate);

    dom.semiExpandableNo.setAttribute("aria-invalid", String(hasDuplicate));
    dom.semiExpandableNo.style.borderColor = hasDuplicate ? "#dc2626" : "";
    if (dom.semiExpandableNoError) dom.semiExpandableNoError.hidden = !hasDuplicate;
    return hasDuplicate;
}

function updatePropertyValueClassification() {
    const rawValue = dom.unitValue.value.trim();
    const unitValue = rawValue === "" ? NaN : Number(rawValue);
    if (!Number.isFinite(unitValue) || unitValue < 0) {
        dom.propertyValue.value = "";
        return;
    }
    if (unitValue <= 5000) {
        dom.propertyValue.value = "Low-Value SE";
    } else if (unitValue < 50000) {
        dom.propertyValue.value = "High-Value SE";
    } else {
        dom.propertyValue.value = "PPE";
    }
}

function notifyPropertyClassificationMismatch() {
    updatePropertyValueClassification();
    const propertyValue = dom.propertyValue.value;
    const selectedClassification = dom.propertyClassification.value;
    if (!propertyValue || !selectedClassification) return;

    if (propertyValue === "PPE" && selectedClassification === "SEP") {
        openPropertyClassificationWarning("₱50,000.00 is the PPE threshold. High-Value SE must be below ₱50,000.00 (up to ₱49,999.99). Please change the Property Classification to Property Plant and Equipment (PPE).");
    } else if (propertyValue !== "PPE" && selectedClassification === "PPE") {
        openPropertyClassificationWarning("Unit values below ₱50,000.00 should use Semi-Expendable Property. Please change the Property Classification to SEP.");
    }
}

function openPropertyClassificationWarning(message) {
    dom.propertyWarningMessage.textContent = message;
    dom.propertyClassificationWarningModal.hidden = false;
    dom.propertyClassificationWarningModal.setAttribute("aria-hidden", "false");
    dom.propertyWarningCloseBtn.focus();
}

function closePropertyClassificationWarning() {
    dom.propertyClassificationWarningModal.hidden = true;
    dom.propertyClassificationWarningModal.setAttribute("aria-hidden", "true");
    dom.propertyClassification.focus();
}

function resetForm() {
    dom.form.reset();
    clearPropertyImageDraft();
    updateSupplierFieldVisibility();
    updatePropertyNumberFieldVisibility();
    dom.editingId.value = "";
    updateSemiExpandableNoDuplicateState();
    dom.assetId.value = createId();
    dom.position.value = "";
    dom.schoolLevel.value = "";
    dom.total.value = "";
    dom.formTitle.textContent = "Add Property Item";
}

function getAssetDetailUrl(assetId) {
    const configuredUrl = (window.SUPABASE_CONFIG && String(window.SUPABASE_CONFIG.assetUrl || "").trim()) || "";
    const safeId = encodeURIComponent(String(assetId || "UNKNOWN").trim());
    const query = `?assetId=${safeId}`;

    // If a valid absolute URL is configured that is not localhost / loopback
    if (configuredUrl && /^https?:\/\//i.test(configuredUrl) && !/localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(configuredUrl)) {
        return `${configuredUrl.replace(/\/+$|\?+$/g, "")}${query}`;
    }

    // If current origin is a public non-localhost domain (e.g. GitHub Pages or custom domain)
    if (typeof window !== "undefined" && window.location && window.location.origin) {
        const origin = window.location.origin;
        if (!/localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(origin)) {
            return `${origin}/SchoolPropertyInventorySystem/asset.html${query}`;
        }
    }

    // Default to the publicly accessible GitHub Pages URL so mobile cameras anywhere can open it
    return `https://corbis13.github.io/School-Property-Information-System/SchoolPropertyInventorySystem/asset.html${query}`;
}

function getIcsDetailUrl(icsNo) {
    const configuredAssetUrl = (window.SUPABASE_CONFIG && String(window.SUPABASE_CONFIG.assetUrl || "").trim()) || "";
    let pageUrl = "https://corbis13.github.io/School-Property-Information-System/SchoolPropertyInventorySystem/ics-view.html";
    const isPublicHttpUrl = configuredAssetUrl.startsWith("https://") || configuredAssetUrl.startsWith("http://");

    if (isPublicHttpUrl) {
        const configuredHost = new URL(configuredAssetUrl).hostname.toLowerCase();
        const isLoopbackHost = ["localhost", "127.0.0.1", "0.0.0.0"].includes(configuredHost);
        if (!isLoopbackHost) pageUrl = new URL("ics-view.html", configuredAssetUrl).toString();
    }
    if (pageUrl.includes("corbis13.github.io") && window.location && window.location.origin) {
        const currentUrl = new URL(window.location.href);
        const isLoopbackHost = ["localhost", "127.0.0.1", "0.0.0.0"].includes(currentUrl.hostname.toLowerCase());
        if (!isLoopbackHost && !isPublicHttpUrl) pageUrl = new URL("ics-view.html", window.location.href).toString();
    }

    const url = new URL(pageUrl);
    url.searchParams.set("icsNo", String(icsNo || "").trim());
    return url.toString();
}

function openAssetWindow(assetId, targetUrl) {
    const safeId = encodeURIComponent(String(assetId || "UNKNOWN").trim());
    const finalUrl = targetUrl || `asset.html?assetId=${safeId}`;
    window.open(finalUrl, "_blank");
}

function getQrPayload(item) {
    const assetId = String(item.assetId || "UNKNOWN").trim() || "UNKNOWN";
    return getAssetDetailUrl(assetId);
}

function getActiveSchoolLogoForQr() {
    return String(activeSchoolRecord?.school_logo_url || defaultSchoolRecord.school_logo_url || "").trim();
}

function createQrDataUrl(payload, size = 128) {
    if (!window.QRCode || !payload) return "";
    const container = document.createElement("div");
    try {
        new QRCode(container, {
            text: String(payload),
            width: size,
            height: size,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.M
        });
        const canvas = container.querySelector("canvas");
        if (canvas) return canvas.toDataURL("image/png");
        const image = container.querySelector("img");
        return image && image.src.startsWith("data:image/") ? image.src : "";
    } catch (error) {
        console.warn("Unable to generate the ICS item QR code.", error);
        return "";
    }
}

function getComputedStatus(item) {
    return item.status || "";
}

function normalizeStatusValue(status) {
    const value = String(status || "").trim();
    if (!value) return "Unspecified";

    const normalized = value.toLowerCase();
    if (normalized === "unserviciable" || normalized === "unserviceable") return "Unserviceable";
    if (normalized === "for repair" || normalized === "under repair" || normalized === "repair") return "For Repair";
    if (normalized === "under maintenance") return "For Repair";
    return value;
}

function isRepairStatus(status) {
    const normalized = normalizeStatusValue(status).toLowerCase();
    return normalized === "for repair" || normalized.includes("repair") || normalized.includes("maintenance") || normalized === "unserviceable";
}

function getVisibleStatusNames() {
    const statusCounts = {};
    const preferredOrder = ["Available", "Assigned", "For Repair", "In Use", "Unserviceable", "Disposed", "Unspecified"];

    items.forEach((item) => {
        const rawStatus = getComputedStatus(item);
        const status = normalizeStatusValue(rawStatus);
        if (!status || status === "Unspecified" && !String(rawStatus || "").trim()) {
            statusCounts.Unspecified = (statusCounts.Unspecified || 0) + 1;
            return;
        }

        statusCounts[status] = (statusCounts[status] || 0) + 1;
    });

    const statuses = Object.keys(statusCounts).filter((status) => statusCounts[status] > 0);
    const orderedStatuses = [...statuses].sort((first, second) => {
        const firstCount = statusCounts[first];
        const secondCount = statusCounts[second];
        if (firstCount !== secondCount) return secondCount - firstCount;

        const firstIndex = preferredOrder.indexOf(first);
        const secondIndex = preferredOrder.indexOf(second);
        if (firstIndex !== -1 || secondIndex !== -1) {
            return (firstIndex === -1 ? preferredOrder.length : firstIndex) - (secondIndex === -1 ? preferredOrder.length : secondIndex);
        }
        return first.localeCompare(second, undefined, { sensitivity: "base" });
    });

    return orderedStatuses.length ? orderedStatuses : ["Unspecified"];
}

function renderStats() {
    const classifications = new Set(items.map((item) => String(item.itemClassification || "").trim().toLocaleLowerCase()).filter(Boolean));

    dom.totalItems.textContent = items.length;
    renderIcsGeneratedCount();
    renderTotalRspiCount();
    if (dom.repairItems) {
        dom.repairItems.textContent = getRepairItemsCount();
    }
    if (dom.qrItems) {
        dom.qrItems.textContent = getQrDownloadCount();
    }
}

function getRepairItemsCount() {
    return items.filter((item) => isRepairStatus(getComputedStatus(item))).length;
}

function getQrDownloadCount() {
    return qrDownloadHistory.reduce((total, entry) => total + Math.max(0, Number(entry.count) || 0), 0);
}

function renderIcsGeneratedCount() {
    if (!dom.icsGenerated) return;

    const slipKeys = new Set(inventoryCustodianSlips.map((slip) => {
        if (slip.dbSlipId != null) return `database:${slip.dbSlipId}`;
        if (String(slip.icsNo || "").trim()) return `local:${slip.icsNo}`;
        return `local:${slip.id}`;
    }));

    dom.icsGenerated.textContent = slipKeys.size;
}

function renderTotalRspiCount() {
    const el = dom.totalRspi || document.querySelector("#totalRspi");
    if (!el) return;

    if (!Array.isArray(rspiSlips) || rspiSlips.length === 0) {
        el.textContent = "0";
        return;
    }

    const reportKeys = new Set(rspiSlips.map((slip) => {
        if (slip.dbReportId != null) return `database:${slip.dbReportId}`;
        if (String(slip.serialNo || "").trim()) return `serial:${slip.serialNo}`;
        return `local:${slip.id}`;
    }));

    el.textContent = reportKeys.size;
}

function renderDashboard() {
    const statusCounts = getStatusCounts();
    const schoolLevelEntries = getSchoolLevelEntries();
    const acqFilterElem = document.getElementById("acquisitionYearFilter") || dom.acquisitionYearFilter;
    const acqActiveFilter = acqFilterElem ? acqFilterElem.value : "all";
    const acquisitionYearEntries = getYearDistribution("acquisitionDate", acqActiveFilter);
    const issFilterElem = document.getElementById("issuanceYearFilter") || dom.issuanceYearFilter;
    const issActiveFilter = issFilterElem ? issFilterElem.value : "all";
    const dateIssueYearEntries = getYearDistribution("dateIssue", issActiveFilter);
    try {
        const allAcqEntries = acqActiveFilter === "all" ? acquisitionYearEntries : getYearDistribution("acquisitionDate", "all");
        localStorage.setItem("acquisitionYearReportEntries", JSON.stringify(allAcqEntries));
        const allIssEntries = issActiveFilter === "all" ? dateIssueYearEntries : getYearDistribution("dateIssue", "all");
        localStorage.setItem("issuanceYearReportEntries", JSON.stringify(allIssEntries));
        localStorage.setItem("maintenanceRequestsReportEntries", JSON.stringify(getMaintenanceItems("all")));
        const catFilterElem = document.getElementById("propertyCategoryFilter") || dom.propertyCategoryFilter;
        const catActiveFilter = catFilterElem ? catFilterElem.value : "all";
        const allCatEntries = catActiveFilter === "all" ? getPropertyCategoryEntries(catActiveFilter) : getPropertyCategoryEntries("all");
        localStorage.setItem("propertyCategoryReportEntries", JSON.stringify(allCatEntries));
    } catch (e) {
        console.warn("Could not sync year report entries:", e);
    }
    // Update total count displays for acquisition and issuance years
    // Update header range labels for acquisition and issuance years
    // Update acquisition year header with per‑year counts (e.g., "2021: 12, 2022: 8")
    const acquisitionRangeElem = document.getElementById("acquisitionYearRange");
    if (acquisitionRangeElem && acquisitionYearEntries.length) {
        const acquisitionCountStr = acquisitionYearEntries
            .map(e => `${e.label}: ${e.value}`)
            .join(', ');
        acquisitionRangeElem.textContent = acquisitionCountStr;
    }
    // Update issuance year header with per‑year counts
    const issuanceRangeElem = document.getElementById("dateIssueYearRange");
    if (issuanceRangeElem && dateIssueYearEntries.length) {
        const issuanceCountStr = dateIssueYearEntries
            .map(e => `${e.label}: ${e.value}`)
            .join(', ');
        issuanceRangeElem.textContent = issuanceCountStr;
    }
    const filterElem = document.getElementById("accountablePersonFilter") || dom.accountablePersonFilter;
    const activeFilter = filterElem ? filterElem.value : "all";
    const accountableEntries = getAccountablePersonEntries(activeFilter);
    try {
        const allAccountableEntries = activeFilter === "all" ? accountableEntries : getAccountablePersonEntries("all");
        localStorage.setItem("accountablePersonReportEntries", JSON.stringify(allAccountableEntries));
    } catch (e) {
        console.warn("Could not sync accountable person report entries:", e);
    }

    if (dom.portfolioChart && dom.portfolioLegend) {
        renderPortfolioChart(schoolLevelEntries);
    }
    if (dom.qrCoverage) {
        dom.qrCoverage.textContent = items.length ? "100%" : "0%";
    }
    renderStatusPie(statusCounts);
    renderMiniDistributionChart(dom.schoolLevelChart, schoolLevelEntries);
    // Update the count cards and total for School Level in PROPERTY BREAKDOWN
    try {
        const elementaryElem = document.getElementById("schoolLevelElementaryCount");
        const juniorElem = document.getElementById("schoolLevelJuniorCount");
        const seniorElem = document.getElementById("schoolLevelSeniorCount");
        const adminElem = document.getElementById("schoolLevelAdminCount");
        const totalSpan = document.getElementById("schoolLevelTotal");
        const container = document.getElementById("schoolLevelContainer");

        const map = {};
        let totalCount = 0;
        schoolLevelEntries.forEach(entry => {
            map[entry.label] = entry.value;
            totalCount += (Number(entry.value) || 0);
        });

        if (elementaryElem) elementaryElem.textContent = map["Elementary"] || 0;
        if (juniorElem) juniorElem.textContent = map["Junior High"] || map["Junior HS"] || 0;
        if (seniorElem) seniorElem.textContent = map["Senior High"] || map["Senior HS"] || 0;
        if (adminElem) adminElem.textContent = map["Admin"] || 0;

        if (totalSpan) {
            totalSpan.textContent = `${totalCount} item${totalCount === 1 ? "" : "s"}`;
        }

        // Handle any additional non-standard school levels dynamically
        if (container) {
            const standardKeys = ["Elementary", "Junior High", "Junior HS", "Senior High", "Senior HS", "Admin"];
            container.querySelectorAll(".school-level-extra").forEach(el => el.remove());
            schoolLevelEntries.forEach(entry => {
                if (!standardKeys.includes(entry.label) && entry.value > 0) {
                    const extraDiv = document.createElement("div");
                    extraDiv.className = "school-level-extra bg-white border border-slate-200 rounded-lg p-2 text-center shadow-2xs";
                    extraDiv.innerHTML = `
                        <p class="text-[10px] font-semibold text-slate-600 truncate">${escapeHtml(entry.label)}</p>
                        <p class="text-xs font-black text-slate-800 mt-0.5">${entry.value}</p>
                    `;
                    container.appendChild(extraDiv);
                }
            });
        }
    } catch (e) {
        console.error("Failed to update school level count cards", e);
    }
    renderAcquisitionYearCard(acquisitionYearEntries);
    renderIssuanceYearCard(dateIssueYearEntries);
    const maintFilterElem = document.getElementById("maintenanceRequestsFilter") || dom.maintenanceRequestsFilter;
    const maintActiveFilter = maintFilterElem ? maintFilterElem.value : "all";
    renderMaintenanceRequestsCard(getMaintenanceItems(maintActiveFilter));
    const catFilterElem = document.getElementById("propertyCategoryFilter") || dom.propertyCategoryFilter;
    const catActiveFilter = catFilterElem ? catFilterElem.value : "all";
    renderPropertyCategoryCard(getPropertyCategoryEntries(catActiveFilter));
    renderMiniDistributionChart(dom.acquisitionYearChart, acquisitionYearEntries);
    renderMiniDistributionChart(dom.dateIssueYearChart, dateIssueYearEntries);
    renderAccountableBarChart(accountableEntries);
    renderAccountablePersonCard(accountableEntries);
    renderInventoryValueTrend();
    renderRecentAssets();
}

function renderInventoryValueTrend() {
    const container = document.getElementById("inventoryValueTrendChart");
    const totalEl = document.getElementById("inventoryValueTrendTotal");
    if (!container) return;

    const monthFilter = document.getElementById("inventoryValueTrendMonth");
    const yearFilter = document.getElementById("inventoryValueTrendYear");
    const monthlyValues = new Map();
    items.forEach((item) => {
        const dateValue = item.acquisitionDate || item.acquisition_date || "";
        const date = new Date(dateValue);
        if (!dateValue || Number.isNaN(date.getTime())) return;

        const rawTotal = item.total;
        const parsedTotal = rawTotal !== "" && rawTotal != null
            ? Number(String(rawTotal).replace(/[^0-9.-]/g, ""))
            : NaN;
        const unitValue = Number(String(item.unitValue ?? item.unit_value ?? 0).replace(/[^0-9.-]/g, "")) || 0;
        const quantity = Number(item.onHand ?? item.on_hand ?? item.balance ?? 1) || 1;
        const value = Number.isFinite(parsedTotal) ? parsedTotal : unitValue * quantity;
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        monthlyValues.set(monthKey, (monthlyValues.get(monthKey) || 0) + value);
    });

    const allPoints = Array.from(monthlyValues, ([key, value]) => ({
        key,
        value,
        date: new Date(`${key}-01T00:00:00`)
    })).sort((a, b) => a.date - b.date);
    if (yearFilter) {
        const selectedYear = yearFilter.value;
        const years = Array.from(new Set(allPoints.map((point) => String(point.date.getFullYear())))).sort();
        yearFilter.innerHTML = '<option value="all">All years</option>' + years.map((year) => `<option value="${year}">${year}</option>`).join("");
        yearFilter.value = years.includes(selectedYear) ? selectedYear : "all";
        yearFilter.onchange = renderInventoryValueTrend;
    }
    if (monthFilter) monthFilter.onchange = renderInventoryValueTrend;

    const selectedMonth = monthFilter ? monthFilter.value : "all";
    const selectedYear = yearFilter ? yearFilter.value : "all";
    const points = allPoints.filter((point) => {
        const month = String(point.date.getMonth() + 1).padStart(2, "0");
        return (selectedMonth === "all" || month === selectedMonth)
            && (selectedYear === "all" || String(point.date.getFullYear()) === selectedYear);
    });
    const totalValue = points.reduce((sum, point) => sum + point.value, 0);
    if (totalEl) totalEl.textContent = `₱${totalValue.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    if (!points.length) {
        container.innerHTML = '<p class="text-sm text-slate-400 text-center py-16">No inventory records match the selected month and year.</p>';
        return;
    }

    const width = Math.max(820, points.length * 58);
    const height = 300;
    const left = 76;
    const right = width - 24;
    const top = 20;
    const bottom = 242;
    const maxValue = Math.max(...points.map((point) => point.value), 1);
    const chartPoints = points.map((point, index) => ({
        ...point,
        x: left + (index / Math.max(points.length - 1, 1)) * (right - left),
        y: bottom - (point.value / maxValue) * (bottom - top)
    }));
    const smoothPath = chartPoints.map((point, index) => {
        if (index === 0) return `M ${point.x} ${point.y}`;
        const previous = chartPoints[index - 1];
        const beforePrevious = chartPoints[index - 2] || previous;
        const next = chartPoints[index + 1] || point;
        const c1x = previous.x + (point.x - beforePrevious.x) / 6;
        const c1y = previous.y + (point.y - beforePrevious.y) / 6;
        const c2x = point.x - (next.x - previous.x) / 6;
        const c2y = point.y - (next.y - previous.y) / 6;
        return `C ${c1x} ${c1y}, ${c2x} ${c2y}, ${point.x} ${point.y}`;
    }).join(" ");
    const areaPath = `${smoothPath} L ${right} ${bottom} L ${left} ${bottom} Z`;
    const tickValues = [1, 0.75, 0.5, 0.25, 0];
    const yAxis = tickValues.map((fraction) => {
        const y = bottom - fraction * (bottom - top);
        const value = maxValue * fraction;
        const label = value >= 1000000 ? `₱${(value / 1000000).toFixed(1)}M` : value >= 1000 ? `₱${(value / 1000).toFixed(0)}K` : `₱${Math.round(value)}`;
        return `<g><line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#e8eef4" stroke-width="1"/><text x="${left - 10}" y="${y + 4}" text-anchor="end" fill="#334155" font-size="11" font-weight="600">${label}</text></g>`;
    }).join("");
    const labelStride = Math.max(1, Math.ceil(points.length / 12));
    const xAxis = chartPoints.map((point, index) => {
        if (index % labelStride !== 0 && index !== chartPoints.length - 1) return "";
        const label = point.date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
        return `<text x="${point.x}" y="${bottom + 25}" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">${escapeHtml(label)}</text>`;
    }).join("");

    container.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" class="block max-w-none" role="img" aria-label="Total inventory value by acquisition month">
            <defs><linearGradient id="inventoryValueTrendFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#0284c7" stop-opacity="0.28"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0.02"/></linearGradient></defs>
            ${yAxis}
            <path d="${areaPath}" fill="url(#inventoryValueTrendFill)"/>
            <path d="${smoothPath}" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            ${chartPoints.map((point) => `<circle cx="${point.x}" cy="${point.y}" r="3.5" fill="#0284c7" stroke="#fff" stroke-width="2"><title>${escapeHtml(point.date.toLocaleDateString("en-US", { month: "long", year: "numeric" }))}: ₱${point.value.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</title></circle>`).join("")}
            ${xAxis}
        </svg>`;
}

function renderAcquisitionYearCard(entries) {
    try {
        const container = document.getElementById("acquisitionYearContainer") || dom.acquisitionYearContainer;
        const totalSpan = document.getElementById("acquisitionYearTotal") || dom.acquisitionYearTotal;
        const rangeElem = document.getElementById("acquisitionYearRange");

        const totalCount = (entries || []).reduce((sum, e) => sum + (Number(e.value) || 0), 0);
        const years = (entries || [])
            .map(e => Number(e.label))
            .filter(y => !isNaN(y))
            .sort((a, b) => a - b);
        const minYear = years.length ? years[0] : "";
        const maxYear = years.length ? years[years.length - 1] : "";
        const rangeText = years.length > 1 ? `${minYear}–${maxYear}` : (years.length === 1 ? `${minYear}` : "");

        if (totalSpan) {
            totalSpan.textContent = `${totalCount} item${totalCount === 1 ? "" : "s"}`;
            totalSpan.title = `Total Assets: ${totalCount} (${rangeText || "No recorded acquisition year"})`;
        }
        if (rangeElem) {
            rangeElem.textContent = rangeText || `${totalCount} items`;
        }

        if (!container) return;

        if (!entries || !entries.length) {
            container.innerHTML = '<p class="text-xs text-slate-400 py-2 text-center">No acquisition dates recorded.</p>';
            return;
        }

        const maxValue = Math.max(...entries.map(e => Number(e.value) || 0), 1);
        const colors = ["#004c87", "#0284c7", "#38bdf8", "#449e38", "#d97706", "#94a3b8", "#6366f1", "#0d9488", "#ec4899", "#8b5cf6"];

        container.innerHTML = entries.map((entry, index) => {
            const pct = Math.max(8, Math.round(((Number(entry.value) || 0) / maxValue) * 100));
            const color = colors[index % colors.length];
            return `
                <div class="flex items-center gap-2">
                    <span class="text-[11px] text-slate-600 font-semibold w-12 shrink-0">${escapeHtml(entry.label)}</span>
                    <div class="flex-1 bg-slate-200/70 rounded-full h-3 overflow-hidden">
                        <div class="h-full rounded-full transition-all duration-300" style="width:${pct}%; background:${color};"></div>
                    </div>
                    <span class="text-[11px] font-black text-slate-700 w-8 text-right">${entry.value}</span>
                </div>
            `;
        }).join("");
    } catch (e) {
        console.error("Failed to update acquisition year card", e);
    }
}

function renderIssuanceYearCard(entries) {
    try {
        const container = document.getElementById("issuanceYearContainer") || dom.issuanceYearContainer;
        const totalSpan = document.getElementById("issuanceYearTotal") || dom.issuanceYearTotal;
        const rangeElem = document.getElementById("dateIssueYearRange");

        const totalCount = (entries || []).reduce((sum, e) => sum + (Number(e.value) || 0), 0);
        const years = (entries || [])
            .map(e => Number(e.label))
            .filter(y => !isNaN(y))
            .sort((a, b) => a - b);
        const minYear = years.length ? years[0] : "";
        const maxYear = years.length ? years[years.length - 1] : "";
        const rangeText = years.length > 1 ? `${minYear}–${maxYear}` : (years.length === 1 ? `${minYear}` : "");

        if (totalSpan) {
            totalSpan.textContent = `${totalCount} item${totalCount === 1 ? "" : "s"}`;
            totalSpan.title = `Total Assets: ${totalCount} (${rangeText || "No recorded issuance year"})`;
        }
        if (rangeElem) {
            rangeElem.textContent = rangeText || `${totalCount} items`;
        }

        if (!container) return;

        if (!entries || !entries.length) {
            container.innerHTML = '<p class="text-xs text-slate-400 py-2 text-center">No issuance dates recorded.</p>';
            return;
        }

        const maxValue = Math.max(...entries.map(e => Number(e.value) || 0), 1);
        const colors = ["#449e38", "#22c55e", "#10b981", "#0284c7", "#004c87", "#38bdf8", "#d97706", "#6366f1", "#ec4899", "#8b5cf6"];

        container.innerHTML = entries.map((entry, index) => {
            const pct = Math.max(8, Math.round(((Number(entry.value) || 0) / maxValue) * 100));
            const color = colors[index % colors.length];
            return `
                <div class="flex items-center gap-2">
                    <span class="text-[11px] text-slate-600 font-semibold w-12 shrink-0">${escapeHtml(entry.label)}</span>
                    <div class="flex-1 bg-slate-200/70 rounded-full h-3 overflow-hidden">
                        <div class="h-full rounded-full transition-all duration-300" style="width:${pct}%; background:${color};"></div>
                    </div>
                    <span class="text-[11px] font-black text-slate-700 w-8 text-right">${entry.value}</span>
                </div>
            `;
        }).join("");
    } catch (e) {
        console.error("Failed to update issuance year card", e);
    }
}

function isMaintenanceOrRepairItem(item) {
    if (!item) return false;
    const rawStatus = String(item.status || item.Status || "").trim();
    const normalized = normalizeStatusValue(rawStatus).toLowerCase();
    return normalized === "for repair" ||
           normalized === "under repair" ||
           normalized === "repair" ||
           normalized === "maintenance" ||
           normalized === "under maintenance" ||
           normalized === "unserviceable" ||
           normalized.includes("repair") ||
           normalized.includes("maintenance");
}

function getMaintenanceItems(filter = "all") {
    return items.filter(item => {
        if (!isMaintenanceOrRepairItem(item)) return false;

        if (filter === "buildings") {
            const type = String(item.inventoryType || item.inventory_type || "").toLowerCase();
            const cls = String(item.itemClassification || item.item_classification || "").toLowerCase();
            if (!type.includes("building") && !cls.includes("building")) return false;
        } else if (filter === "inventory") {
            const type = String(item.inventoryType || item.inventory_type || "").toLowerCase();
            const cls = String(item.itemClassification || item.item_classification || "").toLowerCase();
            if (type.includes("building") || cls.includes("building")) return false;
        }

        return true;
    });
}

function renderMaintenanceRequestsCard(requests) {
    try {
        const container = document.getElementById("maintenanceRequestsContainer") || dom.maintenanceRequestsContainer;
        const totalSpan = document.getElementById("maintenanceRequestsTotal") || dom.maintenanceRequestsTotal;
        const filterElem = document.getElementById("maintenanceRequestsFilter") || dom.maintenanceRequestsFilter;
        const activeFilter = filterElem ? filterElem.value : "all";
        const reqList = requests || getMaintenanceItems(activeFilter);

        if (totalSpan) {
            totalSpan.textContent = `${reqList.length} request${reqList.length === 1 ? "" : "s"}`;
        }

        if (!container) return;

        if (!reqList || !reqList.length) {
            container.innerHTML = '<p class="text-xs text-slate-400 py-6 text-center">No maintenance requests found.</p>';
            return;
        }

        const badgeClasses = {
            "Under Repair": "bg-[#e0f2fe] text-[#0284c7]",
            "For Repair": "bg-[#ffedd5] text-[#c2410c]",
            "Maintenance": "bg-[#fef3c7] text-[#b45309]",
            "Unserviceable": "bg-[#fee2e2] text-[#b91c1c]"
        };

        const iconBgClasses = {
            "Under Repair": "bg-[#0284c7]",
            "For Repair": "bg-[#f29913]",
            "Maintenance": "bg-[#449e38]",
            "Unserviceable": "bg-[#ef4444]"
        };

        container.innerHTML = reqList.slice(0, 6).map(item => {
            const rawStatus = String(item.status || item.Status || "").trim();
            const normStatus = normalizeStatusValue(rawStatus) || rawStatus || "Pending";
            const title = item.itemBrandModel || item.item_brand_model || item.itemClassification || item.item_classification || "Property Asset";
            const propNo = item.propertyNo || item.property_no || "";
            const location = item.location ? item.location : (item.remarks || "No location");
            const dateVal = item.updatedAt || item.updated_at || item.createdAt || item.created_at;
            let dateText = "";
            if (dateVal) {
                const d = new Date(dateVal);
                if (!Number.isNaN(d.getTime())) {
                    dateText = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
                }
            }

            const badgeClass = badgeClasses[normStatus] || "bg-[#f1f5f9] text-[#475569]";
            const iconBgClass = iconBgClasses[normStatus] || "bg-[#64748b]";

            return `
                <div class="flex items-center justify-between p-2.5 rounded-lg bg-slate-50/80 hover:bg-slate-100 transition border border-slate-100">
                    <div class="flex items-center space-x-3 min-w-0">
                        <div class="w-8 h-8 rounded-full ${iconBgClass} text-white flex items-center justify-center shrink-0">
                            <i data-lucide="wrench" class="w-4 h-4"></i>
                        </div>
                        <div class="min-w-0 pr-2">
                            <p class="text-xs font-extrabold text-slate-800 truncate" title="${escapeHtml(title)}">${escapeHtml(title)}</p>
                            <p class="text-[11px] text-slate-500 font-medium truncate">${escapeHtml(propNo ? `${propNo} • ${location}` : location)}</p>
                        </div>
                    </div>
                    <div class="text-right shrink-0">
                        <span class="px-2 py-0.5 text-[9px] font-black rounded-full ${badgeClass} uppercase tracking-wider">
                            ${escapeHtml(normStatus)}
                        </span>
                        ${dateText ? `<p class="text-[10px] text-slate-400 font-semibold mt-0.5">${escapeHtml(dateText)}</p>` : ""}
                    </div>
                </div>
            `;
        }).join("");

        if (typeof lucide !== "undefined" && lucide.createIcons) {
            lucide.createIcons({ root: container });
        }
    } catch (err) {
        console.error("Failed to render maintenance requests card:", err);
    }
}

function getPropertyCategoryEntries(filter = "all") {
    const counts = items.reduce((bucket, item) => {
        if (filter === "buildings") {
            const type = String(item.inventoryType || item.inventory_type || "").toLowerCase();
            const cls = String(item.itemClassification || item.item_classification || "").toLowerCase();
            if (!type.includes("building") && !cls.includes("building")) return bucket;
        } else if (filter === "inventory") {
            const type = String(item.inventoryType || item.inventory_type || "").toLowerCase();
            const cls = String(item.itemClassification || item.item_classification || "").toLowerCase();
            if (type.includes("building") || cls.includes("building")) return bucket;
        }

        const category = String(item.itemClassification || item.item_classification || "").trim() || "Unclassified";
        bucket[category] = (bucket[category] || 0) + 1;
        return bucket;
    }, {});

    const categoryColors = ["#004c87", "#449e38", "#f29913", "#0284c7", "#94a3b8", "#6366f1", "#0d9488", "#ec4899", "#8b5cf6", "#64748b"];
    return Object.entries(counts)
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([label, value], index) => ({
            label,
            value,
            color: categoryColors[index % categoryColors.length]
        }));
}

function renderPropertyCategoryCard(entries) {
    try {
        const svgElem = document.getElementById("propertyCategorySvg") || dom.propertyCategorySvg;
        const totalElem = document.getElementById("propertyCategoryTotal") || dom.propertyCategoryTotal;
        const legendElem = document.getElementById("propertyCategoryLegend") || dom.propertyCategoryLegend;
        const filterElem = document.getElementById("propertyCategoryFilter") || dom.propertyCategoryFilter;
        const activeFilter = filterElem ? filterElem.value : "all";
        const catList = entries || getPropertyCategoryEntries(activeFilter);

        const totalCount = catList.reduce((sum, e) => sum + Number(e.value || 0), 0);

        if (totalElem) {
            totalElem.textContent = String(totalCount);
        }

        if (!svgElem || !legendElem) return;

        if (!catList.length || totalCount === 0) {
            svgElem.innerHTML = '<circle cx="50" cy="50" r="38" fill="transparent" stroke="#f1f5f9" stroke-width="15" />';
            legendElem.innerHTML = '<p class="text-xs text-slate-400 py-4 text-center">No categories found.</p>';
            return;
        }

        let displayEntries = [];
        if (catList.length <= 5) {
            displayEntries = [...catList];
        } else {
            displayEntries = catList.slice(0, 4);
            const otherCount = catList.slice(4).reduce((sum, e) => sum + Number(e.value || 0), 0);
            if (otherCount > 0) {
                displayEntries.push({
                    label: "Others",
                    value: otherCount,
                    color: "#94a3b8"
                });
            }
        }

        const circumference = 2 * Math.PI * 38;
        let currentOffset = 0;

        let circlesHtml = '<circle cx="50" cy="50" r="38" fill="transparent" stroke="#f1f5f9" stroke-width="15" />';
        displayEntries.forEach(entry => {
            const segLength = (entry.value / totalCount) * circumference;
            circlesHtml += `<circle cx="50" cy="50" r="38" fill="transparent" stroke="${entry.color}" stroke-width="15" stroke-dasharray="${segLength.toFixed(2)} ${circumference.toFixed(2)}" stroke-dashoffset="${(-currentOffset).toFixed(2)}" />`;
            currentOffset += segLength;
        });
        svgElem.innerHTML = circlesHtml;

        legendElem.innerHTML = displayEntries.map(entry => {
            const pct = Math.round((entry.value / totalCount) * 100);
            return `
                <div class="flex items-center justify-between space-x-2">
                    <div class="flex items-center space-x-2 min-w-0">
                        <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: ${entry.color}"></span>
                        <span class="text-slate-600 font-medium truncate" title="${escapeHtml(entry.label)}">${escapeHtml(entry.label)}:</span>
                    </div>
                    <span class="font-extrabold text-slate-800 shrink-0">${entry.value} (${pct}%)</span>
                </div>
            `;
        }).join("");
    } catch (err) {
        console.error("Failed to render property category card:", err);
    }
}

function getSchoolLevelEntries() {
    const counts = items.reduce((bucket, item) => {
        const schoolLevel = String(item.schoolLevel || "").trim();
        if (!schoolLevel) return bucket;

        const normalized = schoolLevel.toLowerCase();
        let label = schoolLevel;
        if (normalized.includes("elementary")) label = "Elementary";
        else if (normalized.includes("senior")) label = "Senior High";
        else if (normalized.includes("junior") || normalized.includes("jhs") || normalized.includes("high school") || normalized.includes("junior high")) label = "Junior High";
        else if (normalized.includes("admin")) label = "Admin";

        bucket[label] = (bucket[label] || 0) + 1;
        return bucket;
    }, {});

    return Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .map(([label, value], index) => ({
            label,
            value,
            color: ["#27e6a6", "#b79cff", "#f7b955", "#4dd0ff", "#ff7a59"][index % 5]
        }));
}

function getYearDistribution(field, filter = "all") {
    const counts = items.reduce((bucket, item) => {
        if (filter === "buildings") {
            const type = String(item.inventoryType || item.inventory_type || "").toLowerCase();
            const cls = String(item.itemClassification || item.item_classification || "").toLowerCase();
            if (!type.includes("building") && !cls.includes("building")) return bucket;
        } else if (filter === "inventory") {
            const type = String(item.inventoryType || item.inventory_type || "").toLowerCase();
            const cls = String(item.itemClassification || item.item_classification || "").toLowerCase();
            if (type.includes("building") || cls.includes("building")) return bucket;
        }

        const rawValue = String(item[field] || (field === "acquisitionDate" ? item.acquisition_date : item.date_issue) || "").trim();
        if (!rawValue) return bucket;

        let yearNum = null;
        const parsed = new Date(rawValue);
        if (!Number.isNaN(parsed.getTime())) {
            yearNum = parsed.getFullYear();
        } else {
            const match = rawValue.match(/\b(19\d{2}|20\d{2})\b/);
            if (match) {
                yearNum = parseInt(match[1], 10);
            }
        }
        if (!yearNum || isNaN(yearNum)) return bucket;

        const label = String(yearNum);
        bucket[label] = (bucket[label] || 0) + 1;
        return bucket;
    }, {});

    const colorPalette = ["#004c87", "#0284c7", "#38bdf8", "#449e38", "#d97706", "#94a3b8", "#6366f1", "#0d9488", "#ec4899", "#8b5cf6"];

    return Object.entries(counts)
        .sort((a, b) => Number(b[0]) - Number(a[0]))
        .map(([label, value], index) => ({
            label,
            value,
            color: colorPalette[index % colorPalette.length]
        }));
}

function getAccountablePersonEntries(filter = "all") {
    const counts = items.reduce((bucket, item) => {
        if (filter === "buildings") {
            const type = String(item.inventoryType || item.inventory_type || "").toLowerCase();
            const cls = String(item.itemClassification || item.item_classification || "").toLowerCase();
            if (!type.includes("building") && !cls.includes("building")) return bucket;
        } else if (filter === "inventory") {
            const type = String(item.inventoryType || item.inventory_type || "").toLowerCase();
            const cls = String(item.itemClassification || item.item_classification || "").toLowerCase();
            if (type.includes("building") || cls.includes("building")) return bucket;
        }

        const person = String(item.accountable || item.accountable_person || item.accountablePerson || item.person_accountable || "").trim();
        if (!person) return bucket;

        bucket[person] = (bucket[person] || 0) + 1;
        return bucket;
    }, {});

    const colors = ["#004c87", "#449e38", "#f29913", "#0284c7", "#94a3b8", "#6366f1", "#0d9488", "#ec4899", "#8b5cf6", "#64748b"];
    return Object.entries(counts)
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([label, value], index) => ({
            label,
            value,
            color: colors[index % colors.length]
        }));
}

function renderAccountableBarChart(entries) {
    const chartElem = document.getElementById("accountablePersonChart") || dom.accountablePersonChart;
    if (!chartElem) return;

    if (!entries || !entries.length) {
        chartElem.innerHTML = '<div class="mini-chart-empty">No accountable persons yet.</div>';
        return;
    }

    const maxValue = Math.max(...entries.map((entry) => entry.value), 1);
    const pageSize = 15;
    const totalPages = Math.max(1, Math.ceil(entries.length / pageSize));

    const renderPage = (page) => {
        const safePage = Math.min(Math.max(1, page), totalPages);
        const startIndex = (safePage - 1) * pageSize;
        const pageEntries = entries.slice(startIndex, startIndex + pageSize);

        const pageButtons = [];
        if (totalPages > 1) {
            pageButtons.push(`<button class="accountable-page-btn accountably-nav-btn" type="button" data-page="${Math.max(1, safePage - 1)}" ${safePage === 1 ? "disabled" : ""}>‹</button>`);
            for (let index = 1; index <= totalPages; index += 1) {
                pageButtons.push(`<button class="accountable-page-btn ${index === safePage ? "active" : ""}" type="button" data-page="${index}">${index}</button>`);
            }
            pageButtons.push(`<button class="accountable-page-btn accountably-nav-btn" type="button" data-page="${Math.min(totalPages, safePage + 1)}" ${safePage === totalPages ? "disabled" : ""}>›</button>`);
        }

        chartElem.innerHTML = `
            <div class="accountable-chart-grid">
                ${pageEntries.map((entry) => `
                    <div class="accountable-bar-row">
                        <div class="accountable-bar-figure">
                            <div class="accountable-bar-track">
                                <span class="accountable-bar-fill" style="height:${Math.max(10, Math.round((entry.value / maxValue) * 100))}%; background:${entry.color};"></span>
                            </div>
                            <strong class="accountable-bar-count">${entry.value}</strong>
                        </div>
                        <div class="accountable-bar-label">
                            <span title="${escapeHtml(entry.label)}">${escapeHtml(entry.label)}</span>
                        </div>
                    </div>
                `).join("")}
            </div>
            ${totalPages > 1 ? `<div class="accountable-pagination">${pageButtons.join("")}</div>` : ""}
        `;
    };

    chartElem.onclick = (event) => {
        const button = event.target.closest(".accountable-page-btn");
        if (!button) return;
        const page = Number(button.dataset.page || 1);
        renderPage(page);
    };

    renderPage(1);
}

function renderAccountablePersonCard(entries) {
    const cardBody = document.getElementById("accountablePersonCardBody") || dom.accountablePersonCardBody;
    const totalElem = document.getElementById("accountablePersonTotal") || dom.accountablePersonTotal;
    if (!cardBody) return;

    const visibleEntries = (entries || []).slice(0, 10);
    const maxValue = Math.max(...visibleEntries.map((entry) => entry.value), 1);
    const colors = ["#004c87", "#449e38", "#f29913", "#0284c7", "#94a3b8", "#6366f1", "#0d9488", "#ec4899", "#8b5cf6", "#64748b"];

    cardBody.innerHTML = visibleEntries.length
        ? visibleEntries.map((entry, index) => `
            <div class="flex items-center gap-3">
                <span class="text-[11px] font-semibold text-slate-600 w-32 shrink-0 truncate" title="${escapeHtml(entry.label)}">${escapeHtml(entry.label)}</span>
                <div class="flex-1 bg-slate-100 rounded-full h-4.5 relative overflow-hidden">
                    <div class="h-full rounded-full flex items-center justify-end pr-2 transition-all duration-300" style="width: ${Math.max(8, Math.round((entry.value / maxValue) * 100))}%; background: ${colors[index % colors.length]};">
                        <span class="text-[10px] font-black text-white">${entry.value}</span>
                    </div>
                </div>
            </div>
        `).join("")
        : '<p class="text-xs text-slate-400 py-6 text-center">No accountable persons found in the asset database.</p>';

    if (totalElem) {
        const totalAssigned = (entries || []).reduce((sum, entry) => sum + (Number(entry.value) || 0), 0);
        totalElem.textContent = `${totalAssigned} item${totalAssigned === 1 ? "" : "s"}`;
    }
}

function renderMiniDistributionChart(container, entries) {
    if (!container) return;

    const rows = entries.length
        ? entries.map((entry) => `
            <div class="mini-chart-row">
                <div class="mini-chart-meta">
                    <span>${escapeHtml(entry.label)}</span>
                    <strong>${entry.value}</strong>
                </div>
                <div class="mini-chart-track">
                    <span class="mini-chart-fill" style="width:${Math.max(12, Math.round((entry.value / Math.max(entries[0].value, 1)) * 100))}%; background:${entry.color};"></span>
                </div>
            </div>
        `).join("")
        : '<div class="mini-chart-empty">No available data</div>';

    container.innerHTML = rows;
}

function renderPortfolioChart(levels) {
    if (!dom.portfolioChart || !dom.portfolioLegend) return;

    const chartLevels = levels.length ? levels : [{ label: "No School Level", value: 0, color: "#27e6a6" }];

    const maxValue = Math.max(...chartLevels.map((level) => level.value), 1);
    const chartPoints = chartLevels.map((level, index) => {
        const x = 8 + (index / Math.max(chartLevels.length - 1, 1)) * 84;
        const y = 92 - (level.value / maxValue) * 76;
        return { ...level, x, y };
    });
    const linePoints = chartPoints.map((point) => `${point.x},${point.y}`).join(" ");

    dom.portfolioChart.innerHTML = `
        <div class="line-chart-shell">
            <svg viewBox="0 0 100 100" class="line-chart" role="img" aria-label="School level trend chart">
                <line x1="8" y1="92" x2="92" y2="92" class="line-chart-grid"></line>
                <line x1="8" y1="70" x2="92" y2="70" class="line-chart-grid"></line>
                <line x1="8" y1="48" x2="92" y2="48" class="line-chart-grid"></line>
                <line x1="8" y1="26" x2="92" y2="26" class="line-chart-grid"></line>
                <polyline points="${linePoints}" class="line-chart-line"></polyline>
                ${chartPoints.map((point) => `<circle cx="${point.x}" cy="${point.y}" r="3.4" fill="${point.color}" stroke="#fff" stroke-width="0.8"></circle>`).join("")}
            </svg>
            <div class="line-chart-labels">
                ${chartLevels.map((level) => `<span style="color:${level.color}">${escapeHtml(level.label)}</span>`).join("")}
            </div>
        </div>
    `;
    dom.portfolioLegend.innerHTML = chartLevels.map((level) => `
        <div class="hero-metric-card">
            <span>${escapeHtml(level.label)}</span>
            <strong>${level.value}</strong>
        </div>
    `).join("");
}

function renderStatusPie(statusCounts) {
    const statuses = getVisibleStatusNames();
    const total = Math.max(items.length, 1);
    const slices = statuses.map((status) => {
        const normalizedStatus = normalizeStatusValue(status);
        const count = statusCounts[normalizedStatus] || 0;
        const percent = count / total;
        return {
            status: normalizedStatus,
            count,
            percent,
            color: getStatusColor(normalizedStatus)
        };
    }).filter((slice) => slice.count > 0);

    if (!slices.length) {
        dom.statusLineChart.innerHTML = '<div class="status-empty">No status data yet.</div>';
        return;
    }

    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    const segments = slices.map((slice) => {
        const dash = circumference * slice.percent;
        const circle = `<circle cx="50" cy="50" r="${radius}" fill="transparent" stroke="${slice.color}" stroke-width="18" stroke-dasharray="${dash} ${circumference - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 50 50)"></circle>`;
        offset += dash;
        return circle;
    }).join("");

    dom.statusLineChart.innerHTML = `
        <div class="status-pie-shell">
            <svg viewBox="0 0 100 100" class="status-pie-svg" role="img" aria-label="Status distribution pie chart">
                <circle cx="50" cy="50" r="${radius}" fill="transparent" stroke="rgba(255,255,255,0.12)" stroke-width="18"></circle>
                ${segments}
            </svg>
            <div class="status-pie-legend">
                ${slices.map((slice) => `
                    <div class="status-pie-item">
                        <span class="legend-dot" style="background:${slice.color}"></span>
                        <span style="color:${slice.color}">${escapeHtml(slice.status)}</span>
                        <strong>${slice.count}</strong>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

function getStatusCounts() {
    const counts = {};

    items.forEach((item) => {
        const status = normalizeStatusValue(getComputedStatus(item));
        if (!status || status === "Unspecified" && !String(getComputedStatus(item) || "").trim()) {
            counts.Unspecified = (counts.Unspecified || 0) + 1;
            return;
        }

        counts[status] = (counts[status] || 0) + 1;
    });

    return counts;
}

function getStatusColor(status) {
    const normalized = normalizeStatusValue(status);
    const palette = {
        Available: "#669900",
        Assigned: "#99cc33",
        "For Repair": "#ccee66",
        "In Use": "#006699",
        Unserviceable: "#3399cc",
        Disposed: "#990066",
        Returned: "#cc3399",
        Stolen: "#ff6600",
        Borrowed: "#ff9900",
        Unspecified: "#ffcc00",
        Maintenance: "#669900",
        Issued: "#99cc33",
        Lost: "#ccee66",
        Damaged: "#006699",
        Transferred: "#3399cc",
        Pending: "#990066",
        Other: "#cc3399"
    };

    if (palette[normalized]) {
        return palette[normalized];
    }

    const colorList = ["#669900", "#99cc33", "#ccee66", "#006699", "#3399cc", "#990066", "#cc3399", "#ff6600", "#ff9900", "#ffcc00"];
    const hash = [...normalized].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return colorList[hash % colorList.length];
}

function renderRecentAssets() {
    if (!dom.recentAssets) return;

    const newestItem = [...items].sort((first, second) =>
        getTimestamp(second.updatedAt || second.createdAt) - getTimestamp(first.updatedAt || first.createdAt)
    )[0];
    const newestSlip = [...inventoryCustodianSlips].sort((first, second) =>
        getTimestamp(second.savedAt || second.receivedByDate || second.receivedFromDate || second.id) -
        getTimestamp(first.savedAt || first.receivedByDate || first.receivedFromDate || first.id)
    )[0];
    const recentModules = [
        {
            icon: "box",
            color: "#004c87",
            action: newestItem ? "Inventory updated" : "Inventory",
            detail: newestItem ? (newestItem.itemBrandModel || newestItem.propertyNo || newestItem.assetId) : "No inventory records yet",
            time: newestItem ? (newestItem.updatedAt || newestItem.createdAt) : "-"
        },
        {
            icon: "qr-code",
            color: "#449e38",
            action: newestItem ? "QR Code ready" : "QR Code",
            detail: newestItem ? (newestItem.propertyNo || newestItem.assetId) : "No QR code records yet",
            time: newestItem ? (newestItem.updatedAt || newestItem.createdAt) : "-"
        },
        {
            icon: "file-text",
            color: "#f29913",
            action: newestSlip ? "Document saved" : "Document",
            detail: newestSlip ? (newestSlip.icsNo || newestSlip.description || "Inventory Custodian Slip") : "No documents yet",
            time: newestSlip ? (newestSlip.savedAt || newestSlip.receivedByDate || newestSlip.receivedFromDate || newestSlip.id) : "-"
        }
    ];

    dom.recentAssets.innerHTML = recentModules.map((entry) => `
        <div class="relative recent-activity-item" style="padding-left:30px;">
            <span class="absolute left-0 top-0.5 w-5 h-5 rounded-full text-white flex items-center justify-center ring-4 ring-white shadow-sm" style="background-color:${entry.color};">
                <i data-lucide="${entry.icon}" class="w-2.5 h-2.5"></i>
            </span>
            <div>
                <p class="text-xs font-extrabold text-slate-800">${escapeHtml(entry.action)}</p>
                <p class="text-[11px] text-slate-600 font-semibold">${escapeHtml(entry.detail)}</p>
                <p class="text-[10px] text-slate-400 font-medium">${escapeHtml(entry.time === "-" ? "-" : formatShortDate(entry.time))}</p>
            </div>
        </div>
    `).join("");

    if (window.lucide) window.lucide.createIcons();
}



function normalizeReportInventoryType(value) {
    const normalized = String(value ?? "").trim();
    return normalized && normalized.toLowerCase() !== "all" ? normalized : "";
}

function isPpePropertyClassification(value) {
    const normalized = String(value || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    return normalized === "PPE" || normalized === "PROPERTYPLANTANDEQUIPMENT";
}

function getPhysicalCountReportTitle(value) {
    const classification = String(value || "").trim().toLowerCase();
    if (!classification || classification === "all" || classification === "all property classifications") {
        return "REPORT ON THE PHYSICAL COUNT OF ALL PROPERTY";
    }
    return isPpePropertyClassification(value)
        ? "REPORT ON THE PHYSICAL COUNT OF PROPERTY, PLANT AND EQUIPMENT"
        : "REPORT ON THE PHYSICAL COUNT OF SEMI-EXPENDABLE PROPERTY";
}

function renderReports() {
    renderReportOptions();
    if (!dom.reportAsOf.value) {
        dom.reportAsOf.value = new Date().toISOString().slice(0, 10);
    }
    const activeItems = (items && items.length) ? items : (window.inventoryData || []);
    renderPhysicalCountReport(activeItems);
    renderAllAssetsView();
    if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
}

function renderAllAssetsView() {
    if (!dom.allAssetsTable) return;
    const query = (dom.assetDatabaseSearch?.value || "").trim().toLowerCase();
    const sourceList = (items && items.length) ? items : (window.inventoryData || []);
    const filteredItems = sourceList.filter((item) => !query || Object.values(item).join(" ").toLowerCase().includes(query));
    const fields = [
        "assetId", "fundCluster", "inventoryType", "propertyNo", "itemClassification",
        "itemBrandModel", "serialNo", "acquisitionDate", "accountable", "schoolLevel", "semiExpandableNo",
        "unitValue", "total", "unitMeasurement", "balance", "onHand", "shortageOverageQty", "shortageOverageValue",
        "location", "mooeMonth", "mooeYear", "dateIssue", "status", "additionalItem", "remarks"
    ];

    if (dom.assetCount) dom.assetCount.textContent = `${filteredItems.length} ${filteredItems.length === 1 ? "asset" : "assets"}`;
    dom.allAssetsTable.innerHTML = filteredItems.length
        ? filteredItems.map((item) => `<tr>${fields.map((field) => `<td>${reportCell(item[field], "-")}</td>`).join("")}</tr>`).join("")
        : `<tr><td colspan="26" class="report-empty-row">No matching assets</td></tr>`;
}

function getReportItems() {
    const rawType = (dom.reportInventoryType?.value || "").trim();
    const inventoryType = (rawType === "all" || rawType === "") ? "" : rawType;
    const rawPropertyClassification = (dom.reportPropertyClassification?.value || "").trim();
    const propertyClassification = rawPropertyClassification.toLowerCase() === "all" ? "" : rawPropertyClassification;
    const fundCluster = (dom.reportFundCluster?.value || "").trim();
    const activeItems = (items && items.length) ? items : (window.inventoryData || []);

    return activeItems.filter((item) => {
        const itType = String(item.inventoryType || item.inventory_type || "").trim();
        const itClass = String(item.itemClassification || item.item_classification || "").trim();
        const propertyClass = String(item.propertyClassification || item.property_classification || "").trim();
        const itTypeClean = itType.toLowerCase().replace(/[^a-z0-9]/g, "");
        const itClassClean = itClass.toLowerCase().replace(/[^a-z0-9]/g, "");
        const targetClean = inventoryType.toLowerCase().replace(/[^a-z0-9]/g, "");

        let matchesType = true;
        if (inventoryType) {
            matchesType = itType.toLowerCase() === inventoryType.toLowerCase() ||
                itType.toLowerCase().includes(inventoryType.toLowerCase()) ||
                inventoryType.toLowerCase().includes(itType.toLowerCase()) ||
                itClass.toLowerCase() === inventoryType.toLowerCase() ||
                (itTypeClean && targetClean && (itTypeClean === targetClean || itTypeClean.includes(targetClean) || targetClean.includes(itTypeClean))) ||
                (itClassClean && targetClean && (itClassClean === targetClean || itClassClean.includes(targetClean) || targetClean.includes(itClassClean))) ||
                ((targetClean.includes("tex") || targetClean.includes("book")) && (itTypeClean.includes("tex") || itTypeClean.includes("book") || itClassClean.includes("tex") || itClassClean.includes("book")));
        }

        const matchesFund = !fundCluster || (item.fundCluster || item.fund_cluster || "").toLowerCase().includes(fundCluster.toLowerCase());
        const matchesPropertyClassification = !propertyClassification || propertyClass.toLowerCase() === propertyClassification.toLowerCase();
        return matchesPropertyClassification && matchesType && matchesFund;
    });
}

function formatReportDate(value) {
    if (!value) return "________________";
    return new Intl.DateTimeFormat("en-PH", { month: "long", day: "numeric", year: "numeric" })
        .format(new Date(`${value}T00:00:00`));
}

function renderReportOptions() {
    const selectedPropertyClassification = dom.reportPropertyClassification ? dom.reportPropertyClassification.value : "all";
    const selectedFund = dom.reportFundCluster ? dom.reportFundCluster.value : "";
    const activeItems = (items && items.length) ? items : (window.inventoryData || []);
    const propertyClassifications = [...new Set(activeItems.map((item) => item.propertyClassification || item.property_classification).map((value) => String(value || "").trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const funds = [...new Set(activeItems.map((item) => item.fundCluster || item.fund_cluster).filter(Boolean))];

    funds.sort((a, b) => a.localeCompare(b));

    if (dom.reportPropertyClassification) {
        const classificationLabels = {
            SEP: "Semi-Expendable Property",
            PPE: "Property Plant and Equipment"
        };
        dom.reportPropertyClassification.innerHTML = `<option value="all">All property classifications</option>${propertyClassifications.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(classificationLabels[value] || value)}</option>`).join("")}`;
        dom.reportPropertyClassification.value = propertyClassifications.some((value) => value.toLowerCase() === String(selectedPropertyClassification || "all").toLowerCase())
            ? propertyClassifications.find((value) => value.toLowerCase() === String(selectedPropertyClassification).toLowerCase())
            : "all";
    }

    if (dom.reportFundCluster && dom.reportFundCluster.tagName === "SELECT") {
        dom.reportFundCluster.innerHTML = `<option value="">All fund clusters</option>${funds.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("")}`;
        dom.reportFundCluster.value = funds.includes(selectedFund) ? selectedFund : "";
    }
}

function reportCell(value, fallback = "") {
    return escapeHtml(value === 0 ? "0" : (value || fallback));
}

function getReportAccountabilityStatement() {
    const selectedName = (dom.certifiedCorrectedBy?.value || document.getElementById("certifiedCorrectedBy")?.value || "").trim();
    const signatory = signatoryEntries.find((entry) => entry.name === selectedName);
    const name = signatory?.name || "____________________________";
    const position = signatory?.position || "____________________________";
    const schoolName = activeSchoolRecord?.school_name || "____________________________";
    const rawDate = signatory?.assumptionDate || "";
    const assumptionDate = rawDate ? formatReportDate(rawDate) : "________________";
    return `For which ${name}, ${position}, ${schoolName} is accountable, having assumed such accountability on ${assumptionDate}.`;
}

function getReportArticle(item) {
    const classification = item && Object.prototype.hasOwnProperty.call(item, "item_classification")
        ? item.item_classification
        : item?.itemClassification;
    return classification == null || String(classification).trim() === ""
        ? "-"
        : String(classification).trim();
}

function renderPhysicalCountReport() {
    if (!dom.physicalReport) return;
    const reportItems = getReportItems();
    const selectedPropertyClassification = dom.reportPropertyClassification?.value || "";
    const isPpeClassification = isPpePropertyClassification(selectedPropertyClassification);
    const reportTitle = getPhysicalCountReportTitle(selectedPropertyClassification);
    const inventoryType = normalizeReportInventoryType(dom.reportInventoryType?.value) || "ALL INVENTORY ITEMS";
    const fundCluster = dom.reportFundCluster?.value || "____________________________";
    const certVal = (dom.certifiedCorrectedBy?.value || document.getElementById("certifiedCorrectedBy")?.value || "").trim();
    const apprVal = (dom.approvedBy?.value || document.getElementById("approvedBy")?.value || "").trim();
    const verVal = (dom.verifiedBy?.value || document.getElementById("verifiedBy")?.value || "").trim();

    dom.physicalReport.innerHTML = `
        <div class="physical-report-paper" style="background:#ffffff; color:#000000; font-family:Arial,Helvetica,sans-serif; font-size:7.5pt; width:100%; box-sizing:border-box; padding:15px 2px 35px 2px;">
            <div style="text-align:center; margin-bottom:12px; color:#000000;">
                <div id="paperReportTitle" style="font-size:14pt; font-weight:bold; text-transform:uppercase; letter-spacing:0.5px; color:#000000;">${escapeHtml(reportTitle)}</div>
                <div id="paperInventoryType" style="font-size:11pt; font-weight:bold; text-transform:uppercase; border-bottom:1.5px solid #000000; display:inline-block; padding-bottom:2px; letter-spacing:0.5px; margin-top:2px; color:#000000;">${escapeHtml(inventoryType.toUpperCase())}</div>
                <div style="font-size:8pt; color:#000000; margin-top:1px;">(Type of Inventory Item)</div>
                <div style="font-size:11pt; margin-top:6px; color:#000000;">As of <span id="paperAsOf" style="border-bottom:1.5px solid #000000; display:inline-block; padding-bottom:2px; color:#000000;">${formatReportDate(dom.reportAsOf?.value || "2026-09-01")}</span></div>
            </div>
            <div style="font-size:11pt; margin:8px 0 4px 0; font-weight:bold; color:#000000;">
                Fund Cluster : <span id="paperFundCluster" style="border-bottom:1.5px solid #000000; display:inline-block; min-width:220px; padding:2px 8px 3px 8px; line-height:1.4; vertical-align:middle; color:#000000;">${fundCluster && fundCluster !== "____________________________" ? escapeHtml(fundCluster) : "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"}</span>
            </div>
            <div id="paperAccountabilityStatement" style="font-size:9pt; margin:2px 0 8px; color:#000000;">${escapeHtml(getReportAccountabilityStatement())}</div>
            <div class="physical-report-table-wrap" style="overflow-x:auto; width:100%;">
                <table class="physical-report-table" style="width:100%; border-collapse:collapse; table-layout:fixed; font-size:7pt; border:1px solid #000000; margin-top:4px; color:#000000; background:#ffffff;">
                    <colgroup>
                        <col class="report-col-article" style="width:10%;">
                        <col class="report-col-description" style="width:11%;">
                        <col class="report-col-property-number" style="width:10.5%;">
                        <col class="report-col-unit-measure" style="width:6%;">
                        <col class="report-col-unit-value" style="width:5.15%;">
                        <col class="report-col-total" style="width:5.15%;">
                        <col class="report-col-date-acquired" style="width:6.4%;">
                        <col class="report-col-balance" style="width:5.3%;">
                        <col class="report-col-on-hand" style="width:5.4%;">
                        <col class="report-col-shortage-quantity" style="width:5.3%;">
                        <col class="report-col-shortage-value" style="width:5.7%;">
                        <col class="report-col-accountable" style="width:11.4%;">
                        <col class="report-col-location" style="width:6.2%;">
                        <col class="report-col-status" style="width:6.5%;">
                    </colgroup>
                    <thead>
                        <tr style="background:#d9d9d9; font-weight:bold; text-align:center; color:#000000;">
                            <th class="report-standalone-th" style="border:1px solid #8a8a8a; border-bottom:0; padding:2px 4px; color:#000000;">Article</th>
                            <th class="report-standalone-th" style="border:1px solid #8a8a8a; border-bottom:0; padding:2px 4px; color:#000000;">Description</th>
                            <th id="paperPropertyNumberHeading" class="report-standalone-th" style="border:1px solid #8a8a8a; border-bottom:0; padding:2px 4px; color:#000000;">${isPpeClassification ? "Property Number" : "Semi-Expendable<br>Property Number"}</th>
                            <th class="report-standalone-th" style="border:1px solid #8a8a8a; border-bottom:0; padding:2px 4px; color:#000000;">Unit of<br>Measure</th>
                            <th colspan="2" style="border:1px solid #8a8a8a; padding:2px 3px; color:#000000; text-transform:uppercase;">Amount</th>
                            <th class="report-standalone-th" style="border:1px solid #8a8a8a; border-bottom:0; padding:2px 4px; color:#000000;">Date<br>Acquired</th>
                            <th class="report-standalone-th" style="border:1px solid #8a8a8a; border-bottom:0; padding:2px 4px; color:#000000;">Balance Per<br>Card<br><small style="font-size:6pt;">(Quantity)</small></th>
                            <th class="report-standalone-th" style="border:1px solid #8a8a8a; border-bottom:0; padding:2px 4px; color:#000000;">On Hand<br>Per Count<br><small style="font-size:6pt;">(Quantity)</small></th>
                            <th colspan="2" style="border:1px solid #8a8a8a; padding:2px 3px; color:#000000; text-transform:uppercase;">Shortage/Overage</th>
                            <th colspan="3" style="border:1px solid #8a8a8a; padding:2px 3px; color:#000000; text-transform:uppercase;">Remarks</th>
                        </tr>
                        <tr style="background:#d9d9d9; font-weight:bold; text-align:center; color:#000000;">
                            <th class="report-header-spacer" style="border:1px solid #8a8a8a; border-top:0; padding:0; color:transparent;">&nbsp;</th>
                            <th class="report-header-spacer" style="border:1px solid #8a8a8a; border-top:0; padding:0; color:transparent;">&nbsp;</th>
                            <th class="report-header-spacer" style="border:1px solid #8a8a8a; border-top:0; padding:0; color:transparent;">&nbsp;</th>
                            <th class="report-header-spacer" style="border:1px solid #8a8a8a; border-top:0; padding:0; color:transparent;">&nbsp;</th>
                            <th style="border:1px solid #8a8a8a; padding:2px 3px; color:#000000;">Unit<br>Value</th>
                            <th style="border:1px solid #8a8a8a; padding:2px 3px; color:#000000;">Total</th>
                            <th class="report-header-spacer" style="border:1px solid #8a8a8a; border-top:0; padding:0; color:transparent;">&nbsp;</th>
                            <th class="report-header-spacer" style="border:1px solid #8a8a8a; border-top:0; padding:0; color:transparent;">&nbsp;</th>
                            <th class="report-header-spacer" style="border:1px solid #8a8a8a; border-top:0; padding:0; color:transparent;">&nbsp;</th>
                            <th style="border:1px solid #8a8a8a; padding:2px 3px; color:#000000;">Quantity</th>
                            <th style="border:1px solid #8a8a8a; padding:2px 3px; color:#000000;">Value</th>
                            <th style="border:1px solid #8a8a8a; padding:2px 3px; color:#000000;">Current Accountable<br>Personnel</th>
                            <th style="border:1px solid #8a8a8a; padding:2px 3px; color:#000000;">Location</th>
                            <th style="border:1px solid #8a8a8a; padding:2px 3px; color:#000000;">Status</th>
                        </tr>
                    </thead>
                <tbody>
                    ${reportItems.length ? reportItems.map((item) => {
                        const articleVal = item.itemClassification || item.item_classification || item.classification || (item.article && item.article !== item.item_description ? item.article : "-");
                        const descVal = item.item_description || item.itemDescription || item.item_brand_model || item.itemBrandModel || item.additionalItem || item.remarks || item.desc || item.description || (item.article !== articleVal ? item.article : "-");
                        return `
                        <tr>
                            <td>${reportCell(articleVal)}</td>
                            <td>${reportCell(descVal)}</td>
                            <td>${reportCell(item.semiExpandableNo || item.propertyNo)}</td>
                            <td>${reportCell(item.unitMeasurement)}</td>
                            <td>${reportCell(item.unitValue ? Number(item.unitValue).toLocaleString("en-US", {minimumFractionDigits:2,maximumFractionDigits:2}) : "")}</td>
                            <td>${reportCell(item.total != null && item.total !== "" ? formatTotalDisplay(item.total) : "")}</td>
                            <td>${reportCell(item.acquisitionDate)}</td>
                            <td>${reportCell(item.balance)}</td>
                            <td>${reportCell(item.onHand)}</td>
                            <td>${reportCell(item.shortageOverageQty)}</td>
                            <td>${reportCell(item.shortageOverageValue)}</td>
                            <td>${reportCell(item.accountable)}</td>
                            <td>${reportCell(item.location)}</td>
                            <td>${reportCell(item.status)}</td>
                        </tr>
                    `; }).join("") : `<tr><td colspan="14" class="report-empty-row">No matching inventory records</td></tr>`}
                </tbody>
            </table>
        </div>
        <div class="report-signatures report-signatures-wrap" style="display:flex; justify-content:space-between; gap:20px; margin-top:28px; font-size:7.5pt; color:#000000; width:100%; box-sizing:border-box;">
            <div style="flex:1; text-align:center;">
                <div style="font-size:7.5pt; margin-bottom:28px; text-align:left; font-weight:bold; color:#000000;">Certified Correct by:</div>
                <div style="width:85%; min-width:180px; margin:0 auto; text-align:center;">
                    <div id="paperCertifiedCorrect" class="report-signatory-name" style="font-weight:bold; font-size:9.5pt; margin-bottom:3px; min-height:16px; text-transform:uppercase; color:#000000; letter-spacing:0.3px; line-height:1.2;">${escapeHtml(certVal)}</div>
                    <div style="border-top:1.5px solid #000000; margin:2px auto 4px auto; width:100%;"></div>
                    <div style="font-size:7pt; color:#000000; line-height:1.3; text-align:center;">Signature over Printed Name of Inventory<br>Committee Chair and Members</div>
                </div>
            </div>
            <div style="flex:1; text-align:center;">
                <div style="font-size:7.5pt; margin-bottom:28px; text-align:left; font-weight:bold; color:#000000;">Approved by:</div>
                <div style="width:85%; min-width:180px; margin:0 auto; text-align:center;">
                    <div id="paperApprovedBy" class="report-signatory-name" style="font-weight:bold; font-size:9.5pt; margin-bottom:3px; min-height:16px; text-transform:uppercase; color:#000000; letter-spacing:0.3px; line-height:1.2;">${escapeHtml(apprVal)}</div>
                    <div style="border-top:1.5px solid #000000; margin:2px auto 4px auto; width:100%;"></div>
                    <div style="font-size:7pt; color:#000000; line-height:1.3; text-align:center;">Signature over Printed Name of Head of<br>Agency/Entity or Authorized</div>
                </div>
            </div>
            <div style="flex:1; text-align:center;">
                <div style="font-size:7.5pt; margin-bottom:28px; text-align:left; font-weight:bold; color:#000000;">Verified by:</div>
                <div style="width:85%; min-width:180px; margin:0 auto; text-align:center;">
                    <div id="paperVerifiedBy" class="report-signatory-name" style="font-weight:bold; font-size:9.5pt; margin-bottom:3px; min-height:16px; text-transform:uppercase; color:#000000; letter-spacing:0.3px; line-height:1.2;">${escapeHtml(verVal)}</div>
                    <div style="border-top:1.5px solid #000000; margin:2px auto 4px auto; width:100%;"></div>
                    <div style="font-size:7pt; color:#000000; line-height:1.3; text-align:center;">Signature over Printed Name of COA Representative</div>
                </div>
            </div>
        </div>
        </div>
    `;
}

let isGeneratingReportPdf = false;

function generateReportExcel() {
    const report = dom.physicalReport || document.getElementById("physicalReport");
    const table = report?.querySelector("table");
    if (!table) {
        showToast("Please generate the report first.");
        return;
    }
    if (!window.XLSX) {
        showToast("Excel export is unavailable. Check your internet connection and reload the page.");
        return;
    }

    const title = report.querySelector("#paperReportTitle")?.innerText.trim() || "REPORT ON THE PHYSICAL COUNT OF PROPERTY";
    const inventoryType = report.querySelector("#paperInventoryType")?.innerText.trim() || "";
    const asOfDate = report.querySelector("#paperAsOf")?.innerText.trim() || "";
    const fundCluster = report.querySelector("#paperFundCluster")?.innerText.trim() || "";
    const accountability = report.querySelector("#paperAccountabilityStatement")?.innerText.trim() || "";
    const certifiedCorrect = report.querySelector("#paperCertifiedCorrect")?.innerText.trim() || "";
    const approvedBy = report.querySelector("#paperApprovedBy")?.innerText.trim() || "";
    const verifiedBy = report.querySelector("#paperVerifiedBy")?.innerText.trim() || "";
    const signatoryPosition = (name) => signatoryEntries.find((entry) => String(entry.name || "").trim().toLowerCase() === name.trim().toLowerCase())?.position || "";
    const certifiedPosition = signatoryPosition(certifiedCorrect);
    const approvedPosition = signatoryPosition(approvedBy);
    const verifiedPosition = signatoryPosition(verifiedBy);
    const columnCount = 14;
    const readTableRow = (row) => {
        const values = Array(columnCount).fill("");
        let column = 0;
        Array.from(row.querySelectorAll("th, td")).forEach((cell) => {
            while (column < columnCount && values[column] !== "") column += 1;
            if (column >= columnCount) return;
            values[column] = cell.innerText.trim();
            column += Math.max(1, Number(cell.colSpan) || 1);
        });
        return values;
    };
    const headerRows = Array.from(table.tHead?.rows || []).map(readTableRow);
    const topHeaders = headerRows[0] || Array(columnCount).fill("");
    const subHeaders = headerRows[1] || Array(columnCount).fill("");
    // Promote the Remarks subheadings into the top header row before export.
    for (let column = 11; column <= 13; column += 1) {
        topHeaders[column] = subHeaders[column] || "";
        subHeaders[column] = "";
    }
    const rows = [
        [title],
        [inventoryType],
        [`As of ${asOfDate}`],
        [],
        [`Fund Cluster: ${fundCluster}`],
        [],
        [accountability],
        [],
        topHeaders,
        subHeaders
    ];
    const firstPropertyRow = rows.length;
    const propertyRowIndexes = new Set();
    Array.from(table.tBodies || []).forEach((body) => {
        Array.from(body.rows).forEach((row) => {
            if (!row.querySelector(".report-empty-row")) propertyRowIndexes.add(rows.length);
            rows.push(readTableRow(row));
        });
    });
    const afterLastPropertyRow = rows.length;
    rows.push([], []);
    const signatoryLabelRow = rows.length;
    const signatoryNameRow = signatoryLabelRow + 3;
    const signatoryPositionRow = signatoryNameRow + 1;
    const signatoryLabels = Array(columnCount).fill("");
    signatoryLabels[1] = "Certified Correct by:";
    signatoryLabels[5] = "Approved by:";
    signatoryLabels[10] = "Verified by:";
    const signatoryNames = Array(columnCount).fill("");
    signatoryNames[1] = certifiedCorrect;
    signatoryNames[5] = approvedBy;
    signatoryNames[10] = verifiedBy;
    const signatoryPositions = Array(columnCount).fill("");
    signatoryPositions[1] = certifiedPosition;
    signatoryPositions[5] = approvedPosition;
    signatoryPositions[10] = verifiedPosition;
    rows.push(signatoryLabels, [], [], signatoryNames, signatoryPositions, []);

    const worksheet = window.XLSX.utils.aoa_to_sheet(rows);
    worksheet["!cols"] = Array.from({ length: columnCount }, (_, columnIndex) => ({
        wch: Math.min(36, Math.max(14, ...rows.map((row) => String(row[columnIndex] || "").length + 2)))
    }));
    const headerMerges = [
        [[8, 0], [9, 0]], // A9:A10
        [[8, 1], [9, 1]], // B9:B10
        [[8, 2], [9, 2]], // C9:C10
        [[8, 3], [9, 3]], // D9:D10
        [[8, 4], [8, 5]], // E9:F9
        [[8, 9], [8, 10]], // J9:K9
        [[8, 6], [9, 6]], // G9:G10
        [[8, 7], [9, 7]], // H9:H10
        [[8, 8], [9, 8]], // I9:I10
        [[8, 11], [9, 11]], // L9:L10
        [[8, 12], [9, 12]], // M9:M10
        [[8, 13], [9, 13]] // N9:N10
    ].map(([[startRow, startColumn], [endRow, endColumn]]) => ({
        s: { r: startRow, c: startColumn },
        e: { r: endRow, c: endColumn }
    }));
    headerMerges.forEach(({ s, e }) => {
        const anchorAddress = window.XLSX.utils.encode_cell(s);
        const anchor = worksheet[anchorAddress] || (worksheet[anchorAddress] = { t: "s", v: "" });
        for (let row = s.r; row <= e.r; row += 1) {
            for (let column = s.c; column <= e.c; column += 1) {
                if (row === s.r && column === s.c) continue;
                const address = window.XLSX.utils.encode_cell({ r: row, c: column });
                const coveredCell = worksheet[address];
                if (coveredCell && coveredCell.v != null && String(coveredCell.v).trim() && !String(anchor.v || "").trim()) {
                    anchor.v = coveredCell.v;
                    anchor.t = coveredCell.t || "s";
                }
                worksheet[address] ||= { t: "s", v: "" };
                worksheet[address].v = "";
                worksheet[address].t = "s";
            }
        }
    });
    const thinBorder = { style: "thin", color: { rgb: "000000" } };
    for (let row = 8; row <= 9; row += 1) {
        for (let column = 0; column < columnCount; column += 1) {
            const address = window.XLSX.utils.encode_cell({ r: row, c: column });
            worksheet[address] ||= { t: "s", v: "" };
            const mergedRange = headerMerges.find(({ s, e }) => row >= s.r && row <= e.r && column >= s.c && column <= e.c);
            const border = {};
            if (!mergedRange || row === mergedRange.s.r) border.top = thinBorder;
            if (!mergedRange || row === mergedRange.e.r) border.bottom = thinBorder;
            if (!mergedRange || column === mergedRange.s.c) border.left = thinBorder;
            if (!mergedRange || column === mergedRange.e.c) border.right = thinBorder;
            worksheet[address].s = {
                ...(worksheet[address].s || {}),
                font: { ...(worksheet[address].s?.font || {}), bold: true },
                fill: { patternType: "solid", fgColor: { rgb: "D9D9D9" } },
                alignment: { horizontal: "center", vertical: "center", wrapText: true },
                border
            };
        }
    }
    for (let row = firstPropertyRow; row < afterLastPropertyRow; row += 1) {
        for (let column = 0; column < columnCount; column += 1) {
            const address = window.XLSX.utils.encode_cell({ r: row, c: column });
            worksheet[address] ||= { t: "s", v: "" };
            worksheet[address].s = {
                ...(worksheet[address].s || {}),
                border: {
                    top: thinBorder,
                    bottom: thinBorder,
                    left: thinBorder,
                    right: thinBorder
                }
            };
            if (propertyRowIndexes.has(row) && ((column >= 2 && column <= 6) || column === 10)) {
                worksheet[address].s.alignment = {
                    ...(worksheet[address].s.alignment || {}),
                    horizontal: "right"
                };
            } else if (propertyRowIndexes.has(row) && column >= 7 && column <= 9) {
                worksheet[address].s.alignment = {
                    ...(worksheet[address].s.alignment || {}),
                    horizontal: "center"
                };
            }
        }
    }
    const titleStyle = { font: { bold: true }, alignment: { horizontal: "center", vertical: "center" } };
    ["A1", "A2", "A3"].forEach((address) => {
        if (worksheet[address]) worksheet[address].s = titleStyle;
    });
    const signatureGroups = [[1, 4], [5, 9], [10, 13]];
    signatureGroups.forEach(([startColumn]) => {
        const labelAddress = window.XLSX.utils.encode_cell({ r: signatoryLabelRow, c: startColumn });
        const nameAddress = window.XLSX.utils.encode_cell({ r: signatoryNameRow, c: startColumn });
        const positionAddress = window.XLSX.utils.encode_cell({ r: signatoryPositionRow, c: startColumn });
        worksheet[labelAddress].s = { font: { bold: true }, alignment: { horizontal: "centerContinuous", vertical: "center" } };
        worksheet[nameAddress] ||= { t: "s", v: "" };
        worksheet[nameAddress].s = { font: { bold: true, underline: true }, alignment: { horizontal: "centerContinuous", vertical: "center" } };
        worksheet[positionAddress] ||= { t: "s", v: "" };
        worksheet[positionAddress].s = { alignment: { horizontal: "centerContinuous", vertical: "center" } };
    });
    worksheet["!rows"] = [];
    worksheet["!merges"] = [
        { s: { r: 0, c: 0 }, e: { r: 0, c: 13 } },
        { s: { r: 1, c: 0 }, e: { r: 1, c: 13 } },
        { s: { r: 2, c: 0 }, e: { r: 2, c: 13 } },
        ...headerMerges
    ].sort((a, b) => a.s.r - b.s.r || a.s.c - b.s.c);
    const workbook = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(workbook, worksheet, "Physical Count Report");
    window.XLSX.writeFile(workbook, `RPCSP_Report_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

async function generateReportPdf() {
    if (isGeneratingReportPdf) return;
    isGeneratingReportPdf = true;

    const allBtns = Array.from(document.querySelectorAll(".generate-pdf-btn, #generatePdfBtn"));
    const originalBtnHtmls = allBtns.map((b) => b.innerHTML);

    allBtns.forEach((b) => {
        b.disabled = true;
        b.style.pointerEvents = "none";
        b.style.opacity = "0.75";
        b.innerHTML = `<svg style="width:15px; height:15px; display:inline-block; vertical-align:middle; animation:spin 1s linear infinite; margin-right:6px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle><path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path></svg> Generating PDF...`;
    });

    const JsPdfConstructor = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
    if (!window.html2canvas || !JsPdfConstructor) {
        showToast("PDF tools are still loading. Please wait a moment and try again.");
        allBtns.forEach((b, i) => {
            b.disabled = false;
            b.style.pointerEvents = "auto";
            b.style.opacity = "1";
            b.innerHTML = originalBtnHtmls[i] || "Generate PDF";
        });
        isGeneratingReportPdf = false;
        return;
    }

    if (typeof updateReportLiveMeta === "function") {
        updateReportLiveMeta();
    }

    const report = dom.physicalReport || document.getElementById("physicalReport");
    if (!report) {
        showToast("Report container not found.");
        allBtns.forEach((b, i) => {
            b.disabled = false;
            b.style.pointerEvents = "auto";
            b.style.opacity = "1";
            b.innerHTML = originalBtnHtmls[i] || "Generate PDF";
        });
        isGeneratingReportPdf = false;
        return;
    }

    // 8.5 x 13 inches bond paper (Philippine legal / long bond paper) in landscape orientation
    const pageWidth = 13.0; // inches
    const pageHeight = 8.5;  // inches
    const marginX = 0.25;    // left/right margin (in)
    const marginY = 0.48;    // top/bottom margin (in) - provides generous padding on both top and bottom
    const contentWidth = pageWidth - (marginX * 2);   // 12.5 inches
    const contentHeight = pageHeight - (marginY * 2); // 7.54 inches

    // Target render canvas width matching 13.0 inches landscape printable area at 96 DPI
    const exportWidth = 1220;

    // Isolate PDF generation using an off-screen clone so the on-screen Inventory Document card view remains 100% untouched
    const sourcePaper = report.querySelector(".physical-report-paper") || report;
    const clone = sourcePaper.cloneNode(true);
    const pdfPropertyClassification = dom.reportPropertyClassification?.value || "";
    const pdfReportTitle = getPhysicalCountReportTitle(pdfPropertyClassification);
    const clonedReportTitle = clone.querySelector("#paperReportTitle");
    if (clonedReportTitle) clonedReportTitle.textContent = pdfReportTitle;
    const clonedPropertyNumberHeading = clone.querySelector("#paperPropertyNumberHeading");
    if (clonedPropertyNumberHeading) {
        clonedPropertyNumberHeading.textContent = isPpePropertyClassification(pdfPropertyClassification)
            ? "Property Number"
            : "Semi-Expendable Property Number";
    }

    const offscreenContainer = document.createElement("div");
    offscreenContainer.style.position = "fixed";
    offscreenContainer.style.left = "0";
    offscreenContainer.style.top = "0";
    offscreenContainer.style.width = `${exportWidth}px`;
    offscreenContainer.style.minWidth = `${exportWidth}px`;
    offscreenContainer.style.maxWidth = `${exportWidth}px`;
    offscreenContainer.style.background = "#ffffff";
    offscreenContainer.style.padding = "0";
    offscreenContainer.style.margin = "0";
    offscreenContainer.style.zIndex = "-9999";
    offscreenContainer.style.opacity = "1";
    offscreenContainer.style.pointerEvents = "none";
    offscreenContainer.style.boxSizing = "border-box";
    offscreenContainer.style.overflow = "visible";

    clone.style.width = "100%";
    clone.style.minWidth = "100%";
    clone.style.maxWidth = "100%";
    clone.style.boxSizing = "border-box";
    clone.style.padding = "24px 6px 28px 6px"; // Tight side padding gives the table more PDF width
    clone.style.background = "#ffffff";
    clone.style.color = "#000000";

    // Ensure all wrapper divs around tables do not clip borders or overflow
    clone.querySelectorAll("div").forEach((div) => {
        if (div.querySelector("table")) {
            div.style.overflow = "visible";
            div.style.width = "100%";
        }
    });

    // Format document header with explicit line spacing to prevent any overlapping
    const headerSec = clone.querySelector("div[style*='text-align:center'], .report-header") || clone.firstElementChild;
    if (headerSec) {
        headerSec.style.textAlign = "center";
        headerSec.style.marginBottom = "14px";
        headerSec.style.paddingTop = "4px";
        headerSec.style.color = "#000000";
    }

    const reportTitle = clone.querySelector("div[style*='14pt'], .report-title-main");
    if (reportTitle) {
        reportTitle.style.fontSize = "13.5pt";
        reportTitle.style.fontWeight = "bold";
        reportTitle.style.textTransform = "uppercase";
        reportTitle.style.letterSpacing = "0.5px";
        reportTitle.style.marginBottom = "6px";
        reportTitle.style.lineHeight = "1.3";
        reportTitle.style.color = "#000000";
    }

    // Ensure live metadata and header elements have crisp, explicit visible underlines with ample spacing
    const rtInput = document.getElementById("reportType") || document.getElementById("reportInventoryType");
    const fcInput = document.getElementById("reportFundCluster");
    const asOfInput = document.getElementById("reportAsOf");

    let invTypeLabel = "ALL INVENTORY ITEMS";
    if (rtInput && rtInput.selectedIndex >= 0 && rtInput.options[rtInput.selectedIndex]) {
        const selVal = rtInput.value;
        const textVal = rtInput.options[rtInput.selectedIndex].text.trim().toUpperCase();
        if (selVal && selVal !== "all" && !textVal.includes("ALL INVENTORY")) {
            invTypeLabel = textVal;
        }
    }
    const fundClusterVal = fcInput && fcInput.value.trim() ? fcInput.value.trim() : "";
    const asOfFormatted = typeof formatReportDate === "function" ? formatReportDate(asOfInput?.value || "2026-09-01") : (asOfInput?.value || "September 1, 2026");

    const cloneInvType = clone.querySelector("#paperInventoryType, .report-title-underline");
    if (cloneInvType) {
        cloneInvType.textContent = invTypeLabel;
        cloneInvType.style.textDecoration = "none";
        cloneInvType.style.borderBottom = "1.5px solid #000000";
        cloneInvType.style.display = "inline-block";
        cloneInvType.style.paddingBottom = "3px";
        cloneInvType.style.fontWeight = "bold";
        cloneInvType.style.fontSize = "11pt";
        cloneInvType.style.color = "#000000";
        cloneInvType.style.letterSpacing = "0.5px";
        cloneInvType.style.marginBottom = "2px";
    }

    const cloneTypeLabel = clone.querySelector("div[style*='8pt'], .report-type-label");
    if (cloneTypeLabel) {
        cloneTypeLabel.style.fontSize = "8pt";
        cloneTypeLabel.style.color = "#000000";
        cloneTypeLabel.style.marginTop = "2px";
        cloneTypeLabel.style.marginBottom = "6px";
    }

    const cloneAsOfContainer = clone.querySelector("div[style*='As of']");
    if (cloneAsOfContainer) {
        cloneAsOfContainer.style.fontSize = "10.5pt";
        cloneAsOfContainer.style.marginTop = "6px";
        cloneAsOfContainer.style.color = "#000000";
    }

    const cloneAsOf = clone.querySelector("#paperAsOf");
    if (cloneAsOf) {
        cloneAsOf.textContent = asOfFormatted;
        cloneAsOf.style.textDecoration = "none";
        cloneAsOf.style.borderBottom = "1.5px solid #000000";
        cloneAsOf.style.display = "inline-block";
        cloneAsOf.style.paddingBottom = "2px";
        cloneAsOf.style.color = "#000000";
    }

    const cloneFundClusterContainer = clone.querySelector("div[style*='Fund Cluster']");
    if (cloneFundClusterContainer) {
        cloneFundClusterContainer.style.fontSize = "10.5pt";
        cloneFundClusterContainer.style.margin = "12px 0 8px 0";
        cloneFundClusterContainer.style.fontWeight = "bold";
        cloneFundClusterContainer.style.color = "#000000";
    }

    const cloneFundCluster = clone.querySelector("#paperFundCluster");
    if (cloneFundCluster) {
        cloneFundCluster.style.borderBottom = "1.5px solid #000000";
        cloneFundCluster.style.display = "inline-block";
        cloneFundCluster.style.minWidth = "220px";
        cloneFundCluster.style.padding = "2px 8px 3px 8px";
        cloneFundCluster.style.lineHeight = "1.4";
        cloneFundCluster.style.verticalAlign = "middle";
        cloneFundCluster.style.color = "#000000";
        if (fundClusterVal) {
            cloneFundCluster.textContent = fundClusterVal;
        } else {
            cloneFundCluster.innerHTML = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
        }
    }

    // Format table in the PDF output with stable columns and enough header height.
    const cloneTable = clone.querySelector("table");
    if (cloneTable) {
        cloneTable.style.width = "100%";
        cloneTable.style.minWidth = "100%";
        cloneTable.style.maxWidth = "100%";
        cloneTable.style.tableLayout = "fixed";
        cloneTable.style.borderCollapse = "collapse";
        cloneTable.style.borderSpacing = "0";
        cloneTable.style.border = "1.5px solid #000000";
        cloneTable.style.fontSize = "7pt";
        cloneTable.style.fontFamily = "Arial, Helvetica, sans-serif";
        cloneTable.style.color = "#000000";
        cloneTable.style.background = "#ffffff";
        cloneTable.style.margin = "8px 0 0 0";

        // Clean up and standardize thead structure: exactly 2 rows, clean rowspans, remove dummy tr
        const thead = cloneTable.querySelector("thead");
        if (thead) {
            thead.style.background = "#d9d9d9";
            // Remove any empty row in thead
            thead.querySelectorAll("tr").forEach((tr) => {
                if (tr.children.length === 0 || !tr.textContent.trim()) {
                    tr.remove();
                }
            });

            const headerRows = thead.querySelectorAll("tr");
            if (headerRows.length >= 2) {
                headerRows[0].style.height = "38px";
                headerRows[0].style.minHeight = "38px";
                headerRows[0].style.background = "#d9d9d9";
                headerRows[1].style.height = "28px";
                headerRows[1].style.minHeight = "28px";
                headerRows[1].style.background = "#d9d9d9";
                // Keep the export header free of rowspan; html2canvas clips row-spanning
                // header cells in this dense fixed-layout table.
                thead.querySelectorAll("th").forEach((th) => th.removeAttribute("rowspan"));
            }

            thead.querySelectorAll("th").forEach((th) => {
                th.style.border = "1px solid #000000";
                th.style.background = "#d9d9d9";
                th.style.color = "#000000";
                th.style.padding = "3px 3px";
                th.style.textAlign = "center";
                th.style.verticalAlign = "middle";
                th.style.wordBreak = "break-word";
                th.style.overflowWrap = "break-word";
                th.style.lineHeight = "1.15";
                th.style.fontWeight = "bold";
                th.style.fontSize = "7pt";
                th.style.boxSizing = "border-box";
                th.style.whiteSpace = "normal";
                if (th.classList.contains("report-standalone-th")) {
                    th.style.borderBottom = "0";
                }
                if (th.classList.contains("report-header-spacer")) {
                    th.style.borderTop = "0";
                    th.style.padding = "0";
                    th.style.color = "transparent";
                    th.style.fontSize = "0";
                    th.style.lineHeight = "0";
                }
            });
            thead.querySelectorAll("th small").forEach((small) => {
                small.style.display = "block";
                small.style.fontSize = "6pt";
                small.style.fontWeight = "normal";
                small.style.lineHeight = "1";
            });
        }

        // Ensure all table data cells have clean black borders, proper padding, and wrapping
        cloneTable.querySelectorAll("tbody td").forEach((td) => {
            td.style.border = "1px solid #000000";
            td.style.padding = "4px 3px";
            td.style.color = "#000000";
            td.style.verticalAlign = "middle";
            td.style.fontSize = "7pt";
            td.style.lineHeight = "1.3";
            td.style.wordBreak = "break-word";
            td.style.overflowWrap = "break-word";
            td.style.boxSizing = "border-box";
        });

        cloneTable.querySelectorAll("tbody tr").forEach((tr) => {
            tr.style.background = "#ffffff";
        });
    }

    // Ensure signatories in clone are explicitly updated with the current values selected in the UI
    const certInput = document.getElementById("certifiedCorrectedBy") || (typeof dom !== "undefined" && dom.certifiedCorrectedBy);
    const apprInput = document.getElementById("approvedBy") || (typeof dom !== "undefined" && dom.approvedBy);
    const verInput = document.getElementById("verifiedBy") || (typeof dom !== "undefined" && dom.verifiedBy);

    const certVal = (certInput && certInput.value ? certInput.value.trim() : "");
    const apprVal = (apprInput && apprInput.value ? apprInput.value.trim() : "");
    const verVal = (verInput && verInput.value ? verInput.value.trim() : "");

    let cloneSignatures = clone.querySelector(".report-signatures, .report-signatures-wrap");
    if (!cloneSignatures) {
        cloneSignatures = Array.from(clone.querySelectorAll("div")).find(
            (d) => d.textContent.includes("Certified Correct by:") && (d.children.length >= 3 || d.parentElement?.children.length >= 3)
        );
    }

    if (!cloneSignatures) {
        cloneSignatures = document.createElement("div");
        clone.appendChild(cloneSignatures);
    }

    cloneSignatures.className = "report-signatures report-signatures-wrap";
    cloneSignatures.style.display = "flex";
    cloneSignatures.style.justifyContent = "space-between";
    cloneSignatures.style.gap = "20px";
    cloneSignatures.style.marginTop = "28px";
    cloneSignatures.style.marginBottom = "10px";
    cloneSignatures.style.fontSize = "7.5pt";
    cloneSignatures.style.color = "#000000";
    cloneSignatures.style.width = "100%";
    cloneSignatures.style.boxSizing = "border-box";
    cloneSignatures.style.overflow = "visible";
    cloneSignatures.innerHTML = `
        <div style="flex:1; text-align:center;">
            <div style="font-size:7.5pt; margin-bottom:28px; text-align:left; font-weight:bold; color:#000000;">Certified Correct by:</div>
            <div style="width:85%; min-width:180px; margin:0 auto; text-align:center;">
                <div id="paperCertifiedCorrect" class="report-signatory-name" style="font-weight:bold; font-size:9.5pt; margin-bottom:3px; min-height:16px; text-transform:uppercase; color:#000000; letter-spacing:0.3px; line-height:1.2; text-align:center;">${escapeHtml(certVal)}</div>
                <div style="border-top:1.5px solid #000000; margin:2px auto 4px auto; width:100%;"></div>
                <div style="font-size:7pt; color:#000000; line-height:1.3; text-align:center;">Signature over Printed Name of Inventory<br>Committee Chair and Members</div>
            </div>
        </div>
        <div style="flex:1; text-align:center;">
            <div style="font-size:7.5pt; margin-bottom:28px; text-align:left; font-weight:bold; color:#000000;">Approved by:</div>
            <div style="width:85%; min-width:180px; margin:0 auto; text-align:center;">
                <div id="paperApprovedBy" class="report-signatory-name" style="font-weight:bold; font-size:9.5pt; margin-bottom:3px; min-height:16px; text-transform:uppercase; color:#000000; letter-spacing:0.3px; line-height:1.2; text-align:center;">${escapeHtml(apprVal)}</div>
                <div style="border-top:1.5px solid #000000; margin:2px auto 4px auto; width:100%;"></div>
                <div style="font-size:7pt; color:#000000; line-height:1.3; text-align:center;">Signature over Printed Name of Head of<br>Agency/Entity or Authorized</div>
            </div>
        </div>
        <div style="flex:1; text-align:center;">
            <div style="font-size:7.5pt; margin-bottom:28px; text-align:left; font-weight:bold; color:#000000;">Verified by:</div>
            <div style="width:85%; min-width:180px; margin:0 auto; text-align:center;">
                <div id="paperVerifiedBy" class="report-signatory-name" style="font-weight:bold; font-size:9.5pt; margin-bottom:3px; min-height:16px; text-transform:uppercase; color:#000000; letter-spacing:0.3px; line-height:1.2; text-align:center;">${escapeHtml(verVal)}</div>
                <div style="border-top:1.5px solid #000000; margin:2px auto 4px auto; width:100%;"></div>
                <div style="font-size:7pt; color:#000000; line-height:1.3; text-align:center;">Signature over Printed Name of COA Representative</div>
            </div>
        </div>
    `;

    offscreenContainer.appendChild(clone);
    document.body.appendChild(offscreenContainer);

    try {
        const canvas = await window.html2canvas(clone, {
            scale: 2,
            backgroundColor: "#ffffff",
            useCORS: true,
            logging: false,
            windowWidth: exportWidth + 60
        });

        const pdf = new JsPdfConstructor({
            orientation: "landscape",
            unit: "in",
            format: [pageWidth, pageHeight]
        });

        const imageWidth = contentWidth;
        const ratio = imageWidth / canvas.width;
        const sourcePageHeight = Math.floor(contentHeight / ratio);

        // Bounding boxes in canvas pixels
        const cloneRect = clone.getBoundingClientRect();
        const rHeight = cloneRect.height || 1;
        const theadEl = cloneTable ? cloneTable.querySelector("thead") : null;
        let theadCanvasTop = 0;
        let theadCanvasHeight = 0;
        if (theadEl) {
            const tr = theadEl.getBoundingClientRect();
            theadCanvasTop = Math.round(((tr.top - cloneRect.top) / rHeight) * canvas.height);
            theadCanvasHeight = Math.round((tr.height / rHeight) * canvas.height);
        }

        // Collect bounding boxes of all table rows and signature blocks to avoid slicing any element across pages
        const avoidElements = Array.from(clone.querySelectorAll("tbody tr, .report-signatures, .report-signatures-wrap, [style*='Certified Correct'], [style*='CERTIFIED CORRECT']"));
        if (cloneSignatures && !avoidElements.includes(cloneSignatures)) {
            avoidElements.push(cloneSignatures);
        }
        const elementBoxes = avoidElements.map((el) => {
            const r = el.getBoundingClientRect();
            return {
                top: Math.round(((r.top - cloneRect.top) / rHeight) * canvas.height),
                bottom: Math.round(((r.bottom - cloneRect.top) / rHeight) * canvas.height)
            };
        });

        // Compute slices: Page 1 fits from 0 up to sourcePageHeight.
        // Continuation pages reserve theadCanvasHeight so the table header is repeated on every page!
        const slices = [];
        let sourceOffset = 0;
        let pageIdx = 0;
        while (sourceOffset < canvas.height) {
            const maxAllowed = pageIdx === 0
                ? sourcePageHeight
                : Math.max(100, sourcePageHeight - theadCanvasHeight);
            let targetSliceHeight = Math.min(maxAllowed, canvas.height - sourceOffset);
            const cutoffPoint = sourceOffset + targetSliceHeight;

            if (cutoffPoint < canvas.height) {
                const splitItem = elementBoxes.find((b) => b.top < cutoffPoint && b.bottom > cutoffPoint);
                if (splitItem && splitItem.top > sourceOffset) {
                    targetSliceHeight = splitItem.top - sourceOffset;
                }
            }

            if (targetSliceHeight <= 0) {
                targetSliceHeight = Math.min(maxAllowed, canvas.height - sourceOffset);
            }

            slices.push({
                offset: sourceOffset,
                height: targetSliceHeight,
                isContinuation: pageIdx > 0
            });
            sourceOffset += targetSliceHeight;
            pageIdx++;
        }

        const totalPages = slices.length || 1;

        slices.forEach((slice, idx) => {
            if (idx > 0) {
                pdf.addPage([pageWidth, pageHeight], "landscape");
            }

            let currentY = marginY;

            // On continuation pages (idx > 0), repeat the full table header so all column names and borders are visible
            if (slice.isContinuation && theadCanvasHeight > 0) {
                const theadCanvas = document.createElement("canvas");
                theadCanvas.width = canvas.width;
                theadCanvas.height = theadCanvasHeight;
                const thCtx = theadCanvas.getContext("2d");
                thCtx.drawImage(
                    canvas,
                    0,
                    theadCanvasTop,
                    canvas.width,
                    theadCanvasHeight,
                    0,
                    0,
                    canvas.width,
                    theadCanvasHeight
                );
                const theadPdfHeight = theadCanvasHeight * ratio;
                pdf.addImage(
                    theadCanvas.toDataURL("image/png"),
                    "PNG",
                    marginX,
                    currentY,
                    imageWidth,
                    theadPdfHeight,
                    undefined,
                    "FAST"
                );
                currentY += theadPdfHeight;
            }

            const pageCanvas = document.createElement("canvas");
            pageCanvas.width = canvas.width;
            pageCanvas.height = slice.height;
            const ctx = pageCanvas.getContext("2d");
            ctx.drawImage(
                canvas,
                0,
                slice.offset,
                canvas.width,
                slice.height,
                0,
                0,
                canvas.width,
                slice.height
            );

            const pageImageHeight = slice.height * ratio;
            pdf.addImage(
                pageCanvas.toDataURL("image/png"),
                "PNG",
                marginX,
                currentY,
                imageWidth,
                pageImageHeight,
                undefined,
                "FAST"
            );

            // Running page footer (page details only)
            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(8.5);
            pdf.setTextColor(90, 90, 90);
            pdf.text(
                `Page ${idx + 1} of ${totalPages}`,
                pageWidth / 2,
                pageHeight - 0.25,
                { align: "center" }
            );
        });

        const asOfVal = (dom.reportAsOf && dom.reportAsOf.value) || (document.getElementById("reportAsOf") && document.getElementById("reportAsOf").value) || "2026-09-01";
        const cleanAsOf = String(asOfVal).replace(/[^a-zA-Z0-9-_]/g, "-");
        const fileName = `physical-count-report-${cleanAsOf}.pdf`;

        // Save the output PDF in localStorage with 8.5x13 inches landscape layout
        try {
            const pdfDataUri = pdf.output("datauristring");
            const reportPayload = {
                fileName,
                asOf: asOfVal,
                paperSize: "8.5x13 inches",
                orientation: "landscape",
                pageWidthInches: pageWidth,
                pageHeightInches: pageHeight,
                totalPages,
                generatedAt: new Date().toISOString(),
                dataUri: pdfDataUri
            };
            localStorage.setItem("physicalCountReportPdf", JSON.stringify(reportPayload));
            localStorage.setItem("lastGeneratedReportPdf", pdfDataUri);
            localStorage.setItem("propertyInventoryReportPdf", pdfDataUri);
        } catch (storageError) {
            console.warn("Could not save full PDF dataUri to localStorage (storage quota):", storageError);
            try {
                localStorage.setItem("physicalCountReportPdf", JSON.stringify({
                    fileName,
                    asOf: asOfVal,
                    paperSize: "8.5x13 inches",
                    orientation: "landscape",
                    pageWidthInches: pageWidth,
                    pageHeightInches: pageHeight,
                    totalPages,
                    generatedAt: new Date().toISOString()
                }));
            } catch (fallbackError) {
                console.warn("Could not save PDF metadata to localStorage:", fallbackError);
            }
        }

        // Clean up any extra download button in the Report Signatories card if present
        const directBtn = document.getElementById("directPdfDownloadBtn");
        if (directBtn) {
            directBtn.remove();
        }

        // Create a blob URL for preview without triggering a local download prompt.
        const pdfBlob = pdf.output("blob");
        const blobUrl = URL.createObjectURL(pdfBlob);

        showToast(`8.5" × 13" PDF generated.`);
        if (typeof showSuccessModal === "function") {
            showSuccessModal(
                `The 8.5" × 13" Physical Count Report PDF has been successfully generated and saved locally as "${fileName}". Click OK to open it in a new tab.`,
                "PDF Generated & Saved",
                { refreshInventory: false, onConfirm: () => window.open(blobUrl, "_blank", "noopener") }
            );
        }
    } catch (error) {
        console.error("PDF generation failed:", error);
        showToast("Unable to generate the PDF report.");
    } finally {
        if (offscreenContainer && offscreenContainer.parentNode) {
            offscreenContainer.parentNode.removeChild(offscreenContainer);
        }
        allBtns.forEach((b, i) => {
            b.disabled = false;
            b.style.pointerEvents = "auto";
            b.style.opacity = "1";
            b.innerHTML = originalBtnHtmls[i] || "Generate PDF";
        });
        isGeneratingReportPdf = false;
        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }
    }
}
window.generateReportPdf = generateReportPdf;

function parseMoney(value) {
    const number = Number(String(value || "").replace(/[^0-9.-]/g, ""));
    return Number.isFinite(number) ? number : 0;
}

function formatPeso(value) {
    return new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP",
        maximumFractionDigits: 2
    }).format(value);
}

function getTimestamp(value) {
    const timestamp = new Date(value || 0).getTime();
    return Number.isNaN(timestamp) ? 0 : timestamp;
}

function formatShortDate(value) {
    const timestamp = getTimestamp(value);
    if (!timestamp) return "No date";

    return new Intl.DateTimeFormat("en-PH", {
        month: "short",
        day: "numeric"
    }).format(new Date(timestamp));
}

function formatSlipDate(value) {
    const timestamp = getTimestamp(value);
    if (!timestamp) return "";

    return new Intl.DateTimeFormat("en-PH", {
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(new Date(timestamp));
}

function sortItemsByNewest(itemsToSort) {
    return [...itemsToSort].sort((first, second) => {
        const firstTimestamp = getTimestamp(first.createdAt || first.updatedAt || first.acquisitionDate || first.dateIssue);
        const secondTimestamp = getTimestamp(second.createdAt || second.updatedAt || second.acquisitionDate || second.dateIssue);
        return secondTimestamp - firstTimestamp;
    });
}

function getFilteredItems() {
    const query = dom.searchInput.value.trim().toLowerCase();
    const status = dom.statusFilter.value;

    return sortItemsByNewest(items).filter((item) => {
        const itemStatus = getComputedStatus(item);
        const accountableVal = String(item.accountable || "").trim();
        const isUnassignedAccountable = !accountableVal || accountableVal === "-" || accountableVal.toLowerCase() === "unassigned" || accountableVal.toLowerCase() === "none";

        const searchable = [
            item.assetId,
            item.fundCluster,
            item.inventoryType,
            item.propertyNo,
            item.property_no,
            item.semiExpandableNo,
            item.semi_expandable_no,
            item.itemClassification,
            item.itemBrandModel || item.item_brand_model || item.description || item.desc,
            item.serialNo,
            item.acquisitionDate,
            (isUnassignedAccountable ? "unassigned no-custodian unassigned-asset" : accountableVal),
            ((!item.propertyNo || item.propertyNo === "-") && (!item.semiExpandableNo || item.semiExpandableNo === "-") ? "missing-property-number missing-prop-no" : ""),
            item.schoolLevel,
            item.dateIssue,
            item.status,
            item.remarks,
            itemStatus
        ].join(" ").toLowerCase();

        const matchesQuery = !query || searchable.includes(query);
        const matchesStatus = status === "All" || itemStatus === status;
        return matchesQuery && matchesStatus;
    });
}

function getStatusBadgeStyles(status) {
    const normalized = normalizeStatusValue(status);
    const palette = {
        Available: { color: "#669900", background: "rgba(102, 153, 0, 0.16)", border: "rgba(102, 153, 0, 0.28)" },
        Assigned: { color: "#99cc33", background: "rgba(153, 204, 51, 0.16)", border: "rgba(153, 204, 51, 0.28)" },
        "For Repair": { color: "#ccee66", background: "rgba(204, 238, 102, 0.16)", border: "rgba(204, 238, 102, 0.28)" },
        "In Use": { color: "#006699", background: "rgba(0, 102, 153, 0.16)", border: "rgba(0, 102, 153, 0.28)" },
        Unserviceable: { color: "#3399cc", background: "rgba(51, 153, 204, 0.16)", border: "rgba(51, 153, 204, 0.28)" },
        Disposed: { color: "#990066", background: "rgba(153, 0, 102, 0.16)", border: "rgba(153, 0, 102, 0.28)" },
        Returned: { color: "#cc3399", background: "rgba(204, 51, 153, 0.16)", border: "rgba(204, 51, 153, 0.28)" },
        Stolen: { color: "#ff6600", background: "rgba(255, 102, 0, 0.16)", border: "rgba(255, 102, 0, 0.28)" },
        Borrowed: { color: "#ff9900", background: "rgba(255, 153, 0, 0.16)", border: "rgba(255, 153, 0, 0.28)" },
        Unspecified: { color: "#ffcc00", background: "rgba(255, 204, 0, 0.16)", border: "rgba(255, 204, 0, 0.28)" },
        Maintenance: { color: "#669900", background: "rgba(102, 153, 0, 0.16)", border: "rgba(102, 153, 0, 0.28)" },
        Issued: { color: "#99cc33", background: "rgba(153, 204, 51, 0.16)", border: "rgba(153, 204, 51, 0.28)" },
        Lost: { color: "#ccee66", background: "rgba(204, 238, 102, 0.16)", border: "rgba(204, 238, 102, 0.28)" },
        Damaged: { color: "#006699", background: "rgba(0, 102, 153, 0.16)", border: "rgba(0, 102, 153, 0.28)" },
        Transferred: { color: "#3399cc", background: "rgba(51, 153, 204, 0.16)", border: "rgba(51, 153, 204, 0.28)" },
        Pending: { color: "#990066", background: "rgba(153, 0, 102, 0.16)", border: "rgba(153, 0, 102, 0.28)" },
        Other: { color: "#cc3399", background: "rgba(204, 51, 153, 0.16)", border: "rgba(204, 51, 153, 0.28)" }
    };

    const match = palette[normalized] || palette.Other;
    return `--badge-color:${match.color};--badge-background:${match.background};--badge-border:${match.border};`;
}

function hasIssuedInventoryCustodianSlip(item) {
    if (!item) return false;
    const assetIds = new Set([item.assetId, item.asset_id, item.id, item.dbId].map((value) => String(value || "").trim()).filter(Boolean));
    const primaryAssetId = String(item.assetId || item.asset_id || "").trim().toLocaleLowerCase();
    const itemNumbers = new Set([
        getAssetInventoryItemNo(item),
        item.propertyNo || item.property_no,
        item.semiExpandableNo || item.semi_expandable_no
    ].map((value) => String(value || "").trim().toLocaleLowerCase()).filter((value) => value && value !== primaryAssetId));
    const slips = Array.isArray(inventoryCustodianSlips) ? inventoryCustodianSlips : [];

    return slips.some((slip) => {
        const slipAssetId = String(slip.assetId || slip.dbAssetId || "").trim();
        if (slipAssetId && assetIds.has(slipAssetId)) return true;
        const slipItemNo = String(slip.inventoryItemNo || "").trim().toLocaleLowerCase();
        return Boolean(slipItemNo && itemNumbers.has(slipItemNo));
    });
}

function renderTable() {
    Array.from(selectedIcsAssetIds).forEach((assetId) => {
        const asset = items.find((item) => String(item.assetId) === assetId);
        if (!asset || hasIssuedInventoryCustodianSlip(asset)) selectedIcsAssetIds.delete(assetId);
    });
    const filteredItems = getFilteredItems().slice().sort((first, second) => {
        const firstNumber = String(first.semiExpandableNo || first.semi_expandable_no || first.propertyNo || first.property_no || "").trim();
        const secondNumber = String(second.semiExpandableNo || second.semi_expandable_no || second.propertyNo || second.property_no || "").trim();
        const firstMissing = !firstNumber || firstNumber === "-";
        const secondMissing = !secondNumber || secondNumber === "-";
        if (firstMissing !== secondMissing) return firstMissing ? 1 : -1;
        const firstYearMatch = firstNumber.match(/\b((?:19|20)\d{2})\b/);
        const secondYearMatch = secondNumber.match(/\b((?:19|20)\d{2})\b/);
        const firstYear = firstYearMatch ? Number(firstYearMatch[1]) : null;
        const secondYear = secondYearMatch ? Number(secondYearMatch[1]) : null;
        if (firstYear !== secondYear) {
            if (firstYear === null) return 1;
            if (secondYear === null) return -1;
            return secondYear - firstYear;
        }
        return secondNumber.localeCompare(firstNumber, undefined, { numeric: true, sensitivity: "base" });
    });
    const totalPages = Math.max(1, Math.ceil(filteredItems.length / inventoryRowsPerPage));
    const duplicateInventoryItems = new Set();
    findDuplicateNumberGroups(items, (item) => [
        item.semiExpandableNo || item.semi_expandable_no,
        item.propertyNo || item.property_no
    ]).forEach((group) => group.records.forEach((item) => duplicateInventoryItems.add(item)));

    if (inventoryPage > totalPages) {
        inventoryPage = totalPages;
    }

    const startIndex = (inventoryPage - 1) * inventoryRowsPerPage;
    const visibleItems = filteredItems.slice(startIndex, startIndex + inventoryRowsPerPage);

    dom.table.innerHTML = "";
    dom.emptyState.style.display = filteredItems.length ? "none" : "block";

    visibleItems.forEach((item) => {
        const status = getComputedStatus(item);
        const inventoryNumber = item.semiExpandableNo || item.semi_expandable_no || item.propertyNo || item.property_no || "-";
        const isIssuedOnIcs = hasIssuedInventoryCustodianSlip(item);
        const accountableVal = String(item.accountable || "").trim();
        const isAccountableAssigned = Boolean(accountableVal && accountableVal !== "-" && accountableVal.toLowerCase() !== "unassigned" && accountableVal.toLowerCase() !== "none");
        const isRecentlyUpdated = Boolean(window.recentlyUpdatedAssetId && item.assetId === window.recentlyUpdatedAssetId);

        const row = document.createElement("tr");
        row.setAttribute("data-asset-id", item.assetId);
        if (duplicateInventoryItems.has(item)) {
            row.classList.add("duplicate-number-row");
            row.title = "Duplicate Inventory Item No.";
        }
        if (isRecentlyUpdated) {
            row.classList.add("bg-emerald-50/80", "transition-colors", "duration-500");
        }
        row.innerHTML = `
            <td><span class="inventory-number-ics-indicator"><input class="ics-inventory-row-select" type="checkbox" data-ics-select-asset="${escapeHtml(item.assetId)}" aria-label="${isIssuedOnIcs ? "ICS already generated" : `Select ${inventoryNumber} for ICS`}" ${isIssuedOnIcs ? "disabled checked title=\"ICS already generated\"" : `title="Select item for ICS" ${selectedIcsAssetIds.has(String(item.assetId)) ? "checked" : ""}`}><span>${escapeHtml(inventoryNumber)}</span></span></td>
            <td>
                <span class="item-title">
                    <strong>${escapeHtml(item.itemBrandModel || item.item_brand_model || item.description || item.desc || "")}</strong>
                </span>
            </td>
            <td>${escapeHtml(item.serialNo || "-")}</td>
            <td>${escapeHtml(item.itemClassification || "-")}</td>
            <td>
                ${isAccountableAssigned
                    ? `<span class="inline-flex items-center gap-1.5 font-medium ${isRecentlyUpdated ? 'text-emerald-700 font-bold' : 'text-slate-800'}">
                        <span>${escapeHtml(accountableVal)}</span>
                        ${isRecentlyUpdated ? '<span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">Updated</span>' : ''}
                       </span>`
                    : `<span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">Unassigned</span>`}
            </td>
            <td><span class="badge" style="${getStatusBadgeStyles(status)}">${escapeHtml(status || "Unspecified")}</span></td>
            <td>
                <div class="row-actions">
                    <button type="button" data-action="open" data-id="${escapeHtml(item.assetId)}">Open</button>
                    <button type="button" data-action="qr" data-id="${escapeHtml(item.assetId)}">QR</button>
                    <button type="button" data-action="edit" data-id="${escapeHtml(item.assetId)}">Edit</button>
                    <button type="button" data-action="delete" data-id="${escapeHtml(item.assetId)}">Delete</button>
                    <button type="button" data-action="ics" data-id="${escapeHtml(item.assetId)}" title="${isIssuedOnIcs ? "ICS already generated" : "Open or create an ICS for this item"}" ${isIssuedOnIcs ? "disabled aria-disabled=\"true\"" : ""}>ICS</button>
                </div>
            </td>
        `;
        dom.table.appendChild(row);
    });

    if (filteredItems.length > inventoryRowsPerPage) {
        dom.pagination.innerHTML = `
            <button class="inventory-page-btn" type="button" data-page="prev" ${inventoryPage === 1 ? "disabled" : ""}>Previous</button>
            <span class="inventory-page-status">Page ${inventoryPage} of ${totalPages}</span>
            <button class="inventory-page-btn" type="button" data-page="next" ${inventoryPage === totalPages ? "disabled" : ""}>Next</button>
        `;
    } else {
        dom.pagination.innerHTML = "";
    }
    renderIcsBulkSelection();
}

function renderIcsBulkSelection() {
    if (dom.icsBulkActions) dom.icsBulkActions.hidden = false;
    const selectedCount = selectedIcsAssetIds.size;
    if (dom.icsBulkSelectionCount) dom.icsBulkSelectionCount.textContent = `${selectedCount} item${selectedCount === 1 ? "" : "s"} selected`;
    if (dom.generateSelectedIcsBtn) dom.generateSelectedIcsBtn.disabled = selectedCount === 0;
}

function renderQr() {
    const item = items.find((entry) => entry.assetId === selectedId);
    dom.qrCode.innerHTML = "";
    dom.openQrLinkBtn.hidden = true;
    dom.openQrLinkBtn.href = "#";

    if (!item) {
        dom.qrTitle.textContent = "Select an item";
        dom.qrStatus.textContent = "Waiting";
        dom.qrCode.textContent = "Choose an inventory record to generate its QR code.";
        setQrDetails();
        return;
    }

    dom.qrTitle.textContent = item.itemBrandModel || item.propertyNo || item.assetId;
    dom.qrStatus.textContent = item.status || "Unspecified";
    const assetLink = getQrPayload(item);
    dom.openQrLinkBtn.href = `asset.html?assetId=${encodeURIComponent(item.assetId || "")}`;
    dom.openQrLinkBtn.hidden = false;
    setQrDetails(item);

    if (!window.QRCode) {
        dom.qrCode.textContent = "QR library is loading. Check your internet connection and refresh.";
        return;
    }

    new QRCode(dom.qrCode, {
        text: assetLink,
        width: 280,
        height: 280,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

    const canvasEl = dom.qrCode.querySelector("canvas");
    const imgEl = dom.qrCode.querySelector("img");

    if (canvasEl && imgEl) {
        try {
            const dataUrl = canvasEl.toDataURL("image/png");
            if (dataUrl && dataUrl.startsWith("data:image/png")) {
                imgEl.src = dataUrl;
                imgEl.alt = "QR Code for " + (item.propertyNo || item.assetId);
                imgEl.style.display = "block";
                canvasEl.style.display = "none";
            } else {
                canvasEl.style.display = "block";
                imgEl.style.display = "none";
            }
        } catch (err) {
            canvasEl.style.display = "block";
            imgEl.style.display = "none";
        }
    } else if (canvasEl) {
        canvasEl.style.display = "block";
    } else if (imgEl) {
        imgEl.style.display = "block";
    }

    const logoUrl = getActiveSchoolLogoForQr();
    if (logoUrl) {
        const logoBadge = document.createElement("span");
        logoBadge.className = "qr-center-logo";
        logoBadge.setAttribute("aria-hidden", "true");
        const logoImage = document.createElement("img");
        logoImage.src = logoUrl;
        logoImage.alt = "";
        logoBadge.appendChild(logoImage);
        dom.qrCode.appendChild(logoBadge);
    }

}

function getAssetInventoryItemNo(item) {
    if (!item) return "";
    const assetId = String(item.assetId || item.asset_id || "").trim();
    const candidates = [
        item.inventoryItemNo,
        item.inventory_item_no,
        item.propertyNo,
        item.property_no,
        item.semiExpandableNo,
        item.semi_expandable_no
    ];
    return String(candidates.find((value) => {
        const normalized = String(value || "").trim();
        return normalized && normalized !== assetId;
    }) || "").trim();
}

function getQrHistoryInventoryItemNo(entry) {
    const savedNumber = String(entry.inventoryItemNo || entry.inventory_item_no || entry.propertyNo || entry.property_no || "").trim();
    if (savedNumber && savedNumber !== String(entry.assetId || entry.asset_id || "").trim()) return savedNumber;
    const assetId = entry.assetId || entry.asset_id;
    const asset = (Array.isArray(items) ? items : []).find((item) => String(item.assetId || item.asset_id || "") === String(assetId || ""));
    return getAssetInventoryItemNo(asset);
}

function loadQrDownloadHistory() {
    try {
        const stored = JSON.parse(localStorage.getItem(qrDownloadHistoryStorageKey) || "[]");
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
}

async function loadRemoteQrDownloadHistory() {
    if (!supabaseUrl || supabaseAnonKey === "YOUR_SUPABASE_ANON_KEY") return;
    try {
        const response = await fetch(`${supabaseUrl}/rest/v1/qr_download_history?select=*&order=downloaded_at.desc`, {
            headers: supabaseHeaders
        });
        if (response.ok) {
            const rows = await response.json();
            if (Array.isArray(rows)) {
                const remoteHistoryMap = new Map();
                rows.forEach((r) => {
                    const remoteItemNo = String(r.inventory_item_no || r.property_no || "").trim();
                    const inventoryItemNo = remoteItemNo && remoteItemNo !== String(r.asset_id || "").trim() ? remoteItemNo : "";
                    remoteHistoryMap.set(r.asset_id, {
                        assetId: r.asset_id,
                        inventoryItemNo,
                        propertyNo: inventoryItemNo,
                        itemBrandModel: r.item_brand_model || "",
                        downloadedAt: r.downloaded_at || r.created_at,
                        count: Number(r.download_count) || 1
                    });
                });

                // Supabase is authoritative when reachable; an empty result clears deleted local entries.
                qrDownloadHistory = Array.from(remoteHistoryMap.values());
                saveQrDownloadHistory();
                renderQrDownloadHistory();
            }
        } else {
            console.warn(`Unable to fetch remote QR download history (HTTP ${response.status}). If table 'qr_download_history' does not exist in Supabase, run 'supabase-setup.sql' in Supabase SQL Editor.`);
        }
    } catch (e) {
        console.warn("Unable to load remote QR download history:", e);
    }
}

function saveQrDownloadHistory() {
    try {
        localStorage.setItem(qrDownloadHistoryStorageKey, JSON.stringify(qrDownloadHistory));
    } catch (error) {
        console.error("Unable to save QR download history locally.", error);
    }
}

async function recordQrDownload(item) {
    if (!item || !item.assetId) return;
    const existing = qrDownloadHistory.find((entry) => entry.assetId === item.assetId);
    const downloadedAt = new Date().toISOString();
    const inventoryItemNo = getAssetInventoryItemNo(item);

    if (existing) {
        existing.inventoryItemNo = inventoryItemNo;
        existing.propertyNo = inventoryItemNo;
        existing.itemBrandModel = item.itemBrandModel || inventoryItemNo || "";
        existing.downloadedAt = downloadedAt;
        existing.count = Number(existing.count || 0) + 1;
    } else {
        qrDownloadHistory.push({
            assetId: item.assetId,
            inventoryItemNo,
            propertyNo: inventoryItemNo,
            itemBrandModel: item.itemBrandModel || inventoryItemNo || "",
            downloadedAt,
            count: 1
        });
    }

    saveQrDownloadHistory();
    renderQrDownloadHistory();

    if (supabaseUrl && supabaseAnonKey !== "YOUR_SUPABASE_ANON_KEY") {
        try {
            const payload = {
                asset_id: item.assetId,
                inventory_item_no: inventoryItemNo || null,
                property_no: inventoryItemNo || null,
                item_brand_model: item.itemBrandModel || inventoryItemNo || null,
                download_count: existing ? existing.count : 1,
                downloaded_at: downloadedAt,
                updated_at: downloadedAt
            };

            const checkResp = await fetch(`${supabaseUrl}/rest/v1/qr_download_history?asset_id=eq.${encodeURIComponent(item.assetId)}`, {
                headers: supabaseHeaders
            });

            if (!checkResp.ok) {
                const errText = await checkResp.text();
                console.warn(`Supabase qr_download_history check failed (HTTP ${checkResp.status}):`, errText);
                console.warn("Please run 'supabase-setup.sql' in your Supabase SQL Editor to create the public.qr_download_history table.");
                return;
            }

            const existingRows = await checkResp.json();
            let saveResp;

            if (Array.isArray(existingRows) && existingRows.length > 0) {
                saveResp = await fetch(`${supabaseUrl}/rest/v1/qr_download_history?asset_id=eq.${encodeURIComponent(item.assetId)}`, {
                    method: "PATCH",
                    headers: {
                        ...supabaseHeaders,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                });
            } else {
                saveResp = await fetch(`${supabaseUrl}/rest/v1/qr_download_history`, {
                    method: "POST",
                    headers: {
                        ...supabaseHeaders,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                });
            }

            if (!saveResp.ok) {
                const errText = await saveResp.text();
                console.warn(`Supabase qr_download_history save failed (HTTP ${saveResp.status}):`, errText);
            }
        } catch (e) {
            console.warn("Unable to sync QR download history to database:", e);
        }
    }
}

function renderQrDownloadHistory() {
    if (!dom.qrHistoryTable || !dom.qrHistoryEmptyState) return;

    const query = dom.qrHistorySearchInput ? dom.qrHistorySearchInput.value.trim().toLowerCase() : "";
    let entries = [...qrDownloadHistory].sort((first, second) =>
        new Date(second.downloadedAt).getTime() - new Date(first.downloadedAt).getTime()
    );

    if (query) {
        entries = entries.filter((entry) => {
            const propertyNo = getQrHistoryInventoryItemNo(entry).toLowerCase();
            const item = String(entry.itemBrandModel || "").toLowerCase();
            return propertyNo.includes(query) || item.includes(query);
        });
    }

    const totalPages = Math.max(1, Math.ceil(entries.length / qrHistoryPageSize));
    qrHistoryPage = Math.min(Math.max(1, qrHistoryPage), totalPages);
    const startIndex = (qrHistoryPage - 1) * qrHistoryPageSize;
    const pageEntries = entries.slice(startIndex, startIndex + qrHistoryPageSize);

    dom.qrHistoryTable.innerHTML = pageEntries.map((entry) => `
        <tr class="qr-history-row clickable-row" data-asset-id="${escapeHtml(entry.assetId)}" data-property-no="${escapeHtml(getQrHistoryInventoryItemNo(entry))}" data-item-brand-model="${escapeHtml(entry.itemBrandModel || "")}" title="Click to open QR preview">
            <td>${escapeHtml(getQrHistoryInventoryItemNo(entry) || "—")}</td>
            <td>${escapeHtml(entry.itemBrandModel || "Unspecified")}</td>
            <td>${escapeHtml(formatQrDownloadDate(entry.downloadedAt))}</td>
            <td><strong>${Number(entry.count || 0)}</strong></td>
        </tr>
    `).join("");
    dom.qrHistoryEmptyState.style.display = entries.length ? "none" : "flex";

    if (dom.qrHistoryPagination) {
        dom.qrHistoryPagination.innerHTML = entries.length > qrHistoryPageSize ? `
            <button class="inventory-page-btn" type="button" data-qr-history-page="${Math.max(1, qrHistoryPage - 1)}" ${qrHistoryPage === 1 ? "disabled" : ""}>Previous</button>
            <span class="inventory-page-status">Page ${qrHistoryPage} of ${totalPages}</span>
            <button class="inventory-page-btn" type="button" data-qr-history-page="${Math.min(totalPages, qrHistoryPage + 1)}" ${qrHistoryPage === totalPages ? "disabled" : ""}>Next</button>
        ` : "";
    }
}

function formatQrDownloadDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Unknown";
    return date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}

function setQrDetails(item) {
    const details = item
        ? [item.itemClassification || "Unspecified", getAssetInventoryItemNo(item) || "—", item.accountable || "Unassigned", item.serialNo || "Not specified"]
        : ["-", "-", "-", "-"];

    dom.qrDetails.querySelectorAll("dd").forEach((node, index) => {
        node.textContent = details[index];
    });
}

function filterInventoryByAlert(filterType, filterValue, targetCardId = "propertyListPanel") {
    if (typeof showModule === "function") {
        showModule("inventory", targetCardId);
    }

    const statusSelect = document.getElementById("statusFilter") || (typeof dom !== "undefined" && dom.statusFilter);
    const searchInput = document.getElementById("searchInput") || (typeof dom !== "undefined" && dom.searchInput);

    if (filterType === "status") {
        if (statusSelect) {
            let matched = false;
            for (let i = 0; i < statusSelect.options.length; i++) {
                const opt = statusSelect.options[i];
                if (opt.value.toLowerCase() === filterValue.toLowerCase() || opt.text.toLowerCase().includes(filterValue.toLowerCase())) {
                    statusSelect.value = opt.value;
                    matched = true;
                    break;
                }
            }
            if (!matched) {
                statusSelect.value = "All";
                if (searchInput) searchInput.value = filterValue;
            } else if (searchInput) {
                searchInput.value = "";
            }
        } else if (searchInput) {
            searchInput.value = filterValue;
        }
    } else if (filterType === "unassigned") {
        if (statusSelect) statusSelect.value = "All";
        if (searchInput) searchInput.value = "unassigned";
    } else if (filterType === "missingNo") {
        if (statusSelect) statusSelect.value = "All";
        if (searchInput) searchInput.value = "missing-property-number";
    } else if (filterType === "query") {
        if (statusSelect) statusSelect.value = "All";
        if (searchInput) searchInput.value = filterValue;
    }

    if (typeof inventoryPage !== "undefined") {
        inventoryPage = 1;
    }
    if (typeof renderTable === "function") {
        renderTable();
    }
    if (typeof window.closeDropdowns === "function") {
        window.closeDropdowns();
    }

    // Smoothly scroll and highlight the target card (Property List / Inventory Records)
    setTimeout(() => {
        const targetEl = document.getElementById(targetCardId);
        if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            targetEl.classList.add("ring-4", "ring-[#0284c7]/50", "transition-all", "duration-700");
            setTimeout(() => {
                targetEl.classList.remove("ring-4", "ring-[#0284c7]/50");
            }, 2500);
        }
    }, 120);

    const label = filterType === "status"
        ? filterValue
        : (filterType === "unassigned" ? "Unassigned Custodian" : (filterType === "missingNo" ? "Missing Property Numbers" : filterValue));
    showToast(`Filtered Property List to ${label}`);
}
window.filterInventoryByAlert = filterInventoryByAlert;

function refreshInventoryRecordsCard(highlightAssetId = null) {
    if (typeof showModule === "function") {
        showModule("inventory", "propertyListPanel");
    }

    setTimeout(() => {
        const targetEl = document.getElementById("propertyListPanel");
        if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            targetEl.classList.add("ring-4", "ring-emerald-500/50", "transition-all", "duration-500");
            setTimeout(() => {
                targetEl.classList.remove("ring-4", "ring-emerald-500/50");
            }, 2500);
        }

        const targetId = highlightAssetId || window.recentlyUpdatedAssetId;
        if (targetId) {
            const row = document.querySelector(`tr[data-asset-id="${targetId}"]`);
            if (row) {
                row.classList.add("bg-emerald-100/70", "transition-colors", "duration-700");
                setTimeout(() => {
                    row.classList.remove("bg-emerald-100/70");
                }, 3500);
            }
        }
    }, 120);
}
window.refreshInventoryRecordsCard = refreshInventoryRecordsCard;

async function refreshInventoryCardManual() {
    const btn = document.getElementById("refreshInventoryBtn");
    const icon = btn?.querySelector(".refresh-icon");
    if (icon) icon.classList.add("animate-spin");
    if (btn) btn.disabled = true;

    try {
        if (typeof loadItems === "function") {
            await loadItems();
        }
        renderApp();
        updateSystemAlerts();
        refreshInventoryRecordsCard();
        showToast("Inventory records card refreshed successfully.");
    } catch (err) {
        console.error("Manual inventory refresh error:", err);
        renderApp();
        showToast("Inventory refreshed from local storage.");
    } finally {
        if (icon) icon.classList.remove("animate-spin");
        if (btn) btn.disabled = false;
    }
}
window.refreshInventoryCardManual = refreshInventoryCardManual;

function getIgnoredSystemAlertStorageKey() {
    const role = window.SUPABASE_APP_ROLE;
    const email = String(window.SUPABASE_AUTH_SESSION?.user?.email || "").trim().toLowerCase();
    return role === "user" && email ? `ignoredSystemAlertIds:user:${email}` : "ignoredSystemAlertIds";
}

function getIgnoredSystemAlertIds() {
    try {
        const stored = JSON.parse(localStorage.getItem(getIgnoredSystemAlertStorageKey()) || "[]");
        return new Set(Array.isArray(stored) ? stored : []);
    } catch (_) {
        return new Set();
    }
}

function ensureSystemAlertsModal() {
    let modal = document.getElementById("systemAlertsModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "systemAlertsModal";
    modal.className = "hidden fixed inset-0 z-[100] bg-slate-950/50 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "systemAlertsModalTitle");
    modal.innerHTML = `
        <div class="w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200">
            <div class="flex items-start justify-between gap-4 px-5 py-4 sm:px-6 border-b border-slate-100 bg-slate-50/80">
                <div>
                    <h2 id="systemAlertsModalTitle" class="text-lg font-extrabold text-[#00335e]">All System Alerts</h2>
                    <p class="mt-1 text-xs text-slate-500">Review each alert or check Ignore to hide it from the notification list.</p>
                </div>
                <button type="button" data-close-system-alerts class="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-slate-200/70 hover:text-slate-800" aria-label="Close alerts">
                    <i data-lucide="x" class="h-5 w-5"></i>
                </button>
            </div>
            <div id="systemAlertsModalList" class="overflow-y-auto p-4 sm:p-5 space-y-2"></div>
            <div class="px-5 py-3 border-t border-slate-100 bg-slate-50/70 text-right">
                <button type="button" data-close-system-alerts class="rounded-lg bg-[#00335e] px-4 py-2 text-xs font-bold text-white hover:bg-[#004c87]">Done</button>
            </div>
        </div>`;
    modal.addEventListener("click", (event) => {
        if (event.target === modal || event.target.closest("[data-close-system-alerts]")) closeSystemAlertsModal();
    });
    modal.addEventListener("change", (event) => {
        const checkbox = event.target.closest("[data-ignore-system-alert]");
        if (!checkbox) return;
        const ignored = getIgnoredSystemAlertIds();
        if (checkbox.checked) ignored.add(checkbox.dataset.ignoreSystemAlert);
        else ignored.delete(checkbox.dataset.ignoreSystemAlert);
        localStorage.setItem(getIgnoredSystemAlertStorageKey(), JSON.stringify(Array.from(ignored)));
        updateSystemAlerts();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeSystemAlertsModal();
    });
    document.body.appendChild(modal);
    return modal;
}

function renderSystemAlertsModal(alerts, ignoredIds) {
    const modal = ensureSystemAlertsModal();
    const list = modal.querySelector("#systemAlertsModalList");
    if (!list) return;
    const title = modal.querySelector("#systemAlertsModalTitle");
    if (title) title.textContent = window.SUPABASE_APP_ROLE === "user" ? "My Duplicate Alerts" : "All System Alerts";
    list.innerHTML = alerts.length ? alerts.map((alert) => `
        <article class="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 hover:border-slate-300 transition">
            <span class="mt-0.5 shrink-0 rounded-lg p-2 ${alert.iconBg}">${alert.icon}</span>
            <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-2">
                    <h3 class="text-sm font-bold text-slate-800">${escapeHtml(alert.title)}</h3>
                    ${alert.badge ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${alert.badgeClass}">${escapeHtml(alert.badge)}</span>` : ""}
                </div>
                <p class="mt-1 text-xs leading-relaxed text-slate-500">${escapeHtml(alert.desc)}</p>
            </div>
            <label class="flex shrink-0 items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer">
                <input type="checkbox" class="h-4 w-4 rounded border-slate-300 text-[#004c87] focus:ring-[#004c87]" data-ignore-system-alert="${escapeHtml(alert.id)}" ${ignoredIds.has(alert.id) ? "checked" : ""}>
                <span>Ignore</span>
            </label>
        </article>`).join("") : `<p class="py-12 text-center text-sm text-slate-500">${window.SUPABASE_APP_ROLE === "user" ? "There are no duplicate alerts for your records." : "There are no current system alerts."}</p>`;
    if (window.lucide && typeof window.lucide.createIcons === "function") window.lucide.createIcons();
}

function openSystemAlertsModal() {
    updateSystemAlerts();
    const modal = ensureSystemAlertsModal();
    modal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
    modal.querySelector("[data-close-system-alerts]")?.focus();
}

function closeSystemAlertsModal() {
    const modal = document.getElementById("systemAlertsModal");
    if (!modal) return;
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
}
window.openSystemAlertsModal = openSystemAlertsModal;
window.closeSystemAlertsModal = closeSystemAlertsModal;

function findDuplicateNumberGroups(records, getValues) {
    const groups = new Map();
    records.forEach((record) => {
        const values = new Map();
        getValues(record).forEach((rawValue) => {
            const value = String(rawValue || "").trim();
            if (!value || ["-", "n/a", "na", "none"].includes(value.toLowerCase())) return;
            const normalized = value.toLocaleLowerCase();
            if (!values.has(normalized)) values.set(normalized, value);
        });
        values.forEach((value, normalized) => {
            if (!groups.has(normalized)) groups.set(normalized, { value, records: [] });
            groups.get(normalized).records.push(record);
        });
    });
    return Array.from(groups.values()).filter((group) => group.records.length > 1);
}

function describeDuplicateNumberGroups(groups, noun) {
    const examples = groups.slice(0, 5).map((group) => group.value).join(", ");
    const more = groups.length > 5 ? `, and ${groups.length - 5} more` : "";
    const unit = noun === "Inventory Item No." ? `${noun} value` : noun;
    return `${groups.length} duplicate ${unit}${groups.length === 1 ? "" : "s"} found: ${examples}${more}`;
}

function updateSystemAlerts() {
    const notifBtn = document.getElementById("notifBellBtn");
    const notifDropdown = document.getElementById("notifDropdown");
    if (!notifBtn || !notifDropdown) return;

    let notifBadge = notifBtn.querySelector(".notif-badge") || notifBtn.querySelector("span");

    const isUserRole = window.SUPABASE_APP_ROLE === "user";
    const userEmail = String(window.SUPABASE_AUTH_SESSION?.user?.email || "").trim().toLowerCase();
    const normalizeOwnerName = (name) => String(name || "").trim().toLowerCase().replace(/\s+/g, " ");
    const userPersonnelNames = new Set(
        (Array.isArray(window.personnelList) ? window.personnelList : [])
            .filter((person) => userEmail && String(person.email || "").trim().toLowerCase() === userEmail)
            .map((person) => normalizeOwnerName(person.teacher_name))
            .filter(Boolean)
    );
    const belongsToCurrentUser = (name) => userPersonnelNames.has(normalizeOwnerName(name));
    const currentItems = Array.isArray(items) && items.length ? items : (window.inventoryData || []);

    const stolenItems = [];
    const unserviceableItems = [];
    const repairItems = [];
    const unassignedItems = [];
    const missingNumberItems = [];

    currentItems.forEach((item) => {
        const rawStatus = (typeof getComputedStatus === "function" ? getComputedStatus(item) : "") || item.status || "";
        const statusLower = String(rawStatus).toLowerCase().trim();

        // 1. Stolen or lost
        if (statusLower.includes("stolen") || statusLower.includes("lost") || Number(item.shortageOverageQty) > 0) {
            stolenItems.push(item);
        }
        // 2. Unserviceable or condemned
        else if (statusLower.includes("unserviceable") || statusLower.includes("condemned") || statusLower.includes("damaged")) {
            unserviceableItems.push(item);
        }
        // 3. For repair or maintenance
        else if (statusLower.includes("repair") || statusLower.includes("maintenance")) {
            repairItems.push(item);
        }

        // 4. Unassigned personnel
        const accountable = String(item.accountable || item.accountable_person || "").trim();
        if (!accountable || accountable === "-" || accountable.toLowerCase() === "unassigned" || accountable.toLowerCase() === "none") {
            unassignedItems.push(item);
        }

        // 5. Missing property numbers
        const propNo = String(item.propertyNo || "").trim();
        const semiNo = String(item.semiExpandableNo || "").trim();
        if ((!propNo || propNo === "-") && (!semiNo || semiNo === "-")) {
            missingNumberItems.push(item);
        }
    });

    const duplicatePropertyNumberGroups = findDuplicateNumberGroups(currentItems, (item) => [
        item.semiExpandableNo || item.semi_expandable_no,
        item.propertyNo || item.property_no
    ]);
    const duplicatePropertyNumbers = isUserRole
        ? duplicatePropertyNumberGroups.filter((group) => group.records.some((item) => belongsToCurrentUser(item.accountable || item.accountable_person)))
        : duplicatePropertyNumberGroups;
    const currentSlips = Array.isArray(inventoryCustodianSlips) ? inventoryCustodianSlips : [];
    const duplicateIcsInventoryNumberGroups = findDuplicateNumberGroups(currentSlips, (slip) => [
        slip.inventoryItemNo || slip.inventory_item_no
    ]);
    const duplicateIcsInventoryNumbers = isUserRole
        ? duplicateIcsInventoryNumberGroups.filter((group) => group.records.some((slip) => belongsToCurrentUser(slip.receivedBy || slip.received_by_name)))
        : duplicateIcsInventoryNumberGroups;

    const alerts = [];

    if (stolenItems.length > 0) {
        alerts.push({
            id: 'stolen',
            iconBg: 'bg-red-100 text-red-600',
            icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>',
            title: 'Stolen / Missing Property',
            badge: `${stolenItems.length} Critical`,
            badgeClass: 'bg-red-50 text-red-700 border border-red-200',
            desc: `${stolenItems.length} ${stolenItems.length === 1 ? 'record requires' : 'records require'} incident reporting`,
            onClick: "filterInventoryByAlert('status', 'Stolen', 'propertyListPanel')"
        });
    }

    if (unserviceableItems.length > 0) {
        alerts.push({
            id: 'unserviceable',
            iconBg: 'bg-amber-100 text-amber-700',
            icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>',
            title: 'Unserviceable Equipment',
            badge: `${unserviceableItems.length} Attention`,
            badgeClass: 'bg-amber-50 text-amber-700 border border-amber-200',
            desc: `${unserviceableItems.length} ${unserviceableItems.length === 1 ? 'asset pending' : 'assets pending'} inspection or disposal`,
            onClick: "filterInventoryByAlert('status', 'Unserviceable', 'propertyListPanel')"
        });
    }

    if (repairItems.length > 0) {
        alerts.push({
            id: 'repair',
            iconBg: 'bg-yellow-100 text-yellow-800',
            icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>',
            title: 'Under Repair / Maintenance',
            badge: `${repairItems.length} Active`,
            badgeClass: 'bg-yellow-50 text-yellow-800 border border-yellow-200',
            desc: `${repairItems.length} ${repairItems.length === 1 ? 'equipment currently' : 'equipment currently'} undergoing repair`,
            onClick: "filterInventoryByAlert('status', 'For Repair', 'propertyListPanel')"
        });
    }

    if (unassignedItems.length > 0) {
        alerts.push({
            id: 'unassigned',
            iconBg: 'bg-sky-100 text-sky-700',
            icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>',
            title: 'Unassigned Assets',
            badge: `${unassignedItems.length} Notice`,
            badgeClass: 'bg-sky-50 text-sky-700 border border-sky-200',
            desc: `${unassignedItems.length} ${unassignedItems.length === 1 ? 'item lacks' : 'items lack'} an accountable custodian`,
            onClick: "filterInventoryByAlert('unassigned', 'unassigned', 'propertyListPanel')"
        });
    }

    if (missingNumberItems.length > 0) {
        alerts.push({
            id: 'missingNo',
            iconBg: 'bg-indigo-100 text-indigo-700',
            icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"/></svg>',
            title: 'Missing Property Number',
            badge: `${missingNumberItems.length} Notice`,
            badgeClass: 'bg-indigo-50 text-indigo-700 border border-indigo-200',
            desc: `${missingNumberItems.length} ${missingNumberItems.length === 1 ? 'record needs' : 'records need'} Semi-Expendable/Property No.`,
            onClick: "filterInventoryByAlert('missingNo', 'missing-property-number', 'propertyListPanel')"
        });
    }

    if (duplicatePropertyNumbers.length > 0) {
        alerts.push({
            id: "duplicatePropertyNumbers",
            iconBg: "bg-rose-100 text-rose-700",
            icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>',
            title: "Duplicate SEP/PPE Numbers",
            badge: `${duplicatePropertyNumbers.length} Duplicate`,
            badgeClass: "bg-rose-50 text-rose-700 border border-rose-200",
            desc: describeDuplicateNumberGroups(duplicatePropertyNumbers, "number"),
            onClick: "showModule('inventory', 'propertyListPanel'); if(window.closeDropdowns) window.closeDropdowns();"
        });
    }

    if (duplicateIcsInventoryNumbers.length > 0) {
        alerts.push({
            id: "duplicateIcsInventoryNumbers",
            iconBg: "bg-rose-100 text-rose-700",
            icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>',
            title: "Duplicate ICS Inventory Item Nos.",
            badge: `${duplicateIcsInventoryNumbers.length} Duplicate`,
            badgeClass: "bg-rose-50 text-rose-700 border border-rose-200",
            desc: describeDuplicateNumberGroups(duplicateIcsInventoryNumbers, "Inventory Item No."),
            onClick: "showModule('document', 'savedDocumentsPanel'); if(window.closeDropdowns) window.closeDropdowns();"
        });
    }

    // System reminders pointing to particular cards
    alerts.push({
        id: 'audit',
        iconBg: 'bg-blue-100 text-blue-700',
        icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>',
        title: 'Physical Inventory Audit',
        badge: 'Annual Audit',
        badgeClass: 'bg-blue-50 text-blue-700 border border-blue-200',
        desc: 'Report on Physical Count (RPCPPE / RPCSP) ready',
        onClick: "showModule('reports', 'inventoryDocumentReportCard'); if(window.closeDropdowns) window.closeDropdowns();"
    });

    alerts.push({
        id: 'ics',
        iconBg: 'bg-emerald-100 text-emerald-700',
        icon: '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
        title: 'Custodian Slips (ICS)',
        badge: 'Verified',
        badgeClass: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
        desc: 'Custodian slips and issuance registry cataloged',
        onClick: "showModule('document', 'savedDocumentsPanel'); if(window.closeDropdowns) window.closeDropdowns();"
    });

    const ignoredAlertIds = getIgnoredSystemAlertIds();
    const actionableCountsByAlert = isUserRole
        ? {
            duplicatePropertyNumbers: duplicatePropertyNumbers.length,
            duplicateIcsInventoryNumbers: duplicateIcsInventoryNumbers.length
        }
        : {
            stolen: stolenItems.length,
            unserviceable: unserviceableItems.length,
            repair: repairItems.length,
            unassigned: unassignedItems.length,
            missingNo: missingNumberItems.length,
            duplicatePropertyNumbers: duplicatePropertyNumbers.length,
            duplicateIcsInventoryNumbers: duplicateIcsInventoryNumbers.length
        };
    const visibleAlerts = isUserRole
        ? alerts.filter((alert) => alert.id === "duplicatePropertyNumbers" || alert.id === "duplicateIcsInventoryNumbers")
        : alerts;
    const activeAlerts = visibleAlerts.filter((alert) => !ignoredAlertIds.has(alert.id));
    const actionableCount = Object.entries(actionableCountsByAlert).reduce((sum, [id, count]) => {
        return sum + (ignoredAlertIds.has(id) ? 0 : count);
    }, 0);
    renderSystemAlertsModal(visibleAlerts, ignoredAlertIds);

    // Update badge
    if (notifBadge) {
        notifBadge.classList.add("notif-badge");
        if (actionableCount > 0) {
            notifBadge.textContent = actionableCount > 99 ? '99+' : String(actionableCount);
            notifBadge.style.display = 'flex';
            if (!isUserRole && stolenItems.length > 0) {
                notifBadge.className = 'notif-badge absolute top-1 right-1 bg-red-600 text-white text-[10px] font-black rounded-full w-4 h-4 flex items-center justify-center ring-2 ring-white animate-pulse';
            } else {
                notifBadge.className = 'notif-badge absolute top-1 right-1 bg-[#f59e0b] text-white text-[10px] font-black rounded-full w-4 h-4 flex items-center justify-center ring-2 ring-white';
            }
        } else {
            notifBadge.textContent = '0';
            notifBadge.style.display = 'flex';
            notifBadge.className = 'notif-badge absolute top-1 right-1 bg-emerald-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center ring-2 ring-white';
        }
    }

    // Render dropdown contents
    notifDropdown.innerHTML = `
        <div class="p-3 bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200 flex items-center justify-between">
            <div class="flex items-center gap-2">
                <span class="text-xs font-extrabold text-[#00335e] uppercase tracking-wider">${isUserRole ? "My Alerts" : "System Alerts"}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${actionableCount > 0 ? (stolenItems.length > 0 ? 'bg-red-100 text-red-700 border border-red-300' : 'bg-amber-100 text-amber-800 border border-amber-300') : 'bg-emerald-100 text-emerald-800 border border-emerald-300'}">
                    ${actionableCount > 0 ? `${actionableCount} Action Needed` : 'All Verified'}
                </span>
            </div>
            <button type="button" onclick="openSystemAlertsModal(); if(window.closeDropdowns) window.closeDropdowns();" class="text-[10px] font-semibold text-[#004c87] hover:underline cursor-pointer">View all</button>
        </div>
        <div class="divide-y divide-slate-100 max-h-72 overflow-y-auto">
            ${activeAlerts.map(a => `
                <div class="p-3 hover:bg-slate-50 transition cursor-pointer text-xs flex items-start gap-2.5 group" onclick="${a.onClick}">
                    <div class="shrink-0 p-1.5 rounded-lg ${a.iconBg} mt-0.5">
                        ${a.icon}
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="flex items-center justify-between gap-1">
                            <p class="font-bold text-slate-800 group-hover:text-[#00335e] transition truncate">${escapeHtml(a.title)}</p>
                            ${a.badge ? `<span class="shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded ${a.badgeClass}">${escapeHtml(a.badge)}</span>` : ''}
                        </div>
                        <p class="text-slate-500 text-[11px] leading-tight mt-0.5 truncate">${escapeHtml(a.desc)}</p>
                    </div>
                </div>
            `).join('')}
        </div>
        <div class="p-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>${activeAlerts.length ? "Click an alert to open the related view" : visibleAlerts.length ? "All alerts are ignored" : isUserRole ? "No duplicate alerts for your records" : "All alerts are ignored"}</span>
            <button type="button" onclick="updateSystemAlerts(); showToast('Alerts refreshed');" class="text-[11px] font-semibold text-[#004c87] hover:underline flex items-center gap-1 cursor-pointer">
                Refresh
            </button>
        </div>
    `;
}
window.updateSystemAlerts = updateSystemAlerts;

function renderApp() {
    items = sortItemsByNewest(items);
    selectedId = selectedId || (items[0] && items[0].assetId) || null;
    populateIcsDescriptionDropdown(document.querySelector("#icsDescription")?.value || "");
    renderInventoryCustodianSlipTable();
    renderStats();
    renderDashboard();
    renderTable();
    renderQr();
    renderReports();
    updateSystemAlerts();
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function showSuccessModal(message, title, { refreshInventory = true, onConfirm = null } = {}) {
    const modal = document.getElementById("successModal");
    const titleEl = modal && modal.querySelector(".success-modal-title");
    const msgEl   = modal && modal.querySelector(".success-modal-msg");
    const okBtn   = document.getElementById("successModalOkBtn");
    if (!modal) return;

    // Set title and message. Allow an intentionally blank message to clear the prior text.
    if (titleEl) titleEl.textContent = title || "Success";
    if (msgEl) msgEl.textContent = message ?? "Record saved successfully!";

    // Re-trigger SVG stroke animations by cloning the SVG
    const svgOld = modal.querySelector(".success-modal-check");
    if (svgOld) {
        const svgNew = svgOld.cloneNode(true);
        svgOld.parentNode.replaceChild(svgNew, svgOld);
    }

    modal.hidden = false;
    if (okBtn) okBtn.focus();

    function closeModal(confirmed = false) {
        modal.hidden = true;
        // Reset back to defaults
        if (titleEl) titleEl.textContent = "Success";
        if (msgEl)   msgEl.textContent   = "Record saved successfully!";
        document.removeEventListener("keydown", onEsc);
        modal.removeEventListener("click", onBackdrop);
        const skipInventoryRefreshTitles = ["PDF Generated & Saved", "Personnel Added", "New ICS", "New RSPI", "Clear"];
        if (refreshInventory && !skipInventoryRefreshTitles.includes(title || "Success") && typeof refreshInventoryRecordsCard === "function") {
            refreshInventoryRecordsCard(window.recentlyUpdatedAssetId);
        }
        if (confirmed && typeof onConfirm === "function") onConfirm();
    }

    function onEsc(e) { if (e.key === "Escape") closeModal(false); }
    function onBackdrop(e) { if (e.target === modal) closeModal(false); }

    if (okBtn) okBtn.onclick = () => closeModal(true);
    document.addEventListener("keydown", onEsc);
    modal.addEventListener("click", onBackdrop);
}

function showPdfGeneratedNoticeModal({ fileName, blobUrl, asOf } = {}) {
    const modal = document.getElementById("pdfGeneratedModal");
    if (!modal) {
        showToast("PDF generated and saved successfully.");
        return;
    }

    const fileNameEl = document.getElementById("pdfModalFileName");
    if (fileNameEl) {
        fileNameEl.textContent = fileName || "physical-count-report.pdf";
    }

    const openBtn = document.getElementById("pdfModalOpenBtn");
    if (openBtn) {
        openBtn.onclick = () => {
            if (blobUrl) {
                window.open(blobUrl, "_blank");
            }
        };
    }

    const downloadBtn = document.getElementById("pdfModalDownloadBtn");
    if (downloadBtn) {
        downloadBtn.onclick = () => {
            if (blobUrl) {
                const a = document.createElement("a");
                a.href = blobUrl;
                a.download = fileName || "physical-count-report.pdf";
                a.style.display = "none";
                document.body.appendChild(a);
                a.click();
                setTimeout(() => {
                    if (a.parentNode) a.parentNode.removeChild(a);
                }, 2000);
            }
        };
    }

    const closeBtn = document.getElementById("pdfModalCloseBtn");
    function closeModal() {
        modal.hidden = true;
        document.removeEventListener("keydown", onEscNotice);
        modal.removeEventListener("click", onBackdropNotice);
    }

    function onEscNotice(e) {
        if (e.key === "Escape") closeModal();
    }
    function onBackdropNotice(e) {
        if (e.target === modal) closeModal();
    }

    if (closeBtn) closeBtn.onclick = closeModal;
    document.addEventListener("keydown", onEscNotice);
    modal.addEventListener("click", onBackdropNotice);

    // Re-trigger SVG check animation
    const svgOld = modal.querySelector(".success-modal-check");
    if (svgOld) {
        const svgNew = svgOld.cloneNode(true);
        svgOld.parentNode.replaceChild(svgNew, svgOld);
    }

    modal.hidden = false;
    if (openBtn) openBtn.focus();
}
window.showPdfGeneratedNoticeModal = showPdfGeneratedNoticeModal;

function showConfirmDialog({
    title = "Confirm Delete",
    message = "Are you sure you want to delete this record? This action cannot be undone.",
    confirmText = "Delete",
    cancelText = "Cancel"
} = {}) {
    return new Promise((resolve) => {
        const modal = document.getElementById("confirmModal");
        if (!modal) {
            try {
                const confirmed = window.confirm(`${title}\n\n${message}`);
                resolve(Boolean(confirmed));
            } catch {
                resolve(true);
            }
            return;
        }

        const titleEl = document.getElementById("confirmModalTitle");
        const msgEl = document.getElementById("confirmModalMsg");
        const cancelBtn = document.getElementById("confirmModalCancelBtn");
        const confirmBtn = document.getElementById("confirmModalConfirmBtn");

        if (titleEl) titleEl.textContent = title;
        if (msgEl) msgEl.textContent = message;
        if (cancelBtn) cancelBtn.textContent = cancelText;
        if (confirmBtn) confirmBtn.textContent = confirmText;

        modal.hidden = false;
        if (confirmBtn) confirmBtn.focus();

        function cleanup() {
            modal.hidden = true;
            document.removeEventListener("keydown", onKey);
            modal.removeEventListener("click", onBackdrop);
            if (cancelBtn) cancelBtn.onclick = null;
            if (confirmBtn) confirmBtn.onclick = null;
        }

        function onCancel() {
            cleanup();
            resolve(false);
        }

        function onConfirm() {
            cleanup();
            resolve(true);
        }

        function onKey(e) {
            if (e.key === "Escape") {
                e.preventDefault();
                onCancel();
            }
        }

        function onBackdrop(e) {
            if (e.target === modal) {
                onCancel();
            }
        }

        if (cancelBtn) cancelBtn.onclick = onCancel;
        if (confirmBtn) confirmBtn.onclick = onConfirm;
        document.addEventListener("keydown", onKey);
        modal.addEventListener("click", onBackdrop);
    });
}

function toggleInventorySubmenu() {
    const toggle = document.querySelector("[data-inventory-toggle]");
    const submenu = document.getElementById("inventorySubmenu");
    if (!toggle || !submenu) return;

    const shouldOpen = submenu.classList.contains("hidden");
    submenu.classList.toggle("hidden", !shouldOpen);
    toggle.setAttribute("aria-expanded", String(shouldOpen));
    toggle.querySelector(".inventory-nav-chevron")?.classList.toggle("rotate-180", shouldOpen);
}

document.addEventListener("click", (event) => {
    const inventoryToggle = event.target.closest("[data-inventory-toggle]");
    if (!inventoryToggle) return;

    event.preventDefault();
    toggleInventorySubmenu();
});

function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add("show");
    window.setTimeout(() => dom.toast.classList.remove("show"), 2200);
}

function generateQrCanvas(text, size = 500) {
    return new Promise((resolve) => {
        if (window.QRCode) {
            const container = document.createElement("div");
            container.style.position = "fixed";
            container.style.left = "-9999px";
            container.style.top = "-9999px";
            container.style.opacity = "0";
            container.style.pointerEvents = "none";
            document.body.appendChild(container);

            try {
                new QRCode(container, {
                    text: text,
                    width: size,
                    height: size,
                    colorDark: "#000000",
                    colorLight: "#ffffff",
                    correctLevel: QRCode.CorrectLevel.H
                });

                setTimeout(() => {
                    let resolvedCanvas = null;
                    const c = container.querySelector("canvas");
                    if (c && c.width > 0) {
                        resolvedCanvas = document.createElement("canvas");
                        resolvedCanvas.width = size;
                        resolvedCanvas.height = size;
                        const rctx = resolvedCanvas.getContext("2d");
                        rctx.drawImage(c, 0, 0, size, size);
                    } else {
                        const img = container.querySelector("img");
                        if (img && img.src) {
                            const loadedImg = new Image();
                            loadedImg.onload = () => {
                                const imgCanvas = document.createElement("canvas");
                                imgCanvas.width = size;
                                imgCanvas.height = size;
                                const ictx = imgCanvas.getContext("2d");
                                ictx.drawImage(loadedImg, 0, 0, size, size);
                                if (container.parentNode) document.body.removeChild(container);
                                resolve(imgCanvas);
                            };
                            loadedImg.onerror = () => {
                                if (container.parentNode) document.body.removeChild(container);
                                resolve(null);
                            };
                            loadedImg.src = img.src;
                            return;
                        }
                    }
                    if (container.parentNode) document.body.removeChild(container);
                    resolve(resolvedCanvas);
                }, 70);
                return;
            } catch (err) {
                if (container.parentNode) document.body.removeChild(container);
                resolve(null);
            }
        }

        const existingCanvas = dom.qrCode ? dom.qrCode.querySelector("canvas") : null;
        if (existingCanvas && existingCanvas.width > 0) {
            const fallbackCanvas = document.createElement("canvas");
            fallbackCanvas.width = existingCanvas.width;
            fallbackCanvas.height = existingCanvas.height;
            fallbackCanvas.getContext("2d").drawImage(existingCanvas, 0, 0);
            return resolve(fallbackCanvas);
        }

        const existingImg = dom.qrCode ? dom.qrCode.querySelector("img") : null;
        if (existingImg && existingImg.src) {
            const loadedImg = new Image();
            loadedImg.onload = () => {
                const fallbackCanvas = document.createElement("canvas");
                fallbackCanvas.width = loadedImg.naturalWidth || 280;
                fallbackCanvas.height = loadedImg.naturalHeight || 280;
                fallbackCanvas.getContext("2d").drawImage(loadedImg, 0, 0);
                resolve(fallbackCanvas);
            };
            loadedImg.onerror = () => resolve(null);
            loadedImg.src = existingImg.src;
            return;
        }

        resolve(null);
    });
}

function downloadCanvasAsPng(canvas, fileName) {
    return new Promise((resolve) => {
        const fallbackDataUrl = () => {
            try {
                const dataUrl = canvas.toDataURL("image/png");
                const link = document.createElement("a");
                link.download = fileName;
                link.href = dataUrl;
                link.rel = "noopener noreferrer";
                link.style.display = "none";
                document.body.appendChild(link);
                link.click();
                setTimeout(() => {
                    try { document.body.removeChild(link); } catch (e) {}
                    resolve(true);
                }, 300);
            } catch (err) {
                console.error("DataURL download failed:", err);
                resolve(false);
            }
        };

        if (canvas.toBlob) {
            canvas.toBlob((blob) => {
                if (!blob) {
                    fallbackDataUrl();
                    return;
                }
                try {
                    const blobUrl = URL.createObjectURL(blob);
                    const link = document.createElement("a");
                    link.download = fileName;
                    link.href = blobUrl;
                    link.rel = "noopener noreferrer";
                    link.style.display = "none";
                    document.body.appendChild(link);
                    link.click();
                    setTimeout(() => {
                        try {
                            document.body.removeChild(link);
                            URL.revokeObjectURL(blobUrl);
                        } catch (e) {}
                        resolve(true);
                    }, 1500);
                } catch (err) {
                    fallbackDataUrl();
                }
            }, "image/png");
        } else {
            fallbackDataUrl();
        }
    });
}

function loadQrDownloadedFileNames() {
    try {
        const stored = JSON.parse(localStorage.getItem(qrDownloadedFileNamesStorageKey) || "[]");
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
}

function saveQrDownloadedFileNames(fileNames) {
    try {
        localStorage.setItem(qrDownloadedFileNamesStorageKey, JSON.stringify(fileNames));
    } catch (error) {
        console.error("Unable to save QR download filenames locally.", error);
    }
}

function getNextQrDownloadFileName(fileName) {
    const downloadedFileNames = loadQrDownloadedFileNames();
    if (!downloadedFileNames.includes(fileName)) return fileName;

    const extensionIndex = fileName.lastIndexOf(".");
    const baseName = extensionIndex > 0 ? fileName.slice(0, extensionIndex) : fileName;
    const extension = extensionIndex > 0 ? fileName.slice(extensionIndex) : "";
    let suffix = 1;
    let candidate = `${baseName} (${suffix})${extension}`;

    while (downloadedFileNames.includes(candidate)) {
        suffix += 1;
        candidate = `${baseName} (${suffix})${extension}`;
    }

    return candidate;
}

function rememberQrDownloadedFileName(fileName) {
    const downloadedFileNames = loadQrDownloadedFileNames();
    if (!downloadedFileNames.includes(fileName)) {
        downloadedFileNames.push(fileName);
        saveQrDownloadedFileNames(downloadedFileNames);
    }
}

function loadImageForQrLogo(src) {
    return new Promise((resolve) => {
        if (!src) {
            resolve(null);
            return;
        }

        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => resolve(null);

        try {
            const logoUrl = new URL(src, window.location.href);
            if (logoUrl.origin !== window.location.origin && logoUrl.protocol !== "data:") {
                image.crossOrigin = "anonymous";
            }
        } catch (error) {}

        image.src = src;
    });
}

async function drawCurrentSchoolLogoOnQr(ctx, qrLeft, qrTop, qrSize) {
    const logoImage = await loadImageForQrLogo(getActiveSchoolLogoForQr());
    if (!logoImage) return;

    const badgeSize = Math.round(qrSize * 0.24);
    const imageSize = Math.round(badgeSize * 0.94);
    const centerX = qrLeft + qrSize / 2;
    const centerY = qrTop + qrSize / 2;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(centerX - badgeSize / 2, centerY - badgeSize / 2, badgeSize, badgeSize);
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = Math.max(1, qrSize / 520);
    ctx.strokeRect(centerX - badgeSize / 2, centerY - badgeSize / 2, badgeSize, badgeSize);
    ctx.drawImage(logoImage, centerX - imageSize / 2, centerY - imageSize / 2, imageSize, imageSize);
}

function getQrDescriptionLayout(item, maxWidth) {
    const description = String(
        item.itemBrandModel || item.item_brand_model ||
        item.itemDescription || item.item_description ||
        item.description || item.desc || "Inventory item"
    ).trim() || "Inventory item";
    const measureCanvas = document.createElement("canvas");
    const measureCtx = measureCanvas.getContext("2d");
    const fontSize = 34;
    const lineHeight = 42;
    measureCtx.font = `700 ${fontSize}px Arial, sans-serif`;

    const lines = [];
    let currentLine = "";
    description.split(/\s+/).forEach((word) => {
        const candidate = currentLine ? `${currentLine} ${word}` : word;
        if (measureCtx.measureText(candidate).width <= maxWidth) {
            currentLine = candidate;
            return;
        }
        if (currentLine) lines.push(currentLine);
        currentLine = "";

        let remaining = word;
        while (measureCtx.measureText(remaining).width > maxWidth) {
            let splitAt = remaining.length;
            while (splitAt > 1 && measureCtx.measureText(remaining.slice(0, splitAt)).width > maxWidth) {
                splitAt -= 1;
            }
            lines.push(remaining.slice(0, splitAt));
            remaining = remaining.slice(splitAt);
        }
        currentLine = remaining;
    });
    if (currentLine) lines.push(currentLine);

    return { lines, fontSize, lineHeight, height: Math.max(76, lines.length * lineHeight + 20) };
}

function drawQrDescription(ctx, layout, canvasWidth, captionTop) {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#00335e";
    ctx.font = `700 ${layout.fontSize}px Arial, sans-serif`;
    const firstLineY = captionTop + layout.height / 2 - ((layout.lines.length - 1) * layout.lineHeight) / 2;
    layout.lines.forEach((line, index) => {
        ctx.fillText(line, canvasWidth / 2, firstLineY + index * layout.lineHeight);
    });
}
async function downloadQr() {
    let item = items.find((entry) => entry.assetId === selectedId);

    if (!item && items.length > 0) {
        selectedId = items[0].assetId;
        item = items[0];
        renderQr();
    }

    if (!item) {
        showToast("Select an inventory record first to download its QR code.");
        return;
    }

    const btn = dom.downloadQrBtn;
    const origHtml = btn ? btn.innerHTML : "";

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<i data-lucide="loader" class="w-4 h-4 inline-block mr-1 animate-spin"></i>Downloading...`;
        if (window.lucide && lucide.createIcons) lucide.createIcons();
    }

    try {
        const payload = getQrPayload(item);
        const qrCanvas = await generateQrCanvas(payload, 520);

        if (!qrCanvas) {
            showToast("Unable to generate QR code canvas. Please try again.");
            return;
        }

        // Add standard white quiet zone (margin) around the QR code
        const qrSize = qrCanvas.width || 520;
        const padding = Math.max(36, Math.round(qrSize * 0.08));
        const outWidth = qrSize + padding * 2;
        const descriptionLayout = getQrDescriptionLayout(item, outWidth - 32);
        const outHeight = qrSize + padding * 2 + descriptionLayout.height;

        const out = document.createElement("canvas");
        out.width = outWidth;
        out.height = outHeight;
        const ctx = out.getContext("2d");

        // Solid white quiet zone background
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, outWidth, outHeight);

        // Draw centered QR Code
        ctx.drawImage(qrCanvas, padding, padding, qrSize, qrSize);
        await drawCurrentSchoolLogoOnQr(ctx, padding, padding, qrSize);
        drawQrDescription(ctx, descriptionLayout, outWidth, padding + qrSize + padding);

        // Use only the inventory number to keep downloaded filenames short.
        const inventoryNumber = String(item.propertyNo || "").trim()
            || String(item.semiExpandableNo || "").trim()
            || "asset";
        const cleanInventoryNumber = inventoryNumber
            .replace(/[<>:"/\\|?*]+/g, "-")
            .replace(/[. ]+$/, "");
        let fileName = `${cleanInventoryNumber || "asset"}.png`;
        fileName = getNextQrDownloadFileName(fileName);

        const success = await downloadCanvasAsPng(out, fileName);
        if (success) {
            rememberQrDownloadedFileName(fileName);
            recordQrDownload(item);
            showToast(`QR Code PNG downloaded: ${fileName}`);
        } else {
            showToast("Unable to prepare QR image for download.");
        }
    } catch (err) {
        console.error("QR download error:", err);
        showToast("Unable to prepare QR image for download.");
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = origHtml;
            if (window.lucide && lucide.createIcons) lucide.createIcons();
        }
    }
}

function selectPreviousQrItem() {
    if (!items.length) {
        showToast("No assets available.");
        return;
    }
    const currentIndex = items.findIndex((item) => item.assetId === selectedId);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : (currentIndex === 0 ? items.length - 1 : 0);
    selectedId = items[prevIndex].assetId;
    renderQr();
    showToast("QR preview moved to previous item.");
}

function selectNextQrItem() {
    if (!items.length) {
        showToast("No assets available.");
        return;
    }
    const currentIndex = items.findIndex((item) => item.assetId === selectedId);
    const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % items.length : 0;
    selectedId = items[nextIndex].assetId;
    renderQr();
    showToast("QR preview advanced to next item.");
}

function getSlipRecords() {
    const filteredItems = getFilteredItems();
    return filteredItems.length ? filteredItems : items;
}

function getSharedField(records, key) {
    const values = [...new Set(records.map((item) => String(item[key] || "").trim()).filter(Boolean))];
    if (!values.length) return "";
    return values.length === 1 ? values[0] : "Multiple";
}

function getSlipDescription(item) {
    const matchedAsset = (typeof items !== "undefined" && Array.isArray(items))
        ? items.find((a) =>
            (a.propertyNo && a.propertyNo === (item.inventoryItemNo || item.propertyNo || item.assetId)) ||
            (a.semiExpandableNo && a.semiExpandableNo === item.inventoryItemNo) ||
            (a.assetId && a.assetId === (item.inventoryItemNo || item.assetId))
        )
        : null;
    const dateAcquired = item.acquisitionDate || (matchedAsset && matchedAsset.acquisitionDate) || item.receivedFromDate || "";
    const mainDesc = [
        item.description || item.itemBrandModel || item.itemClassification || "Inventory item",
        item.serialNo ? `Serial No. ${item.serialNo}` : "",
        item.itemClassification && item.itemBrandModel ? item.itemClassification : ""
    ].filter(Boolean).join(" / ");

    return dateAcquired ? `${mainDesc}<br><small><em>Date Acquired: ${escapeHtml(dateAcquired)}</em></small>` : mainDesc;
}

function createSlipRows(records) {
    const visibleRows = Math.max(records.length, 8);
    return Array.from({ length: visibleRows }, (_, index) => {
        const item = records[index];
        if (!item) {
            return `
                <tr>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td></td>
                </tr>
            `;
        }

        const quantity = item.quantity || item.onHand || item.balance || "1";
        const unitCostValue = item.unitCost ?? item.unitValue ?? "";
        const totalCostValue = item.totalCost ?? item.total ?? "";
        const unitCost = unitCostValue !== "" ? formatPeso(parseMoney(unitCostValue)) : "";
        const totalCost = totalCostValue !== "" ? formatPeso(parseMoney(totalCostValue)) : unitCost;
        const inventoryNumber = item.inventoryItemNo || item.semiExpandableNo || item.propertyNo || item.assetId || "";
        const estimatedUsefulLife = item.estimatedUsefulLife || item.remarks || "";

        return `
            <tr>
                <td>${escapeHtml(quantity)}</td>
                <td>${escapeHtml(item.unit || item.unitMeasurement || "unit")}</td>
                <td>${escapeHtml(unitCost)}</td>
                <td>${escapeHtml(totalCost)}</td>
                <td class="ics-description">${escapeHtml(getSlipDescription(item))}</td>
                <td>${escapeHtml(inventoryNumber)}</td>
                <td>${escapeHtml(estimatedUsefulLife)}</td>
            </tr>
        `;
    }).join("");
}

async function getLogoDataUrl() {
    const logoUrl = new URL("images/deped_logo.png", window.location.href).href;

    try {
        const response = await fetch(logoUrl);
        if (!response.ok) throw new Error("Logo load failed");
        const blob = await response.blob();

        return await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(reader.error || new Error("Logo read failed"));
            reader.readAsDataURL(blob);
        });
    } catch (error) {
        console.warn("Unable to embed CASO logo, falling back to image path.", error);
        return logoUrl;
    }
}

function buildInventoryCustodianSlip(records, logoSrc, options = {}) {
    const entityName = options.entityName || "School Property Information System";
    const fundCluster = options.fundCluster || getSharedField(records, "fundCluster");
    const icsNo = options.icsNo || getSharedField(records, "propertyNo") || getSharedField(records, "assetId");
    const receivedFrom = options.receivedFrom || getSharedField(records, "receivedFrom");
    const receivedBy = options.receivedBy || getSharedField(records, "accountable") || getSharedField(records, "receivedBy");
    const receivedFromPosition = options.receivedFromPosition || getSharedField(records, "receivedFromPosition");
    const receivedByPosition = options.receivedByPosition || getSharedField(records, "receivedByPosition");
    const receivedFromDate = formatSlipDate(options.receivedFromDate || getSharedField(records, "receivedFromDate"));
    const receivedByDate = formatSlipDate(options.receivedByDate || getSharedField(records, "receivedByDate") || getSharedField(records, "dateIssue")) || formatSlipDate(new Date().toISOString());
    const itemQrDataUrl = options.itemQrDataUrl || "";

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Inventory Custodian Slip</title>
    <style>
        @page {
            size: 210mm 297mm;
            margin: 10mm 12mm;
        }

        * {
            box-sizing: border-box;
        }

        html {
            width: 210mm;
            min-height: 297mm;
            margin: 0;
            background: #ffffff;
        }

        body {
            width: 210mm;
            min-height: 297mm;
            margin: 0 auto;
            color: #000000;
            background: #ffffff;
            font-family: Arial, Helvetica, sans-serif;
            font-size: 11px;
            line-height: 1.25;
        }

        .ics-sheet {
            width: 186mm;
            min-height: 277mm;
            margin: 0 auto;
            padding: 0 0 34mm;
            position: relative;
        }

        .ics-header {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            gap: 6px;
            margin-bottom: 8px;
        }

        .ics-logo {
            width: 50px;
            height: 50px;
            object-fit: contain;
            display: block;
            margin: 0 auto;
        }

        h1 {
            margin: 0;
            text-align: center;
            font-size: 16px;
            font-weight: 700;
            letter-spacing: 0.5px;
        }

        .ics-meta {
            width: 100%;
            margin-bottom: 8px;
            border-collapse: collapse;
            table-layout: fixed;
        }

        .ics-meta td {
            height: 24px;
            padding: 3px 4px;
            border: none;
            vertical-align: bottom;
        }

        .ics-meta .label {
            width: 78px;
            font-weight: 700;
            white-space: nowrap;
        }

        .ics-meta .ics-number {
            font-weight: 700;
            text-align: right;
            overflow-wrap: anywhere;
        }

        .ics-table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
        }

        .ics-table th,
        .ics-table td {
            border: 1px solid #000000;
            padding: 4px 5px;
            text-align: center;
            vertical-align: middle;
        }

        .ics-table th {
            height: 26px;
            font-weight: 700;
        }

        .ics-table td {
            height: 28px;
        }

        .ics-table .amount-heading {
            border-bottom: 1px solid #000000;
        }

        .ics-table .ics-description {
            text-align: left;
        }

        .ics-signatures {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed;
        }

        .ics-signatures td {
            border: 1px solid #000000;
            padding: 5px 8px;
            vertical-align: top;
        }

        .ics-signatures .sign-title {
            height: 28px;
            font-weight: 700;
        }

        .signature-line {
            height: 42px;
            padding-top: 22px;
            text-align: center;
            text-transform: uppercase;
            font-weight: 700;
        }

        .caption {
            display: block;
            margin-top: 2px;
            text-align: center;
            font-size: 10px;
            font-weight: 400;
            text-transform: none;
        }

        .position-line,
        .date-line {
            height: 28px;
            text-align: center;
        }

        .ics-item-qr-box {
            position: absolute;
            left: 50%;
            bottom: 0;
            width: 29mm;
            height: 33mm;
            transform: translateX(-50%);
            border: 1px solid #000000;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 1mm;
            background: #ffffff;
        }

        .ics-item-qr-box img {
            width: 25mm;
            height: 25mm;
            object-fit: contain;
        }

        .ics-item-qr-box span {
            font-size: 7px;
            font-weight: 700;
            line-height: 1;
        }

        .no-print {
            position: fixed;
            top: 14px;
            right: 14px;
            z-index: 9999;
            display: flex;
            gap: 8px;
        }

        .no-print button {
            padding: 8px 16px;
            border: 1px solid #1a2640;
            border-radius: 6px;
            color: #ffffff;
            background: #0f172a;
            font: inherit;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
            transition: background 0.15s ease;
        }

        .no-print button:hover {
            background: #1e293b;
        }

        @media print {
            .no-print {
                display: none;
            }

            .ics-sheet {
                width: 186mm;
                min-height: 277mm;
            }
        }
    </style>
</head>
<body>
    <div class="no-print"><button type="button" onclick="window.print()">Print / Save PDF</button></div>
    <main class="ics-sheet">
        <header class="ics-header">
            <img class="ics-logo" src="${logoSrc}" alt="CASO logo">
            <h1><strong>INVENTORY CUSTODIAN SLIP</strong></h1>
        </header>

        <table class="ics-meta" aria-label="Inventory custodian slip details">
            <tr>
                <td class="label">Entity Name:</td>
                <td>${escapeHtml(entityName)}</td>
                <td class="ics-number" colspan="2" rowspan="2">ICS No.: ${escapeHtml(icsNo)}</td>
            </tr>
            <tr>
                <td class="label">Fund Cluster:</td>
                <td>${escapeHtml(fundCluster)}</td>
            </tr>
        </table>

        <table class="ics-table" aria-label="Inventory items">
            <colgroup>
                <col style="width: 8%;">
                <col style="width: 8%;">
                <col style="width: 11%;">
                <col style="width: 11%;">
                <col style="width: 35%;">
                <col style="width: 15%;">
                <col style="width: 15%;">
            </colgroup>
            <thead>
                <tr>
                    <th rowspan="2">Quantity</th>
                    <th rowspan="2">Unit</th>
                    <th class="amount-heading" colspan="2">Amount</th>
                    <th rowspan="2">Description</th>
                    <th rowspan="2">Inventory Item No.</th>
                    <th rowspan="2">Estimated Useful Life</th>
                </tr>
                <tr>
                    <th>Unit Cost</th>
                    <th>Total Cost</th>
                </tr>
            </thead>
            <tbody>
                ${createSlipRows(records)}
            </tbody>
        </table>

        <table class="ics-signatures" aria-label="Received signatures">
            <tr>
                <td class="sign-title">Received from:</td>
                <td class="sign-title">Received by:</td>
            </tr>
            <tr>
                <td>
                    <div class="signature-line">${escapeHtml(receivedFrom)}<span class="caption">Signature Over Printed Name</span></div>
                </td>
                <td>
                    <div class="signature-line">${escapeHtml(receivedBy)}<span class="caption">Signature Over Printed Name</span></div>
                </td>
            </tr>
            <tr>
                <td class="position-line">${escapeHtml(receivedFromPosition)}<span class="caption">Position/Office</span></td>
                <td class="position-line">${escapeHtml(receivedByPosition)}<span class="caption">Position/Office</span></td>
            </tr>
            <tr>
                <td class="date-line">${escapeHtml(receivedFromDate)}<span class="caption">Date</span></td>
                <td class="date-line">${escapeHtml(receivedByDate)}<span class="caption">Date</span></td>
            </tr>
        </table>
        ${itemQrDataUrl ? `<div class="ics-item-qr-box"><img src="${itemQrDataUrl}" alt="QR code for inventory item"><span>ITEM QR CODE</span></div>` : ""}
    </main>
</body>
</html>`;
}

async function generateInventoryCustodianSlip() {
    const records = getSlipRecords();

    if (!records.length) {
        showToast("Add inventory records before generating an ICS PDF.");
        return;
    }

    const slipWindow = window.open("", "_blank");
    if (!slipWindow) {
        showToast("Please allow popups to generate the ICS PDF.");
        return;
    }

    slipWindow.document.open();
    const qrAsset = records.find((item) => item.assetId || item.asset_id);
    const itemQrDataUrl = qrAsset ? createQrDataUrl(getQrPayload({ assetId: qrAsset.assetId || qrAsset.asset_id })) : "";
    slipWindow.document.write(buildInventoryCustodianSlip(records, await getLogoDataUrl(), { itemQrDataUrl }));
    slipWindow.document.close();
}

async function handleSave(event) {
    event.preventDefault();
    const data = getFormData();
    const currentPrimaryImage = (propertyImagesByAsset.get(data.assetId) || []).find((image) => image.isPrimary);
    const currentPrimaryKey = currentPrimaryImage ? getPropertyImageKey(currentPrimaryImage) : "";
    const imageChanges = {
        pendingImages: pendingPropertyImages.map((image) => ({ ...image })),
        removedIds: new Set(removedPropertyImageIds),
        primaryKey: primaryPropertyImageKey,
        primaryChanged: primaryPropertyImageKey !== currentPrimaryKey
    };
    const existingIndex = items.findIndex((item) => item.assetId === dom.editingId.value);
    const prevItem = existingIndex >= 0 ? { ...items[existingIndex] } : null;
    const prevAccountable = String((prevItem && prevItem.accountable) || "").trim();
    const wasUnassigned = !prevAccountable || prevAccountable === "-" || prevAccountable.toLowerCase() === "unassigned" || prevAccountable.toLowerCase() === "none";
    const nowAccountable = String(data.accountable || "").trim();
    const nowAssigned = Boolean(nowAccountable && nowAccountable !== "-" && nowAccountable.toLowerCase() !== "unassigned" && nowAccountable.toLowerCase() !== "none");
    const duplicate = items.some((item, index) => item.propertyNo === data.propertyNo && index !== existingIndex);

    if (data.semiExpandableNo && findDuplicateSemiExpandableNo(data.semiExpandableNo, dom.editingId.value)) {
        updateSemiExpandableNoDuplicateState();
        dom.semiExpandableNo.focus();
        showToast("Semi-Expandable No. already exists.");
        return;
    }

    if (data.propertyNo && duplicate) {
        showToast("Property number already exists.");
        return;
    }

    const action = existingIndex >= 0 ? "update" : "create";

    if (existingIndex >= 0) {
        items[existingIndex] = data;
    } else {
        items.unshift(data);
    }

    selectedId = data.assetId;
    saveLocal();
    renderApp();
    const saveButton = document.getElementById("saveAssetBtn");
    if (saveButton) saveButton.disabled = true;

    let syncFailed = false;
    let syncErrorMsg = "";
    try {
        await syncToSheet(action, data);
    } catch (error) {
        console.error("Supabase sync failed:", error);
        syncFailed = true;
        syncErrorMsg = error.message || "Supabase write blocked";
        setDatabaseStatus("Local fallback is active.", "Run fix-rls-permissions.sql in Supabase SQL editor to allow remote saving.");
    }

    try {
        dom.editingId.value = data.assetId;
        dom.assetId.value = data.assetId;
        if (!syncFailed && (imageChanges.pendingImages.length || imageChanges.removedIds.size || imageChanges.primaryChanged)) {
            await savePropertyImageChanges(data.assetId, imageChanges);
        }
        if (!syncFailed) {
            await loadItems();
        }

        // If the user was filtering for "unassigned" and this item has now been assigned:
        // Clear the search input so the updated item remains visible in the refreshed Property List
        const currentSearch = dom.searchInput ? dom.searchInput.value.trim().toLowerCase() : "";
        if (currentSearch === "unassigned" && nowAssigned) {
            dom.searchInput.value = "";
        }

        // Navigate pagination so the updated asset is displayed in the table
        const currentFiltered = getFilteredItems();
        const updatedIdx = currentFiltered.findIndex((it) => it.assetId === data.assetId);
        if (updatedIdx >= 0) {
            inventoryPage = Math.floor(updatedIdx / inventoryRowsPerPage) + 1;
        }

        window.recentlyUpdatedAssetId = data.assetId;
        renderApp();
        updateSystemAlerts();

        if (typeof window.updatePersonnelStatCards === "function") {
            try { window.updatePersonnelStatCards(); } catch (e) {}
        }
        if (typeof window.renderPersonnelListTable === "function") {
            try { window.renderPersonnelListTable(); } catch (e) {}
        }
        if (window.activePersonnel && typeof window.renderPersonnelProperties === "function") {
            try { window.renderPersonnelProperties(window.activePersonnel); } catch (e) {}
        }
    } catch (error) {
        console.error(error);
        if (isPropertyImageTableUnavailable(error)) {
            const setupMessage = "Supabase cannot find public.asset_images. Run the updated SchoolPropertyInventorySystem/supabase-setup.sql in the Supabase SQL Editor, then reload the page and save the photo changes again.";
            showToast("Asset saved. Run the updated Supabase setup SQL before saving photos.");
            setDatabaseStatus("Property photo setup is incomplete.", setupMessage);
        } else {
            showToast("Asset saved locally. Remote sync pending.");
            setDatabaseStatus("Local fallback is active.", error.message || "One or more remote updates failed.");
        }
    }

    resetForm();
    if (saveButton) saveButton.disabled = false;

    const successTitle = (wasUnassigned && nowAssigned) ? "Custodian Assigned" : (action === "update" ? "Asset Record Updated" : "Asset Saved");
    let successMsg = "";
    if (syncFailed) {
        successMsg = (wasUnassigned && nowAssigned)
            ? `Accountable custodian updated to "${nowAccountable}"! (Saved locally. To enable Supabase cloud sync, run fix-rls-permissions.sql in your Supabase SQL Editor).`
            : `Asset record updated locally! (To enable Supabase cloud sync, run fix-rls-permissions.sql in your Supabase SQL Editor).`;
    } else {
        successMsg = (wasUnassigned && nowAssigned)
            ? `Accountable custodian successfully updated to "${nowAccountable}"! The Property List: Inventory Records card has been refreshed.`
            : (action === "update" ? "Asset record updated successfully! Inventory Records card refreshed." : "Asset saved successfully!");
    }
    showSuccessModal(successMsg, successTitle, {
        refreshInventory: false,
        onConfirm: () => {
            dom.form.setAttribute("tabindex", "-1");
            dom.form.scrollIntoView({ behavior: "smooth", block: "start" });
            dom.form.focus({ preventScroll: true });
        }
    });
}

async function handleTableClick(event) {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const item = items.find((entry) => entry.assetId === button.dataset.id);
    if (!item) return;

    if (button.dataset.action === "open") {
        openAssetWindow(item.assetId);
        return;
    }

    if (button.dataset.action === "qr") {
        selectedId = item.assetId;
        renderQr();
        showModule("qr");
        showToast("QR preview updated.");
        return;
    }

    if (button.dataset.action === "edit") {
        if (pendingPropertyImages.length || removedPropertyImageIds.size) {
            const discard = await showConfirmDialog({
                title: "Discard Photo Changes?",
                message: "This form has unsaved property photo changes. Discard them and edit another record?",
                confirmText: "Discard",
                cancelText: "Keep Editing"
            });
            if (!discard) return;
        }
        selectedId = item.assetId;
        fillForm(item);
        renderQr();
        showModule("inventory");
        return;
    }

    if (button.dataset.action === "ics") {
        const itemNo = getAssetInventoryItemNo(item);
        const existingSlip = inventoryCustodianSlips.find((slip) =>
            String(slip.assetId || "") === String(item.assetId) ||
            (itemNo && String(slip.inventoryItemNo || "") === String(itemNo))
        );
        if (existingSlip) {
            editInventoryCustodianSlip(existingSlip.id);
            return;
        }

        resetInventoryCustodianSlipForm();
        showModule("document");
        selectIcsDescriptionItem(getIcsAssetDescription(item), item.assetId);
        const quantityInput = document.querySelector("#icsQuantity");
        if (quantityInput) quantityInput.value = String(item.onHand ?? item.quantity ?? 1);
        updateInventoryCustodianSlipTotal();
        document.querySelector("#icsNo")?.focus();
        return;
    }

    if (button.dataset.action === "delete") {
        const confirmed = await showConfirmDialog({
            title: "Delete Asset",
            message: `Are you sure you want to delete asset "${item.propertyNo || item.assetId}"? This action cannot be undone.`,
            confirmText: "Delete",
            cancelText: "Cancel"
        });
        if (!confirmed) return;

        try {
            await removePropertyImagesForAsset(item.assetId);
        } catch (error) {
            console.error(error);
            showToast("Could not remove the asset's photos. The property record was not deleted.");
            return;
        }

        items = items.filter((entry) => entry.assetId !== item.assetId);
        selectedId = (items[0] && items[0].assetId) || null;
        saveLocal();
        renderApp();

        try {
            await syncToSheet("delete", item);
            await loadItems();
            renderApp();
            showToast("Asset deleted.");
        } catch (error) {
            console.error(error);
            showToast("Deleted locally. Supabase sync failed.");
        }
    }
}

function getPopupPosition(width, height) {
    const screenX = typeof window.screenX === "number" ? window.screenX : window.screenLeft;
    const screenY = typeof window.screenY === "number" ? window.screenY : window.screenTop;
    const outerWidth = typeof window.outerWidth === "number" ? window.outerWidth : document.documentElement.clientWidth;
    const outerHeight = typeof window.outerHeight === "number" ? window.outerHeight : document.documentElement.clientHeight;

    const left = Math.round(screenX + Math.max(0, (outerWidth - width) / 2));
    const top = Math.round(screenY + Math.max(0, (outerHeight - height) / 2));

    return { left, top };
}

function openClassificationModal() {
    if (!canOpenClassificationModal) return;

    const { left, top } = getPopupPosition(440, 250);
    const popup = window.open(
        "popup-editor.html",
        "classificationPopup",
        `width=440,height=250,left=${left},top=${top}`
    );
    if (!popup) {
        showToast("Please allow popups for this site.");
        return;
    }
}

function openStatusModal() {
    if (!canOpenStatusModal) return;

    const { left, top } = getPopupPosition(440, 250);
    const popup = window.open(
        "popup-editor.html",
        "statusPopup",
        `width=440,height=250,left=${left},top=${top}`
    );
    if (!popup) {
        showToast("Please allow popups for this site.");
        return;
    }
}

async function saveStatusOption(name) {
    const trimmedName = String(name || "").trim();

    if (!trimmedName) {
        showToast("Please enter a status name.");
        return;
    }

    const normalizedName = trimmedName.replace(/\s+/g, " ").trim();
    const existing = statusOptions.some((value) => value.toLowerCase() === normalizedName.toLowerCase());

    if (existing) {
        showToast("This status already exists.");
        return;
    }

    try {
        const response = await syncStatusToSheet(normalizedName);
        await loadStatusOptions();
        dom.status.value = normalizedName;

        if (response && response.ok) {
            setDatabaseStatus("Synced to Supabase.", `Status "${normalizedName}" was saved to the backend.`);
            showToast("Status added.");
        } else {
            setDatabaseStatus("Supabase save failed.", "Unable to save the new status to the backend.");
            showToast("Failed to save status to Supabase.");
        }
    } catch (error) {
        console.error(error);
        setDatabaseStatus("Supabase save failed.", "Unable to save the new status to the backend.");
        showToast("Failed to save status to Supabase.");
    }
}

async function saveClassification(name) {
    const trimmedName = String(name || "").trim();

    if (!trimmedName) {
        showToast("Please enter a classification name.");
        return;
    }

    const normalizedName = trimmedName.replace(/\s+/g, " ").trim();
    const existing = classificationOptions.some((value) => value.toLowerCase() === normalizedName.toLowerCase());

    if (existing) {
        showToast("This classification already exists.");
        return;
    }

    classificationOptions = sortClassificationValues([normalizedName, ...classificationOptions.filter((value) => value.toLowerCase() !== normalizedName.toLowerCase())]);
    savePersistedClassifications(classificationOptions);
    populateClassificationOptions(classificationOptions);
    dom.itemClassification.value = normalizedName;

    try {
        const response = await syncClassificationToSheet(normalizedName);
        await loadClassificationOptions();
        dom.itemClassification.value = normalizedName;

        if (response && response.ok) {
            setDatabaseStatus("Synced to Supabase.", `Classification "${normalizedName}" was saved to the backend.`);
            showToast("Classification added.");
        } else {
            setDatabaseStatus("Local classification saved.", "The new classification was stored locally, but the backend did not confirm the save.");
            showToast("Classification saved locally.");
        }
    } catch (error) {
        console.error(error);
        setDatabaseStatus("Local classification saved.", "The new classification was stored locally; backend sync may be unavailable.");
        showToast("Classification saved locally.");
    }
}

async function syncClassificationToSheet(name) {
    if (!supabaseUrl || supabaseAnonKey === "YOUR_SUPABASE_ANON_KEY") {
        throw new Error("Supabase config is incomplete.");
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/classifications`, {
        method: "POST",
        headers: {
            ...supabaseHeaders,
            "Content-Type": "application/json",
            Prefer: "return=representation"
        },
        body: JSON.stringify({ classification_name: name })
    });

    if (!response.ok) {
        throw new Error("Unable to save classification to Supabase.");
    }

    return response;
}

async function syncStatusToSheet(name) {
    if (!supabaseUrl || supabaseAnonKey === "YOUR_SUPABASE_ANON_KEY") {
        throw new Error("Supabase config is incomplete.");
    }

    const payloadCandidates = [
        { status_name: name },
        { status: name },
        { name: name },
        { label: name }
    ];

    let lastError;

    for (const payload of payloadCandidates) {
        try {
            const response = await fetch(`${supabaseUrl}/rest/v1/statuses`, {
                method: "POST",
                headers: {
                    ...supabaseHeaders,
                    "Content-Type": "application/json",
                    Prefer: "return=representation"
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                return response;
            }

            lastError = new Error(`Supabase status insert failed with status ${response.status}`);
            const text = await response.text();
            console.warn("Status insert failed payload", payload, response.status, text);
        } catch (error) {
            lastError = error;
            console.warn("Status insert attempt failed", payload, error);
        }
    }

    throw lastError || new Error("Unable to save status to Supabase.");
}

function isSpisAdmin() {
    return window.SUPABASE_APP_ROLE === "admin";
}

function canOpenSpisModule(moduleName) {
    const role = window.SUPABASE_APP_ROLE;
    const target = (moduleName === "ics" || moduleName === "document-ics")
        ? "document"
        : (moduleName === "report" ? "reports" : moduleName);
    return role === "admin" || (role === "user" && (target === "dashboard" || target === "personnel"));
}

function applySpisRolePermissions() {
    const role = window.SUPABASE_APP_ROLE;
    const isAdmin = role === "admin";
    const userModules = new Set(["dashboard", "personnel"]);
    document.body.classList.toggle("spis-role-user", role === "user");
    document.body.classList.toggle("spis-role-admin", isAdmin);

    document.querySelectorAll(".nav-item[data-view], .top-nav-btn[data-view]").forEach((item) => {
        const allowed = isAdmin || userModules.has(item.dataset.view);
        item.hidden = !allowed;
        item.classList.toggle("hidden", !allowed);
        item.setAttribute("aria-hidden", String(!allowed));
    });
    document.querySelectorAll("[data-document-toggle], #documentSubmenu").forEach((item) => {
        item.hidden = !isAdmin;
        item.classList.toggle("hidden", !isAdmin);
    });
    document.querySelectorAll("a[onclick*=\"showModule('settings')\"], a[onclick*=\"showModule('about')\"]").forEach((item) => {
        item.hidden = !isAdmin;
        item.classList.toggle("hidden", !isAdmin);
    });
    document.querySelectorAll("[data-spis-admin-only]").forEach((item) => {
        item.hidden = !isAdmin;
        item.classList.toggle("hidden", !isAdmin);
    });

    const addPersonnelButton = document.getElementById("personnelHeaderAddBtn");
    const addIcsButton = document.getElementById("personnelCardAddIcsBtn");
    const roleManagement = document.getElementById("spisUserAccessCard");
    if (addPersonnelButton) { addPersonnelButton.hidden = !isAdmin; addPersonnelButton.classList.toggle("hidden", !isAdmin); }
    if (addIcsButton) { addIcsButton.hidden = !isAdmin; addIcsButton.classList.toggle("hidden", !isAdmin); }
    if (roleManagement) roleManagement.style.display = isAdmin ? "block" : "none";
    if (!isAdmin) {
        document.getElementById("personnelAddModal")?.classList.add("hidden");
        document.getElementById("personnelAddIcsModal")?.classList.add("hidden");
    }

    const active = document.querySelector(".module-view.active")?.dataset.module;
    if (role && active && !canOpenSpisModule(active)) showModule("dashboard");
    if (typeof updateSystemAlerts === "function") updateSystemAlerts();
}

window.applySpisRolePermissions = applySpisRolePermissions;

async function loadSpisUserRoles() {
    const body = document.getElementById("spisUserRolesBody");
    const status = document.getElementById("spisUserRolesStatus");
    const card = document.getElementById("spisUserAccessCard");
    if (!isSpisAdmin() || !body || !card) return;
    card.style.display = "block";
    if (status) status.textContent = "Loading accounts...";

    const baseUrl = (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url) || supabaseUrl;
    const apiKey = (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.anonKey) || supabaseAnonKey;
    try {
        const response = await fetch(`${baseUrl}/rest/v1/spis_user_roles?select=user_id,email,display_name,role&order=email.asc`, {
            headers: { apikey: apiKey, Authorization: `Bearer ${window.SUPABASE_AUTH_SESSION?.access_token || apiKey}` }
        });
        if (!response.ok) throw new Error("Could not load role accounts (" + response.status + ").");
        const rows = await response.json();
        body.replaceChildren();

        rows.forEach((account) => {
            const tr = document.createElement("tr");
            tr.className = "border-b border-slate-100";
            const identity = document.createElement("td");
            identity.className = "py-3 pr-4";
            const name = document.createElement("div");
            name.className = "font-semibold text-slate-800";
            name.textContent = account.display_name || account.email || "Google account";
            const email = document.createElement("div");
            email.className = "text-xs text-slate-500";
            email.textContent = account.email || account.user_id;
            identity.append(name, email);

            const roleCell = document.createElement("td");
            roleCell.className = "py-3 pr-4";
            const select = document.createElement("select");
            select.className = "spis-user-role-select";
            select.dataset.userRoleSelect = account.user_id;
            const choices = account.role === "admin" ? [["admin", "Admin (only account)"]] : [["", "No access"], ["user", "User"], ["admin", "Admin"]];
            choices.forEach(([value, label]) => {
                const option = document.createElement("option");
                option.value = value;
                option.textContent = label;
                select.appendChild(option);
            });
            select.value = account.role || "";
            select.disabled = account.role === "admin";
            roleCell.appendChild(select);

            const actionCell = document.createElement("td");
            actionCell.className = "py-3 text-right";
            if (account.role === "admin") {
                const note = document.createElement("span");
                note.className = "text-xs text-slate-500";
                note.textContent = "Assign Admin to another account to transfer this role";
                actionCell.appendChild(note);
            } else {
                const save = document.createElement("button");
                save.type = "button";
                save.className = "spis-user-role-save";
                save.dataset.saveUserRole = account.user_id;
                save.textContent = "Save";
                actionCell.appendChild(save);
            }
            tr.append(identity, roleCell, actionCell);
            body.appendChild(tr);
        });

        if (!rows.length) {
            const tr = document.createElement("tr");
            const td = document.createElement("td");
            td.colSpan = 3;
            td.className = "py-4 text-center text-xs text-slate-500";
            td.textContent = "No Google accounts have signed in yet.";
            tr.appendChild(td);
            body.appendChild(tr);
        }
        if (status) status.textContent = `${rows.length} Google account${rows.length === 1 ? "" : "s"}. Save an account as Admin to transfer the single Admin role.`;
    } catch (error) {
        if (status) status.textContent = error.message || "Unable to load account roles.";
        body.replaceChildren();
    }
}

async function saveSpisUserRole(userId, role, button) {
    if (!isSpisAdmin()) return;
    const status = document.getElementById("spisUserRolesStatus");
    const baseUrl = (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url) || supabaseUrl;
    const apiKey = (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.anonKey) || supabaseAnonKey;
    button.disabled = true;
    if (status) status.textContent = "Saving role...";
    try {
        const response = await fetch(`${baseUrl}/rest/v1/rpc/set_spis_user_role`, {
            method: "POST",
            headers: {
                apikey: apiKey,
                Authorization: `Bearer ${window.SUPABASE_AUTH_SESSION?.access_token || apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ target_user_id: userId, new_role: role || null })
        });
        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new Error(error.message || "Role update failed.");
        }
        await response.text();
        if (typeof window.refreshSpisAccessRole === "function") await window.refreshSpisAccessRole();
        if (isSpisAdmin()) await loadSpisUserRoles();
        else showModule("dashboard");
        if (typeof showToast === "function") showToast("Account role updated.");
    } catch (error) {
        if (status) status.textContent = error.message || "Role update failed.";
        button.disabled = false;
    }
}

function showModule(moduleName, targetId = "") {
    if (!moduleName) return;

    if (!canOpenSpisModule(moduleName)) {
        if (typeof showToast === "function") showToast("Your role can open Dashboard and Personnel only.");
        return;
    }

    if (typeof window.closeEditPersonnelModal === "function") {
        window.closeEditPersonnelModal();
    } else {
        const pModal = document.getElementById("personnelEditModal");
        if (pModal) pModal.classList.add("hidden");
    }

    const targetModuleView = (moduleName === "ics" || moduleName === "document-ics")
        ? "document"
        : (moduleName === "report" ? "reports" : moduleName);

    document.querySelector(".app-sidebar")?.classList.remove("mobile-open");
    document.getElementById("sidebarBackdrop")?.classList.add("hidden");

    document.querySelectorAll(".module-view").forEach((module) => {
        const isActive = module.dataset.module === targetModuleView;
        module.classList.toggle("active", isActive);
        module.style.display = isActive ? "block" : "none";
    });

    // Synchronize Sidebar Nav Items
    document.querySelectorAll(".nav-item").forEach((item) => {
        const isActive = item.dataset.view === moduleName ||
            item.dataset.view === targetModuleView ||
            (targetModuleView === "document" && item.dataset.view === "ics");
        item.classList.toggle("active", isActive);

        const indicator = item.querySelector(".nav-indicator");
        const icon = item.querySelector("[data-lucide], svg");

        if (isActive) {
            item.classList.add("bg-white", "text-[#00335e]", "font-bold", "shadow-md");
            item.classList.remove("text-slate-100", "hover:bg-white/10");
            if (indicator) indicator.classList.remove("hidden");
            if (icon) {
                icon.classList.remove("text-slate-200");
                icon.classList.add("text-[#00335e]");
            }
        } else {
            item.classList.remove("bg-white", "text-[#00335e]", "font-bold", "shadow-md");
            item.classList.add("text-slate-100", "hover:bg-white/10");
            if (indicator) indicator.classList.add("hidden");
            if (icon) {
                icon.classList.remove("text-[#00335e]");
                icon.classList.add("text-slate-200");
            }
        }
    });

    const documentSubmenu = document.getElementById("documentSubmenu");
    const documentToggle = document.querySelector("[data-document-toggle]");
    const isDocumentModule = targetModuleView === "document" || targetModuleView === "rspi" || moduleName === "rspi";
    if (documentSubmenu) documentSubmenu.classList.toggle("hidden", !isDocumentModule);
    if (documentToggle) {
        documentToggle.setAttribute("aria-expanded", String(isDocumentModule));
        documentToggle.querySelector(".document-nav-chevron")?.classList.toggle("rotate-180", isDocumentModule);
    }

    // Synchronize Top Horizontal Navigation Bar Buttons
    const hasTopNavRspiBtn = Boolean(document.querySelector('.top-nav-btn[data-view="rspi"]'));
    document.querySelectorAll(".top-nav-btn").forEach((btn) => {
        const isRspi = targetModuleView === "rspi" || moduleName === "rspi";
        let isActive = false;
        if (btn.dataset.view === "rspi") {
            isActive = isRspi;
        } else if (btn.dataset.view === "document") {
            isActive = hasTopNavRspiBtn
                ? ((targetModuleView === "document" || moduleName === "document" || moduleName === "ics") && !isRspi)
                : (targetModuleView === "document" || moduleName === "document" || moduleName === "ics" || isRspi);
        } else {
            isActive = btn.dataset.view === targetModuleView || btn.dataset.view === moduleName;
        }
        btn.classList.toggle("active", isActive);
        if (isActive) {
            btn.classList.add("bg-[#00335e]", "text-white", "font-bold", "shadow-xs");
            btn.classList.remove("text-slate-600", "font-semibold", "hover:bg-slate-100", "hover:text-[#00335e]");
        } else {
            btn.classList.remove("bg-[#00335e]", "text-white", "font-bold", "shadow-xs");
            btn.classList.add("text-slate-600", "font-semibold", "hover:bg-slate-100", "hover:text-[#00335e]");
        }
    });

    // Show school name and ID card in sidebar (visible in dashboard, about, and settings)
    const sidebarSchoolCard = document.getElementById("sidebarSchoolInfoCard");
    if (sidebarSchoolCard) {
        sidebarSchoolCard.style.display = (moduleName === "dashboard" || moduleName === "about" || moduleName === "settings") ? "" : "none";
    }

    if (moduleName === "qr") {
        renderQr();
        loadRemoteQrDownloadHistory();
    }

    if (targetModuleView === "reports") {
        renderReports();
    }

    if (moduleName === "rspi") {
        if (typeof renderRspiReport === "function") {
            populateRspiSignatories();
            populateRspiIcsOptions();
            renderRspiReport();
        }
    }

    if (moduleName === "about" || moduleName === "settings") {
        loadSchoolDetails();
    }

    if (moduleName === "settings") loadSpisUserRoles();

    if (moduleName === "personnel") {
        if (typeof window.showPersonnelListView === "function") {
            window.showPersonnelListView();
        }
        if (typeof window.loadPersonnelFromDatabase === "function") {
            window.loadPersonnelFromDatabase();
        }
    }

    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    if (targetId) {
        setTimeout(() => {
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
                targetEl.classList.add("ring-2", "ring-[#0284c7]/40", "transition-all", "duration-500");
                setTimeout(() => {
                    targetEl.classList.remove("ring-2", "ring-[#0284c7]/40");
                }, 2000);
            }
        }, 50);
        return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Expose globally so inline onclick handlers work
window.showModule = showModule;

function applyTheme(theme) {
    const selectedTheme = theme === "light" ? "light" : "dark";
    document.body.dataset.theme = selectedTheme;
    localStorage.setItem(themeStorageKey, selectedTheme);

    document.querySelectorAll(".nav-icon, .action-icon").forEach((icon) => {
        const lightSrc = icon.dataset.themeIconLight;
        const darkSrc = icon.dataset.themeIcon;
        if (!lightSrc && !darkSrc) return;
        icon.src = selectedTheme === "light" ? (lightSrc || darkSrc) : (darkSrc || lightSrc);
    });
}

function loadTheme() {
    applyTheme(localStorage.getItem(themeStorageKey) || "dark");
}

const footerInfoContent = {
    privacy: {
        title: "Privacy Policy",
        sections: [
            {
                heading: "Information handled by SPIS",
                paragraphs: ["SPIS stores school details, property and inventory records, personnel information, signatories, and any profile photos or documents entered or uploaded through the system."]
            },
            {
                heading: "Where information is stored",
                paragraphs: ["Records are saved to the configured Supabase project. Some preferences, cached records, and generated report data may also be stored in this browser. Downloaded files are saved wherever your browser stores downloads."]
            },
            {
                heading: "Responsible use",
                paragraphs: ["Only enter information needed for school property operations. Use the system on authorized devices, protect access to the device and database, and follow your school's records-retention and privacy requirements. Contact your system administrator to ask about access, correction, or removal of records."]
            }
        ]
    },
    terms: {
        title: "Terms of Use",
        sections: [
            {
                heading: "Authorized use",
                paragraphs: ["Use SPIS for legitimate school property, inventory, personnel-accountability, document, and reporting work. You are responsible for keeping information you enter accurate and appropriately protected."]
            },
            {
                heading: "Records and reports",
                paragraphs: ["Review records and generated documents for accuracy before relying on or distributing them. SPIS supports record keeping; it does not replace required school or government approval, accounting, or records-management procedures."]
            },
            {
                heading: "Data and availability",
                paragraphs: ["Access depends on this browser and the configured database service. Maintain backups and retain official records according to your organization's procedures. Do not attempt to access data or system functions beyond your authorization."]
            }
        ]
    },
    help: {
        title: "Help Center",
        sections: [
            {
                heading: "Getting around",
                bullets: [
                    "Dashboard: review property totals, activity, and quick actions.",
                    "Inventory: add, search, and update property records.",
                    "Document: prepare and review ICS and RSPI records.",
                    "QR Code: create and manage QR codes for inventory items.",
                    "Personnel: manage personnel and accountability details.",
                    "Report: choose report settings, signatories, and generate reports.",
                    "Settings: manage school details, signatories, and the display theme."
                ]
            },
            {
                heading: "Need more help?",
                paragraphs: ["For system support, contact the developer at"],
                link: {
                    label: "corbis.official@gmail.com",
                    href: "mailto:corbis.official@gmail.com"
                }
            }
        ]
    }
};

function openFooterInfoDialog(section) {
    const content = footerInfoContent[section];
    const modal = document.getElementById("footerInfoModal");
    const title = document.getElementById("footerInfoTitle");
    const contentEl = document.getElementById("footerInfoContent");
    const closeButton = document.getElementById("footerInfoCloseBtn");
    if (!content || !modal || !title || !contentEl) return;

    title.textContent = content.title;
    contentEl.replaceChildren();
    content.sections.forEach((sectionContent) => {
        const sectionEl = document.createElement("section");
        sectionEl.className = "footer-info-section";

        const heading = document.createElement("h3");
        heading.textContent = sectionContent.heading;
        sectionEl.appendChild(heading);

        (sectionContent.paragraphs || []).forEach((text) => {
            const paragraph = document.createElement("p");
            paragraph.textContent = text;
            sectionEl.appendChild(paragraph);
        });

        if (sectionContent.bullets) {
            const list = document.createElement("ul");
            sectionContent.bullets.forEach((text) => {
                const item = document.createElement("li");
                item.textContent = text;
                list.appendChild(item);
            });
            sectionEl.appendChild(list);
        }

        if (sectionContent.link) {
            const link = document.createElement("a");
            link.href = sectionContent.link.href;
            link.textContent = sectionContent.link.label;
            sectionEl.appendChild(link);
        }

        contentEl.appendChild(sectionEl);
    });

    function closeDialog() {
        modal.hidden = true;
        document.removeEventListener("keydown", handleKeydown);
        modal.removeEventListener("click", handleBackdrop);
        closeButton?.removeEventListener("click", closeDialog);
        document.querySelector(`[data-footer-info="${section}"]`)?.focus();
    }

    function handleKeydown(event) {
        if (event.key === "Escape") closeDialog();
    }

    function handleBackdrop(event) {
        if (event.target === modal) closeDialog();
    }

    closeButton?.addEventListener("click", closeDialog);
    modal.addEventListener("click", handleBackdrop);
    document.addEventListener("keydown", handleKeydown);
    modal.hidden = false;
    closeButton?.focus();
}

function wireEvents() {
    const sidebar = document.querySelector(".app-sidebar");
    const sidebarToggle = document.querySelector("#sidebarToggleBtn, button[aria-label='Toggle Sidebar']");
    const sidebarCloseBtn = document.getElementById("sidebarCloseBtn");
    const sidebarBackdrop = document.getElementById("sidebarBackdrop");
    const accountablePersonViewAll = document.getElementById("accountablePersonViewAll");

    document.querySelectorAll("[data-footer-info]").forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            openFooterInfoDialog(link.dataset.footerInfo);
        });
    });

    function openMobileSidebar() {
        sidebar?.classList.add("mobile-open");
        sidebarBackdrop?.classList.remove("hidden");
    }

    function closeMobileSidebar() {
        sidebar?.classList.remove("mobile-open");
        sidebarBackdrop?.classList.add("hidden");
    }

    if (sidebar && sidebarToggle) {
        sidebarToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            if (window.innerWidth < 768) {
                if (sidebar.classList.contains("mobile-open")) {
                    closeMobileSidebar();
                } else {
                    openMobileSidebar();
                }
            } else {
                sidebar.classList.toggle("sidebar-collapsed");
            }
        });
    }

    if (sidebarCloseBtn) {
        sidebarCloseBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            closeMobileSidebar();
        });
    }

    if (sidebarBackdrop) {
        sidebarBackdrop.addEventListener("click", closeMobileSidebar);
    }

    const accountablePersonFilter = document.getElementById("accountablePersonFilter") || dom.accountablePersonFilter;
    if (accountablePersonFilter) {
        accountablePersonFilter.addEventListener("change", (e) => {
            const filterValue = e.target.value;
            const filteredEntries = getAccountablePersonEntries(filterValue);
            renderAccountablePersonCard(filteredEntries);
            renderAccountableBarChart(filteredEntries);
        });
    }

    if (accountablePersonViewAll) {
        accountablePersonViewAll.addEventListener("click", (e) => {
            e.preventDefault();
            showModule("personnel");
        });
    }

    const acquisitionYearFilter = document.getElementById("acquisitionYearFilter") || dom.acquisitionYearFilter;
    if (acquisitionYearFilter) {
        acquisitionYearFilter.addEventListener("change", (e) => {
            const filterValue = e.target.value;
            const filteredEntries = getYearDistribution("acquisitionDate", filterValue);
            renderAcquisitionYearCard(filteredEntries);
            renderMiniDistributionChart(dom.acquisitionYearChart, filteredEntries);
        });
    }

    const acquisitionYearViewAll = document.getElementById("acquisitionYearViewAll") || dom.acquisitionYearViewAll;
    if (acquisitionYearViewAll) {
        acquisitionYearViewAll.addEventListener("click", () => {
            try {
                localStorage.setItem("acquisitionYearReportEntries", JSON.stringify(getYearDistribution("acquisitionDate", "all")));
            } catch (err) {
                console.warn("Could not save acquisitionYearReportEntries to localStorage:", err);
            }
        });
    }

    const issuanceYearFilter = document.getElementById("issuanceYearFilter") || dom.issuanceYearFilter;
    if (issuanceYearFilter) {
        issuanceYearFilter.addEventListener("change", (e) => {
            const filterValue = e.target.value;
            const filteredEntries = getYearDistribution("dateIssue", filterValue);
            renderIssuanceYearCard(filteredEntries);
            renderMiniDistributionChart(dom.dateIssueYearChart, filteredEntries);
        });
    }

    const issuanceYearViewAll = document.getElementById("issuanceYearViewAll") || dom.issuanceYearViewAll;
    if (issuanceYearViewAll) {
        issuanceYearViewAll.addEventListener("click", () => {
            try {
                localStorage.setItem("issuanceYearReportEntries", JSON.stringify(getYearDistribution("dateIssue", "all")));
            } catch (err) {
                console.warn("Could not save issuanceYearReportEntries to localStorage:", err);
            }
        });
    }

    const maintenanceRequestsFilter = document.getElementById("maintenanceRequestsFilter") || dom.maintenanceRequestsFilter;
    if (maintenanceRequestsFilter) {
        maintenanceRequestsFilter.addEventListener("change", (e) => {
            const filterValue = e.target.value;
            renderMaintenanceRequestsCard(getMaintenanceItems(filterValue));
        });
    }

    const maintenanceRequestsViewAll = document.getElementById("maintenanceRequestsViewAll") || dom.maintenanceRequestsViewAll;
    if (maintenanceRequestsViewAll) {
        maintenanceRequestsViewAll.addEventListener("click", () => {
            try {
                localStorage.setItem("maintenanceRequestsReportEntries", JSON.stringify(getMaintenanceItems("all")));
            } catch (err) {
                console.warn("Could not save maintenanceRequestsReportEntries to localStorage:", err);
            }
        });
    }

    const propertyCategoryFilter = document.getElementById("propertyCategoryFilter") || dom.propertyCategoryFilter;
    if (propertyCategoryFilter) {
        propertyCategoryFilter.addEventListener("change", (e) => {
            const filterValue = e.target.value;
            renderPropertyCategoryCard(getPropertyCategoryEntries(filterValue));
        });
    }

    const propertyCategoryViewAll = document.getElementById("propertyCategoryViewAll") || dom.propertyCategoryViewAll;
    if (propertyCategoryViewAll) {
        propertyCategoryViewAll.addEventListener("click", () => {
            try {
                localStorage.setItem("propertyCategoryReportEntries", JSON.stringify(getPropertyCategoryEntries("all")));
            } catch (err) {
                console.warn("Could not save propertyCategoryReportEntries to localStorage:", err);
            }
        });
    }

    // Top Dropdown Menus (Notification & User Profile)
    const notifBtn = document.getElementById("notifBellBtn");
    const notifDropdown = document.getElementById("notifDropdown");
    const userBtn = document.getElementById("userMenuBtn");
    const userDropdown = document.getElementById("userDropdown");

    function closeDropdowns() {
        notifDropdown?.classList.add("hidden");
        userDropdown?.classList.add("hidden");
        notifBtn?.setAttribute("aria-expanded", "false");
        userBtn?.setAttribute("aria-expanded", "false");
    }
    window.closeDropdowns = closeDropdowns;

    if (notifBtn && notifDropdown) {
        notifBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            userDropdown?.classList.add("hidden");
            userBtn?.setAttribute("aria-expanded", "false");
            const isHidden = notifDropdown.classList.toggle("hidden");
            notifBtn.setAttribute("aria-expanded", String(!isHidden));
            if (!isHidden && typeof updateSystemAlerts === "function") {
                updateSystemAlerts();
            }
        });
    }

    if (userBtn && userDropdown) {
        userBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            notifDropdown?.classList.add("hidden");
            notifBtn?.setAttribute("aria-expanded", "false");
            const isHidden = userDropdown.classList.toggle("hidden");
            userBtn.setAttribute("aria-expanded", String(!isHidden));
        });
    }

    document.addEventListener("click", () => {
        closeDropdowns();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeDropdowns();
            closeMobileSidebar();
        }
    });

    dom.form.addEventListener("submit", handleSave);
    dom.propertyImagesInput?.addEventListener("change", handlePropertyImageSelection);
    dom.propertyImagesPreview?.addEventListener("click", handlePropertyImagePreviewClick);
    dom.inventoryType.addEventListener("change", updateSupplierFieldVisibility);
    dom.propertyClassification.addEventListener("change", updatePropertyNumberFieldVisibility);
    dom.propertyClassification.addEventListener("change", notifyPropertyClassificationMismatch);
    dom.propertyNo.addEventListener("focus", () => suggestNextPropertyNumber(dom.propertyNo, "PPE"));
    dom.semiExpandableNo.addEventListener("focus", () => suggestNextPropertyNumber(dom.semiExpandableNo, "SEP"));
    dom.semiExpandableNo.addEventListener("input", updateSemiExpandableNoDuplicateState);
    dom.propertyWarningCloseBtn.addEventListener("click", closePropertyClassificationWarning);
    dom.propertyClassificationWarningModal.addEventListener("click", (event) => {
        if (event.target === dom.propertyClassificationWarningModal) closePropertyClassificationWarning();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !dom.propertyClassificationWarningModal.hidden) {
            closePropertyClassificationWarning();
        }
    });
    dom.table.addEventListener("click", handleTableClick);
    dom.table.addEventListener("change", (event) => {
        const checkbox = event.target.closest("input[data-ics-select-asset]");
        if (!checkbox) return;
        const assetId = String(checkbox.dataset.icsSelectAsset || "");
        if (!assetId) return;
        if (checkbox.checked) selectedIcsAssetIds.add(assetId);
        else selectedIcsAssetIds.delete(assetId);
        renderTable();
    });
    dom.generateSelectedIcsBtn?.addEventListener("click", beginIcsBatch);
    dom.icsBatchIcsNoInput?.addEventListener("input", () => {
        document.querySelector("#icsNo").value = dom.icsBatchIcsNoInput.value;
    });
    [
        ["icsBatchReceivedFrom", "icsReceivedFrom", "icsBatchReceivedFromPosition", "icsReceivedFromPosition"],
        ["icsBatchReceivedBy", "icsReceivedBy", "icsBatchReceivedByPosition", "icsReceivedByPosition"]
    ].forEach(([batchId, sourceId, batchPositionId, sourcePositionId]) => {
        document.getElementById(batchId)?.addEventListener("change", (event) => {
            const source = document.getElementById(sourceId);
            source.value = event.target.value;
            source.dispatchEvent(new Event("change", { bubbles: true }));
            document.getElementById(batchPositionId).value = document.getElementById(sourcePositionId).value;
        });
    });
    [
        ["icsBatchReceivedFromDate", "icsReceivedFromDate"],
        ["icsBatchReceivedByDate", "icsReceivedByDate"]
    ].forEach(([batchId, sourceId]) => {
        document.getElementById(batchId)?.addEventListener("input", (event) => {
            document.getElementById(sourceId).value = event.target.value;
        });
    });
    dom.clearSelectedIcsBtn?.addEventListener("click", () => {
        selectedIcsAssetIds.clear();
        renderTable();
    });
    dom.cancelIcsBatchBtn?.addEventListener("click", () => {
        resetInventoryCustodianSlipForm();
        showModule("inventory", "propertyListPanel");
    });
    dom.icsBatchItems?.addEventListener("input", (event) => {
        const row = event.target.closest("tr[data-ics-batch-asset]");
        if (!row) return;
        const entry = icsBatchItems.find((item) => String(item.assetId) === String(row.dataset.icsBatchAsset));
        if (!entry) return;
        if (event.target.matches("[data-ics-batch-quantity]")) entry.quantity = event.target.value;
        if (event.target.matches("[data-ics-batch-useful-life]")) entry.estimatedUsefulLife = event.target.value;
    });
    dom.icsBatchItems?.addEventListener("click", (event) => {
        const button = event.target.closest("[data-ics-batch-remove]");
        if (!button) return;
        const removedId = String(button.dataset.icsBatchRemove || "");
        icsBatchItems = icsBatchItems.filter((item) => String(item.assetId) !== removedId);
        if (!icsBatchItems.length) {
            resetInventoryCustodianSlipForm();
            showModule("inventory", "propertyListPanel");
            return;
        }
        document.querySelector("#icsFormTitle").textContent = `Inventory Custodian Slip (${icsBatchItems.length} items)`;
        renderIcsBatchItems();
    });
    dom.pagination.addEventListener("click", (event) => {
        const button = event.target.closest("[data-page]");
        if (!button) return;

        if (button.dataset.page === "prev") {
            inventoryPage = Math.max(1, inventoryPage - 1);
        } else if (button.dataset.page === "next") {
            inventoryPage += 1;
        }

        renderTable();
    });
    dom.searchInput.addEventListener("input", () => {
        inventoryPage = 1;
        renderTable();
    });
    dom.statusFilter.addEventListener("change", () => {
        inventoryPage = 1;
        renderTable();
    });
    dom.resetFormBtn.addEventListener("click", resetForm);
    dom.accountable.addEventListener("change", applySelectedTeacherDetails);
    dom.unitValue.addEventListener("input", () => {
        updateTotal();
        updatePropertyValueClassification();
    });
    dom.unitValue.addEventListener("change", () => {
        updateTotal();
        updatePropertyValueClassification();
        notifyPropertyClassificationMismatch();
    });
    dom.onHand.addEventListener("input", updateTotal);
    dom.onHand.addEventListener("change", updateTotal);
    dom.addClassificationBtn.addEventListener("click", () => {
        if (!canOpenClassificationModal) return;
        openClassificationModal();
    });
    dom.addStatusBtn.addEventListener("click", () => {
        if (!canOpenStatusModal) return;
        openStatusModal();
    });
    if (dom.deleteClassificationBtn) {
        dom.deleteClassificationBtn.addEventListener("click", () => {
            const selectedValue = dom.itemClassification.value.trim();
            if (!selectedValue) {
                showToast("Select a classification to delete.");
                return;
            }
            removeClassificationOption(selectedValue);
        });
    }
    if (dom.deleteStatusBtn) {
        dom.deleteStatusBtn.addEventListener("click", () => {
            const selectedValue = dom.status.value.trim();
            if (!selectedValue) {
                showToast("Select a status to delete.");
                return;
            }
            removeStatusOption(selectedValue);
        });
    }
    if (dom.newItemBtnInline) {
        dom.newItemBtnInline.addEventListener("click", () => {
            showModule("inventory");
        });
    }
    if (dom.downloadQrBtn) {
        dom.downloadQrBtn.addEventListener("click", downloadQr);
    }
    if (dom.openQrLinkBtn) {
        dom.openQrLinkBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const currentItem = items.find((entry) => entry.assetId === selectedId);
            if (!currentItem) return;
            const targetUrl = dom.openQrLinkBtn.getAttribute("href") || `asset.html?assetId=${encodeURIComponent(currentItem.assetId || "")}`;
            openAssetWindow(currentItem.assetId, targetUrl);
        });
    }
    if (dom.qrPrevBtn) {
        dom.qrPrevBtn.addEventListener("click", selectPreviousQrItem);
    }
    if (dom.qrNextBtn) {
        dom.qrNextBtn.addEventListener("click", selectNextQrItem);
    }
    if (dom.qrHistorySearchInput) {
        dom.qrHistorySearchInput.addEventListener("input", () => {
            qrHistoryPage = 1;
            renderQrDownloadHistory();
        });
    }
    if (dom.qrHistoryPagination) {
        dom.qrHistoryPagination.addEventListener("click", (event) => {
            const button = event.target.closest("[data-qr-history-page]");
            if (!button || button.disabled) return;

            qrHistoryPage = Number(button.dataset.qrHistoryPage) || 1;
            renderQrDownloadHistory();
        });
    }
    if (dom.qrHistoryTable) {
        dom.qrHistoryTable.addEventListener("click", (event) => {
            const row = event.target.closest("tr[data-asset-id]");
            if (!row) return;

            const assetId = row.dataset.assetId;
            const propertyNo = row.dataset.propertyNo || assetId;
            const itemBrandModel = row.dataset.itemBrandModel || "";
            const displayName = itemBrandModel ? `${propertyNo} (${itemBrandModel})` : propertyNo;

            const confirmOpen = window.confirm("Do you want to open?");
            if (confirmOpen) {
                const asset = items.find((a) => a.assetId === assetId || a.propertyNo === propertyNo);
                if (asset) {
                    selectedId = asset.assetId;
                    renderQr();
                    const qrSection = document.querySelector("#qrPreviewCard") || document.querySelector(".qr-preview-panel");
                    if (qrSection) {
                        qrSection.scrollIntoView({ behavior: "smooth", block: "start" });
                    } else {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                    showToast(`Opened QR code preview for ${propertyNo}.`);
                } else {
                    showToast("Asset details not found in inventory.");
                }
            }
        });
    }
    if (dom.icsSlipPagination) {
        dom.icsSlipPagination.addEventListener("click", (event) => {
            const button = event.target.closest("[data-ics-slip-page]");
            if (!button || button.disabled) return;

            icsSlipPage = Number(button.dataset.icsSlipPage) || 1;
            renderInventoryCustodianSlipTable();
        });
    }
    if (dom.icsSlipSearchInput) {
        dom.icsSlipSearchInput.addEventListener("input", () => {
            icsSlipPage = 1;
            renderInventoryCustodianSlipTable();
        });
    }
    if (dom.generatePdfBtn) {
        dom.generatePdfBtn.addEventListener("click", generateReportPdf);
    }
    document.querySelectorAll(".generate-pdf-btn").forEach((btn) => {
        btn.addEventListener("click", generateReportPdf);
    });
    [dom.reportPropertyClassification, dom.reportInventoryType, dom.reportFundCluster, dom.reportAsOf, dom.certifiedCorrectedBy, dom.approvedBy, dom.verifiedBy].forEach((control) => {
        if (control) {
            control.addEventListener("input", () => {
                if (control === dom.reportPropertyClassification) {
                    renderPhysicalCountReport();
                    if (typeof updateReportLiveMeta === "function") updateReportLiveMeta();
                } else if (control === dom.reportInventoryType && typeof filterReportByInventoryType === "function") {
                    filterReportByInventoryType(control.value);
                } else if (typeof updateReportLiveMeta === "function") {
                    updateReportLiveMeta();
                }
            });
            control.addEventListener("change", () => {
                if (control === dom.reportPropertyClassification) {
                    renderPhysicalCountReport();
                    if (typeof updateReportLiveMeta === "function") updateReportLiveMeta();
                } else if (control === dom.reportInventoryType && typeof filterReportByInventoryType === "function") {
                    filterReportByInventoryType(control.value);
                } else if (typeof updateReportLiveMeta === "function") {
                    updateReportLiveMeta();
                }
            });
        }
    });
    if (dom.assetDatabaseSearch) {
        dom.assetDatabaseSearch.addEventListener("input", renderAllAssetsView);
    }
    const dashboardQrBtn = document.querySelector("[data-dashboard-action='qr']");
    if (dashboardQrBtn) {
        dashboardQrBtn.addEventListener("click", () => {
            showModule("qr");
        });
    }

    // Reports Module Tabs (RPCSP / RSPI)
    document.addEventListener("click", (e) => {
        const tabBtn = e.target.closest(".report-tab-btn");
        if (!tabBtn) return;
        const targetTab = tabBtn.dataset.reportTab;
        if (!targetTab) return;

        document.querySelectorAll(".report-tab-btn").forEach((b) => b.classList.remove("active"));
        tabBtn.classList.add("active");

        const rpcspPanel = document.getElementById("reportTabRpcsp");
        const rspiPanel = document.getElementById("reportTabRspi");

        if (rpcspPanel) {
            const showRpcsp = targetTab === "rpcsp";
            rpcspPanel.classList.toggle("hidden", !showRpcsp);
            rpcspPanel.style.display = showRpcsp ? "" : "none";
        }
        if (rspiPanel) {
            const showRspi = targetTab === "rspi";
            rspiPanel.classList.toggle("hidden", !showRspi);
            rspiPanel.style.display = showRspi ? "" : "none";
            if (showRspi && typeof renderRspiReport === "function") {
                populateRspiSignatories();
                populateRspiIcsOptions();
                renderRspiReport();
                if (typeof lucide !== "undefined") lucide.createIcons();
            }
        }

    });

    document.addEventListener("click", (e) => {
        const navBtn = e.target.closest(".nav-item, .top-nav-btn, [data-module-target]");
        if (!navBtn) return;

        if (navBtn.hasAttribute("data-document-toggle")) {
            e.preventDefault();
            e.stopPropagation();
            const documentSubmenu = document.getElementById("documentSubmenu");
            const isCurrentlyHidden = documentSubmenu ? documentSubmenu.classList.contains("hidden") : true;
            // Clean up any leftover flyout state
            documentSubmenu?.classList.remove("flyout-open");
            documentSubmenu?.style.removeProperty("top");
            if (isCurrentlyHidden) {
                if (documentSubmenu) documentSubmenu.classList.remove("hidden");
                navBtn.setAttribute("aria-expanded", "true");
                navBtn.querySelector(".document-nav-chevron")?.classList.add("rotate-180");
            } else {
                if (documentSubmenu) documentSubmenu.classList.add("hidden");
                navBtn.setAttribute("aria-expanded", "false");
                navBtn.querySelector(".document-nav-chevron")?.classList.remove("rotate-180");
            }
            return;
        }

        const view = navBtn.dataset.view || navBtn.dataset.moduleTarget;
        if (view) {
            e.preventDefault();
            showModule(view);
        }
    });

    // School Details Card in About Module
    const schoolDetailsForm = document.getElementById("schoolDetailsForm");
    const saveSchoolDetailsBtn = document.getElementById("saveSchoolDetailsBtn");
    const refreshSchoolDetailsBtn = document.getElementById("refreshSchoolDetailsBtn");
    const schoolSelectDropdown = document.getElementById("schoolSelectDropdown");
    const addNewSchoolBtn = document.getElementById("addNewSchoolBtn");
    const selectActiveSchoolBtn = document.getElementById("selectActiveSchoolBtn");
    const schoolLogoInput = document.getElementById("schoolLogoInput");
    const signatoryManagementForm = document.getElementById("signatoryManagementForm");
    const signatoriesList = document.getElementById("signatoriesList");

    if (signatoryManagementForm) {
        signatoryManagementForm.addEventListener("submit", saveManagedSignatory);
    }
    if (signatoriesList) {
        signatoriesList.addEventListener("click", (event) => {
            const editButton = event.target.closest("[data-edit-signatory]");
            if (editButton) {
                beginManagedSignatoryEdit(editButton.dataset.editSignatory);
                return;
            }
            if (event.target.closest("[data-cancel-signatory-edit]")) {
                renderManagedSignatories();
                return;
            }
            const button = event.target.closest("[data-delete-signatory]");
            if (button) removeManagedSignatory(button.dataset.deleteSignatory);
        });
        signatoriesList.addEventListener("submit", (event) => {
            const form = event.target.closest("[data-signatory-edit-form]");
            if (!form) return;
            event.preventDefault();
            saveManagedSignatoryEdit(form);
        });
    }
    if (schoolDetailsForm) {
        schoolDetailsForm.addEventListener("submit", saveSchoolDetails);
    }
    if (saveSchoolDetailsBtn) {
        saveSchoolDetailsBtn.addEventListener("click", saveSchoolDetails);
    }
    if (refreshSchoolDetailsBtn) {
        refreshSchoolDetailsBtn.addEventListener("click", (e) => {
            e.preventDefault();
            loadSchoolDetails(true);
        });
    }
    if (schoolSelectDropdown) {
        schoolSelectDropdown.addEventListener("change", handleSchoolDropdownChange);
    }
    if (addNewSchoolBtn) {
        addNewSchoolBtn.addEventListener("click", (e) => {
            e.preventDefault();
            handleAddNewSchool();
        });
    }
    if (selectActiveSchoolBtn) {
        selectActiveSchoolBtn.addEventListener("click", (e) => {
            e.preventDefault();
            handleSelectActiveSchool();
        });
    }
    if (schoolLogoInput) {
        schoolLogoInput.addEventListener("change", handleSchoolLogoFileChange);
    }
}

async function init() {
    const authSession = window.SUPABASE_AUTH_READY ? await window.SUPABASE_AUTH_READY : null;
    if (!authSession) {
        if (!window.SUPABASE_AUTH_SESSION) document.getElementById("googleLoginGate")?.classList.remove("hidden");
        return;
    }
    window.SUPABASE_AUTH_SESSION = authSession;
    supabaseHeaders.Authorization = `Bearer ${authSession.access_token}`;
    window.supabaseHeaders = supabaseHeaders;
    applySpisRolePermissions();

    loadTheme();
    wireEvents();
    const userRolesBody = document.getElementById("spisUserRolesBody");
    if (userRolesBody && userRolesBody.dataset.roleActionsWired !== "true") {
        userRolesBody.dataset.roleActionsWired = "true";
        userRolesBody.addEventListener("click", (event) => {
            const button = event.target.closest("[data-save-user-role]");
            if (!button) return;
            const select = userRolesBody.querySelector(`[data-user-role-select="${CSS.escape(button.dataset.saveUserRole)}"]`);
            if (select) saveSpisUserRole(button.dataset.saveUserRole, select.value, button);
        });
    }
    await loadItems();
    await loadTeacherOptions();
    if (isSpisAdmin()) {
        await loadSignatoryOptions();
        await loadInventoryTypeOptions();
        await loadClassificationOptions();
        await loadStatusOptions();
    }
    await loadSchoolNameOptions();
    await loadSchoolDetails();
    const params = new URLSearchParams(window.location.search);
    const requestedAssetId = params.get("assetId");
    if (requestedAssetId && items.some((item) => item.assetId === requestedAssetId)) {
        selectedId = requestedAssetId;
    }
    canOpenClassificationModal = true;
    canOpenStatusModal = true;
    resetForm();
    if (isSpisAdmin()) {
        qrDownloadHistory = loadQrDownloadHistory();
        renderQrDownloadHistory();
        await loadRemoteQrDownloadHistory();
        rspiSlips = loadRspiSlips();
        try {
            await loadRspiSlipsFromDatabase();
        } catch (err) {
            console.warn("Unable to pull RSPI records from database on init:", err);
        }
    } else {
        qrDownloadHistory = [];
        rspiSlips = [];
    }
    renderApp();
    if (isSpisAdmin() && typeof initRspiReport === "function") {
        initRspiReport();
    }


    // Always return to Dashboard on a fresh load or refresh.
    showModule("dashboard");

    // Support deep-link hash navigation
    window.addEventListener("hashchange", () => {
        const hashModule = window.location.hash.replace("#", "");
        if (hashModule) showModule(hashModule);
    });

    if (!supabaseUrl || supabaseAnonKey === "YOUR_SUPABASE_ANON_KEY") {
        setDatabaseStatus("Supabase config pending.", "Set your Supabase anon key in supabase-config.js to enable remote persistence.");
    }
}

init();

function hasInventoryCustodianSlipRemoteDatabase() {
    return Boolean(supabaseUrl && supabaseAnonKey && supabaseAnonKey !== "YOUR_SUPABASE_ANON_KEY");
}

function getInventoryCustodianSlipIdentity(slip) {
    if (!slip || typeof slip !== "object") return "";

    const dbSlipId = slip.dbSlipId != null ? String(slip.dbSlipId) : "";
    const dbItemId = slip.dbItemId != null ? String(slip.dbItemId) : "";
    const localId = String(slip.id || "");
    const icsNo = String(slip.icsNo || "").trim();
    const description = String(slip.description || "").trim();
    const inventoryItemNo = String(slip.inventoryItemNo || "").trim();
    const assetId = String(slip.assetId || "").trim();

    if (dbSlipId && dbItemId) return `db-slip:${dbSlipId}|db-item:${dbItemId}`;
    if (dbSlipId && icsNo) return `db-slip:${dbSlipId}|ics:${icsNo}`;
    if (dbSlipId && description) return `db-slip:${dbSlipId}|desc:${description}`;
    if (icsNo && description && inventoryItemNo) return `ics:${icsNo}|${description}|${inventoryItemNo}`;
    if (icsNo && description) return `ics:${icsNo}|${description}`;
    if (icsNo && assetId) return `ics:${icsNo}|${assetId}`;
    if (localId) return `local:${localId}`;
    if (dbItemId) return `db-item:${dbItemId}`;
    return `${description}|${inventoryItemNo}|${assetId}`;
}

function dedupeInventoryCustodianSlips(slips) {
    const seen = new Set();
    const normalized = [];

    (Array.isArray(slips) ? slips : []).forEach((slip) => {
        const key = getInventoryCustodianSlipIdentity(slip);
        if (!key || seen.has(key)) return;
        seen.add(key);
        normalized.push(slip);
    });

    return normalized;
}

function loadInventoryCustodianSlips() {
    try {
        const stored = JSON.parse(localStorage.getItem(inventoryCustodianSlipStorageKey) || "[]");
        const list = dedupeInventoryCustodianSlips(Array.isArray(stored) ? stored : []);
        window.inventoryCustodianSlips = list;
        return list;
    } catch {
        window.inventoryCustodianSlips = [];
        return [];
    }
}

function saveInventoryCustodianSlips() {
    try {
        inventoryCustodianSlips = dedupeInventoryCustodianSlips(inventoryCustodianSlips);
        window.inventoryCustodianSlips = inventoryCustodianSlips;
        localStorage.setItem(inventoryCustodianSlipStorageKey, JSON.stringify(inventoryCustodianSlips));
    } catch (error) {
        console.error("Unable to save Inventory Custodian Slips locally.", error);
    }
}

function getInventoryCustodianSlipHeaderPayload(slip) {
    return {
        ics_no: slip.icsNo,
        entity_name: slip.entityName,
        fund_cluster: slip.fundCluster || null,
        received_from_name: slip.receivedFrom || null,
        received_from_position: slip.receivedFromPosition || null,
        received_from_date: slip.receivedFromDate || null,
        received_by_name: slip.receivedBy || null,
        received_by_position: slip.receivedByPosition || null,
        received_by_date: slip.receivedByDate || null
    };
}

function getInventoryCustodianSlipItemPayload(slip, slipId, lineNo) {
    let numericAssetId = null;
    if (slip.dbAssetId && Number.isInteger(Number(slip.dbAssetId))) {
        numericAssetId = Number(slip.dbAssetId);
    } else if (slip.assetId && Number.isInteger(Number(slip.assetId))) {
        numericAssetId = Number(slip.assetId);
    } else if (slip.assetId) {
        const allAssets = (typeof items !== "undefined" && Array.isArray(items) && items.length > 0)
            ? items
            : (Array.isArray(window.inventoryData) ? window.inventoryData : []);
        const matched = allAssets.find((a) => a.assetId === slip.assetId || a.asset_id === slip.assetId);
        if (matched && (matched.id || matched.dbId) && Number.isInteger(Number(matched.id || matched.dbId))) {
            numericAssetId = Number(matched.id || matched.dbId);
        }
    }

    return {
        ics_slip_id: slipId,
        line_no: lineNo,
        asset_id: numericAssetId,
        inventory_item_no: slip.inventoryItemNo || null,
        description_snapshot: String(slip.description || "Property Item").trim(),
        additional_item: slip.additionalItem || null,
        quantity: Number(slip.quantity) || 1,
        unit: slip.unit || null,
        unit_cost: Number(String(slip.unitCost || 0).replace(/[^0-9.-]/g, "")) || 0,
        total_cost: Number(String(slip.totalCost || 0).replace(/[^0-9.-]/g, "")) || 0,
        estimated_useful_life: slip.estimatedUsefulLife || null
    };
}

function mapInventoryCustodianSlipRows(rows) {
    return (rows || []).flatMap((header) => {
        const lineItems = Array.isArray(header.ics_slip_items) ? header.ics_slip_items : [];
        return lineItems
            .sort((first, second) => Number(first.line_no) - Number(second.line_no))
            .map((item) => ({
                id: `ICS-${header.id}-${item.id}`,
                dbSlipId: header.id,
                dbItemId: item.id,
                lineNo: item.line_no,
                assetId: item.asset_id || null,
                dbAssetId: item.asset_id || null,
                entityName: header.entity_name || "",
                fundCluster: header.fund_cluster || "",
                icsNo: header.ics_no || "",
                inventoryItemNo: item.inventory_item_no || "",
                description: item.description_snapshot || "",
                additionalItem: item.additional_item || items.find((asset) => {
                    return (item.asset_id && (String(asset.id) === String(item.asset_id) || String(asset.assetId) === String(item.asset_id))) ||
                           (item.inventory_item_no && (asset.propertyNo === item.inventory_item_no || asset.semiExpandableNo === item.inventory_item_no || asset.assetId === item.inventory_item_no)) ||
                           (getIcsAssetDescription(asset) === (item.description_snapshot || ""));
                })?.additionalItem || "",
                quantity: item.quantity ?? "",
                unit: item.unit || "",
                unitCost: item.unit_cost ?? "",
                totalCost: item.total_cost ?? "",
                estimatedUsefulLife: item.estimated_useful_life || "",
                receivedFrom: header.received_from_name || "",
                receivedBy: header.received_by_name || "",
                receivedFromPosition: header.received_from_position || "",
                receivedByPosition: header.received_by_position || "",
                receivedFromDate: header.received_from_date || "",
                receivedByDate: header.received_by_date || "",
                createdAt: header.created_at || ""
            }));
    });
}

async function loadInventoryCustodianSlipsFromDatabase() {
    if (!hasInventoryCustodianSlipRemoteDatabase()) return false;

    const select = [
        "id", "ics_no", "entity_name", "fund_cluster",
        "received_from_name", "received_from_position", "received_from_date",
        "received_by_name", "received_by_position", "received_by_date",
        "created_at",
        "ics_slip_items(id,line_no,asset_id,inventory_item_no,description_snapshot,additional_item,quantity,unit,unit_cost,total_cost,estimated_useful_life)"
    ].join(",");
    const response = await fetch(`${supabaseUrl}/rest/v1/ics_slips?select=${encodeURIComponent(select)}&order=created_at.desc`, {
        headers: supabaseHeaders
    });

    if (!response.ok) {
        throw new Error(`Unable to load Inventory Custodian Slips: HTTP ${response.status}`);
    }

    inventoryCustodianSlips = dedupeInventoryCustodianSlips(mapInventoryCustodianSlipRows(await response.json()));
    window.inventoryCustodianSlips = inventoryCustodianSlips;
    await syncInventoryIssueDatesFromIcs(inventoryCustodianSlips);
    saveInventoryCustodianSlips();
    renderTable();
    populateIcsDescriptionDropdown(document.querySelector("#icsDescription")?.value || "");
    if (window.activePersonnel && typeof window.renderPersonnelProfile === "function") {
        window.renderPersonnelProfile(window.activePersonnel);
    }
    if (typeof window.updatePersonnelStatCards === "function") {
        window.updatePersonnelStatCards();
    }
    if (typeof window.renderPersonnelListTable === "function") {
        window.renderPersonnelListTable();
    }
    return true;
}

async function requestInventoryCustodianSlipDatabase(path, options = {}) {
    const response = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
        ...options,
        headers: {
            ...supabaseHeaders,
            "Content-Type": "application/json",
            Prefer: "return=representation",
            ...(options.headers || {})
        }
    });

    if (!response.ok) {
        throw new Error(`ICS database request failed: HTTP ${response.status}`);
    }

    return response;
}

async function saveInventoryCustodianSlipToDatabase(action, slip) {
    const headerPayload = getInventoryCustodianSlipHeaderPayload(slip);

    if (action === "update" && slip.dbItemId && slip.dbSlipId) {
        const previousSlip = inventoryCustodianSlips.find((entry) => String(entry.dbItemId) === String(slip.dbItemId));
        const previousIcsNo = String(previousSlip && previousSlip.icsNo || "").trim().toLocaleLowerCase();
        const updatedIcsNo = String(slip.icsNo || "").trim().toLocaleLowerCase();
        const siblingRows = inventoryCustodianSlips.filter((entry) =>
            String(entry.dbSlipId) === String(slip.dbSlipId) && String(entry.dbItemId) !== String(slip.dbItemId)
        );

        // ICS No. belongs to the slip header. If one line's number changes,
        // move that line to a separate header so sibling lines keep the old number.
        if (previousSlip && previousIcsNo !== updatedIcsNo) {
            const targetNoRows = inventoryCustodianSlips.filter((entry) =>
                entry.dbSlipId &&
                String(entry.dbSlipId) !== String(slip.dbSlipId) &&
                String(entry.icsNo || "").trim().toLocaleLowerCase() === updatedIcsNo
            );
            let destinationSlipId = targetNoRows[0]?.dbSlipId || null;
            let destinationLineNo = destinationSlipId
                ? Math.max(0, ...targetNoRows
                    .filter((entry) => String(entry.dbSlipId) === String(destinationSlipId))
                    .map((entry) => Number(entry.lineNo) || 0)) + 1
                : 1;
            let createdDestinationHeader = false;

            if (!destinationSlipId && updatedIcsNo) {
                const existingHeadersResponse = await requestInventoryCustodianSlipDatabase(
                    `ics_slips?select=id&ics_no=eq.${encodeURIComponent(String(slip.icsNo || "").trim())}`
                );
                const existingHeaders = await existingHeadersResponse.json();
                destinationSlipId = existingHeaders[0]?.id || null;
                if (destinationSlipId) {
                    const destinationItemsResponse = await requestInventoryCustodianSlipDatabase(
                        `ics_slip_items?select=line_no&ics_slip_id=eq.${encodeURIComponent(destinationSlipId)}&order=line_no.desc&limit=1`
                    );
                    const destinationItems = await destinationItemsResponse.json();
                    destinationLineNo = (Number(destinationItems[0]?.line_no) || 0) + 1;
                }
            }

            if (!destinationSlipId && siblingRows.length > 0) {
                const headerResponse = await requestInventoryCustodianSlipDatabase("ics_slips", {
                    method: "POST",
                    body: JSON.stringify(headerPayload)
                });
                const headerRows = await headerResponse.json();
                destinationSlipId = headerRows[0]?.id || null;
                if (!destinationSlipId) throw new Error("A separate ICS header could not be created for the edited item.");
                createdDestinationHeader = true;
            }

            if (destinationSlipId) {
                try {
                    const movedItemResponse = await requestInventoryCustodianSlipDatabase(`ics_slip_items?id=eq.${encodeURIComponent(slip.dbItemId)}`, {
                        method: "PATCH",
                        body: JSON.stringify(getInventoryCustodianSlipItemPayload(slip, destinationSlipId, destinationLineNo))
                    });
                    const movedItems = await movedItemResponse.json();
                    if (!Array.isArray(movedItems) || movedItems.length === 0) {
                        throw new Error("Supabase did not update the selected ICS item.");
                    }
                } catch (error) {
                    if (createdDestinationHeader) {
                        try {
                            await requestInventoryCustodianSlipDatabase(`ics_slips?id=eq.${encodeURIComponent(destinationSlipId)}`, { method: "DELETE" });
                        } catch (cleanupError) {
                            console.warn("Could not remove the unused ICS header after a failed line update:", cleanupError);
                        }
                    }
                    throw error;
                }

                if (siblingRows.length === 0) {
                    try {
                        await requestInventoryCustodianSlipDatabase(`ics_slips?id=eq.${encodeURIComponent(slip.dbSlipId)}`, { method: "DELETE" });
                    } catch (cleanupError) {
                        console.warn("Could not remove the empty previous ICS header:", cleanupError);
                    }
                }
                return;
            }
        }
    }

    const targetIcsNo = String(slip.icsNo || "").trim().toLocaleLowerCase();
    const sameSlipRows = targetIcsNo
        ? inventoryCustodianSlips.filter((entry) => entry.dbSlipId && String(entry.icsNo || "").trim().toLocaleLowerCase() === targetIcsNo)
        : [];
    let slipId = slip.dbSlipId || sameSlipRows[0]?.dbSlipId;

    if (slipId) {
        const headerUpdateResponse = await requestInventoryCustodianSlipDatabase(`ics_slips?id=eq.${encodeURIComponent(slipId)}`, {
            method: "PATCH",
            body: JSON.stringify(headerPayload)
        });
        const updatedHeaders = await headerUpdateResponse.json();
        if (!Array.isArray(updatedHeaders) || updatedHeaders.length === 0) {
            throw new Error("Supabase did not update the ICS header.");
        }
    } else {
        const response = await requestInventoryCustodianSlipDatabase("ics_slips", {
            method: "POST",
            body: JSON.stringify(headerPayload)
        });
        const rows = await response.json();
        slipId = rows[0]?.id;
        if (!slipId) throw new Error("ICS header was created without an identifier.");
    }

    if (action === "update" && slip.dbItemId) {
        const itemUpdateResponse = await requestInventoryCustodianSlipDatabase(`ics_slip_items?id=eq.${encodeURIComponent(slip.dbItemId)}`, {
            method: "PATCH",
            body: JSON.stringify(getInventoryCustodianSlipItemPayload(slip, slipId, slip.lineNo || 1))
        });
        const updatedItems = await itemUpdateResponse.json();
        if (!Array.isArray(updatedItems) || updatedItems.length === 0) {
            throw new Error("Supabase did not update the selected ICS item.");
        }
    } else {
        const lineNo = Math.max(0, ...sameSlipRows.map((entry) => Number(entry.lineNo) || 0)) + 1;
        const itemInsertResponse = await requestInventoryCustodianSlipDatabase("ics_slip_items", {
            method: "POST",
            body: JSON.stringify(getInventoryCustodianSlipItemPayload(slip, slipId, lineNo))
        });
        const insertedItems = await itemInsertResponse.json();
        if (!Array.isArray(insertedItems) || insertedItems.length === 0) {
            throw new Error("Supabase did not create the ICS item.");
        }
    }
}

async function saveInventoryCustodianSlipBatchToDatabase(slips) {
    if (!Array.isArray(slips) || !slips.length) return;
    const headerPayload = getInventoryCustodianSlipHeaderPayload(slips[0]);
    const icsNo = String(slips[0].icsNo || "").trim().toLocaleLowerCase();
    const existingRows = inventoryCustodianSlips.filter((entry) =>
        entry.dbSlipId && String(entry.icsNo || "").trim().toLocaleLowerCase() === icsNo
    );
    let slipId = existingRows[0]?.dbSlipId || null;

    if (slipId) {
        const headerResponse = await requestInventoryCustodianSlipDatabase(`ics_slips?id=eq.${encodeURIComponent(slipId)}`, {
            method: "PATCH",
            body: JSON.stringify(headerPayload)
        });
        const updatedHeaders = await headerResponse.json();
        if (!Array.isArray(updatedHeaders) || !updatedHeaders.length) throw new Error("Supabase did not update the ICS header.");
    } else {
        const headerResponse = await requestInventoryCustodianSlipDatabase("ics_slips", {
            method: "POST",
            body: JSON.stringify(headerPayload)
        });
        const headerRows = await headerResponse.json();
        slipId = headerRows[0]?.id || null;
        if (!slipId) throw new Error("An ICS header could not be created for the selected items.");
    }

    const startLineNo = Math.max(0, ...existingRows.map((entry) => Number(entry.lineNo) || 0));
    const itemPayloads = slips.map((slip, index) => getInventoryCustodianSlipItemPayload(slip, slipId, startLineNo + index + 1));
    const itemResponse = await requestInventoryCustodianSlipDatabase("ics_slip_items", {
        method: "POST",
        body: JSON.stringify(itemPayloads)
    });
    const insertedItems = await itemResponse.json();
    if (!Array.isArray(insertedItems) || insertedItems.length !== itemPayloads.length) {
        throw new Error("Supabase did not save every selected ICS item.");
    }
}

async function deleteInventoryCustodianSlipFromDatabase(slip) {
    if (!slip) return;
    const sameSlipRows = inventoryCustodianSlips.filter((entry) => slip.dbSlipId && entry.dbSlipId === slip.dbSlipId);
    const itemCount = sameSlipRows.length;

    if (slip.dbItemId) {
        try {
            await requestInventoryCustodianSlipDatabase(`ics_slip_items?id=eq.${encodeURIComponent(slip.dbItemId)}`, { method: "DELETE" });
        } catch (error) {
            console.warn("Could not delete from ics_slip_items:", error);
        }
    }

    if (slip.dbSlipId && itemCount <= 1) {
        try {
            await requestInventoryCustodianSlipDatabase(`ics_slips?id=eq.${encodeURIComponent(slip.dbSlipId)}`, { method: "DELETE" });
        } catch (error) {
            console.warn("Could not delete from ics_slips:", error);
        }
    }
}

function updateInventoryCustodianSlipTotal() {
    const quantity = Number(document.querySelector("#icsQuantity").value);
    const unitCost = Number(document.querySelector("#icsUnitCost").value);
    const totalCost = document.querySelector("#icsTotalCost");
    totalCost.value = Number.isFinite(quantity) && Number.isFinite(unitCost)
        ? (quantity * unitCost).toFixed(2)
        : "";
}

function resetInventoryCustodianSlipForm() {
    const form = document.querySelector("#icsSlipForm");
    if (!form) return;

    form.reset();
    const entitySelect = document.querySelector("#icsEntityName");
    if (entitySelect) entitySelect.value = defaultIcsEntityName;
    document.querySelector("#icsEditingId").value = "";
    document.querySelector("#icsNo").value = "";
    document.querySelector("#icsTotalCost").value = "";
    document.querySelector("#icsFormTitle").textContent = "Inventory Custodian Slip";
    isIcsBatchMode = false;
    icsBatchItems = [];
    setIcsSingleItemFieldsVisible(true);
    if (dom.icsBatchReview) dom.icsBatchReview.hidden = true;
    if (dom.icsBatchItems) dom.icsBatchItems.innerHTML = "";
    setIcsBatchSharedFieldsVisible(false);

    const descSearch = document.querySelector("#icsDescriptionSearch");
    if (descSearch) descSearch.value = "";
    const descSelect = document.querySelector("#icsDescription");
    if (descSelect) descSelect.value = "";
    closeIcsDropdownMenu();
    filterIcsDropdownOptions("");
}

function setIcsSingleItemFieldsVisible(visible) {
    const fieldIds = [
        "icsInventoryItemNoField", "icsSingleDescriptionField", "icsAdditionalItemField", "icsUnitField",
        "icsQuantityField", "icsUnitCostField", "icsTotalCostField", "icsUsefulLifeField"
    ];
    fieldIds.forEach((id) => {
        const field = document.getElementById(id);
        if (field) field.hidden = !visible;
    });
    ["icsAdditionalUnitRow", "icsQuantityCostRow", "icsTotalLifeRow"].forEach((id) => {
        const row = document.getElementById(id);
        if (row) row.hidden = !visible;
    });
    ["icsInventoryItemNo", "icsDescriptionSearch", "icsUnit", "icsQuantity", "icsUnitCost"].forEach((id) => {
        const input = document.getElementById(id);
        if (input) input.required = visible && ["icsInventoryItemNo", "icsDescriptionSearch", "icsUnit", "icsQuantity", "icsUnitCost"].includes(id);
    });
}

function setIcsBatchSharedFieldsVisible(batchMode) {
    const batchFields = document.querySelector(".ics-batch-shared-fields");
    const numberField = document.querySelector("#icsNoField");
    const signatoryFields = document.querySelector("#icsSignatoriesFields");
    if (batchFields) batchFields.hidden = !batchMode;
    if (numberField) numberField.hidden = batchMode;
    if (signatoryFields) signatoryFields.hidden = batchMode;
    const standardIcsNo = document.querySelector("#icsNo");
    if (standardIcsNo) standardIcsNo.required = !batchMode;
    ["icsBatchIcsNoInput", "icsBatchReceivedFrom", "icsBatchReceivedBy"].forEach((id) => {
        const field = document.getElementById(id);
        if (field) field.required = batchMode;
    });
}

function initializeIcsBatchSharedFields() {
    const fieldPairs = [
        ["icsReceivedFrom", "icsBatchReceivedFrom"],
        ["icsReceivedBy", "icsBatchReceivedBy"]
    ];
    fieldPairs.forEach(([sourceId, batchId]) => {
        const source = document.getElementById(sourceId);
        const batch = document.getElementById(batchId);
        if (!source || !batch) return;
        batch.innerHTML = source.innerHTML;
        batch.value = source.value;
    });
    const inputPairs = [
        ["icsNo", "icsBatchIcsNoInput"],
        ["icsReceivedFromPosition", "icsBatchReceivedFromPosition"],
        ["icsReceivedFromDate", "icsBatchReceivedFromDate"],
        ["icsReceivedByPosition", "icsBatchReceivedByPosition"],
        ["icsReceivedByDate", "icsBatchReceivedByDate"]
    ];
    inputPairs.forEach(([sourceId, batchId]) => {
        const source = document.getElementById(sourceId);
        const batch = document.getElementById(batchId);
        if (source && batch) batch.value = source.value;
    });
}

function beginIcsBatch() {
    const selectedAssets = Array.from(selectedIcsAssetIds)
        .map((assetId) => items.find((item) => String(item.assetId) === assetId))
        .filter((item) => item && !hasIssuedInventoryCustodianSlip(item));
    if (!selectedAssets.length) {
        showToast("Select at least one item without an ICS first.");
        return;
    }
    const fundClusters = new Set(selectedAssets.map((asset) => String(asset.fundCluster || "").trim().toLocaleLowerCase()));
    if (fundClusters.size > 1) {
        showToast("Select items from the same fund cluster to create one ICS batch.");
        return;
    }

    resetInventoryCustodianSlipForm();
    isIcsBatchMode = true;
    setIcsBatchSharedFieldsVisible(true);
    initializeIcsBatchSharedFields();
    icsBatchItems = selectedAssets.map((asset) => ({
        assetId: asset.assetId,
        quantity: String(Math.max(1, Math.floor(Number(asset.onHand ?? asset.quantity ?? 1) || 1))),
        estimatedUsefulLife: String(asset.estimatedUsefulLife ?? asset.est_useful_life ?? "")
    }));
    setIcsSingleItemFieldsVisible(false);
    if (dom.icsBatchReview) dom.icsBatchReview.hidden = false;
    document.querySelector("#icsFormTitle").textContent = `Inventory Custodian Slip (${icsBatchItems.length} items)`;
    renderIcsBatchItems();

    const firstAsset = selectedAssets[0];
    document.querySelector("#icsFundCluster").value = firstAsset.fundCluster || "";
    dom.icsBatchIcsNoInput?.focus();
    showModule("document");
}

function renderIcsBatchItems() {
    if (!dom.icsBatchItems) return;
    dom.icsBatchItems.innerHTML = icsBatchItems.map((entry) => {
        const asset = items.find((item) => String(item.assetId) === String(entry.assetId));
        if (!asset) return "";
        const inventoryNo = getAssetInventoryItemNo(asset) || "-";
        return `<tr data-ics-batch-asset="${escapeHtml(asset.assetId)}">
            <td>${escapeHtml(inventoryNo)}</td>
            <td>${escapeHtml(getIcsAssetDescription(asset) || "-")}</td>
            <td><input type="number" min="1" step="1" required aria-label="Quantity for ${escapeHtml(inventoryNo)}" data-ics-batch-quantity value="${escapeHtml(entry.quantity)}"></td>
            <td>${escapeHtml(formatCurrency(asset.unitValue ?? 0))}</td>
            <td><input type="text" aria-label="Estimated useful life for ${escapeHtml(inventoryNo)}" data-ics-batch-useful-life value="${escapeHtml(entry.estimatedUsefulLife)}"></td>
            <td><button type="button" class="ics-batch-remove" data-ics-batch-remove="${escapeHtml(asset.assetId)}" aria-label="Remove ${escapeHtml(inventoryNo)} from batch">Remove</button></td>
        </tr>`;
    }).join("");
}

function getIcsBatchSlipsFromForm() {
    const shared = getInventoryCustodianSlipFormData();
    return icsBatchItems.map((entry) => {
        const asset = items.find((item) => String(item.assetId) === String(entry.assetId));
        if (!asset) throw new Error("One of the selected inventory items is no longer available.");
        const quantity = Number(entry.quantity);
        const unitCost = Number(String(asset.unitValue ?? 0).replace(/[^0-9.-]/g, "")) || 0;
        return {
            ...shared,
            id: `ICS-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            dbAssetId: asset.id || asset.dbId || null,
            assetId: asset.assetId,
            inventoryItemNo: getAssetInventoryItemNo(asset),
            description: getIcsAssetDescription(asset),
            additionalItem: asset.additionalItem || "",
            quantity: String(quantity),
            unit: asset.unitMeasurement || "",
            unitCost: String(unitCost),
            totalCost: (quantity * unitCost).toFixed(2),
            estimatedUsefulLife: String(entry.estimatedUsefulLife || "").trim(),
            savedAt: new Date().toISOString()
        };
    });
}

async function saveIcsBatchFromForm() {
    if (!isIcsBatchMode || !icsBatchItems.length) return;
    let slips;
    try {
        slips = getIcsBatchSlipsFromForm();
        if (hasInventoryCustodianSlipRemoteDatabase()) {
            await saveInventoryCustodianSlipBatchToDatabase(slips);
            await loadInventoryCustodianSlipsFromDatabase();
        } else {
            inventoryCustodianSlips.unshift(...slips);
            saveInventoryCustodianSlips();
        }
        for (const slip of slips) {
            try {
                await updateAssetAccountablePersonFromIcs(slip);
            } catch (error) {
                console.warn("The ICS item saved, but its inventory accountable person could not be synchronized.", error);
            }
        }
    } catch (error) {
        console.error(error);
        setDatabaseStatus("Local fallback is active.", "The backend could not receive the full ICS batch.");
        showToast(`Could not save the ICS batch: ${error.message || "Please check the database connection."}`);
        return;
    }

    slips.forEach((slip) => selectedIcsAssetIds.delete(String(slip.assetId)));
    renderIcsGeneratedCount();
    renderInventoryCustodianSlipTable();
    renderRecentAssets();
    renderTable();
    populateIcsDescriptionDropdown("");
    resetInventoryCustodianSlipForm();
    showSuccessModal(`${slips.length} ICS item${slips.length === 1 ? "" : "s"} saved successfully!`, "Success", { refreshInventory: false });
}

function getIcsAssetDescription(item) {
    const itemBrandModel = String(item.itemBrandModel || "").trim();
    const serialNo = String(item.serialNo || "").trim();
    return serialNo ? `${itemBrandModel} - SN: ${serialNo}` : itemBrandModel;
}

function closeIcsDropdownMenu() {
    const menu = document.querySelector("#icsOptionsMenu");
    const container = document.querySelector("#icsSearchableSelect");
    if (menu) menu.style.display = "none";
    if (container) container.classList.remove("open");
}

function openIcsDropdownMenu() {
    const menu = document.querySelector("#icsOptionsMenu");
    const container = document.querySelector("#icsSearchableSelect");
    if (menu) menu.style.display = "block";
    if (container) container.classList.add("open");
}

function toggleIcsDropdownMenu() {
    const menu = document.querySelector("#icsOptionsMenu");
    if (!menu) return;
    if (menu.style.display === "none" || !menu.style.display) {
        const searchInput = document.querySelector("#icsDescriptionSearch");
        filterIcsDropdownOptions(searchInput ? searchInput.value : "");
        openIcsDropdownMenu();
    } else {
        closeIcsDropdownMenu();
    }
}

function filterIcsDropdownOptions(filterText = "") {
    const list = document.querySelector("#icsOptionsList");
    if (!list) return;

    const query = String(filterText || "").trim().toLowerCase();
    const optionItems = list.querySelectorAll(".ics-option-item");
    let matchCount = 0;

    optionItems.forEach((itemEl) => {
        const text = (itemEl.dataset.text || itemEl.textContent || "").toLowerCase();
        if (!query || text.includes(query)) {
            itemEl.style.display = "flex";
            matchCount++;
        } else {
            itemEl.style.display = "none";
        }
    });

    let noResultsEl = list.querySelector(".ics-option-no-results");
    if (matchCount === 0) {
        if (!noResultsEl) {
            noResultsEl = document.createElement("div");
            noResultsEl.className = "ics-option-no-results";
            noResultsEl.textContent = "No matching inventory items found";
            list.appendChild(noResultsEl);
        }
        noResultsEl.style.display = "block";
    } else if (noResultsEl) {
        noResultsEl.style.display = "none";
    }
}

let isSelectingIcsOption = false;

function selectIcsDescriptionItem(description, assetId) {
    isSelectingIcsOption = true;
    const searchInput = document.querySelector("#icsDescriptionSearch");
    const descriptionSelect = document.querySelector("#icsDescription");

    if (searchInput) {
        searchInput.value = description;
        searchInput.blur();
    }

    if (descriptionSelect) {
        if (description && !Array.from(descriptionSelect.options).some(opt => opt.value === description)) {
            const opt = document.createElement("option");
            opt.value = description;
            opt.textContent = description;
            if (assetId) opt.dataset.assetId = assetId;
            descriptionSelect.appendChild(opt);
        }
        descriptionSelect.value = description;
        if (assetId && descriptionSelect.selectedOptions[0]) {
            descriptionSelect.selectedOptions[0].dataset.assetId = assetId;
        }
    }

    closeIcsDropdownMenu();
    setTimeout(() => {
        isSelectingIcsOption = false;
    }, 250);

    let asset = null;
    if (assetId) {
        asset = items.find(i => i.assetId === assetId);
    }
    if (!asset && description) {
        asset = findAssetByIcsDescription(description);
    }
    populateIcsFieldsFromDescription(asset);
}

function populateIcsDescriptionDropdown(selectedValue = "") {
    const descriptionSelect = document.querySelector("#icsDescription");
    const searchInput = document.querySelector("#icsDescriptionSearch");
    const optionsList = document.querySelector("#icsOptionsList");

    const options = items
        .map((item) => {
            const description = getIcsAssetDescription(item);
            return {
                description,
                assetId: item.assetId,
                inventoryItemNo: getAssetInventoryItemNo(item),
                unitValue: item.unitValue ?? "",
                hasIssuedIcs: hasIssuedInventoryCustodianSlip(item)
            };
        })
        .filter((entry) => entry.description)
        .sort((first, second) => first.description.localeCompare(second.description, undefined, { sensitivity: "base" }));

    if (descriptionSelect) {
        descriptionSelect.innerHTML = '<option value="">Select an inventory item</option>';
        descriptionSelect.insertAdjacentHTML("beforeend", options.map((entry) => `
            <option value="${escapeHtml(entry.description)}" data-asset-id="${escapeHtml(entry.assetId)}">${escapeHtml(entry.description)}</option>
        `).join(""));

        if (selectedValue && options.some((entry) => entry.description === selectedValue)) {
            descriptionSelect.value = selectedValue;
        }
    }

    if (optionsList) {
        optionsList.innerHTML = options.map((entry) => `
            <div class="ics-option-item" tabindex="-1" data-value="${escapeHtml(entry.description)}" data-text="${escapeHtml(entry.description)}" data-asset-id="${escapeHtml(entry.assetId)}">
                <div class="ics-option-main">
                    <span class="ics-option-title">${escapeHtml(entry.description)}</span>
                    ${entry.inventoryItemNo ? `<span class="ics-option-subtitle">Item No: ${escapeHtml(entry.inventoryItemNo)}</span>` : ""}
                </div>
                ${entry.hasIssuedIcs ? '<span class="ics-issued-indicator" title="This inventory record has an ICS"><span aria-hidden="true">✓</span> ICS generated</span>' : ""}
                ${entry.unitValue ? `<span class="ics-option-cost">${formatCurrency(entry.unitValue)}</span>` : ""}
            </div>
        `).join("");

        optionsList.querySelectorAll(".ics-option-item").forEach((itemEl) => {
            itemEl.addEventListener("mousedown", (e) => {
                e.preventDefault();
            });
            itemEl.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                const desc = itemEl.dataset.value;
                const aid = itemEl.dataset.assetId;
                selectIcsDescriptionItem(desc, aid);
            });
            itemEl.addEventListener("keydown", (e) => {
                const visibleItems = Array.from(optionsList.querySelectorAll(".ics-option-item"))
                    .filter((option) => option.style.display !== "none");
                const currentIndex = visibleItems.indexOf(itemEl);
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                    e.preventDefault();
                    const direction = e.key === "ArrowDown" ? 1 : -1;
                    const nextItem = visibleItems[currentIndex + direction];
                    if (nextItem) {
                        nextItem.focus();
                        nextItem.scrollIntoView({ block: "nearest" });
                    }
                } else if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectIcsDescriptionItem(itemEl.dataset.value, itemEl.dataset.assetId);
                    if (e.key === "Enter") document.querySelector("#icsQuantity")?.focus();
                }
            });
        });
    }

    if (selectedValue && searchInput) {
        searchInput.value = selectedValue;
    }
}

function findAssetByIcsDescription(desc) {
    if (!desc) return null;
    const cleanDesc = String(desc).trim();
    return items.find((item) => getIcsAssetDescription(item).toLowerCase() === cleanDesc.toLowerCase())
        || items.find((item) => String(item.itemBrandModel || "").trim().toLowerCase() === cleanDesc.toLowerCase())
        || items.find((item) => {
            const withSn = `${String(item.itemBrandModel || "").trim()} - ${String(item.serialNo || "").trim()}`.toLowerCase();
            return withSn === cleanDesc.toLowerCase();
        });
}

function populateIcsFieldsFromDescription(selectedAssetOverride = null) {
    let selectedAsset = selectedAssetOverride;

    if (!selectedAsset) {
        const descriptionSelect = document.querySelector("#icsDescription");
        const selectedAssetId = descriptionSelect?.selectedOptions[0]?.dataset.assetId;
        if (selectedAssetId) {
            selectedAsset = items.find((item) => item.assetId === selectedAssetId);
        }
    }

    if (!selectedAsset) {
        const searchInput = document.querySelector("#icsDescriptionSearch");
        const currentVal = (searchInput?.value || document.querySelector("#icsDescription")?.value || "").trim();
        selectedAsset = findAssetByIcsDescription(currentVal);
    }

    const fundClusterEl = document.querySelector("#icsFundCluster");
    const inventoryItemNoEl = document.querySelector("#icsInventoryItemNo");
    const additionalItemEl = document.querySelector("#icsAdditionalItem");
    const unitEl = document.querySelector("#icsUnit");
    const unitCostEl = document.querySelector("#icsUnitCost");
    const usefulLifeEl = document.querySelector("#icsEstimatedUsefulLife");

    if (!selectedAsset) {
        // If no matching asset is selected/found, clear auto-filled read-only fields
        if (inventoryItemNoEl) inventoryItemNoEl.value = "";
        if (additionalItemEl) additionalItemEl.value = "";
        if (unitEl) unitEl.value = "";
        if (unitCostEl) unitCostEl.value = "";
        if (usefulLifeEl) usefulLifeEl.value = "";
        updateInventoryCustodianSlipTotal();
        return;
    }

    if (fundClusterEl && !fundClusterEl.value) fundClusterEl.value = selectedAsset.fundCluster || "";
    if (inventoryItemNoEl) {
        inventoryItemNoEl.value = selectedAsset.property_no
            || selectedAsset.propertyNo
            || selectedAsset.semi_expandable_no
            || selectedAsset.semiExpandableNo
            || "";
    }
    if (additionalItemEl) additionalItemEl.value = selectedAsset.additionalItem || "";
    if (unitEl) unitEl.value = selectedAsset.unitMeasurement || "";
    if (unitCostEl) unitCostEl.value = selectedAsset.unitValue ?? "";
    if (usefulLifeEl) usefulLifeEl.value = selectedAsset.estimatedUsefulLife ?? selectedAsset.est_useful_life ?? "";
    updateInventoryCustodianSlipTotal();
}

function getInventoryCustodianSlipFormData() {
    const value = (selector) => {
        const el = document.querySelector(selector);
        return el ? el.value.trim() : "";
    };

    const descSearch = document.querySelector("#icsDescriptionSearch");
    const descSelect = document.querySelector("#icsDescription");
    const descriptionVal = (descSearch?.value || descSelect?.value || "").trim();

    const descSelectEl = document.querySelector("#icsDescription");
    const selAssetId = descSelectEl?.selectedOptions[0]?.dataset?.assetId;
    const selAsset = selAssetId ? (Array.isArray(items) ? items : []).find((a) => a.assetId === selAssetId) : null;

    return {
        id: document.querySelector("#icsEditingId").value || `ICS-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        dbAssetId: selAsset ? (selAsset.id || selAsset.dbId || null) : null,
        assetId: selAssetId || null,
        entityName: value("#icsEntityName"),
        fundCluster: value("#icsFundCluster"),
        icsNo: value("#icsNo"),
        inventoryItemNo: value("#icsInventoryItemNo"),
        description: descriptionVal,
        additionalItem: value("#icsAdditionalItem"),
        quantity: value("#icsQuantity"),
        unit: value("#icsUnit"),
        unitCost: value("#icsUnitCost"),
        totalCost: value("#icsTotalCost"),
        estimatedUsefulLife: value("#icsEstimatedUsefulLife"),
        receivedFrom: value("#icsReceivedFrom"),
        receivedBy: value("#icsReceivedBy"),
        receivedFromPosition: value("#icsReceivedFromPosition"),
        receivedByPosition: value("#icsReceivedByPosition"),
        receivedFromDate: value("#icsReceivedFromDate"),
        receivedByDate: value("#icsReceivedByDate"),
        savedAt: new Date().toISOString()
    };
}

function renderInventoryCustodianSlipTable() {
    const table = document.querySelector("#icsSlipTable");
    if (!table) return;

    inventoryCustodianSlips = dedupeInventoryCustodianSlips(inventoryCustodianSlips);
    const duplicateIcsSlips = new Set();
    findDuplicateNumberGroups(inventoryCustodianSlips, (slip) => [
        slip.inventoryItemNo || slip.inventory_item_no
    ]).forEach((group) => group.records.forEach((slip) => duplicateIcsSlips.add(slip)));

    const query = (dom.icsSlipSearchInput ? dom.icsSlipSearchInput.value : "").trim().toLowerCase();

    // Group records by ICS No. before pagination so one ICS group stays together.
    const slipGroups = new Map();
    inventoryCustodianSlips.forEach((slip, index) => {
        const icsNo = String(slip.icsNo || "").trim();
        const groupKey = icsNo ? `ics:${icsNo.toLowerCase()}` : `record:${slip.id || index}`;
        if (!slipGroups.has(groupKey)) slipGroups.set(groupKey, { key: groupKey, icsNo, slips: [] });
        slipGroups.get(groupKey).slips.push(slip);
    });

    const matchesQuery = (slip) => {
        const linkedAsset = findAssetForInventoryCustodianSlip(slip);
        return [
                slip.description,
                slip.icsNo,
                slip.inventoryItemNo,
                linkedAsset ? getCurrentAssetInventoryNumber(linkedAsset) : "",
                linkedAsset?.propertyNo,
                linkedAsset?.property_no,
                linkedAsset?.semiExpandableNo,
                linkedAsset?.semi_expandable_no,
                linkedAsset ? getIcsAssetDescription(linkedAsset) : "",
                linkedAsset?.serialNo,
                slip.quantity,
                slip.unit,
                slip.receivedBy,
                slip.receivedFrom,
                slip.receivedByPosition,
                slip.receivedFromPosition,
                slip.entityName,
                slip.fundCluster,
                slip.additionalItem,
                slip.estimatedUsefulLife,
                slip.totalCost
            ].some((field) => String(field ?? "").toLowerCase().includes(query));
    };
    const filteredGroups = [...slipGroups.values()].filter((group) =>
        !query || group.slips.some(matchesQuery)
    );

    const totalPages = Math.max(1, Math.ceil(filteredGroups.length / icsSlipPageSize));
    icsSlipPage = Math.min(Math.max(1, icsSlipPage), totalPages);
    const startIndex = (icsSlipPage - 1) * icsSlipPageSize;
    const visibleGroups = filteredGroups.slice(startIndex, startIndex + icsSlipPageSize);

    table.innerHTML = visibleGroups.length
        ? visibleGroups.map((group) => {
            const isCollapsed = group.slips.length > 1 && collapsedIcsSlipGroups.has(group.key);
            const groupHasDuplicate = group.slips.some((slip) => duplicateIcsSlips.has(slip));
            const visibleItems = isCollapsed ? [group.slips[0]] : group.slips;
            return visibleItems.map((slip, index) => {
                const linkedAsset = findAssetForInventoryCustodianSlip(slip);
                const currentInventoryNo = linkedAsset ? getCurrentAssetInventoryNumber(linkedAsset) : "";
                const savedInventoryNo = String(slip.inventoryItemNo || "").trim();
                const inventoryNumberChanged = currentInventoryNo && currentInventoryNo.toLocaleLowerCase() !== savedInventoryNo.toLocaleLowerCase();
                return `
            <tr${duplicateIcsSlips.has(slip) || (isCollapsed && groupHasDuplicate) ? ' class="duplicate-number-row" title="This ICS group contains a duplicate Inventory Item No."' : ""}>
                ${index === 0 ? `<td class="ics-group-toggle-cell" rowspan="${visibleItems.length}">${group.slips.length > 1 ? `<button type="button" class="ics-group-toggle" data-ics-group-toggle="${escapeHtml(group.key)}" aria-expanded="${!isCollapsed}" aria-label="${isCollapsed ? "Expand" : "Collapse"} items for ICS No. ${escapeHtml(group.icsNo)}">${isCollapsed ? "+" : "-"}</button>` : ""}</td><td class="ics-slip-number-group" rowspan="${visibleItems.length}">${escapeHtml(group.icsNo || "-")}</td>` : ""}
                <td class="ics-slip-description-column">${escapeHtml(slip.description)}</td>
                <td class="ics-slip-inventory-number-column">${escapeHtml(savedInventoryNo || "-")}${inventoryNumberChanged ? `<div class="ics-current-inventory-number">Current: ${escapeHtml(currentInventoryNo)}</div>` : ""}</td>
                <td class="ics-slip-quantity-column">${escapeHtml(slip.quantity ?? "-")}</td>
                <td class="ics-slip-unit-column">${escapeHtml(slip.unit || "-")}</td>
                <td class="ics-slip-recipient-column">${escapeHtml(slip.receivedBy || "-")}</td>
                <td class="ics-slip-total-cost-column">${escapeHtml(formatPeso(Number(slip.totalCost) || 0))}</td>
                <td class="ics-slip-actions-column">
                    <div class="row-actions">
                        ${findAssetForInventoryCustodianSlip(slip) ? `<button type="button" data-ics-action="qr" data-ics-id="${escapeHtml(slip.id)}">QR</button>` : ""}
                        <button type="button" data-ics-action="open" data-ics-id="${escapeHtml(slip.id)}">Open</button>
                        <button type="button" data-ics-action="edit" data-ics-id="${escapeHtml(slip.id)}">Edit</button>
                        <button type="button" data-ics-action="delete" data-ics-id="${escapeHtml(slip.id)}">Delete</button>
                    </div>
                </td>
            </tr>
        `;
            }).join("");
        }).join("")
        : `<tr><td colspan="9">${query ? `No records matched "<strong>${escapeHtml(query)}</strong>".` : "No Inventory Custodian Slip records yet."}</td></tr>`;

    if (dom.icsSlipPagination) {
        dom.icsSlipPagination.innerHTML = filteredGroups.length > icsSlipPageSize ? `
            <button class="inventory-page-btn" type="button" data-ics-slip-page="${Math.max(1, icsSlipPage - 1)}" ${icsSlipPage === 1 ? "disabled" : ""}>Previous</button>
            <span class="inventory-page-status">Page ${icsSlipPage} of ${totalPages}${query ? ` (${filteredGroups.length} group${filteredGroups.length !== 1 ? "s" : ""})` : ""}</span>
            <button class="inventory-page-btn" type="button" data-ics-slip-page="${Math.min(totalPages, icsSlipPage + 1)}" ${icsSlipPage === totalPages ? "disabled" : ""}>Next</button>
        ` : "";
    }
}

function getCurrentAssetInventoryNumber(asset) {
    if (!asset) return "";
    return String(
        asset.semiExpandableNo || asset.semi_expandable_no ||
        asset.propertyNo || asset.property_no ||
        getAssetInventoryItemNo(asset) || ""
    ).trim();
}

function findAssetForInventoryCustodianSlip(slip) {
    if (!slip) return null;
    const slipAssetIds = new Set([slip.assetId, slip.dbAssetId].map((value) => String(value || "").trim()).filter(Boolean));
    if (slipAssetIds.size) {
        const linkedAsset = items.find((asset) =>
            [asset.assetId, asset.asset_id, asset.id, asset.dbId]
                .some((value) => value != null && slipAssetIds.has(String(value).trim()))
        );
        if (linkedAsset) return linkedAsset;
    }

    const slipDesc = String(slip.description || "").trim().toLowerCase();
    const legacyDesc = slipDesc.replace(/\s+-\s+sn:\s*/i, " - ").trim();
    const slipItemNo = String(slip.inventoryItemNo || "").trim().toLowerCase();

    // 1. Direct description match
    let found = items.find((asset) => getIcsAssetDescription(asset).toLowerCase() === slipDesc);
    if (found) return found;

    // 2. Legacy description match
    found = items.find((asset) => `${String(asset.itemBrandModel || "").trim()} - ${String(asset.serialNo || "").trim()}`.toLowerCase() === legacyDesc);
    if (found) return found;

    // 3. Item No / Semi-expandable / Property No match
    if (slipItemNo && slipItemNo !== "—" && slipItemNo !== "-") {
        found = items.find((asset) => 
            [asset.semiExpandableNo, asset.semi_expandable_no, asset.propertyNo, asset.property_no, asset.assetId, asset.asset_id]
                .some((value) => String(value || "").trim().toLowerCase() === slipItemNo)
        );
        if (found) return found;
    }

    // 4. Item Brand/Model match
    if (slipDesc && slipDesc !== "—" && slipDesc !== "-") {
        found = items.find((asset) => {
            const bm = String(asset.itemBrandModel || "").trim().toLowerCase();
            return bm && (bm === slipDesc || slipDesc.startsWith(bm));
        });
        if (found) return found;
    }

    return null;
}

async function updateAssetAccountablePersonFromIcs(slip, options = {}) {
    if (!slip) return;
    const newAccountable = String(slip.receivedBy || "").trim();

    const allAssets = (typeof items !== "undefined" && Array.isArray(items) && items.length > 0)
        ? items
        : (Array.isArray(window.inventoryData) ? window.inventoryData : []);

    // Try finding by selected dropdown assetId or slip.assetId first
    let asset = null;
    if (slip.dbAssetId) {
        asset = allAssets.find((a) => a.id === slip.dbAssetId || a.dbId === slip.dbAssetId);
    }
    if (!asset && slip.assetId) {
        asset = allAssets.find((a) => a.assetId === slip.assetId || a.asset_id === slip.assetId || String(a.id) === String(slip.assetId));
    }
    if (!asset) {
        const descSelect = document.querySelector("#icsDescription");
        const selectedAssetId = descSelect?.selectedOptions[0]?.dataset?.assetId;
        if (selectedAssetId) {
            asset = allAssets.find((a) => a.assetId === selectedAssetId || a.asset_id === selectedAssetId);
        }
    }
    if (!asset) {
        asset = findAssetForInventoryCustodianSlip(slip);
    }

    if (!asset) {
        console.warn("Could not find matching inventory asset to update accountable person for ICS slip:", slip);
        return;
    }

    const nextIssueDate = String(slip.receivedFromDate || "").trim();
    const issueDateChanged = Boolean(nextIssueDate && String(asset.dateIssue || "").trim() !== nextIssueDate);
    const shouldAssignStatus = Boolean(newAccountable && String(asset.status || "").toLowerCase() === "available");
    const accountableChanged = Boolean(!options.dateOnly && newAccountable && (
        String(asset.accountable || "").trim() !== newAccountable || shouldAssignStatus
    ));
    if (!issueDateChanged && !accountableChanged) return;

    // Keep the inventory issue date aligned with this item's ICS "Date Issued".
    if (issueDateChanged) {
        asset.dateIssue = slip.receivedFromDate;
    }

    // Update accountable person only when the ICS has a recipient.
    if (accountableChanged) {
        asset.accountable = newAccountable;
        if (!asset.status || shouldAssignStatus) {
            asset.status = "Assigned";
        }
    }
    asset.updatedAt = new Date().toISOString();

    // Persist to local storage and window.inventoryData
    saveLocal();
    window.inventoryData = items;

    // Persist to Supabase assets table
    if (supabaseUrl && supabaseAnonKey && supabaseAnonKey !== "YOUR_SUPABASE_ANON_KEY") {
        try {
            const patchPayload = { updated_at: asset.updatedAt };
            if (accountableChanged) {
                patchPayload.accountable_person = newAccountable;
                patchPayload.status = asset.status;
            }
            if (issueDateChanged) {
                patchPayload.date_issue = asset.dateIssue;
            }
            const assetIdent = asset.assetId || asset.asset_id;
            const queryParam = assetIdent ? `asset_id=eq.${encodeURIComponent(assetIdent)}` : `id=eq.${encodeURIComponent(asset.id || asset.dbId)}`;
            await fetch(`${supabaseUrl}/rest/v1/assets?${queryParam}`, {
                method: "PATCH",
                headers: {
                    ...supabaseHeaders,
                    "Content-Type": "application/json",
                    Prefer: "return=representation"
                },
                body: JSON.stringify(patchPayload)
            });
        } catch (err) {
            console.warn("Failed to persist asset accountable person update to Supabase:", err);
        }
    }

    if (options.refresh === false) return;

    // Update report cache
    try {
        localStorage.setItem("accountablePersonReportEntries", JSON.stringify(getAccountablePersonEntries("all")));
    } catch (e) {}

    // Refresh Inventory module UI
    try {
        renderTable();
        renderStats();
        renderDashboard();
        renderRecentAssets();
    } catch (e) {}

    // Refresh Personnel module UI
    try {
        if (typeof window.updatePersonnelStatCards === "function") {
            window.updatePersonnelStatCards();
        }
        if (typeof window.renderPersonnelListTable === "function") {
            window.renderPersonnelListTable();
        }
        if (window.activePersonnel && typeof window.renderPersonnelProperties === "function") {
            await window.renderPersonnelProperties(window.activePersonnel);
        }
    } catch (e) {}
}

async function syncInventoryIssueDatesFromIcs(slips = inventoryCustodianSlips) {
    const chronologicalSlips = (Array.isArray(slips) ? slips : []).slice().sort((first, second) =>
        String(first.savedAt || first.createdAt || "").localeCompare(String(second.savedAt || second.createdAt || ""))
    );
    for (const slip of chronologicalSlips) {
        if (slip && slip.receivedFromDate) {
            await updateAssetAccountablePersonFromIcs(slip, { dateOnly: true, refresh: false });
        }
    }
}

window.updateAssetAccountablePersonFromIcs = updateAssetAccountablePersonFromIcs;

function editInventoryCustodianSlip(id) {
    if (isIcsBatchMode) resetInventoryCustodianSlipForm();
    let slip = null;
    if (typeof id === "object" && id !== null) {
        slip = id;
    } else {
        const needle = String(id || "").trim().toLowerCase();
        slip = inventoryCustodianSlips.find((entry) =>
            entry.id === id ||
            String(entry.id).toLowerCase() === needle ||
            String(entry.icsNo || "").trim().toLowerCase() === needle ||
            (entry.dbItemId && String(entry.dbItemId).toLowerCase() === needle) ||
            (entry.dbSlipId && String(entry.dbSlipId).toLowerCase() === needle)
        );
        if (!slip && Array.isArray(window.inventoryCustodianSlips)) {
            slip = window.inventoryCustodianSlips.find((entry) =>
                entry.id === id ||
                String(entry.id).toLowerCase() === needle ||
                String(entry.icsNo || "").trim().toLowerCase() === needle ||
                (entry.dbItemId && String(entry.dbItemId).toLowerCase() === needle) ||
                (entry.dbSlipId && String(entry.dbSlipId).toLowerCase() === needle)
            );
        }
    }
    if (!slip) {
        console.warn("Could not find Inventory Custodian Slip to edit for identifier:", id);
        return false;
    }

    if (!inventoryCustodianSlips.some((entry) => getInventoryCustodianSlipIdentity(entry) === getInventoryCustodianSlipIdentity(slip))) {
        inventoryCustodianSlips.unshift(slip);
    }
    inventoryCustodianSlips = dedupeInventoryCustodianSlips(inventoryCustodianSlips);

    const matchedAsset = findAssetForInventoryCustodianSlip(slip);

    // 1. Resolve Additional Item if missing from slip
    if (!slip.additionalItem) {
        if (matchedAsset && (matchedAsset.additionalItem || matchedAsset.additional_item)) {
            slip.additionalItem = matchedAsset.additionalItem || matchedAsset.additional_item;
        } else if (Array.isArray(items)) {
            const byNo = items.find((a) => (slip.inventoryItemNo && (a.propertyNo === slip.inventoryItemNo || a.semiExpandableNo === slip.inventoryItemNo || a.assetId === slip.inventoryItemNo)));
            if (byNo && (byNo.additionalItem || byNo.additional_item)) {
                slip.additionalItem = byNo.additionalItem || byNo.additional_item;
            }
        }
    }

    // 2. Resolve From Position/Office if missing from slip
    if (!slip.receivedFromPosition && slip.receivedFrom) {
        const fromName = String(slip.receivedFrom || "").trim().toLowerCase();
        const matchedSig = Array.isArray(signatoryEntries) ? signatoryEntries.find((entry) => String(entry.name || "").trim().toLowerCase() === fromName) : null;
        if (matchedSig && matchedSig.position) {
            slip.receivedFromPosition = matchedSig.position;
        }
    }

    // 3. Resolve Recipient Position/Office if missing from slip
    if (!slip.receivedByPosition && slip.receivedBy) {
        const byName = String(slip.receivedBy || "").trim().toLowerCase();
        const activeT = (window.activePersonnel && String(window.activePersonnel.teacher_name || "").trim().toLowerCase() === byName) ? window.activePersonnel : null;
        const matchedT = Array.isArray(teacherOptions) ? teacherOptions.find((entry) => String(entry.name || "").trim().toLowerCase() === byName) : null;
        const personnelFromList = (Array.isArray(window.personnelList)) ? window.personnelList.find((t) => String(t.teacher_name || "").trim().toLowerCase() === byName) : null;
        const matchedSig = Array.isArray(signatoryEntries) ? signatoryEntries.find((entry) => String(entry.name || "").trim().toLowerCase() === byName) : null;

        slip.receivedByPosition = (activeT && (activeT.position || activeT.plantilla_position)) ||
                                  (matchedT && matchedT.position) ||
                                  (personnelFromList && personnelFromList.plantilla_position) ||
                                  (matchedSig && matchedSig.position) ||
                                  "";
    }

    const fieldMap = {
        icsEditingId: "id",
        icsEntityName: "entityName",
        icsFundCluster: "fundCluster",
        icsNo: "icsNo",
        icsInventoryItemNo: "inventoryItemNo",
        icsDescription: "description",
        icsAdditionalItem: "additionalItem",
        icsQuantity: "quantity",
        icsUnit: "unit",
        icsUnitCost: "unitCost",
        icsTotalCost: "totalCost",
        icsEstimatedUsefulLife: "estimatedUsefulLife",
        icsReceivedFrom: "receivedFrom",
        icsReceivedBy: "receivedBy",
        icsReceivedFromPosition: "receivedFromPosition",
        icsReceivedByPosition: "receivedByPosition",
        icsReceivedFromDate: "receivedFromDate",
        icsReceivedByDate: "receivedByDate"
    };

    Object.entries(fieldMap).forEach(([elementId, property]) => {
        const el = document.querySelector(`#${elementId}`);
        if (!el) return;
        const val = slip[property] || "";
        if (elementId === "icsDescription" && val && !Array.from(el.options).some((opt) => opt.value === val)) {
            const opt = document.createElement("option");
            opt.value = val;
            opt.textContent = val;
            if (matchedAsset) opt.dataset.assetId = matchedAsset.assetId;
            el.appendChild(opt);
        }
        if (elementId === "icsReceivedFrom" && val) {
            const hasOption = Array.from(el.options).some((opt) => opt.value === val);
            if (!hasOption) {
                const opt = document.createElement("option");
                opt.value = val;
                opt.textContent = val;
                el.appendChild(opt);
            }
        }
        el.value = val;
        if (elementId === "icsDescription" && matchedAsset && el.selectedOptions[0]) {
            el.selectedOptions[0].dataset.assetId = matchedAsset.assetId;
        }
    });

    // Guarantee Additional Item, From Position, and Recipient Position are directly displayed
    const additionalItemEl = document.querySelector("#icsAdditionalItem");
    if (additionalItemEl) {
        additionalItemEl.value = slip.additionalItem || "";
    }
    const fromPosEl = document.querySelector("#icsReceivedFromPosition");
    if (fromPosEl && slip.receivedFromPosition) {
        fromPosEl.value = slip.receivedFromPosition;
    }
    const byPosEl = document.querySelector("#icsReceivedByPosition");
    if (byPosEl && slip.receivedByPosition) {
        byPosEl.value = slip.receivedByPosition;
    }

    const searchInput = document.querySelector("#icsDescriptionSearch");
    if (searchInput) {
        searchInput.value = slip.description || "";
        filterIcsDropdownOptions(slip.description || "");
    }

    document.querySelector("#icsFormTitle").textContent = "Edit Inventory Custodian Slip";
    showModule("document");

    const formEl = document.querySelector("#icsSlipForm");
    if (formEl) {
        setTimeout(() => {
            formEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
    }
    return true;
}

async function initInventoryCustodianSlipCrud() {
    const form = document.querySelector("#icsSlipForm");
    const table = document.querySelector("#icsSlipTable");
    if (!form || !table) return;
    setIcsBatchSharedFieldsVisible(false);

    populateIcsDescriptionDropdown();

    const descriptionSelect = document.querySelector("#icsDescription");
    const descriptionSearchInput = document.querySelector("#icsDescriptionSearch");
    const dropdownToggleBtn = document.querySelector("#icsDropdownToggleBtn");
    const searchableContainer = document.querySelector("#icsSearchableSelect");

    if (descriptionSearchInput) {
        descriptionSearchInput.addEventListener("input", () => {
            const val = descriptionSearchInput.value;
            filterIcsDropdownOptions(val);
            openIcsDropdownMenu();

            if (descriptionSelect) {
                const trimmed = val.trim();
                if (trimmed && !Array.from(descriptionSelect.options).some(opt => opt.value === trimmed)) {
                    const opt = document.createElement("option");
                    opt.value = trimmed;
                    opt.textContent = trimmed;
                    descriptionSelect.appendChild(opt);
                }
                descriptionSelect.value = trimmed;
            }
            populateIcsFieldsFromDescription();
        });

        descriptionSearchInput.addEventListener("focus", () => {
            if (isSelectingIcsOption) return;
            filterIcsDropdownOptions(descriptionSearchInput.value);
            openIcsDropdownMenu();
        });

        descriptionSearchInput.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeIcsDropdownMenu();
            } else if (e.key === "ArrowDown") {
                openIcsDropdownMenu();
                const firstVisible = document.querySelector(".ics-option-item[style*='display: flex']");
                if (firstVisible) firstVisible.focus();
            }
        });
    }

    if (dropdownToggleBtn) {
        dropdownToggleBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleIcsDropdownMenu();
            if (descriptionSearchInput) {
                descriptionSearchInput.focus();
            }
        });
    }

    document.addEventListener("click", (e) => {
        if (searchableContainer && !searchableContainer.contains(e.target)) {
            closeIcsDropdownMenu();
        }
    });

    populateIcsReceivedFromDropdown();
    populateIcsReceivedByDropdown();
    inventoryCustodianSlips = loadInventoryCustodianSlips();
    const initialIcsNo = document.querySelector("#icsNo");
    if (initialIcsNo) initialIcsNo.value = "";
    renderIcsGeneratedCount();
    renderInventoryCustodianSlipTable();
    renderRecentAssets();
    await syncInventoryIssueDatesFromIcs(inventoryCustodianSlips);

    try {
        if (await loadInventoryCustodianSlipsFromDatabase()) {
            renderIcsGeneratedCount();
            renderInventoryCustodianSlipTable();
            renderRecentAssets();
            if (typeof renderRspiReport === "function") {
                populateRspiIcsOptions();
                renderRspiReport();
            }
        }

    } catch (error) {
        console.error(error);
        showToast("ICS database unavailable. Using local saved slips.");
    }

    const receivedFromSelect = document.querySelector("#icsReceivedFrom");
    if (receivedFromSelect) {
        receivedFromSelect.addEventListener("change", () => {
            const selectedName = receivedFromSelect.value.trim();
            const positionInput = document.querySelector("#icsReceivedFromPosition");
            if (!positionInput) return;
            const matched = signatoryEntries.find((entry) => entry.name.toLowerCase() === selectedName.toLowerCase());
            if (matched && matched.position) {
                positionInput.value = matched.position;
            } else if (!selectedName) {
                positionInput.value = "";
            }
        });
    }

    const receivedBySelect = document.querySelector("#icsReceivedBy");
    if (receivedBySelect) {
        receivedBySelect.addEventListener("change", () => {
            const selectedName = receivedBySelect.value.trim();
            const positionInput = document.querySelector("#icsReceivedByPosition");
            if (!positionInput) return;
            const matchedTeacher = teacherOptions.find((entry) => entry.name.toLowerCase() === selectedName.toLowerCase());
            positionInput.value = (matchedTeacher && matchedTeacher.position) || "";
        });
    }

    ["#icsQuantity", "#icsUnitCost"].forEach((selector) => {
        document.querySelector(selector).addEventListener("input", updateInventoryCustodianSlipTotal);
    });

    document.querySelector("#icsClearBtn").addEventListener("click", resetInventoryCustodianSlipForm);
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;

        if (isIcsBatchMode) {
            await saveIcsBatchFromForm();
            return;
        }

        const slip = getInventoryCustodianSlipFormData();
        const existingIndex = inventoryCustodianSlips.findIndex((entry) => entry.id === slip.id);
        const action = existingIndex >= 0 ? "update" : "create";

        let saveSucceeded = false;
        try {
            if (hasInventoryCustodianSlipRemoteDatabase()) {
                const existing = existingIndex >= 0 ? inventoryCustodianSlips[existingIndex] : null;
                await saveInventoryCustodianSlipToDatabase(action, { ...existing, ...slip });
                await loadInventoryCustodianSlipsFromDatabase();
            } else if (existingIndex >= 0) {
                inventoryCustodianSlips[existingIndex] = slip;
            } else {
                inventoryCustodianSlips.unshift(slip);
            }

            saveInventoryCustodianSlips();
            renderIcsGeneratedCount();
            renderInventoryCustodianSlipTable();
            renderRecentAssets();
            renderTable();
            populateIcsDescriptionDropdown(document.querySelector("#icsDescription")?.value || "");

            // Synchronize Person Accountable in Inventory Module with the new "Received by"
            await updateAssetAccountablePersonFromIcs(slip);

            resetInventoryCustodianSlipForm();
            saveSucceeded = true;
        } catch (error) {
            console.error(error);
            setDatabaseStatus("Local fallback is active.", "The backend could not receive the latest change.");
            showToast(`Could not save the ICS record: ${error.message || "Please check the database connection."}`);
        }

        if (!saveSucceeded) return;
        showSuccessModal(
            action === "update" ? "ICS record updated successfully!" : "ICS record saved successfully!",
            "Success",
            { refreshInventory: false }
        );
    });

    table.addEventListener("click", async (event) => {
        const groupToggle = event.target.closest("button[data-ics-group-toggle]");
        if (groupToggle) {
            const groupKey = groupToggle.dataset.icsGroupToggle;
            if (collapsedIcsSlipGroups.has(groupKey)) collapsedIcsSlipGroups.delete(groupKey);
            else collapsedIcsSlipGroups.add(groupKey);
            renderInventoryCustodianSlipTable();
            return;
        }

        const button = event.target.closest("button[data-ics-action]");
        if (!button) return;

        const slip = inventoryCustodianSlips.find((entry) => entry.id === button.dataset.icsId);
        if (!slip) return;

        if (button.dataset.icsAction === "open") {
            openInventoryCustodianSlipPdf(slip);
            return;
        }

        if (button.dataset.icsAction === "qr") {
            const asset = findAssetForInventoryCustodianSlip(slip);
            if (!asset) {
                showToast("The asset for this ICS item could not be found.");
                return;
            }

            selectedId = asset.assetId;
            renderQr();
            showModule("qr");
            showToast("QR preview updated.");
            return;
        }

        if (button.dataset.icsAction === "edit") {
            editInventoryCustodianSlip(slip.id);
            return;
        }

        if (button.dataset.icsAction === "delete") {
            const confirmed = await showConfirmDialog({
                title: "Delete Document",
                message: `Are you sure you want to delete the Inventory Custodian Slip for "${slip.description || slip.icsNo || 'this item'}" (${slip.icsNo})? This action cannot be undone.`,
                confirmText: "Delete",
                cancelText: "Cancel"
            });
            if (!confirmed) return;

            const targetId = slip.id;

            // Immediately remove from local state and refresh UI
            inventoryCustodianSlips = inventoryCustodianSlips.filter((entry) => String(entry.id) !== String(targetId));
            saveInventoryCustodianSlips();
            renderIcsGeneratedCount();
            renderInventoryCustodianSlipTable();
            renderRecentAssets();

            // Reset the form if the deleted slip was currently active in edit mode
            const editingIdEl = document.querySelector("#icsEditingId");
            if (editingIdEl && String(editingIdEl.value) === String(targetId)) {
                resetInventoryCustodianSlipForm();
            }

            showToast("Inventory Custodian Slip deleted.");

            // Sync deletion to Supabase asynchronously if remote database is active
            if (hasInventoryCustodianSlipRemoteDatabase() && (slip.dbSlipId || slip.dbItemId)) {
                try {
                    await deleteInventoryCustodianSlipFromDatabase(slip);
                    await loadInventoryCustodianSlipsFromDatabase();
                    renderIcsGeneratedCount();
                    renderInventoryCustodianSlipTable();
                    renderRecentAssets();
                } catch (error) {
                    console.error("Remote database deletion error:", error);
                    // Local deletion is safely preserved
                }
            }
            return;
        }
    });
}

initInventoryCustodianSlipCrud();

async function createAndPersistInventoryCustodianSlip(slip) {
    if (hasInventoryCustodianSlipRemoteDatabase()) {
        await saveInventoryCustodianSlipToDatabase("create", slip);
        await updateAssetAccountablePersonFromIcs(slip);
        await loadInventoryCustodianSlipsFromDatabase();
    } else {
        inventoryCustodianSlips.unshift(slip);
        await updateAssetAccountablePersonFromIcs(slip);
    }
    saveInventoryCustodianSlips();
    renderIcsGeneratedCount();
    renderInventoryCustodianSlipTable();
    renderRecentAssets();
    return true;
}

window.createAndPersistInventoryCustodianSlip = createAndPersistInventoryCustodianSlip;
window.saveInventoryCustodianSlipToDatabase = saveInventoryCustodianSlipToDatabase;
window.loadInventoryCustodianSlipsFromDatabase = loadInventoryCustodianSlipsFromDatabase;
window.hasInventoryCustodianSlipRemoteDatabase = hasInventoryCustodianSlipRemoteDatabase;
window.saveInventoryCustodianSlips = saveInventoryCustodianSlips;
window.renderInventoryCustodianSlipTable = renderInventoryCustodianSlipTable;
window.renderIcsGeneratedCount = renderIcsGeneratedCount;
window.openInventoryCustodianSlipPdf = openInventoryCustodianSlipPdf;
window.editInventoryCustodianSlip = editInventoryCustodianSlip;
async function openInventoryCustodianSlipPdf(slip) {
    const JsPdf = window.jspdf && window.jspdf.jsPDF;
    if (!JsPdf) {
        showToast("PDF generation library is unavailable.");
        return;
    }

    const requestedIcsNo = String(slip.icsNo || "").trim().toLocaleLowerCase();
    const matchingIcsItems = requestedIcsNo
        ? inventoryCustodianSlips.filter((entry) => String(entry.icsNo || "").trim().toLocaleLowerCase() === requestedIcsNo)
        : [];
    const slipItems = (matchingIcsItems.length ? matchingIcsItems : [slip])
        .sort((first, second) => Number(first.lineNo || 0) - Number(second.lineNo || 0));
    if (!slipItems.length) {
        showToast("No ICS items are available for this document.");
        return;
    }

    const pdf = new JsPdf({ orientation: "portrait", unit: "mm", format: "a4" });
    const pageWidth = 210;
    const pageHeight = 297;
    const marginX = 6;  // equal left and right margin in mm
    const marginY = 8;  // top margin in mm            ← change this to adjust top margin

    // ── Font sizes (pt) ─────────────────────────────────────────────────────
    const fontTitle         = 16; // "INVENTORY CUSTODIAN SLIP" heading
    const fontMeta          = 11; // Entity Name / Fund Cluster / ICS No. lines
    const fontTableHeader   =  10; // column header labels inside the table
    const fontTableCell     =  10; // data rows inside the table  ← change this to resize cell text
    const fontSignature     = 11; // "Received from / by" labels
    const fontSignatureNote =  11; // name / position / date lines under signatures
    // ────────────────────────────────────────────────────────────────────────

    // Reallocate 5 mm from Description to Inventory Item No. while preserving the table width.
    const columns = [12, 15, 22, 22, 70, 35, 20];
    const formatAmount = (value) => {
        if (value === "" || value === null || value === undefined) return "";
        const num = Number(String(value).replace(/[^0-9.-]/g, ""));
        if (!Number.isFinite(num) || isNaN(num)) return String(value);
        return num.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };
    const headerSlip = slipItems[0];
    let tableStartY = 55;
    const tableBottomY = 167;
    let y = marginY;



    const loadSeal = () => new Promise((resolve) => {
        const seal = new Image();
        seal.onload = () => resolve(seal);
        seal.onerror = () => resolve(null);
        seal.src = "images/deped_logo.png";
    });
    const seal = await loadSeal();

    const drawDocumentHeading = () => {
        // Logo — centered horizontally above the title
        if (seal) pdf.addImage(seal, "PNG", pageWidth / 2 - 9.5, y, 19, 19);
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(fontTitle);
        // Title sits just below the logo (logo height 19 + 3 mm gap)
        pdf.text("INVENTORY CUSTODIAN SLIP", pageWidth / 2, y + 24, { align: "center" });
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(fontMeta);
        pdf.text("Entity Name:", marginX, y + 36);
        pdf.text(String(headerSlip.entityName || "-"), marginX + 25, y + 36);
        pdf.text("Fund Cluster:", marginX, y + 44);
        pdf.text(String(headerSlip.fundCluster || "-"), marginX + 25, y + 44);
        const icsNumberLines = pdf.splitTextToSize(`ICS No.: ${String(headerSlip.icsNo || "-")}`, 75);
        pdf.text(icsNumberLines, pageWidth - marginX, y + 44, { align: "right" });
        tableStartY = Math.max(55, y + 44 + (icsNumberLines.length - 1) * 4.5 + 3);
        y = tableStartY;
    };

    const drawTableHeader = () => {
        let x = marginX;
        const headerHeight = 14;
        const subHeaderHeight = 8;
        const fullHeight = headerHeight + subHeaderHeight;
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(fontTableHeader);
        [["Qty", columns[0]], ["Unit", columns[1]]].forEach(([label, width]) => {
            pdf.rect(x, y, width, fullHeight);
            pdf.text(label, x + width / 2, y + fullHeight / 2 + 1.5, { align: "center" });
            x += width;
        });
        pdf.rect(x, y, columns[2] + columns[3], headerHeight);
        pdf.text("Amount", x + (columns[2] + columns[3]) / 2, y + 5.5, { align: "center" });
        pdf.rect(x, y + headerHeight, columns[2], subHeaderHeight);
        pdf.text("Unit Cost", x + columns[2] / 2, y + headerHeight + 5, { align: "center" });
        x += columns[2];
        pdf.rect(x, y + headerHeight, columns[3], subHeaderHeight);
        pdf.text("Total Cost", x + columns[3] / 2, y + headerHeight + 5, { align: "center" });
        x += columns[3];
        [["Description", columns[4]], ["Inventory Item No.", columns[5]], ["Estimated Useful Life", columns[6]]].forEach(([label, width]) => {
            pdf.rect(x, y, width, fullHeight);
            pdf.text(pdf.splitTextToSize(label, width - 3), x + width / 2, y + fullHeight / 2 - 1, { align: "center" });
            x += width;
        });
        pdf.setFont("helvetica", "normal");
        y += fullHeight;
    };

    drawDocumentHeading();
    drawTableHeader();

    const dateGroups = new Map();
    slipItems.forEach((item, itemIndex) => {
        const matchedAsset = (typeof items !== "undefined" && Array.isArray(items))
            ? items.find((a) =>
                (item.assetId && (String(a.assetId) === String(item.assetId) || String(a.id) === String(item.assetId))) ||
                (item.dbAssetId && (String(a.id) === String(item.dbAssetId) || String(a.assetId) === String(item.dbAssetId))) ||
                (a.propertyNo && a.propertyNo === item.inventoryItemNo) ||
                (a.semiExpandableNo && a.semiExpandableNo === item.inventoryItemNo) ||
                (a.assetId && a.assetId === item.inventoryItemNo) ||
                (getIcsAssetDescription(a).toLowerCase() === String(item.description || "").trim().toLowerCase()) ||
                (String(a.itemBrandModel || "").trim().toLowerCase() === String(item.description || "").trim().toLowerCase())
            )
            : null;

        // Resolve Serial No
        let serialNo = (matchedAsset && (matchedAsset.serialNo || matchedAsset.serial_no)) || item.serialNo || item.serial_no || "";
        let baseDescription = String(item.description || "").trim();

        // If baseDescription contains " - SN: <serialNo>", extract or clean it
        if (serialNo && baseDescription.toLowerCase().endsWith(` - sn: ${serialNo}`.toLowerCase())) {
            baseDescription = baseDescription.substring(0, baseDescription.length - (` - sn: ${serialNo}`).length).trim();
        } else if (!serialNo && baseDescription.includes(" - SN: ")) {
            const parts = baseDescription.split(" - SN: ");
            baseDescription = parts[0].trim();
            serialNo = parts.slice(1).join(" - SN: ").trim();
        }

        // Resolve Additional Item
        const additionalItem = String(
            item.additionalItem ||
            (matchedAsset && (matchedAsset.additionalItem || matchedAsset.additional_item)) ||
            ""
        ).trim();

        // Resolve Date Acquired
        const dateAcquired = item.acquisitionDate || (matchedAsset && (matchedAsset.acquisitionDate || matchedAsset.acquisition_date)) || item.receivedFromDate || "";

        // Build consolidated description within the same cell (item description, Serial No., Additional Item)
        const descParts = [];
        if (baseDescription) {
            descParts.push(baseDescription);
        }
        if (serialNo && !baseDescription.toLowerCase().includes(serialNo.toLowerCase())) {
            descParts.push(`Serial No.: ${serialNo}`);
        }
        if (additionalItem) {
            const addText = /^additional\s*item/i.test(additionalItem)
                ? additionalItem
                : `Additional Item: ${additionalItem}`;
            descParts.push(addText);
        }

        const fullDescription = descParts.length > 0 ? descParts.join("\n") : "-";

        // Resolve Unit Cost and Total Cost
        const rawUnitCost = (item.unitCost !== "" && item.unitCost != null && Number(String(item.unitCost).replace(/[^0-9.-]/g, "")) !== 0)
            ? item.unitCost
            : (matchedAsset ? (matchedAsset.unitValue ?? matchedAsset.unit_value ?? "") : "");

        let rawTotalCost = (item.totalCost !== "" && item.totalCost != null && Number(String(item.totalCost).replace(/[^0-9.-]/g, "")) !== 0)
            ? item.totalCost
            : (matchedAsset ? (matchedAsset.total ?? matchedAsset.total_cost ?? "") : "");

        if ((rawTotalCost === "" || rawTotalCost == null || Number(String(rawTotalCost).replace(/[^0-9.-]/g, "")) === 0) && rawUnitCost !== "" && rawUnitCost != null) {
            const qty = Number(item.quantity) || 1;
            const uCost = Number(String(rawUnitCost).replace(/[^0-9.-]/g, "")) || 0;
            if (uCost > 0) {
                rawTotalCost = qty * uCost;
            }
        }

        const formattedUnitCost = formatAmount(rawUnitCost);
        const formattedTotalCost = formatAmount(rawTotalCost);

        const invNo = item.inventoryItemNo || (matchedAsset ? (matchedAsset.propertyNo || matchedAsset.semiExpandableNo || matchedAsset.assetId) : "") || "";
        const unitMeasure = item.unit || (matchedAsset ? (matchedAsset.unitMeasurement || matchedAsset.unit_measurement) : "") || "";
        const estLife = item.estimatedUsefulLife || "-";

        let acquiredDateText = "";
        if (dateAcquired) {
            const acquiredDateValue = String(dateAcquired).trim().replace(/^date\s*acquired\s*:?\s*/i, "");
            if (acquiredDateValue) acquiredDateText = `Date Acquired: ${acquiredDateValue}`;
        }

        const dateGroupKey = acquiredDateText || "__no_acquired_date__";
        if (!dateGroups.has(dateGroupKey)) {
            dateGroups.set(dateGroupKey, { acquiredDateText, itemGroups: new Map() });
        }
        const dateGroup = dateGroups.get(dateGroupKey);
        const normalizedItemNo = String(invNo || "").trim().toLocaleLowerCase();
        const itemGroupKey = normalizedItemNo && normalizedItemNo !== "-"
            ? normalizedItemNo
            : `unassigned-${item.id || itemIndex}`;
        if (!dateGroup.itemGroups.has(itemGroupKey)) {
            dateGroup.itemGroups.set(itemGroupKey, { rows: [] });
        }
        const itemGroup = dateGroup.itemGroups.get(itemGroupKey);

        // Each matching Inventory Item No. stays together in one contiguous group.
        itemGroup.rows.push({
            values: [
                item.quantity ?? "",
                unitMeasure,
                formattedUnitCost,
                formattedTotalCost,
                fullDescription,
                invNo,
                estLife
            ]
        });
    });

    const tableRows = [];
    dateGroups.forEach((dateGroup) => {
        dateGroup.itemGroups.forEach((itemGroup) => {
            itemGroup.rows.forEach((row) => tableRows.push(row.values));
        });
        if (dateGroup.acquiredDateText) {
            tableRows.push(["", "", "", "", dateGroup.acquiredDateText, "", ""]);
        }
    });

    // Limit table to at least 10 rows (padding with empty rows if fewer)
    const maxTableRows = 10;
    const finalRows = tableRows.slice(0, Math.max(maxTableRows, tableRows.length));
    while (finalRows.length < maxTableRows) {
        finalRows.push(["", "", "", "", "", "", ""]);
    }

    finalRows.forEach((rowValues) => {
        const wrappedValues = rowValues.map((value, index) =>
            pdf.splitTextToSize(String(value || "").replace(/\r\n/g, "\n"), columns[index] - 3)
        );
        const rowHeight = Math.max(
            7,
            ...wrappedValues.map((lines) => {
                if (!lines || lines.length === 0 || (lines.length === 1 && lines[0] === "")) return 7;
                return lines.length * 3.8 + 2.5;
            })
        );

        let x = marginX;
        pdf.setFontSize(fontTableCell);
        wrappedValues.forEach((lines, index) => {
            pdf.rect(x, y, columns[index], rowHeight);
            if (lines && lines.length > 0 && lines[0] !== "") {
                const isDateAcquiredLine = index === 4 && /^date\s*acquired\s*:/i.test(String(rowValues[index] || "").trim());
                pdf.setFont("helvetica", isDateAcquiredLine ? "italic" : "normal");
                pdf.setFontSize(fontTableCell);
                if (index === 0 || index === 1) {
                    // Align center for Quantity and Unit
                    pdf.text(lines, x + columns[index] / 2, y + 4.2, { align: "center" });
                } else if (index === 2 || index === 3 || index === 5) {
                    // Align right for Unit Cost, Total Cost, and Inventory Item No.
                    pdf.text(lines, x + columns[index] - 1.5, y + 4.2, { align: "right" });
                } else if (index === 6) {
                    // Align center for Estimated Useful Life
                    pdf.text(lines, x + columns[index] / 2, y + 4.2, { align: "center" });
                } else {
                    // Align left for Description
                    pdf.text(lines, x + 1.5, y + 4.2);
                }
            }
            x += columns[index];
        });
        y += rowHeight;
    });

    // Dynamically position signature section directly below the table
    y += 8;
    const signatureBlockHeight = 31;
    const signatureBottomBuffer = 4;
    const qrBoxTop = pageHeight - marginY - 33;
    if (y + signatureBlockHeight + signatureBottomBuffer > qrBoxTop) {
        pdf.addPage();
        y = marginY + 10;
    }

    const signatureWidth = (pageWidth - marginX * 2) / 2 - 4;
    const rightSignatureX = pageWidth - marginX - signatureWidth;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(fontSignature);
    pdf.text("Received from:", marginX, y);
    pdf.text("Received by:", rightSignatureX, y);
    y += 16;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(fontSignatureNote);
    pdf.text(headerSlip.receivedFrom || "Signature over printed name", marginX + signatureWidth / 2, y + 4, { align: "center" });
    pdf.text(headerSlip.receivedBy || "Signature over printed name", rightSignatureX + signatureWidth / 2, y + 4, { align: "center" });
    y += 9.5;
    pdf.setFont("helvetica", "normal");
    pdf.text(headerSlip.receivedFromPosition || "Position/Office", marginX + signatureWidth / 2, y, { align: "center" });
    pdf.text(headerSlip.receivedByPosition || "Position/Office", rightSignatureX + signatureWidth / 2, y, { align: "center" });
    y += 5;
    pdf.text(`Date: ${headerSlip.receivedFromDate || "-"}`, marginX + signatureWidth / 2, y, { align: "center" });
    pdf.text(`Date: ${headerSlip.receivedByDate || "-"}`, rightSignatureX + signatureWidth / 2, y, { align: "center" });

    const qrDataUrl = headerSlip.icsNo ? createQrDataUrl(getIcsDetailUrl(headerSlip.icsNo), 128) : "";
    if (qrDataUrl) {
        const qrBoxWidth = 31;
        const qrBoxHeight = 33;
        const qrBoxX = (pageWidth - qrBoxWidth) / 2;
        const qrBoxY = pageHeight - marginY - qrBoxHeight;
        pdf.setDrawColor(0);
        pdf.rect(qrBoxX, qrBoxY, qrBoxWidth, qrBoxHeight);
        pdf.addImage(qrDataUrl, "PNG", qrBoxX + 2, qrBoxY + 1.5, 27, 27);
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(6);
        pdf.text("ITEM QR CODE", qrBoxX + qrBoxWidth / 2, qrBoxY + 30, { align: "center" });
    }

    const fileName = `ICS-${String(headerSlip.icsNo || "document").replace(/[<>:"/\\|?*]+/g, "-")}.pdf`;
    const pdfUrl = URL.createObjectURL(pdf.output("blob"));
    const preview = window.open(pdfUrl, "_blank");
    if (!preview) {
        showToast("Please allow popups to generate the ICS PDF.");
        return;
    }
}

/* ══════════════════════════════════════════════════════════════════════════
   RSPI MODULE (Report of Semi-Expendable Property Issued)
   Replicates the field logic of the ICS module with dedicated database/local
   storage and exact PDF generation matching the official DepEd template.
   ══════════════════════════════════════════════════════════════════════════ */

const rspiSlipsStorageKey = "propertyInventoryRspiSlips";
let rspiSlips = [];
let rspiSlipPage = 1;
const rspiSlipPageSize = 10;
let isSelectingRspiOption = false;
let isRspiModuleInitialized = false;
let isGeneratingRspiPdf = false;

function hasRspiRemoteDatabase() {
    return hasInventoryCustodianSlipRemoteDatabase();
}

function generateRspiSerialNo(dateStr = "") {
    const d = dateStr ? new Date(dateStr) : new Date();
    const y = !isNaN(d.getFullYear()) ? d.getFullYear() : new Date().getFullYear();
    const m = String(!isNaN(d.getMonth()) ? d.getMonth() + 1 : (new Date().getMonth() + 1)).padStart(2, "0");
    const count = (Array.isArray(rspiSlips) ? rspiSlips.length : 0) + 1;
    return `RSPI-${y}-${m}-${String(count).padStart(4, "0")}`;
}

function loadRspiSlips() {
    try {
        const stored = JSON.parse(localStorage.getItem(rspiSlipsStorageKey) || "[]");
        if (Array.isArray(stored) && stored.length > 0) return stored;

        // Check if legacy rspiReports exist and convert them
        const legacyReports = JSON.parse(localStorage.getItem(rspiReportStorageKey) || "[]");
        if (Array.isArray(legacyReports) && legacyReports.length > 0) {
            return mapRspiLegacyReports(legacyReports);
        }
        return [];
    } catch {
        return [];
    }
}

function mapRspiLegacyReports(reports) {
    return (reports || []).flatMap((rep) => {
        const lineItems = Array.isArray(rep.items) ? rep.items : [];
        if (!lineItems.length) {
            return [{
                id: rep.id || `RSPI-${Date.now()}`,
                dbReportId: rep.dbReportId || null,
                serialNo: rep.serialNo || "",
                entityName: rep.entityName || "",
                fundCluster: rep.fundCluster || "",
                centerCode: rep.centerCode || "",
                description: "",
                icsNo: rep.sourceIcsNo || "",
                semiExpendablePropertyNo: "",
                unit: "piece",
                quantity: 1,
                unitCost: 0,
                amount: 0,
                rspiDate: rep.reportDate || "",
                custodianName: rep.custodianName || "",
                accountingStaffName: rep.accountingStaffName || "",
                postedDate: rep.postedDate || "",
                savedAt: rep.savedAt || new Date().toISOString()
            }];
        }
        return lineItems.map((item, idx) => ({
            id: `${rep.id || "RSPI"}-${item.dbItemId || idx}`,
            dbReportId: rep.dbReportId || null,
            dbItemId: item.dbItemId || null,
            lineNo: idx + 1,
            serialNo: rep.serialNo || "",
            entityName: rep.entityName || "",
            fundCluster: rep.fundCluster || "",
            centerCode: item.centerCode || rep.centerCode || "",
            description: item.description || "",
            icsNo: item.icsNo || rep.sourceIcsNo || "",
            semiExpendablePropertyNo: item.propNo || "",
            unit: item.unit || "piece",
            quantity: item.qty ?? 1,
            unitCost: item.unitCost ?? 0,
            amount: item.amount ?? 0,
            rspiDate: rep.reportDate || "",
            custodianName: rep.custodianName || "",
            accountingStaffName: rep.accountingStaffName || "",
            postedDate: rep.postedDate || "",
            savedAt: rep.savedAt || new Date().toISOString()
        }));
    });
}

function saveRspiSlips() {
    try {
        localStorage.setItem(rspiSlipsStorageKey, JSON.stringify(rspiSlips));
    } catch (error) {
        console.error("Unable to save RSPI slips locally.", error);
    }
    renderTotalRspiCount();
}

function mapRspiReportRows(rows) {
    return (rows || []).flatMap((header) => {
        const lineItems = Array.isArray(header.rspi_report_items) ? header.rspi_report_items : [];
        if (!lineItems.length) {
            return [{
                id: `RSPI-${header.id}`,
                dbReportId: header.id,
                serialNo: header.serial_no || "",
                entityName: header.entity_name || "",
                fundCluster: header.fund_cluster || "",
                centerCode: header.responsibility_center_code || "",
                description: "",
                additionalItem: "",
                icsNo: header.source_ics_no || "",
                semiExpendablePropertyNo: "",
                unit: "piece",
                quantity: 1,
                unitCost: 0,
                amount: 0,
                rspiDate: header.report_date || "",
                custodianName: header.custodian_name || "",
                accountingStaffName: header.accounting_staff_name || "",
                postedDate: header.posted_date || "",
                savedAt: header.created_at || new Date().toISOString()
            }];
        }
        return lineItems
            .sort((first, second) => Number(first.line_no || 0) - Number(second.line_no || 0))
            .map((item) => ({
                id: `RSPI-${header.id}-${item.id}`,
                dbReportId: header.id,
                dbItemId: item.id,
                lineNo: item.line_no,
                entityName: header.entity_name || "",
                fundCluster: header.fund_cluster || "",
                serialNo: header.serial_no || "",
                centerCode: item.responsibility_center_code || header.responsibility_center_code || "",
                description: item.description_snapshot || "",
                additionalItem: items.find((asset) => {
                    return getIcsAssetDescription(asset) === (item.description_snapshot || "") ||
                           (asset.semiExpendableNo && asset.semiExpendableNo === item.semi_expendable_property_no);
                })?.additionalItem || "",
                icsNo: item.ics_no_snapshot || header.source_ics_no || "",
                semiExpendablePropertyNo: item.semi_expendable_property_no || "",
                unit: item.unit || "piece",
                quantity: item.quantity_issued ?? 1,
                unitCost: item.unit_cost ?? 0,
                amount: item.amount ?? 0,
                rspiDate: header.report_date || "",
                custodianName: header.custodian_name || "",
                accountingStaffName: header.accounting_staff_name || "",
                postedDate: header.posted_date || "",
                savedAt: item.created_at || header.created_at || new Date().toISOString()
            }));
    });
}

async function requestRspiDatabase(path, options = {}) {
    const response = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
        ...options,
        headers: {
            ...supabaseHeaders,
            "Content-Type": "application/json",
            Prefer: "return=representation",
            ...(options.headers || {})
        }
    });

    if (!response.ok) {
        throw new Error(`RSPI database request failed: HTTP ${response.status}`);
    }

    return response;
}

async function loadRspiSlipsFromDatabase() {
    if (!hasRspiRemoteDatabase()) return false;

    const select = [
        "id", "entity_name", "fund_cluster", "report_date",
        "responsibility_center_code", "source_ics_no",
        "custodian_name", "accounting_staff_name", "posted_date", "created_at",
        "rspi_report_items(id,line_no,ics_no_snapshot,responsibility_center_code,semi_expendable_property_no,description_snapshot,unit,quantity_issued,unit_cost,amount)"
    ].join(",");

    const response = await fetch(`${supabaseUrl}/rest/v1/rspi_reports?select=${encodeURIComponent(select)}&order=created_at.desc`, {
        headers: supabaseHeaders
    });

    if (!response.ok) {
        throw new Error(`Unable to load RSPI reports: HTTP ${response.status}`);
    }

    rspiSlips = mapRspiReportRows(await response.json());
    saveRspiSlips();
    return true;
}

async function saveRspiSlipToDatabase(action, slip) {
    const sameReportRows = rspiSlips.filter((entry) => entry.dbReportId && (slip.dbReportId ? entry.dbReportId === slip.dbReportId : false));
    let reportId = slip.dbReportId || sameReportRows[0]?.dbReportId;

    const headerPayload = {
        entity_name: slip.entityName,
        fund_cluster: slip.fundCluster || null,
        report_date: slip.rspiDate || new Date().toISOString().slice(0, 10),
        responsibility_center_code: slip.centerCode || null,
        source_ics_no: slip.icsNo || null,
        custodian_name: slip.custodianName || null,
        accounting_staff_name: slip.accountingStaffName || null,
        posted_date: slip.postedDate || null
    };

    if (reportId) {
        await requestRspiDatabase(`rspi_reports?id=eq.${encodeURIComponent(reportId)}`, {
            method: "PATCH",
            body: JSON.stringify(headerPayload)
        });
    } else {
        const response = await requestRspiDatabase("rspi_reports", {
            method: "POST",
            body: JSON.stringify(headerPayload)
        });
        const rows = await response.json();
        reportId = rows[0]?.id;
        if (!reportId) throw new Error("RSPI report header was created without an identifier.");
    }

    const itemPayload = {
        rspi_report_id: reportId,
        line_no: slip.lineNo || 1,
        ics_no_snapshot: slip.icsNo || "",
        responsibility_center_code: slip.centerCode || null,
        semi_expendable_property_no: slip.semiExpendablePropertyNo || null,
        description_snapshot: slip.description || "",
        unit: slip.unit || "piece",
        quantity_issued: Number(slip.quantity) || 1,
        unit_cost: Number(slip.unitCost) || 0,
        amount: Number(slip.amount) || ((Number(slip.quantity) || 1) * (Number(slip.unitCost) || 0))
    };

    if (action === "update" && slip.dbItemId) {
        await requestRspiDatabase(`rspi_report_items?id=eq.${encodeURIComponent(slip.dbItemId)}`, {
            method: "PATCH",
            body: JSON.stringify(itemPayload)
        });
    } else {
        const lineNo = Math.max(0, ...sameReportRows.map((entry) => Number(entry.lineNo) || 0)) + 1;
        itemPayload.line_no = lineNo;
        await requestRspiDatabase("rspi_report_items", {
            method: "POST",
            body: JSON.stringify(itemPayload)
        });
    }
}

async function deleteRspiSlipFromDatabase(slip) {
    if (!slip) return;
    const sameReportRows = rspiSlips.filter((entry) => slip.dbReportId && entry.dbReportId === slip.dbReportId);
    const itemCount = sameReportRows.length;

    if (slip.dbItemId) {
        try {
            await requestRspiDatabase(`rspi_report_items?id=eq.${encodeURIComponent(slip.dbItemId)}`, { method: "DELETE" });
        } catch (error) {
            console.warn("Could not delete from rspi_report_items:", error);
        }
    }

    if (slip.dbReportId && itemCount <= 1) {
        try {
            await requestRspiDatabase(`rspi_reports?id=eq.${encodeURIComponent(slip.dbReportId)}`, { method: "DELETE" });
        } catch (error) {
            console.warn("Could not delete from rspi_reports:", error);
        }
    }
}

function updateRspiSlipAmount() {
    const qtyEl = document.querySelector("#rspiQuantity");
    const costEl = document.querySelector("#rspiUnitCost");
    const amountEl = document.querySelector("#rspiAmount");
    if (!qtyEl || !costEl || !amountEl) return;

    const qty = Number(qtyEl.value);
    const cost = Number(costEl.value);
    amountEl.value = Number.isFinite(qty) && Number.isFinite(cost)
        ? (qty * cost).toFixed(2)
        : "";
}

function resetRspiSlipForm() {
    const form = document.querySelector("#rspiSlipForm");
    if (!form) return;

    form.reset();
    const editingIdEl = document.querySelector("#rspiEditingId");
    if (editingIdEl) editingIdEl.value = "";
    const amountEl = document.querySelector("#rspiAmount");
    if (amountEl) amountEl.value = "";
    const titleEl = document.querySelector("#rspiFormTitle");
    if (titleEl) titleEl.textContent = "Report of Semi-Expendable Property Issued";

    const descSearch = document.querySelector("#rspiDescriptionSearch");
    if (descSearch) descSearch.value = "";
    const descSelect = document.querySelector("#rspiDescription");
    if (descSelect) descSelect.value = "";
    const additionalItemEl = document.querySelector("#rspiAdditionalItem");
    if (additionalItemEl) additionalItemEl.value = "";

    const dateInput = document.querySelector("#rspiDate");
    if (dateInput) dateInput.value = new Date().toISOString().slice(0, 10);

    const centerInput = document.querySelector("#rspiCenterCode");
    if (centerInput) centerInput.value = activeSchoolRecord?.school_id || "500243";

    const entitySelect = document.querySelector("#rspiEntityName");
    if (entitySelect && activeSchoolRecord?.school_name) {
        entitySelect.value = activeSchoolRecord.school_name;
    }

    populateRspiSignatories();
    closeRspiDropdownMenu();
    filterRspiDropdownOptions("");
}

function openRspiDropdownMenu() {
    const menu = document.querySelector("#rspiOptionsMenu");
    const container = document.querySelector("#rspiSearchableSelect");
    if (menu) menu.style.display = "block";
    if (container) container.classList.add("open");
}

function closeRspiDropdownMenu() {
    const menu = document.querySelector("#rspiOptionsMenu");
    const container = document.querySelector("#rspiSearchableSelect");
    if (menu) menu.style.display = "none";
    if (container) container.classList.remove("open");
}

function toggleRspiDropdownMenu() {
    const menu = document.querySelector("#rspiOptionsMenu");
    if (!menu) return;
    if (menu.style.display === "none" || !menu.style.display) {
        const searchInput = document.querySelector("#rspiDescriptionSearch");
        filterRspiDropdownOptions(searchInput ? searchInput.value : "");
        openRspiDropdownMenu();
    } else {
        closeRspiDropdownMenu();
    }
}

function filterRspiDropdownOptions(filterText = "") {
    const list = document.querySelector("#rspiOptionsList");
    if (!list) return;

    const query = String(filterText || "").trim().toLowerCase();
    const optionItems = list.querySelectorAll(".ics-option-item");
    let matchCount = 0;

    optionItems.forEach((itemEl) => {
        const text = (itemEl.dataset.text || itemEl.textContent || "").toLowerCase();
        if (!query || text.includes(query)) {
            itemEl.style.display = "flex";
            matchCount++;
        } else {
            itemEl.style.display = "none";
        }
    });

    let noResultsEl = list.querySelector(".ics-option-no-results");
    if (matchCount === 0) {
        if (!noResultsEl) {
            noResultsEl = document.createElement("div");
            noResultsEl.className = "ics-option-no-results";
            noResultsEl.textContent = "No matching items found";
            list.appendChild(noResultsEl);
        }
        noResultsEl.style.display = "block";
    } else if (noResultsEl) {
        noResultsEl.style.display = "none";
    }
}

function selectRspiDescriptionItem(description, assetId) {
    isSelectingRspiOption = true;
    const searchInput = document.querySelector("#rspiDescriptionSearch");
    const descriptionSelect = document.querySelector("#rspiDescription");

    if (searchInput) {
        searchInput.value = description;
        searchInput.blur();
    }

    if (descriptionSelect) {
        if (description && !Array.from(descriptionSelect.options).some(opt => opt.value === description)) {
            const opt = document.createElement("option");
            opt.value = description;
            opt.textContent = description;
            if (assetId) opt.dataset.assetId = assetId;
            descriptionSelect.appendChild(opt);
        }
        descriptionSelect.value = description;
        if (assetId && descriptionSelect.selectedOptions[0]) {
            descriptionSelect.selectedOptions[0].dataset.assetId = assetId;
        }
    }

    closeRspiDropdownMenu();
    setTimeout(() => {
        isSelectingRspiOption = false;
    }, 250);

    let asset = null;
    if (assetId) {
        asset = items.find(i => i.assetId === assetId);
    }
    if (!asset && description) {
        asset = findAssetByIcsDescription(description);
    }
    populateRspiFieldsFromDescription(asset);
}

function populateRspiFieldsFromDescription(selectedAsset = null) {
    if (!selectedAsset) {
        const descriptionSelect = document.querySelector("#rspiDescription");
        const selectedAssetId = descriptionSelect?.selectedOptions[0]?.dataset.assetId;
        if (selectedAssetId) {
            selectedAsset = items.find((item) => item.assetId === selectedAssetId);
        }
    }

    if (!selectedAsset) {
        const searchInput = document.querySelector("#rspiDescriptionSearch");
        const currentVal = (searchInput?.value || document.querySelector("#rspiDescription")?.value || "").trim();
        selectedAsset = findAssetByIcsDescription(currentVal);
    }

    const fundClusterEl = document.querySelector("#rspiFundCluster");
    const propNoEl = document.querySelector("#rspiSemiExpendablePropertyNo");
    const additionalItemEl = document.querySelector("#rspiAdditionalItem");
    const unitEl = document.querySelector("#rspiUnit");
    const unitCostEl = document.querySelector("#rspiUnitCost");
    const qtyEl = document.querySelector("#rspiQuantity");
    const icsNoEl = document.querySelector("#rspiIcsNo");
    const centerCodeEl = document.querySelector("#rspiCenterCode");
    const entityNameEl = document.querySelector("#rspiEntityName");

    if (!selectedAsset) {
        if (propNoEl) propNoEl.value = "";
        if (additionalItemEl) additionalItemEl.value = "";
        if (unitEl) unitEl.value = "";
        if (unitCostEl) unitCostEl.value = "";
        updateRspiSlipAmount();
        return;
    }

    if (fundClusterEl && !fundClusterEl.value) fundClusterEl.value = selectedAsset.fundCluster || "";
    if (propNoEl) propNoEl.value = selectedAsset.semiExpandableNo || selectedAsset.propertyNo || "";
    if (additionalItemEl) additionalItemEl.value = selectedAsset.additionalItem || "";
    if (unitEl) unitEl.value = selectedAsset.unitMeasurement || "piece";
    if (unitCostEl) unitCostEl.value = selectedAsset.unitValue ?? "";
    if (qtyEl && (!qtyEl.value || Number(qtyEl.value) <= 1)) {
        qtyEl.value = selectedAsset.onHand || selectedAsset.balance || 1;
    }
    if (centerCodeEl && !centerCodeEl.value) {
        centerCodeEl.value = activeSchoolRecord?.school_id || "500243";
    }
    if (entityNameEl && (!entityNameEl.value || entityNameEl.value === "") && activeSchoolRecord?.school_name) {
        entityNameEl.value = activeSchoolRecord.school_name;
    }

    // Try finding matching ICS No from inventoryCustodianSlips
    if (icsNoEl && !icsNoEl.value) {
        const matchingSlip = (inventoryCustodianSlips || []).find((s) =>
            s.inventoryItemNo === (selectedAsset.semiExpandableNo || selectedAsset.propertyNo) ||
            s.description === getIcsAssetDescription(selectedAsset)
        );
        if (matchingSlip && matchingSlip.icsNo) {
            icsNoEl.value = matchingSlip.icsNo;
        } else if (selectedAsset.semiExpandableNo) {
            icsNoEl.value = selectedAsset.semiExpandableNo;
        }
    }

    updateRspiSlipAmount();
}

function populateRspiDescriptionDropdown(selectedValue = "") {
    const descriptionSelect = document.querySelector("#rspiDescription");
    const searchInput = document.querySelector("#rspiDescriptionSearch");
    const optionsList = document.querySelector("#rspiOptionsList");

    const options = items
        .map((item) => {
            const description = getIcsAssetDescription(item);
            return {
                description,
                assetId: item.assetId,
                semiExpandableNo: item.semiExpandableNo || item.propertyNo || "",
                unitValue: item.unitValue ?? ""
            };
        })
        .filter((entry) => entry.description)
        .filter((entry, index, entries) => entries.findIndex((candidate) => candidate.description === entry.description) === index)
        .sort((first, second) => first.description.localeCompare(second.description, undefined, { sensitivity: "base" }));

    if (descriptionSelect) {
        descriptionSelect.innerHTML = '<option value="">Select an inventory item</option>';
        descriptionSelect.insertAdjacentHTML("beforeend", options.map((entry) => `
            <option value="${escapeHtml(entry.description)}" data-asset-id="${escapeHtml(entry.assetId)}">${escapeHtml(entry.description)}</option>
        `).join(""));

        if (selectedValue && options.some((entry) => entry.description === selectedValue)) {
            descriptionSelect.value = selectedValue;
        }
    }

    if (optionsList) {
        optionsList.innerHTML = options.map((entry) => `
            <div class="ics-option-item" data-value="${escapeHtml(entry.description)}" data-text="${escapeHtml(entry.description)}" data-asset-id="${escapeHtml(entry.assetId)}">
                <div class="ics-option-main">
                    <span class="ics-option-title">${escapeHtml(entry.description)}</span>
                    ${entry.semiExpandableNo ? `<span class="ics-option-subtitle">Item No: ${escapeHtml(entry.semiExpandableNo)}</span>` : ""}
                </div>
                ${entry.unitValue ? `<span class="ics-option-cost">${formatCurrency(entry.unitValue)}</span>` : ""}
            </div>
        `).join("");

        optionsList.querySelectorAll(".ics-option-item").forEach((itemEl) => {
            itemEl.addEventListener("mousedown", (e) => {
                e.preventDefault();
            });
            itemEl.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                const desc = itemEl.dataset.value;
                const aid = itemEl.dataset.assetId;
                selectRspiDescriptionItem(desc, aid);
            });
        });
    }

    if (selectedValue && searchInput) {
        searchInput.value = selectedValue;
    }
}

function populateRspiSignatories() {
    const custodianSelect = document.querySelector("#rspiCustodian");
    const accountingSelect = document.querySelector("#rspiAccountingStaff");
    if (!custodianSelect && !accountingSelect) return;

    const curCustodian = custodianSelect ? custodianSelect.value : "";
    const curAccounting = accountingSelect ? accountingSelect.value : "";

    const list = [...(managedSignatories || [])];

    const seen = new Set();
    const optionsHtml = ['<option value="">Select signatory</option>'];
    list.forEach((entry) => {
        const name = (entry.name || entry.signatory || "").trim();
        if (!name || seen.has(name.toLowerCase())) return;
        seen.add(name.toLowerCase());
        const label = `${name}${entry.position ? ` (${entry.position})` : ""}`;
        optionsHtml.push(`<option value="${escapeHtml(name)}">${escapeHtml(label)}</option>`);
    });

    const rendered = optionsHtml.join("");
    if (custodianSelect) {
        custodianSelect.innerHTML = rendered;
        if (curCustodian && Array.from(custodianSelect.options).some(o => o.value === curCustodian)) {
            custodianSelect.value = curCustodian;
        } else {
            custodianSelect.value = "";
        }
    }

    if (accountingSelect) {
        accountingSelect.innerHTML = rendered;
        if (curAccounting && Array.from(accountingSelect.options).some(o => o.value === curAccounting)) {
            accountingSelect.value = curAccounting;
        } else {
            accountingSelect.value = "";
        }
    }
}

function renderRspiSlipTable() {
    const table = document.querySelector("#rspiSlipTable");
    if (!table) return;

    const searchInput = document.querySelector("#rspiSlipSearchInput");
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();

    const filteredSlips = query
        ? rspiSlips.filter((slip) => [
            slip.serialNo,
            slip.rspiDate,
            slip.icsNo,
            slip.semiExpendablePropertyNo,
            slip.description,
            slip.additionalItem,
            slip.unit,
            slip.quantity,
            slip.unitCost,
            slip.amount,
            slip.centerCode,
            slip.entityName,
            slip.fundCluster,
            slip.custodianName,
            slip.accountingStaffName
        ].some((field) => String(field ?? "").toLowerCase().includes(query)))
        : rspiSlips;

    const totalPages = Math.max(1, Math.ceil(filteredSlips.length / rspiSlipPageSize));
    rspiSlipPage = Math.min(Math.max(1, rspiSlipPage), totalPages);
    const startIndex = (rspiSlipPage - 1) * rspiSlipPageSize;
    const visibleSlips = filteredSlips.slice(startIndex, startIndex + rspiSlipPageSize);

    table.innerHTML = visibleSlips.length
        ? visibleSlips.map((slip) => `
            <tr>
                <td><strong>${escapeHtml(slip.serialNo || "-")}</strong></td>
                <td>${escapeHtml(formatRspiDate(slip.rspiDate))}</td>
                <td>${escapeHtml(slip.icsNo || "-")}</td>
                <td>${escapeHtml(slip.semiExpendablePropertyNo || "-")}</td>
                <td>${escapeHtml(slip.description || "-")}</td>
                <td>${escapeHtml(String(slip.quantity ?? "-"))}</td>
                <td>${escapeHtml(slip.unit || "-")}</td>
                <td style="text-align:right;">${escapeHtml(formatPeso(Number(slip.unitCost) || 0))}</td>
                <td style="text-align:right;"><strong>${escapeHtml(formatPeso(Number(slip.amount) || 0))}</strong></td>
                <td>
                    <div class="row-actions">
                        <button type="button" data-rspi-action="open" data-rspi-id="${escapeHtml(slip.id)}">Open</button>
                        <button type="button" data-rspi-action="edit" data-rspi-id="${escapeHtml(slip.id)}">Edit</button>
                        <button type="button" data-rspi-action="delete" data-rspi-id="${escapeHtml(slip.id)}">Delete</button>
                    </div>
                </td>
            </tr>
        `).join("")
        : `<tr><td colspan="10">${query ? `No records matched "<strong>${escapeHtml(query)}</strong>".` : "No Report of Semi-Expendable Property Issued records yet."}</td></tr>`;

    const paginationEl = document.querySelector("#rspiSlipPagination");
    if (paginationEl) {
        paginationEl.innerHTML = filteredSlips.length > rspiSlipPageSize ? `
            <button class="inventory-page-btn" type="button" data-rspi-slip-page="${Math.max(1, rspiSlipPage - 1)}" ${rspiSlipPage === 1 ? "disabled" : ""}>Previous</button>
            <span class="inventory-page-status">Page ${rspiSlipPage} of ${totalPages}${query ? ` (${filteredSlips.length} result${filteredSlips.length !== 1 ? "s" : ""})` : ""}</span>
            <button class="inventory-page-btn" type="button" data-rspi-slip-page="${Math.min(totalPages, rspiSlipPage + 1)}" ${rspiSlipPage === totalPages ? "disabled" : ""}>Next</button>
        ` : "";
    }
}

function editRspiSlip(id) {
    const slip = rspiSlips.find((entry) => entry.id === id);
    if (!slip) return;

    const fieldMap = {
        rspiEditingId: "id",
        rspiEntityName: "entityName",
        rspiFundCluster: "fundCluster",
        rspiSerialNo: "serialNo",
        rspiCenterCode: "centerCode",
        rspiDescription: "description",
        rspiAdditionalItem: "additionalItem",
        rspiIcsNo: "icsNo",
        rspiSemiExpendablePropertyNo: "semiExpendablePropertyNo",
        rspiUnit: "unit",
        rspiQuantity: "quantity",
        rspiUnitCost: "unitCost",
        rspiAmount: "amount",
        rspiDate: "rspiDate",
        rspiCustodian: "custodianName",
        rspiAccountingStaff: "accountingStaffName",
        rspiPostedDate: "postedDate"
    };

    Object.entries(fieldMap).forEach(([elementId, property]) => {
        const el = document.querySelector(`#${elementId}`);
        if (!el) return;
        const val = slip[property] || "";
        if (elementId === "rspiDescription" && val && !Array.from(el.options).some((opt) => opt.value === val)) {
            const opt = document.createElement("option");
            opt.value = val;
            opt.textContent = val;
            el.appendChild(opt);
        }
        el.value = val;
    });

    const searchInput = document.querySelector("#rspiDescriptionSearch");
    if (searchInput) {
        searchInput.value = slip.description || "";
        filterRspiDropdownOptions(slip.description || "");
    }

    const titleEl = document.querySelector("#rspiFormTitle");
    if (titleEl) titleEl.textContent = "Edit Report of Semi-Expendable Property Issued";

    showModule("rspi");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function formatRspiDate(dateString) {
    if (!dateString) return "";
    const parts = String(dateString).split("-");
    if (parts.length === 3) {
        const d = new Date(parts[0], parts[1] - 1, parts[2]);
        if (!isNaN(d.getTime())) {
            return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
        }
    }
    return dateString;
}

function formatRspiCurrency(val) {
    if (val === "" || val === null || val === undefined) return "";
    const num = Number(String(val).replace(/[^0-9.-]/g, ""));
    if (!Number.isFinite(num) || isNaN(num)) return String(val);
    return num.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

async function openRspiDocumentPdf(slip) {
    if (isGeneratingRspiPdf) return;
    isGeneratingRspiPdf = true;

    try {
        const JsPdf = window.jspdf && window.jspdf.jsPDF;
        if (!JsPdf) {
            showToast("PDF generation library is unavailable.");
            return;
        }

    // Gather all items that share the same Serial No. or Report ID
    const slipItems = rspiSlips.filter((entry) =>
        slip.dbReportId ? entry.dbReportId === slip.dbReportId : (entry.serialNo && entry.serialNo === slip.serialNo)
    );
    if (!slipItems.length) {
        slipItems.push(slip);
    }

    const headerSlip = slipItems[0];
    const pdf = new JsPdf({ orientation: "portrait", unit: "mm", format: "a4" });
    const pageWidth = 210;
    const pageHeight = 297;
    const marginX = 13;
    const marginY = 10;
    const contentWidth = pageWidth - marginX * 2; // 184 mm

    // Load DepEd Seal Logo
    const loadSeal = () => new Promise((resolve) => {
        const seal = new Image();
        seal.onload = () => resolve(seal);
        seal.onerror = () => resolve(null);
        seal.src = "images/deped_logo.png";
    });
    const seal = await loadSeal();

    let y = marginY;

    // Centered Seal Logo
    if (seal) {
        pdf.addImage(seal, "PNG", pageWidth / 2 - 8.5, y, 17, 17);
    }
    y += 20;

    // Document Title
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(13);
    pdf.text("REPORT OF SEMI-EXPENDABLE PROPERTY ISSUED", pageWidth / 2, y, { align: "center" });
    y += 9;

    // Metadata Header
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.text("Entity Name:", marginX, y);
    pdf.setFont("helvetica", "normal");
    pdf.text(String(headerSlip.entityName || "-"), marginX + 22, y);

    pdf.setFont("helvetica", "bold");
    pdf.text("Serial No.:", pageWidth - marginX - 52, y);
    pdf.setFont("helvetica", "normal");
    pdf.text(String(headerSlip.serialNo || "-"), pageWidth - marginX - 34, y);

    y += 5;

    pdf.setFont("helvetica", "bold");
    pdf.text("Fund Cluster:", marginX, y);
    pdf.setFont("helvetica", "normal");
    pdf.text(String(headerSlip.fundCluster || "-"), marginX + 22, y);

    pdf.setFont("helvetica", "bold");
    pdf.text("Date :", pageWidth - marginX - 52, y);
    pdf.setFont("helvetica", "normal");
    pdf.text(formatRspiDate(headerSlip.rspiDate || ""), pageWidth - marginX - 34, y);

    y += 6;

    // Table Column Widths (sum = 184 mm)
    // [ICS No, Center Code, Property No, Description, Unit, Qty, Unit Cost, Amount]
    const columns = [23, 22, 25, 46, 12, 16, 20, 20];

    // Sub-header 1: Department Fill-in indicators
    const subheaderHeight = 11;
    const supplyWidth = columns[0] + columns[1] + columns[2] + columns[3] + columns[4] + columns[5]; // 144 mm
    const acctWidth = columns[6] + columns[7]; // 40 mm

    pdf.setFont("helvetica", "oblique");
    pdf.setFontSize(7.5);
    pdf.rect(marginX, y, supplyWidth, subheaderHeight);
    pdf.text("To be filled up by the Supply and/or Property Division/Unit", marginX + supplyWidth / 2, y + 6.8, { align: "center" });

    pdf.rect(marginX + supplyWidth, y, acctWidth, subheaderHeight);
    pdf.setFontSize(7);
    pdf.text("To be filled up by the", marginX + supplyWidth + acctWidth / 2, y + 4.8, { align: "center" });
    pdf.text("Accounting Division/Unit", marginX + supplyWidth + acctWidth / 2, y + 8.5, { align: "center" });

    y += subheaderHeight;

    // Sub-header 2: Column Titles
    const colHeaderHeight = 11;
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(7.5);

    const headers = [
        "ICS No.",
        "Responsibility\nCenter Code",
        "Semi-Expendable\nProperty No.",
        "Item Description",
        "Unit",
        "Quantity\nIssued",
        "Unit Cost",
        "Amount"
    ];

    let currentX = marginX;
    headers.forEach((title, idx) => {
        const colW = columns[idx];
        pdf.rect(currentX, y, colW, colHeaderHeight);
        const lines = title.split("\n");
        if (lines.length === 1) {
            pdf.text(title, currentX + colW / 2, y + 6.5, { align: "center" });
        } else {
            pdf.text(lines[0], currentX + colW / 2, y + 4.5, { align: "center" });
            pdf.text(lines[1], currentX + colW / 2, y + 8.5, { align: "center" });
        }
        currentX += colW;
    });

    y += colHeaderHeight;

    // Table Data Rows
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7.5);

    const tableRows = [];
    slipItems.forEach((item) => {
        const additionalItem = (item.additionalItem || "").trim() || (
            (typeof items !== "undefined" && Array.isArray(items))
                ? (items.find((asset) =>
                    (asset.semiExpendableNo && asset.semiExpendableNo === item.semiExpendablePropertyNo) ||
                    (asset.propertyNo && asset.propertyNo === item.semiExpendablePropertyNo) ||
                    (getIcsAssetDescription(asset) === (item.description || ""))
                )?.additionalItem || "")
                : ""
        ).trim();

        // First row: main item details
        tableRows.push([
            item.icsNo || "-",
            item.centerCode || "-",
            item.semiExpendablePropertyNo || "-",
            item.description || "-",
            item.unit || "-",
            item.quantity ?? "-",
            (item.unitCost !== "" && item.unitCost != null) ? formatRspiCurrency(item.unitCost) : "",
            (item.amount !== "" && item.amount != null) ? formatRspiCurrency(item.amount) : ""
        ]);

        // Next row: Additional Item row under Item Description (like ICS style of Date Acquired)
        if (additionalItem) {
            tableRows.push([
                "",
                "",
                "",
                additionalItem,
                "",
                "",
                "",
                ""
            ]);
        }
    });

    const targetRowCount = 12;
    const finalRows = tableRows.slice(0, Math.max(targetRowCount, tableRows.length));
    while (finalRows.length < targetRowCount) {
        finalRows.push(["", "", "", "", "", "", "", ""]);
    }

    finalRows.forEach((rowValues) => {
        const wrappedValues = rowValues.map((value, index) =>
            pdf.splitTextToSize(String(value || "").replace(/\r\n/g, "\n"), columns[index] - 2.5)
        );
        const rowHeight = Math.max(
            6.5,
            ...wrappedValues.map((lines) => {
                if (!lines || lines.length === 0 || (lines.length === 1 && lines[0] === "")) {
                    return 6.5;
                }
                return lines.length * 3.5 + 2;
            })
        );

        let currentX = marginX;
        wrappedValues.forEach((lines, index) => {
            pdf.rect(currentX, y, columns[index], rowHeight);
            if (lines && lines.length > 0 && lines[0] !== "") {
                if (index === 0 || index === 1 || index === 2 || index === 4 || index === 5) {
                    // Center align: ICS No, Center Code, Property No, Unit, Quantity Issued
                    pdf.text(lines, currentX + columns[index] / 2, y + 4.5, { align: "center" });
                } else if (index === 6 || index === 7) {
                    // Right align: Unit Cost, Amount
                    pdf.text(lines, currentX + columns[index] - 1.5, y + 4.5, { align: "right" });
                } else {
                    // Left align: Item Description (Col 3)
                    pdf.text(lines, currentX + 1.5, y + 4.5);
                }
            }
            currentX += columns[index];
        });

        y += rowHeight;
    });

    // Signatures / Certification Box (Matching Image Template)
    const sigBoxHeight = 44;
    const leftSigWidth = 104; // under supply cols
    const rightSigWidth = contentWidth - leftSigWidth; // 80 mm

    pdf.rect(marginX, y, contentWidth, sigBoxHeight);
    pdf.line(marginX + leftSigWidth, y, marginX + leftSigWidth, y + sigBoxHeight);

    // Left Box: Supply and/or Property Custodian Certification
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.text("I hereby certify to the correctness of the above information.", marginX + 3.5, y + 6);

    const leftCenterX = marginX + leftSigWidth / 2;
    pdf.line(leftCenterX - 36, y + 24, leftCenterX + 36, y + 24);

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8.5);
    const custodianName = (headerSlip.custodianName || "JANINE CARLYLE G. TUWAHAN").toUpperCase();
    pdf.text(custodianName, leftCenterX, y + 22.5, { align: "center" });

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7.5);
    pdf.text("Signature over Printed Name of Property", leftCenterX, y + 28, { align: "center" });
    pdf.text("and/or Supply Custodian", leftCenterX, y + 32, { align: "center" });

    // Right Box: Accounting Staff Posting
    const rightStartX = marginX + leftSigWidth;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.text("Posted by:", rightStartX + 3.5, y + 6);

    // Sub-col 1: Accounting Signature
    const acctSigCenterX = rightStartX + 25;
    pdf.line(rightStartX + 3, y + 24, rightStartX + 48, y + 24);

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(8);
    const acctName = (headerSlip.accountingStaffName || "RODRIGO A. AVELLANA, JR.").toUpperCase();
    pdf.text(acctName, acctSigCenterX, y + 22.5, { align: "center" });

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7);
    pdf.text("Signature over Printed Name of", acctSigCenterX, y + 28, { align: "center" });
    pdf.text("Designated Accounting Staff", acctSigCenterX, y + 32, { align: "center" });

    // Sub-col 2: Date
    const dateCenterX = rightStartX + 63;
    pdf.line(rightStartX + 52, y + 24, rightStartX + 75, y + 24);

    if (headerSlip.postedDate || headerSlip.rspiDate) {
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(7.5);
        pdf.text(headerSlip.postedDate || headerSlip.rspiDate, dateCenterX, y + 22.5, { align: "center" });
    }

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7.5);
    pdf.text("Date", dateCenterX, y + 28, { align: "center" });

    // Open Generated PDF blob in new tab
    const pdfBlob = pdf.output("blob");
    const pdfUrl = URL.createObjectURL(pdfBlob);
    const preview = window.open(pdfUrl, "_blank");
    if (!preview) {
        showToast("Please allow popups to view the RSPI PDF.");
    }
    } finally {
        setTimeout(() => {
            isGeneratingRspiPdf = false;
        }, 800);
    }
}

function populateRspiIcsOptions() {
    populateRspiDescriptionDropdown();
}

function getRspiSlipFormData() {
    const value = (selector) => {
        const el = document.querySelector(selector);
        return el ? el.value.trim() : "";
    };

    const editingId = value("#rspiEditingId");
    const existing = editingId ? rspiSlips.find((entry) => entry.id === editingId) : null;

    const descSearch = document.querySelector("#rspiDescriptionSearch");
    const descSelect = document.querySelector("#rspiDescription");
    const descriptionVal = (descSearch?.value || descSelect?.value || "").trim();

    const qty = Number(value("#rspiQuantity")) || 1;
    const unitCost = Number(value("#rspiUnitCost")) || 0;
    const rawAmount = value("#rspiAmount");
    const amountVal = rawAmount !== "" ? Number(rawAmount) : (qty * unitCost);

    const serialVal = value("#rspiSerialNo") || existing?.serialNo || generateRspiSerialNo(value("#rspiDate"));

    return {
        id: editingId || `RSPI-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        dbReportId: existing?.dbReportId || null,
        dbItemId: existing?.dbItemId || null,
        lineNo: existing?.lineNo || 1,
        entityName: value("#rspiEntityName"),
        fundCluster: value("#rspiFundCluster"),
        serialNo: serialVal,
        centerCode: value("#rspiCenterCode"),
        icsNo: value("#rspiIcsNo"),
        semiExpendablePropertyNo: value("#rspiSemiExpendablePropertyNo"),
        description: descriptionVal,
        additionalItem: value("#rspiAdditionalItem"),
        unit: value("#rspiUnit") || "piece",
        quantity: qty,
        unitCost: unitCost,
        amount: Number.isFinite(amountVal) ? amountVal : (qty * unitCost),
        rspiDate: value("#rspiDate") || new Date().toISOString().slice(0, 10),
        custodianName: value("#rspiCustodian"),
        accountingStaffName: value("#rspiAccountingStaff"),
        postedDate: value("#rspiPostedDate") || "",
        savedAt: existing?.savedAt || new Date().toISOString()
    };
}

let isSavingRspiSlip = false;

// Proper standalone Save handler for RSPI module
async function saveRspiSlip(e) {
    if (e && typeof e.preventDefault === "function") {
        e.preventDefault();
    }

    if (isSavingRspiSlip) return;

    const form = document.querySelector("#rspiSlipForm");
    if (form && !form.reportValidity()) {
        return;
    }

    const slip = getRspiSlipFormData();

    // Ensure serialNo is present
    if (!slip.serialNo) {
        slip.serialNo = generateRspiSerialNo(slip.rspiDate);
    }
    if (!slip.entityName) {
        showToast("Please select an Entity Name.");
        document.querySelector("#rspiEntityName")?.focus();
        return;
    }
    if (!slip.description) {
        showToast("Please select or enter an Item Description.");
        document.querySelector("#rspiDescriptionSearch")?.focus();
        return;
    }
    if (!slip.quantity || Number(slip.quantity) <= 0) {
        showToast("Please enter a valid Quantity Issued (minimum 1).");
        document.querySelector("#rspiQuantity")?.focus();
        return;
    }
    if (!slip.rspiDate) {
        showToast("Please enter an RSPI Date.");
        document.querySelector("#rspiDate")?.focus();
        return;
    }

    isSavingRspiSlip = true;
    const saveBtn = document.querySelector("#saveRspiBtn");
    const textSpan = saveBtn?.querySelector(".button__text");
    const originalText = textSpan ? textSpan.textContent : "Save";
    if (saveBtn) {
        saveBtn.disabled = true;
        if (textSpan) textSpan.textContent = "Saving...";
    }

    const existingIndex = rspiSlips.findIndex((entry) => entry.id === slip.id);
    const action = existingIndex >= 0 ? "update" : "create";

    try {
        if (hasRspiRemoteDatabase()) {
            const existing = existingIndex >= 0 ? rspiSlips[existingIndex] : null;
            await saveRspiSlipToDatabase(action, { ...existing, ...slip });
            await loadRspiSlipsFromDatabase();
        } else if (existingIndex >= 0) {
            rspiSlips[existingIndex] = slip;
        } else {
            rspiSlips.unshift(slip);
        }

        saveRspiSlips();
        renderRspiSlipTable();
        resetRspiSlipForm();

        showSuccessModal(
            action === "update" ? "RSPI record updated successfully in database!" : "RSPI record saved successfully in database!",
            "Success",
            { refreshInventory: false }
        );
    } catch (error) {
        console.error("Error saving RSPI slip to database:", error);
        // Fallback: preserve in local storage even if remote request fails
        if (existingIndex >= 0) {
            rspiSlips[existingIndex] = slip;
        } else {
            rspiSlips.unshift(slip);
        }
        saveRspiSlips();
        renderRspiSlipTable();
        resetRspiSlipForm();

        const errMsg = String(error?.message || "");
        if (errMsg.includes("42501") || errMsg.toLowerCase().includes("row-level security")) {
            showSuccessModal(
                "Record saved to local storage, but saving to the Supabase database failed because the Row-Level Security (RLS) policy blocks anonymous inserts. Please run the provided RLS policy SQL in your Supabase SQL Editor.",
                "Database Permission Notice",
                { refreshInventory: false }
            );
        } else {
            showSuccessModal(
                "Record saved to local storage, but remote database save encountered an error: " + errMsg.slice(0, 150),
                "Database Warning",
                { refreshInventory: false }
            );
        }
    } finally {
        isSavingRspiSlip = false;
        if (saveBtn) {
            saveBtn.disabled = false;
            if (textSpan) textSpan.textContent = originalText;
        }
    }
}

// Expose globally so inline onclick handlers and console calls work
window.saveRspiSlip = saveRspiSlip;
window.saveRspiReport = saveRspiSlip;
window.resetRspiSlipForm = resetRspiSlipForm;
window.getRspiSlipFormData = getRspiSlipFormData;
window.populateRspiIcsOptions = populateRspiIcsOptions;

async function initRspiModule() {
    const form = document.querySelector("#rspiSlipForm");
    const table = document.querySelector("#rspiSlipTable");
    if (!form || !table) return;

    if (isRspiModuleInitialized) {
        renderRspiSlipTable();
        return;
    }
    isRspiModuleInitialized = true;

    populateRspiDescriptionDropdown();
    populateRspiSignatories();

    const descSearchInput = document.querySelector("#rspiDescriptionSearch");
    const descSelect = document.querySelector("#rspiDescription");
    const toggleBtn = document.querySelector("#rspiDropdownToggleBtn");
    const container = document.querySelector("#rspiSearchableSelect");

    if (descSearchInput) {
        descSearchInput.addEventListener("input", () => {
            const val = descSearchInput.value;
            filterRspiDropdownOptions(val);
            openRspiDropdownMenu();

            if (descSelect) {
                const trimmed = val.trim();
                if (trimmed && !Array.from(descSelect.options).some(opt => opt.value === trimmed)) {
                    const opt = document.createElement("option");
                    opt.value = trimmed;
                    opt.textContent = trimmed;
                    descSelect.appendChild(opt);
                }
                descSelect.value = trimmed;
            }
            populateRspiFieldsFromDescription();
        });

        descSearchInput.addEventListener("focus", () => {
            if (isSelectingRspiOption) return;
            filterRspiDropdownOptions(descSearchInput.value);
            openRspiDropdownMenu();
        });

        descSearchInput.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeRspiDropdownMenu();
            } else if (e.key === "ArrowDown") {
                openRspiDropdownMenu();
                const first = document.querySelector("#rspiOptionsList .ics-option-item[style*='display: flex']");
                if (first) first.focus();
            }
        });
    }

    if (toggleBtn) {
        toggleBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleRspiDropdownMenu();
            if (descSearchInput) descSearchInput.focus();
        });
    }

    document.addEventListener("click", (e) => {
        if (container && !container.contains(e.target)) {
            closeRspiDropdownMenu();
        }
    });

    ["#rspiQuantity", "#rspiUnitCost"].forEach((sel) => {
        const el = document.querySelector(sel);
        if (el) el.addEventListener("input", updateRspiSlipAmount);
    });

    const newBtn = document.querySelector("#rspiNewBtn");
    if (newBtn && !newBtn.getAttribute("onclick")) {
        newBtn.addEventListener("click", () => {
            resetRspiSlipForm();
            showSuccessModal("Ready for new RSPI!", "New RSPI");
        });
    }

    const clearBtn = document.querySelector("#rspiClearBtn");
    if (clearBtn && !clearBtn.getAttribute("onclick")) {
        clearBtn.addEventListener("click", () => {
            resetRspiSlipForm();
            showSuccessModal("Form has been cleared.", "Clear");
        });
    }

    const searchInput = document.querySelector("#rspiSlipSearchInput");
    if (searchInput) {
        searchInput.addEventListener("input", () => {
            rspiSlipPage = 1;
            renderRspiSlipTable();
        });
    }

    const paginationContainer = document.querySelector("#rspiSlipPagination");
    if (paginationContainer) {
        paginationContainer.addEventListener("click", (e) => {
            const btn = e.target.closest("button[data-rspi-slip-page]");
            if (btn && btn.dataset.rspiSlipPage) {
                rspiSlipPage = Number(btn.dataset.rspiSlipPage) || 1;
                renderRspiSlipTable();
            }
        });
    }

    // Load initial RSPI records
    rspiSlips = loadRspiSlips();
    renderRspiSlipTable();

    try {
        if (await loadRspiSlipsFromDatabase()) {
            renderRspiSlipTable();
            renderTotalRspiCount();
        }
    } catch (err) {
        console.warn("RSPI remote DB unavailable, local storage is active:", err);
    }

    // Set default initial date and center code
    const dateInput = document.querySelector("#rspiDate");
    if (dateInput && !dateInput.value) {
        dateInput.value = new Date().toISOString().slice(0, 10);
    }
    const centerInput = document.querySelector("#rspiCenterCode");
    if (centerInput && !centerInput.value) {
        centerInput.value = activeSchoolRecord?.school_id || "500243";
    }

    // Form submission & Save button
    form.addEventListener("submit", saveRspiSlip);
    const saveBtn = document.querySelector("#saveRspiBtn");
    if (saveBtn) {
        saveBtn.addEventListener("click", (e) => {
            if (e.target.type !== "submit") {
                saveRspiSlip(e);
            }
        });
    }

    // Table action buttons (Open, Edit, Delete)
    table.addEventListener("click", async (event) => {
        const button = event.target.closest("button[data-rspi-action]");
        if (!button) return;
        event.stopImmediatePropagation();

        const slip = rspiSlips.find((entry) => entry.id === button.dataset.rspiId);
        if (!slip) return;

        if (button.dataset.rspiAction === "open") {
            if (button.disabled) return;
            button.disabled = true;
            try {
                await openRspiDocumentPdf(slip);
            } finally {
                setTimeout(() => {
                    button.disabled = false;
                }, 800);
            }
            return;
        }

        if (button.dataset.rspiAction === "edit") {
            editRspiSlip(slip.id);
            return;
        }

        if (button.dataset.rspiAction === "delete") {
            const confirmed = await showConfirmDialog({
                title: "Delete Document",
                message: `Are you sure you want to delete the RSPI record for "${slip.description || slip.serialNo || 'this item'}" (${slip.serialNo})? This action cannot be undone.`,
                confirmText: "Delete",
                cancelText: "Cancel"
            });
            if (!confirmed) return;

            const targetId = slip.id;
            rspiSlips = rspiSlips.filter((entry) => String(entry.id) !== String(targetId));
            saveRspiSlips();
            renderRspiSlipTable();

            const editingIdEl = document.querySelector("#rspiEditingId");
            if (editingIdEl && String(editingIdEl.value) === String(targetId)) {
                resetRspiSlipForm();
            }

            showToast("RSPI record deleted.");

            if (hasRspiRemoteDatabase() && (slip.dbReportId || slip.dbItemId)) {
                try {
                    await deleteRspiSlipFromDatabase(slip);
                    await loadRspiSlipsFromDatabase();
                    renderRspiSlipTable();
                } catch (error) {
                    console.error("Remote RSPI database deletion error:", error);
                }
            }
        }
    });
}

// Preserve backwards-compatible function names for any existing callers
function initRspiReport() {
    initRspiModule();
}
function renderRspiReport() {
    renderRspiSlipTable();
}
function generateRspiPdf() {
    if (rspiSlips.length > 0) {
        openRspiDocumentPdf(rspiSlips[0]);
    } else {
        showToast("No RSPI records available to generate PDF.");
    }
}

// Initialize RSPI CRUD
if (!isRspiModuleInitialized) {
    if (window.SUPABASE_AUTH_READY) {
        window.SUPABASE_AUTH_READY.then((session) => {
            if (session) initRspiModule();
        });
    } else {
        initRspiModule();
    }
}
