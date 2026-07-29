const packageDetails = {
  Asas: { title: "Template Asas", price: 39 },
  Lengkap: { title: "Template Lengkap", price: 69 },
  Custom: { title: "Rekaan Custom", price: 149 },
};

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
const requirementNote = document.querySelector("#requirement-note");
const automaticReceipt = document.querySelector("#auto-receipt");
let toastTimer;

function formatMoney(value) {
  return `RM${Number(value || 0).toFixed(2)}`;
}

function getTotal() {
  const basePrice = packageDetails[orderState.packageId]?.price || 0;
  return (
    basePrice +
    orderState.addons.reduce((sum, addon) => sum + addon.price, 0)
  );
}

function isReadyForPayment() {
  return Boolean(orderState.packageId && orderState.design && orderState.color);
}

function canGenerateReceipt() {
  return Boolean(
    isReadyForPayment() && customerName.value.trim() && orderState.proof,
  );
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1800);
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
  orderState.addons.forEach((addon) => {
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

  generateReceiptButton.disabled = !canGenerateReceipt();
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
    `Rekaan: ${orderState.design || "—"}`,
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
  orderState.proof = proofInput.files?.[0] || null;
  proofFileName.textContent =
    orderState.proof?.name || "Tekan untuk pilih gambar atau PDF";
  resetGeneratedReceipt();
  updateSummary();
});

generateReceiptButton.addEventListener("click", () => {
  if (!canGenerateReceipt()) return;

  orderState.orderNumber = `MI-${Date.now().toString().slice(-7)}`;
  const selectedPackage = packageDetails[orderState.packageId];
  document.querySelector("#receipt-order-number").textContent =
    orderState.orderNumber;
  document.querySelector("#receipt-order-date").textContent =
    new Date().toLocaleDateString("ms-MY");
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
  document.querySelector("#receipt-proof").textContent = orderState.proof.name;
  document.querySelector("#receipt-total-new").textContent =
    formatMoney(getTotal());

  automaticReceipt.hidden = false;
  window.setTimeout(
    () =>
      automaticReceipt.scrollIntoView({
        behavior: "smooth",
        block: "center",
      }),
    60,
  );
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
      "Ringkasan disalin — lampirkan bukti dalam WhatsApp",
    );
  });

updateSummary();
