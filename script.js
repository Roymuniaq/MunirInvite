// Harga pakej diambil daripada tetapan.js.
const packageDetails = {
  Asas: { title: "Template Asas", price: window.TETAPAN.harga.kad.Asas },
  Lengkap: { title: "Template Lengkap", price: window.TETAPAN.harga.kad.Lengkap },
  Custom: { title: "Rekaan Custom", price: window.TETAPAN.harga.kad.Custom },
};

// Selepas Apps Script diterbitkan sebagai Web App, tampal URL yang berakhir
// dengan /exec di sini. Jangan gunakan URL /dev.
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxYKQMTR6NPpgBIF4umemCa_qAGrmL3xF7p-Y0ALcFRcLd-J6bQb-zEDpcvJ1O1Rm0/exec";
const MAX_PROOF_SIZE = 5 * 1024 * 1024;
const ALLOWED_PROOF_TYPES = [
  "image/jpeg",
  "image/png",
  "application/pdf",
];

const orderState = {
  packageId: "",
  design: "",
  color: "",
  addons: [],
  proof: null,
  orderNumber: "",
};

const toast = document.querySelector("#status-toast");
const designStep = document.querySelector("#design-step");
const colorStep = document.querySelector("#color-step");
const extrasStep = document.querySelector("#extras-step");
const templateDesigns = document.querySelector("#template-designs");
const customDesigns = document.querySelector("#custom-designs");
const designStepTitle = document.querySelector("#design-step-title");
const designStepHelp = document.querySelector("#design-step-help");
const colorStepHelp = document.querySelector("#color-step-help");
const checkoutPanel = document.querySelector("#checkout-panel");
const checkoutHelp = document.querySelector("#checkout-help");
const proofInput = document.querySelector("#payment-proof");
const proofFileName = document.querySelector("#proof-file-name");
const customerName = document.querySelector("#customer-name");
const customerPhone = document.querySelector("#customer-phone");
const generateReceiptButton = document.querySelector("#generate-receipt");
const orderWhatsappButton = document.querySelector("#order-whatsapp");
const requirementNote = document.querySelector("#requirement-note");
const automaticReceipt = document.querySelector("#auto-receipt");
let toastTimer;
let pendingSubmission = null;

function formatMoney(value) {
  return `RM${Number(value || 0).toFixed(2)}`;
}

/* Tambahan harga bila design yang dipilih bertanda eksklusif (T21) */
function getExclusiveFee() {
  const design = window.MI.designs.find((d) =>
    orderState.design.startsWith(`${d.id} `),
  );
  return design?.eksklusif ? window.TETAPAN.harga.eksklusif.kad || 0 : 0;
}

function getTotal() {
  const basePrice = packageDetails[orderState.packageId]?.price || 0;
  return (
    basePrice +
    getExclusiveFee() +
    orderState.addons.reduce((sum, addon) => sum + addon.price, 0)
  );
}

function isReadyForPayment() {
  return Boolean(orderState.packageId && orderState.design && orderState.color);
}

function canGenerateReceipt() {
  return Boolean(
    isReadyForPayment() &&
      customerName.value.trim() &&
      customerPhone.value.trim() &&
      orderState.proof,
  );
}

function showToast(message, duration = 1800) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), duration);
}

async function copyText(value, message) {
  try {
    await navigator.clipboard.writeText(value);
    showToast(message);
  } catch {
    const helper = document.createElement("textarea");
    helper.value = value;
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
    showToast(message);
  }
}

function resetGeneratedReceipt() {
  orderState.orderNumber = "";
  automaticReceipt.hidden = true;
}

function updateSelectedButtons(selector, value, attribute) {
  document.querySelectorAll(selector).forEach((button) => {
    button.classList.toggle("selected", button.dataset[attribute] === value);
  });
}

function updateProgress() {
  const packageProgress = document.querySelector("#progress-package");
  const designProgress = document.querySelector("#progress-design");
  const colorProgress = document.querySelector("#progress-color");
  const paymentProgress = document.querySelector("#progress-payment");

  [packageProgress, designProgress, colorProgress, paymentProgress].forEach(
    (item) => item.classList.remove("active", "done"),
  );

  if (!orderState.packageId) {
    packageProgress.classList.add("active");
    return;
  }

  packageProgress.classList.add("done");
  if (!orderState.design) {
    designProgress.classList.add("active");
    return;
  }

  designProgress.classList.add("done");
  if (!orderState.color) {
    colorProgress.classList.add("active");
    return;
  }

  colorProgress.classList.add("done");
  paymentProgress.classList.add("active");
}

function updateSummary() {
  const selectedPackage = packageDetails[orderState.packageId];
  document.querySelector("#summary-package-title").textContent =
    selectedPackage?.title || "Belum pilih pakej";
  document.querySelector("#summary-base-price").textContent = formatMoney(
    selectedPackage?.price || 0,
  );
  document.querySelector("#summary-design").textContent =
    orderState.design || "—";
  document.querySelector("#summary-color").textContent =
    orderState.color || "—";

  document.querySelectorAll(".summary-addon-row").forEach((row) => row.remove());
  const summaryList = document.querySelector("#summary-list");
  const fee = getExclusiveFee();
  [
    ...(fee ? [{ name: "Design eksklusif", price: fee }] : []),
    ...orderState.addons,
  ].forEach((addon) => {
    const row = document.createElement("div");
    row.className = "summary-addon-row";
    const label = document.createElement("dt");
    const amount = document.createElement("dd");
    label.textContent = addon.name;
    amount.textContent = `+${formatMoney(addon.price)}`;
    row.append(label, amount);
    summaryList.appendChild(row);
  });

  document.querySelector("#summary-total").textContent = formatMoney(getTotal());

  const ready = isReadyForPayment();
  checkoutPanel.classList.toggle("locked", !ready);
  proofInput.disabled = !ready;
  checkoutHelp.textContent = ready
    ? "Imbas QR, kemudian pilih bukti bayaran."
    : "Lengkapkan pakej, rekaan dan warna dahulu.";

  generateReceiptButton.disabled =
    Boolean(pendingSubmission) || !canGenerateReceipt();
  orderWhatsappButton.disabled = !ready;
  requirementNote.hidden = canGenerateReceipt();
  updateProgress();
}

function selectPackage(packageId, scrollToOrder = false) {
  orderState.packageId = packageId;

  if (
    packageId === "Custom" &&
    orderState.design &&
    !orderState.design.startsWith("Custom")
  ) {
    orderState.design = "";
  }
  if (
    packageId !== "Custom" &&
    orderState.design.startsWith("Custom")
  ) {
    orderState.design = "";
  }

  designStep.classList.remove("locked");
  templateDesigns.hidden = packageId === "Custom";
  customDesigns.hidden = packageId !== "Custom";
  designStepTitle.textContent =
    packageId === "Custom" ? "Pilih idea custom" : "Pilih satu template";
  designStepHelp.textContent = "Hanya satu pilihan diperlukan.";

  updateSelectedButtons(
    "[data-order-package]",
    packageId,
    "orderPackage",
  );
  updateSelectedButtons("[data-package]", packageId, "package");
  updateSelectedButtons("[data-order-design]", orderState.design, "orderDesign");
  resetGeneratedReceipt();
  updateSummary();

  if (scrollToOrder) {
    document
      .querySelector("#order")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function selectDesign(design, scrollToOrder = false) {
  if (design.startsWith("Custom") && orderState.packageId !== "Custom") {
    selectPackage("Custom");
  } else if (!design.startsWith("Custom") && !orderState.packageId) {
    selectPackage("Asas");
  } else if (!design.startsWith("Custom") && orderState.packageId === "Custom") {
    selectPackage("Asas");
  }

  orderState.design = design;
  colorStep.classList.remove("locked");
  colorStepHelp.textContent =
    "Warna akan disesuaikan dengan rekaan pilihan.";
  updateSelectedButtons("[data-order-design]", design, "orderDesign");
  resetGeneratedReceipt();
  updateSummary();

  if (scrollToOrder) {
    document
      .querySelector("#order")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function selectColor(color) {
  orderState.color = color;
  extrasStep.classList.remove("locked");
  updateSelectedButtons("[data-order-color]", color, "orderColor");
  document.querySelectorAll("[data-order-color]").forEach((button) => {
    button.querySelector("small").textContent =
      button.dataset.orderColor === color ? "Dipilih ✓" : "Pilih";
  });
  resetGeneratedReceipt();
  updateSummary();
}

function getOrderSummary() {
  const selectedPackage = packageDetails[orderState.packageId];
  return [
    `No. tempahan: ${orderState.orderNumber || "Belum dijana"}`,
    `Nama: ${customerName.value.trim() || "—"}`,
    `Telefon: ${customerPhone.value.trim() || "—"}`,
    `Pakej: ${selectedPackage?.title || "—"}`,
    `Rekaan: ${orderState.design || "—"}${
      getExclusiveFee() ? ` (eksklusif +${formatMoney(getExclusiveFee())})` : ""
    }`,
    `Warna: ${orderState.color || "—"}`,
    `Tambahan: ${
      orderState.addons.length
        ? orderState.addons.map((addon) => addon.name).join(", ")
        : "Tiada"
    }`,
    `Jumlah: ${formatMoney(getTotal())}`,
    `Bukti bayaran: ${orderState.proof?.name || "Belum dipilih"}`,
    "Status: MENUNGGU SEMAKAN BAYARAN",
  ].join("\n");
}

function isAppsScriptConfigured() {
  return /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(
    APPS_SCRIPT_URL,
  );
}

function isTrustedAppsScriptOrigin(origin) {
  try {
    const hostname = new URL(origin).hostname;
    return (
      hostname === "script.google.com" ||
      hostname === "script.googleusercontent.com" ||
      hostname.endsWith(".googleusercontent.com")
    );
  } catch {
    return false;
  }
}

function createRequestToken() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.addEventListener("load", () => {
      const result = String(reader.result || "");
      const commaIndex = result.indexOf(",");

      if (commaIndex === -1) {
        reject(new Error("Fail bukti bayaran tidak dapat dibaca."));
        return;
      }

      resolve(result.slice(commaIndex + 1));
    });

    reader.addEventListener("error", () => {
      reject(new Error("Fail bukti bayaran tidak dapat dibaca."));
    });

    reader.readAsDataURL(file);
  });
}

function getUploadFrame() {
  let frame = document.querySelector("#apps-script-response-frame");

  if (!frame) {
    frame = document.createElement("iframe");
    frame.id = "apps-script-response-frame";
    frame.name = "apps-script-response-frame";
    frame.title = "Sambungan penghantaran tempahan";
    frame.hidden = true;
    document.body.appendChild(frame);
  }

  return frame;
}

function appendHiddenField(form, name, value) {
  const input = document.createElement("input");
  input.type = "hidden";
  input.name = name;
  input.value = String(value ?? "");
  form.appendChild(input);
}

function submitToAppsScript(fileBase64, requestToken) {
  getUploadFrame();

  const form = document.createElement("form");
  form.method = "POST";
  form.action = APPS_SCRIPT_URL;
  form.target = "apps-script-response-frame";
  form.hidden = true;

  appendHiddenField(form, "requestToken", requestToken);
  appendHiddenField(form, "packageId", orderState.packageId);
  appendHiddenField(form, "design", orderState.design);
  appendHiddenField(form, "color", orderState.color);
  appendHiddenField(form, "customerName", customerName.value.trim());
  appendHiddenField(form, "customerPhone", customerPhone.value.trim());
  appendHiddenField(
    form,
    "addonIds",
    JSON.stringify(orderState.addons.map((addon) => addon.id)),
  );
  appendHiddenField(form, "fileName", orderState.proof.name);
  appendHiddenField(form, "fileType", orderState.proof.type);
  appendHiddenField(form, "fileBase64", fileBase64);
  appendHiddenField(form, "website", "");

  document.body.appendChild(form);
  form.submit();
  window.setTimeout(() => form.remove(), 2000);
}

function setSubmissionBusy(isBusy) {
  generateReceiptButton.disabled = isBusy || !canGenerateReceipt();
  generateReceiptButton.textContent = isBusy
    ? "Sedang menghantar bukti..."
    : "2. Hantar bukti & jana resit";
}

function displaySavedReceipt(result) {
  orderState.orderNumber = result.orderNumber;
  const selectedPackage = packageDetails[orderState.packageId];

  document.querySelector("#receipt-order-number").textContent =
    result.orderNumber;
  document.querySelector("#receipt-order-date").textContent =
    result.orderDate || new Date().toLocaleDateString("ms-MY");
  document.querySelector("#receipt-customer-name").textContent =
    customerName.value.trim();
  document.querySelector("#receipt-package-name").textContent =
    selectedPackage.title;
  document.querySelector("#receipt-design-color").textContent =
    `${orderState.design} · ${orderState.color}`;
  document.querySelector("#receipt-addons").textContent =
    orderState.addons.length
      ? orderState.addons.map((addon) => addon.name).join(", ")
      : "Tiada";
  document.querySelector("#receipt-proof").textContent =
    result.savedFileName || orderState.proof.name;
  // Guna jumlah yang pelanggan nampak dan bayar. result.total dikira daripada
  // senarai harga dalam Apps Script, yang mungkin belum dikemas kini.
  document.querySelector("#receipt-total-new").textContent = formatMoney(
    getTotal(),
  );

  automaticReceipt.hidden = false;
  window.setTimeout(
    () =>
      automaticReceipt.scrollIntoView({
        behavior: "smooth",
        block: "center",
      }),
    60,
  );
}

window.addEventListener("message", (event) => {
  if (!isTrustedAppsScriptOrigin(event.origin)) return;

  const result = event.data;
  if (
    !result ||
    result.source !== "munir-invite-appscript" ||
    !pendingSubmission ||
    result.requestToken !== pendingSubmission.requestToken
  ) {
    return;
  }

  window.clearTimeout(pendingSubmission.timeoutId);
  pendingSubmission = null;
  setSubmissionBusy(false);

  if (!result.success) {
    showToast(
      `${result.message || "Tempahan tidak dapat dihantar."} Anda boleh tempah melalui WhatsApp.`,
      6000,
    );
    return;
  }

  displaySavedReceipt(result);
  showToast("Bukti bayaran dan tempahan berjaya dihantar.");
});

document.querySelectorAll("[data-package]").forEach((button) => {
  button.addEventListener("click", () => selectPackage(button.dataset.package, true));
});

document.querySelectorAll("[data-order-package]").forEach((button) => {
  button.addEventListener("click", () =>
    selectPackage(button.dataset.orderPackage),
  );
});

document.querySelectorAll("[data-selection]").forEach((button) => {
  button.addEventListener("click", () =>
    selectDesign(button.dataset.selection, true),
  );
});

document.querySelectorAll("[data-order-design]").forEach((button) => {
  button.addEventListener("click", () =>
    selectDesign(button.dataset.orderDesign),
  );
});

document.querySelectorAll("[data-order-color]").forEach((button) => {
  button.addEventListener("click", () =>
    selectColor(button.dataset.orderColor),
  );
});

document.querySelectorAll("[data-addon-id]").forEach((input) => {
  input.addEventListener("change", () => {
    const addon = {
      id: input.dataset.addonId,
      name: input.dataset.addonName,
      price: Number(input.dataset.addonPrice),
    };
    orderState.addons = input.checked
      ? [...orderState.addons, addon]
      : orderState.addons.filter((item) => item.id !== addon.id);
    resetGeneratedReceipt();
    updateSummary();
  });
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    copyText(button.dataset.copy, button.dataset.copyMessage);
  });
});

[customerName, customerPhone].forEach((input) => {
  input.addEventListener("input", () => {
    resetGeneratedReceipt();
    updateSummary();
  });
});

proofInput.addEventListener("change", () => {
  const selectedFile = proofInput.files?.[0] || null;

  if (
    selectedFile &&
    (!ALLOWED_PROOF_TYPES.includes(selectedFile.type) ||
      selectedFile.size > MAX_PROOF_SIZE)
  ) {
    proofInput.value = "";
    orderState.proof = null;
    proofFileName.textContent = "Tekan untuk pilih gambar atau PDF";
    showToast("Gunakan JPG, PNG atau PDF yang tidak melebihi 5MB.");
    resetGeneratedReceipt();
    updateSummary();
    return;
  }

  orderState.proof = selectedFile;
  proofFileName.textContent =
    orderState.proof?.name || "Tekan untuk pilih gambar atau PDF";
  resetGeneratedReceipt();
  updateSummary();
});

generateReceiptButton.addEventListener("click", async () => {
  if (!canGenerateReceipt()) return;

  if (!isAppsScriptConfigured()) {
    showToast("Masukkan URL Web App Apps Script dalam script.js dahulu.");
    return;
  }

  if (!/^[0-9+\-\s()]{8,25}$/.test(customerPhone.value.trim())) {
    showToast("Masukkan nombor WhatsApp yang sah.");
    customerPhone.focus();
    return;
  }

  setSubmissionBusy(true);

  try {
    const fileBase64 = await readFileAsBase64(orderState.proof);
    const requestToken = createRequestToken();
    const timeoutId = window.setTimeout(() => {
      pendingSubmission = null;
      setSubmissionBusy(false);
      showToast(
        "Penghantaran terlalu lama. Cuba sekali lagi atau tempah melalui WhatsApp.",
        6000,
      );
    }, 90000);

    pendingSubmission = { requestToken, timeoutId };
    submitToAppsScript(fileBase64, requestToken);
  } catch (error) {
    pendingSubmission = null;
    setSubmissionBusy(false);
    showToast(error.message || "Bukti bayaran tidak dapat dihantar.");
  }
});

orderWhatsappButton.addEventListener("click", () => {
  window.TROLI.wa(`Salam Munir Invite, saya nak tempah kad digital.\n\n${getOrderSummary()}`);
});

document.querySelector("#copy-new-receipt").addEventListener("click", () => {
  copyText(getOrderSummary(), "Ringkasan tempahan disalin");
});

document.querySelector("#print-new-receipt").addEventListener("click", () => {
  window.print();
});

document
  .querySelector("#whatsapp-new-receipt")
  .addEventListener("click", () => {
    copyText(
      getOrderSummary(),
      "Ringkasan tempahan disalin",
    );
  });

updateSummary();
