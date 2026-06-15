const searchInput = document.getElementById("searchInput");
    const statusFilter = document.getElementById("statusFilter");
    const rows = document.querySelectorAll("#guestTableBody tr");

    function filterTable() {
      const text = searchInput.value.toLowerCase().trim();
      const status = statusFilter.value;

      rows.forEach(row => {
        const group = row.children[0].textContent.toLowerCase();
        const rowStatus = row.dataset.status.toLowerCase();

        const matchesText = group.includes(text);
        const matchesStatus = status === "todos" || rowStatus === status;

        row.style.display = matchesText && matchesStatus ? "" : "none";
      });
    }

    searchInput.addEventListener("input", filterTable);
    statusFilter.addEventListener("change", filterTable);