// Smooth scroll to reservation section
function scrollToReservation() {
    document.getElementById("reservation").scrollIntoView({ behavior: "smooth" });
}

// Reservation form message
document.getElementById("reserveForm").addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("successMessage").classList.remove("hidden");

    this.reset();

    setTimeout(() => {
        document.getElementById("successMessage").classList.add("hidden");
    }, 3000);
});
