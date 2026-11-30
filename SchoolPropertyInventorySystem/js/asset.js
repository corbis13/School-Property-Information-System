// School Property Information System - Asset Detail Inspector
const supabaseUrl = (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url) || "https://ouqgkytallctnptshefo.supabase.co";
const supabaseAnonKey = (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.anonKey) || "sb_publishable_UDhp6lrRgVppuqH6Uu4Izg_zp7T-_WS";
const propertyImageBucket = "property-images";
let activePhotoAssetId = "";
let photoLoadRequestId = 0;
const supabaseHeaders = {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${supabaseAnonKey}`
};

function parseQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name) || "";
}

function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function formatPeso(value) {
    if (value === "" || value === null || value === undefined) return "--";
    const num = Number(String(value).replace(/[^0-9.-]/g, ""));
    if (!Number.isFinite(num)) return String(value);
    return "₱" + num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function showToast(text) {
    const toast = document.getElementById("assetToast");
    if (!toast) return;
    toast.textContent = text;
    toast.style.display = "block";
    setTimeout(() => {
        toast.style.display = "none";
    }, 2400);
}

function getStatusBadgeClass(status) {
    const s = String(status || "").toLowerCase().trim();
    if (s === "available" || s === "serviceable") return "status-available";
    if (s === "assigned" || s === "in use" || s === "issued") return "status-assigned";
    if (s.includes("repair") || s.includes("maintenance")) return "status-repair";
    if (s.includes("unserviceable") || s.includes("damaged")) return "status-unserviceable";
    if (s.includes("disposed") || s.includes("condemned")) return "status-disposed";
    return "status-unspecified";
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

function renderQrCode(item) {
    const qrContainer = document.getElementById("assetQrCodeCanvas");
    if (!qrContainer) return;
    qrContainer.innerHTML = "";

    const payload = getAssetDetailUrl(item.assetId);

    if (window.QRCode) {
        new QRCode(qrContainer, {
            text: payload,
            width: 130,
            height: 130,
            colorDark: "#00284d",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.M
        });
    } else {
        qrContainer.innerHTML = `<span style="font-size: 11px; color: #64748b;">${escapeHtml(item.propertyNo || item.assetId)}</span>`;
    }
}

function getPropertyImageUrl(filePath) {
    const encodedPath = String(filePath || "").split("/").map(encodeURIComponent).join("/");
    return `${supabaseUrl}/storage/v1/object/public/${propertyImageBucket}/${encodedPath}`;
}

async function loadAssetPhotos(assetId) {
    const normalizedAssetId = String(assetId || "").trim();
    const status = document.getElementById("assetPhotosStatus");
    const gallery = document.getElementById("assetPhotosGallery");
    if (!status || !gallery) return;

    activePhotoAssetId = normalizedAssetId;
    const requestId = ++photoLoadRequestId;
    gallery.replaceChildren();
    status.classList.remove("is-error");
    status.textContent = "Loading property photos...";

    if (!normalizedAssetId) {
        status.textContent = "No asset ID is available to load photos.";
        return;
    }

    try {
        const response = await fetch(`${supabaseUrl}/rest/v1/rpc/get_public_asset_images`, {
            method: "POST",
            headers: { ...supabaseHeaders, Accept: "application/json", "Content-Type": "application/json" },
            body: JSON.stringify({ asset_lookup: normalizedAssetId })
        });
        if (!response.ok) {
            const details = await response.text();
            if (response.status === 404 && details.includes("PGRST202")) {
                throw new Error("Public photo lookup is not set up yet. Run the updated supabase-setup.sql file.");
            }
            throw new Error(`Unable to load photos (HTTP ${response.status}).`);
        }

        const images = await response.json();
        if (activePhotoAssetId !== normalizedAssetId || requestId !== photoLoadRequestId) return;
        if (!images.length) {
            status.textContent = "No photos have been added to this property.";
            return;
        }

        for (const image of images) {
            const url = getPropertyImageUrl(image.file_path);
            const button = document.createElement("button");
            button.className = "asset-photo-thumbnail";
            button.type = "button";
            button.dataset.photoUrl = url;
            button.dataset.photoAlt = image.is_primary ? "Primary property photo" : "Property photo";
            button.setAttribute("aria-label", image.is_primary ? "View primary property photo" : "View property photo");

            const thumbnail = document.createElement("img");
            thumbnail.src = url;
            thumbnail.alt = "";
            thumbnail.loading = "lazy";
            button.appendChild(thumbnail);

            if (image.is_primary) {
                const badge = document.createElement("span");
                badge.className = "asset-photo-primary-badge";
                badge.textContent = "Primary";
                button.appendChild(badge);
            }

            gallery.appendChild(button);
        }
        status.textContent = `${images.length} ${images.length === 1 ? "photo" : "photos"} for this property. Select a thumbnail to view full size.`;
    } catch (error) {
        console.error("Unable to load property photos:", error);
        if (activePhotoAssetId === normalizedAssetId && requestId === photoLoadRequestId) {
            status.textContent = error.message || "Could not load property photos.";
            status.classList.add("is-error");
        }
    }
}

function renderAsset(item) {
    const hasValue = (value) => value !== null && value !== undefined && String(value).trim() !== "";
    const firstAvailable = (...values) => values.find(hasValue);
    const displayValue = (...values) => {
        const value = firstAvailable(...values);
        return hasValue(value) ? String(value) : "--";
    };
    document.title = `${firstAvailable(item.itemBrandModel, item.propertyNo, item.assetId) || "Asset Detail"} | Asset Detail - SPIS`;

    // Hero Section
    const heroTitle = document.getElementById("heroBrandModel");
    if (heroTitle) heroTitle.textContent = displayValue(item.itemBrandModel, item.propertyNo);

    const heroInventoryType = document.getElementById("heroInventoryType");
    if (heroInventoryType) heroInventoryType.textContent = displayValue(item.inventoryType, item.itemClassification);

    const heroFundCluster = document.getElementById("heroFundCluster");
    if (heroFundCluster) heroFundCluster.textContent = displayValue(item.fundCluster, item.fund_cluster);

    const heroPropertyNo = document.getElementById("heroPropertyNo");
    if (heroPropertyNo) heroPropertyNo.textContent = displayValue(item.propertyNo);

    const heroAssetId = document.getElementById("heroAssetId");
    if (heroAssetId) heroAssetId.textContent = displayValue(item.assetId);

    const heroSerialNo = document.getElementById("heroSerialNo");
    if (heroSerialNo) heroSerialNo.textContent = displayValue(item.serialNo);

    const heroAccountable = document.getElementById("heroAccountable");
    if (heroAccountable) heroAccountable.textContent = displayValue(item.accountable, item.accountablePerson);

    const heroPlantillaPosition = document.getElementById("heroPlantillaPosition");
    if (heroPlantillaPosition) heroPlantillaPosition.textContent = displayValue(item.plantillaPosition);

    const heroSchoolLevel = document.getElementById("heroSchoolLevel");
    if (heroSchoolLevel) heroSchoolLevel.textContent = displayValue(item.schoolLevel, item.schoollevel, item.school_level);

    const heroLocation = document.getElementById("heroLocation");
    if (heroLocation) heroLocation.textContent = displayValue(item.location);

    const heroDateIssue = document.getElementById("heroDateIssue");
    if (heroDateIssue) heroDateIssue.textContent = displayValue(item.dateIssue, item.date_issue);

    const heroTotalValue = document.getElementById("heroTotalValue");
    const rawTotal = firstAvailable(item.total, item.total_value);
    const parsedTotal = hasValue(rawTotal)
        ? Number(String(rawTotal).replace(/[^0-9.-]/g, ""))
        : NaN;
    const rawUnitValue = firstAvailable(item.unitValue, item.unit_value);
    const rawQuantity = firstAvailable(item.onHand, item.on_hand);
    const unitValue = hasValue(rawUnitValue) ? Number(String(rawUnitValue).replace(/[^0-9.-]/g, "")) : NaN;
    const quantity = hasValue(rawQuantity) ? Number(String(rawQuantity).replace(/[^0-9.-]/g, "")) : NaN;
    const acquisitionValue = Number.isFinite(parsedTotal)
        ? formatPeso(parsedTotal)
        : Number.isFinite(unitValue) && Number.isFinite(quantity)
            ? formatPeso(unitValue * quantity)
            : "--";
    if (heroTotalValue) heroTotalValue.textContent = acquisitionValue;

    // Status Badge
    const heroStatusBadge = document.getElementById("heroStatusBadge");
    const heroStatusText = document.getElementById("heroStatusText");
    const statusVal = displayValue(item.status);
    if (heroStatusText) heroStatusText.textContent = statusVal;
    if (heroStatusBadge) {
        heroStatusBadge.className = `status-badge ${getStatusBadgeClass(statusVal)}`;
    }

    // Embedded QR Code
    renderQrCode(item);
    loadAssetPhotos(item.assetId);

    // Section 1: Property Identification
    const setField = (id, val, fallback = "--") => {
        const el = document.getElementById(id);
        if (el) el.textContent = hasValue(val) ? String(val) : fallback;
    };

    setField("fieldAssetId", item.assetId);
    setField("fieldPropertyNo", item.propertyNo);
    setField("fieldSemiExpendableNo", item.semiExpandableNo);
    setField("fieldInventoryType", item.inventoryType);
    setField("fieldClassification", item.itemClassification);
    setField("fieldBrandModel", item.itemBrandModel);
    setField("fieldSerialNo", item.serialNo);

    // Section 2: Custody & Location
    setField("fieldAccountable", firstAvailable(item.accountable, item.accountablePerson));
    setField("fieldSchoolLevel", firstAvailable(item.schoolLevel, item.schoollevel, item.school_level));
    setField("fieldLocation", item.location);
    setField("fieldDateIssue", firstAvailable(item.dateIssue, item.date_issue));

    // Section 3: Acquisition & Valuation
    setField("fieldAcquisitionDate", firstAvailable(item.acquisitionDate, item.acquisition_date));
    setField("fieldFundCluster", firstAvailable(item.fundCluster, item.fund_cluster));
    setField("fieldUnitMeasurement", firstAvailable(item.unitMeasurement, item.unit_measurement));
    setField("fieldUnitValue", hasValue(firstAvailable(item.unitValue, item.unit_value)) ? formatPeso(firstAvailable(item.unitValue, item.unit_value)) : "--");
    setField("fieldTotal", hasValue(firstAvailable(item.total, item.total_value)) ? formatPeso(firstAvailable(item.total, item.total_value)) : "--");
    const mooeParts = [item.mooeMonth || item.mooe_month, item.mooeYear || item.mooe_year].filter(Boolean);
    setField("fieldMooePeriod", mooeParts.length ? mooeParts.join(" ") : "--");

    // Section 4: Inventory Count & Condition
    const statusTag = document.getElementById("fieldStatus");
    if (statusTag) {
        statusTag.textContent = statusVal;
        statusTag.className = `status-tag ${getStatusBadgeClass(statusVal)}`;
    }
    setField("fieldOnHand", item.onHand ?? item.on_hand);
    setField("fieldBalance", item.balance);
    setField("fieldShortageOverageQty", item.shortageOverageQty ?? item.shortage_overage_qty);
    const shortageOverageValue = item.shortageOverageValue ?? item.shortage_overage_value;
    setField("fieldShortageOverageValue", shortageOverageValue !== "" && shortageOverageValue !== null && shortageOverageValue !== undefined
        ? formatPeso(shortageOverageValue)
        : "--");
    setField("fieldRemarks", item.remarks);

    // Re-render Lucide icons
    if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
    }
}

function renderError(message) {
    const heroTitle = document.getElementById("heroBrandModel");
    if (heroTitle) heroTitle.textContent = "Asset Record Not Found";

    const alertEl = document.getElementById("statusAlert");
    if (alertEl) {
        alertEl.textContent = message;
        alertEl.style.display = "block";
    }

    const grid = document.querySelector(".asset-details-grid");
    if (grid) grid.style.opacity = "0.4";
}

async function loadAsset() {
    const assetId = String(parseQueryParam("assetId") || "").trim();
    if (!assetId) {
        renderError("No Asset ID was specified in the URL. Please provide ?assetId=ASTXXXXXX to inspect an inventory record.");
        return;
    }
    if (!supabaseUrl || !supabaseAnonKey) {
        renderError("Database credentials are not configured.");
        return;
    }

    try {
        const response = await fetch(`${supabaseUrl}/rest/v1/rpc/get_public_asset_qr`, {
            method: "POST",
            headers: { ...supabaseHeaders, Accept: "application/json", "Content-Type": "application/json" },
            body: JSON.stringify({ asset_lookup: assetId })
        });
        if (!response.ok) throw new Error(`Unable to retrieve the public asset summary (HTTP ${response.status}).`);

        const rows = await response.json();
        const row = rows && rows[0];
        if (!row) {
            renderError(`Asset record "${assetId}" was not found in the inventory database.`);
            return;
        }
        renderAsset({
            assetId: row.asset_id || assetId,
            propertyNo: row.property_no || "",
            semiExpandableNo: row.semi_expandable_no || "",
            inventoryType: row.inventory_type || "",
            itemClassification: row.item_classification || "",
            itemBrandModel: row.item_brand_model || "",
            serialNo: row.serial_no || "",
            acquisitionDate: row.acquisition_date || "",
            fundCluster: row.fund_cluster || "",
            unitMeasurement: row.unit_measurement || "",
            mooeMonth: row.mooe_month || "",
            mooeYear: row.mooe_year ?? "",
            accountable: row.accountable_person || "",
            plantillaPosition: row.plantilla_position,
            schoolLevel: row.school_level ?? row.schoolLevel ?? row.schoollevel ?? "",
            location: row.location || "",
            dateIssue: row.date_issue || "",
            unitValue: row.unit_value ?? "",
            total: row.total ?? "",
            onHand: row.on_hand ?? "",
            balance: row.balance ?? "",
            shortageOverageQty: row.shortage_overage_qty ?? "",
            shortageOverageValue: row.shortage_overage_value ?? "",
            remarks: row.remarks || "",
            status: row.status || ""
        });
    } catch (error) {
        console.warn("Could not retrieve public asset summary:", error);
        renderError(error.message || `Unable to reach the property database for Asset ID: ${assetId}. Check your connection and try again.`);
    }
}

function initEventHandlers() {
    const gallery = document.getElementById("assetPhotosGallery");
    const photoDialog = document.getElementById("assetPhotoDialog");
    const dialogImage = document.getElementById("assetPhotoDialogImage");
    const closePhotoDialog = () => {
        if (photoDialog && photoDialog.open) photoDialog.close();
    };

    if (gallery && photoDialog && dialogImage) {
        gallery.addEventListener("click", (event) => {
            const thumbnailButton = event.target.closest("button[data-photo-url]");
            if (!thumbnailButton) return;

            dialogImage.src = thumbnailButton.dataset.photoUrl || "";
            dialogImage.alt = thumbnailButton.dataset.photoAlt || "Property photo";
            photoDialog.showModal();
        });

        const closeButton = document.getElementById("assetPhotoDialogClose");
        if (closeButton) closeButton.addEventListener("click", closePhotoDialog);
        photoDialog.addEventListener("click", (event) => {
            if (event.target === photoDialog) closePhotoDialog();
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && photoDialog.open) {
                event.preventDefault();
                closePhotoDialog();
            }
        });
        photoDialog.addEventListener("close", () => {
            dialogImage.removeAttribute("src");
            dialogImage.alt = "";
        });
    }

    // Back Button / Close Window
    const backBtn = document.getElementById("backBtn") || document.getElementById("closeWindowBtn");
    if (backBtn) {
        backBtn.addEventListener("click", () => {
            if (window.opener) {
                window.close();
            } else if (window.history.length > 1 && document.referrer) {
                window.history.back();
            } else {
                window.location.href = "index.html";
            }
        });
    }

    // Copy Asset ID
    const copyBtn = document.getElementById("copyAssetIdBtn");
    if (copyBtn) {
        copyBtn.addEventListener("click", () => {
            const assetId = document.getElementById("fieldAssetId")?.textContent || parseQueryParam("assetId");
            if (assetId && assetId !== "--") {
                navigator.clipboard.writeText(assetId)
                    .then(() => showToast(`Copied ${assetId} to clipboard!`))
                    .catch(() => showToast(`Asset ID: ${assetId}`));
            }
        });
    }

    // Initialize Lucide icons on load
    if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
    }
}

window.addEventListener("DOMContentLoaded", () => {
    initEventHandlers();
    loadAsset();
});
