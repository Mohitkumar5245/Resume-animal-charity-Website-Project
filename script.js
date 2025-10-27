// Open donation modal
function openDonationModal(type) {
    const modal = document.getElementById("donationModal");
    modal.style.display = "block";
    document.body.style.overflow = "hidden"; // prevent background scroll
}

// Close donation modal
function closeDonationModal() {
    const modal = document.getElementById("donationModal");
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById("donationModal");
    if (event.target === modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
};

// Handle contact form submission
function handleContactSubmit(event) {
    event.preventDefault();
    alert("Thank you for contacting Wildvine! We’ll respond shortly.");
    event.target.reset();
}
