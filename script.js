// script.js

document.addEventListener("DOMContentLoaded", function () {
  setupSupplierForm();
  setupProductForm();
  loadProductIdFromUrl();
});

function setupSupplierForm() {
  const supplierForm = document.getElementById("supplierForm");

  if (supplierForm === null) {
    return;
  }

  supplierForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const messageBox = document.getElementById("supplierMessage");

    if (messageBox !== null) {
      messageBox.innerHTML =
        '<div class="alert alert-success">' +
        'Supplier registered successfully.' +
        "</div>";
    }

    supplierForm.reset();
  });
}

function setupProductForm() {
  const productForm = document.getElementById("productForm");

  if (productForm === null) {
    return;
  }

  productForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const productIdInput = document.getElementById("productId");
    const productMessage = document.getElementById("productMessage");
    const qrResult = document.getElementById("qrResult");

    if (productIdInput === null) {
      return;
    }

    const productId = productIdInput.value.trim();

    if (productId === "") {
      alert("Please enter Product ID.");
      return;
    }

    if (productMessage !== null) {
      productMessage.innerHTML =
        '<div class="alert alert-success">' +
        "Product registered successfully." +
        "</div>";
    }

    if (qrResult !== null) {
      qrResult.innerHTML =
        '<div class="card border-success">' +
        '<div class="card-body">' +
        '<h5 class="text-success">QR Code Generated</h5>' +
        "<p>Product ID: <strong>" +
        productId +
        "</strong></p>" +
        '<p>Open this link to verify:</p>' +
        '<a class="btn btn-outline-primary" href="verify.html?productId=' +
        encodeURIComponent(productId) +
        '">Verify ' +
        productId +
        "</a>" +
        "</div>" +
        "</div>";
    }

    productForm.reset();
  });
}

function trackProduct() {
  const productIdInput = document.getElementById("trackProductId");
  const trackingResult = document.getElementById("trackingResult");

  if (productIdInput === null || trackingResult === null) {
    return;
  }

  const productId = productIdInput.value.trim();

  if (productId === "") {
    alert("Please enter a Product ID.");
    return;
  }

  trackingResult.innerHTML =
    '<div class="card shadow-sm border-0">' +
    '<div class="card-body">' +
    '<h4 class="fw-bold mb-4">Tracking History for ' +
    productId +
    "</h4>" +

    '<div class="timeline-item">' +
    "<h5>Manufactured</h5>" +
    '<p class="mb-1">Location: Bengaluru</p>' +
    '<p class="mb-1">Time: 01 July 2026, 09:00 AM</p>' +
    '<small class="text-muted">Blockchain Hash: 8fa2d19b</small><br>' +
    '<span class="badge bg-success mt-2">Blockchain Verified</span>' +
    "</div>" +

    '<div class="timeline-item">' +
    "<h5>Quality Checked</h5>" +
    '<p class="mb-1">Location: Bengaluru</p>' +
    '<p class="mb-1">Time: 01 July 2026, 11:00 AM</p>' +
    '<small class="text-muted">Blockchain Hash: 6bd8c442</small><br>' +
    '<span class="badge bg-success mt-2">Blockchain Verified</span>' +
    "</div>" +

    '<div class="timeline-item">' +
    "<h5>Packed</h5>" +
    '<p class="mb-1">Location: Bengaluru</p>' +
    '<p class="mb-1">Time: 01 July 2026, 02:00 PM</p>' +
    '<small class="text-muted">Blockchain Hash: 4ce7b8d1</small><br>' +
    '<span class="badge bg-success mt-2">Blockchain Verified</span>' +
    "</div>" +

    '<div class="timeline-item">' +
    "<h5>Shipped</h5>" +
    '<p class="mb-1">Location: Hyderabad</p>' +
    '<p class="mb-1">Time: 02 July 2026, 08:00 AM</p>' +
    '<small class="text-muted">Blockchain Hash: a11d9e72</small><br>' +
    '<span class="badge bg-success mt-2">Blockchain Verified</span>' +
    "</div>" +

    "</div>" +
    "</div>";
}

function verifyProduct() {
  const productIdInput = document.getElementById("verifyProductId");
  const verificationResult = document.getElementById("verificationResult");

  if (productIdInput === null || verificationResult === null) {
    return;
  }

  const productId = productIdInput.value.trim();

  if (productId === "") {
    alert("Please enter a Product ID.");
    return;
  }

  verificationResult.innerHTML =
    '<div class="card border-success">' +
    '<div class="card-body text-center">' +
    '<span class="badge bg-success verified-badge">VERIFIED</span>' +
    "<hr>" +
    '<h4 class="fw-bold">Organic Coffee Package</h4>' +
    "<p><strong>Product ID:</strong> " +
    productId +
    "</p>" +
    "<p><strong>Supplier:</strong> Green Farm Pvt Ltd</p>" +
    "<p><strong>Batch Number:</strong> BATCH-2026-01</p>" +
    "<p><strong>Manufacturing Date:</strong> 01 July 2026</p>" +
    "<p><strong>Current Status:</strong> In Transit</p>" +
    "<p><strong>Current Location:</strong> Hyderabad</p>" +
    '<p><strong>Blockchain Status:</strong> ' +
    '<span class="text-success fw-bold">Valid</span></p>' +
    '<button type="button" class="btn btn-outline-primary" onclick="showCertificateMessage()">' +
    "View Certificate" +
    "</button>" +
    '<div id="certificateMessage" class="mt-3"></div>' +
    "</div>" +
    "</div>";
}

function showCertificateMessage() {
  const certificateMessage = document.getElementById("certificateMessage");

  if (certificateMessage !== null) {
    certificateMessage.innerHTML =
      '<div class="alert alert-info">' +
      "Certificate will be loaded from Azure Blob Storage after backend integration." +
      "</div>";
  }
}

function loadProductIdFromUrl() {
  const verifyProductIdInput = document.getElementById("verifyProductId");

  if (verifyProductIdInput === null) {
    return;
  }

  const urlParameters = new URLSearchParams(window.location.search);
  const productId = urlParameters.get("productId");

  if (productId !== null && productId !== "") {
    verifyProductIdInput.value = productId;
    verifyProduct();
  }
}