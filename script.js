// View switching
const menuItems = document.querySelectorAll(".tables-list li");
const views = document.querySelectorAll(".view");

menuItems.forEach(item => {
    item.addEventListener("click", () => {
        menuItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");

        views.forEach(v => v.style.display = "none");
        document.getElementById(item.dataset.view).style.display = "block";
    });
});

// Mock database
let customers = JSON.parse(localStorage.getItem("customers")) || [];

function saveCustomers() {
    localStorage.setItem("customers", JSON.stringify(customers));
}

// Add customer demo
document.getElementById("addCustomer").addEventListener("click", () => {
    const id = Date.now();
    customers.push({
        id,
        name: "New Customer",
        email: "email@example.com",
        status: "Active"
    });
    saveCustomers();
    renderCustomers();
});

function renderCustomers() {
    const tbody = document.getElementById("customers-table-body");
    tbody.innerHTML = "";
    customers.forEach(c => {
        tbody.innerHTML += `
            <tr>
                <td>${c.id}</td>
                <td>${c.name}</td>
                <td>${c.email}</td>
                <td>${c.status}</td>
                <td><button onclick="deleteCustomer(${c.id})">Delete</button></td>
            </tr>
        `;
    });
}

function deleteCustomer(id) {
    customers = customers.filter(c => c.id !== id);
    saveCustomers();
    renderCustomers();
}

renderCustomers();

// Reset DB
document.getElementById("resetDb").addEventListener("click", () => {
    localStorage.clear();
    location.reload();
});
