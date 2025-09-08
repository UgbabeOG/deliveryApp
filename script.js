document.addEventListener("DOMContentLoaded", () => {
  // --- Element Selections ---
  const checkProgressBtn = document.getElementById("check-progress");
  const deliveryForm = document.getElementById("deliveryForm");
  const deliveryStatus = document.getElementById("deliveryStatus");
  const loader = document.getElementById("loader");
  const recipientNameInput = document.getElementById("recipientName");
  const trackingIdInput = document.getElementById("trackingId");
  const copyrightSpan = document.getElementById("copyright");

  // --- Event Listener ---
  if (checkProgressBtn) {
    checkProgressBtn.addEventListener("click", handleTrackProgress);
  }

  // --- Main Function ---
  function handleTrackProgress() {
    // Basic validation
    if (!recipientNameInput.value.trim() || !trackingIdInput.value.trim()) {
      alert("Please fill in both Recipient Name and Tracking ID.");
      return;
    }

    // --- Start Loading State ---
    loader.classList.remove("hidden");
    checkProgressBtn.disabled = true;
    checkProgressBtn.textContent = "Searching...";

    // --- Simulate Network Request ---
    setTimeout(() => {
      // --- End Loading State ---
      // Hide the form and show the status card
      deliveryForm.style.display = "none";
      deliveryStatus.classList.remove("hidden");

      // Note: In a real app, you might not hide the entire form,
      // but for this flow, it creates a clean transition.
    }, 2000); // Simulate a 2-second network delay
  }

  // --- Copyright Year ---
  function setCopyrightYear() {
    if (copyrightSpan) {
      copyrightSpan.textContent = new Date().getFullYear();
    }
  }

  setCopyrightYear();
});
