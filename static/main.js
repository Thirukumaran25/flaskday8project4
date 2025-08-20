document.addEventListener("DOMContentLoaded", () => {
    const userCountEl = document.getElementById("user-count");
    const alertContainer = document.getElementById("alert-container");

    let currentCount = parseInt(userCountEl.textContent);

    async function pollUserCount() {
        try {
            const res = await fetch("/api/users/count");
            const data = await res.json();
            const newCount = data.count;

            if (newCount > currentCount) {
                showAlert(`User count increased to ${newCount}!`, "success");
            }

            currentCount = newCount;
            userCountEl.textContent = currentCount;

        } catch (err) {
            showAlert("Error fetching user count.", "danger");
        }
    }

    function showAlert(message, type) {
        const alert = document.createElement("div");
        alert.className = `alert alert-${type} alert-dismissible fade show`;
        alert.role = "alert";
        alert.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        alertContainer.appendChild(alert);
        setTimeout(() => alert.remove(), 4000);
    }

    pollUserCount();
    setInterval(pollUserCount, 5000); 
});
