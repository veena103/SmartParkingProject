const MAX_SLOTS = 5;
let parkingSlots = [null, null, null, null, null];
function saveSlots() {
    localStorage.setItem("parkingSlots", JSON.stringify(parkingSlots));
}

function loadSlots() {
    parkingSlots = JSON.parse(localStorage.getItem("parkingSlots")) ||
        [null, null, null, null, null];
    displaySlots();
    updateDashboard();
}
function displaySlots() {
    const slots = document.getElementById("slots");
    slots.innerHTML = "";

    parkingSlots.forEach((vehicle, index) => {
        const item = document.createElement("p");
        item.textContent = `Slot ${index + 1}: ${vehicle || "Available"}`;
        if (vehicle) {
    item.classList.add("occupied");
}
        slots.appendChild(item);
    });
}

function parkVehicle() {
    const input = document.getElementById("vehicleNumber");
    const vehicle = input.value.trim().toUpperCase();
    const message = document.getElementById("message");

    if (!vehicle) {
        message.textContent = "Enter vehicle number!";
        return;
    }

    if (parkingSlots.includes(vehicle)) {
        message.textContent = "Vehicle already parked!";
        return;
    }

    const emptySlot = parkingSlots.indexOf(null);

    if (emptySlot === -1) {
        message.textContent = "Parking is full!";
        return;
    }

    parkingSlots[emptySlot] = vehicle;
    saveSlots();
    parkingHistory.push("Parked: " + vehicle);
showHistory();
saveHistory();
    message.textContent = "Vehicle parked successfully!";
    input.value = "";
    displaySlots();
updateDashboard();
}

function removeVehicle() {
    const input = document.getElementById("vehicleNumber");
    const vehicle = input.value.trim().toUpperCase();
    const message = document.getElementById("message");

    const index = parkingSlots.indexOf(vehicle);

    if (index === -1) {
        message.textContent = "Vehicle not found!";
        return;
    }

    parkingSlots[index] = null;
    saveSlots();
    parkingHistory.push("Removed: " + vehicle);
showHistory();
saveHistory();
    message.textContent = "Vehicle removed successfully!";
    input.value = "";
    displaySlots();
updateDashboard();
}

displaySlots();
function calculateFee(hours) {
    let fee = hours * 20;
    return fee;
}

function showParkingFee() {
    let hours = prompt("Enter parking hours:");
    if (hours !== null && hours > 0) {
        let fee = calculateFee(Number(hours));
        alert("Total Parking Fee: ₹" + fee);
    } else {
        alert("Please enter valid parking hours!");
    }
}
function showDateTime() {
    document.getElementById("dateTime").innerHTML =
        new Date().toLocaleString();
}

showDateTime();
setInterval(showDateTime, 1000);
let parkingHistory = [];

function showHistory() {
    const history = document.getElementById("history");
    history.innerHTML = "";

    parkingHistory.forEach((vehicle, index) => {
        const item = document.createElement("p");
        item.textContent = (index + 1) + ". " + vehicle;
        history.appendChild(item);
    });
}
function saveHistory() {
    localStorage.setItem("parkingHistory",
        JSON.stringify(parkingHistory));
}

function loadHistory() {
    parkingHistory =
        JSON.parse(localStorage.getItem("parkingHistory")) || [];
    showHistory();
}

loadHistory();
function updateDashboard() {
    let occupiedCount = parkingSlots.filter(
        vehicle => vehicle !== null
    ).length;

    let availableCount = 5 - occupiedCount;

    document.getElementById("occupied").textContent =
        "Occupied Slots: " + occupiedCount;

    document.getElementById("available").textContent =
        "Available Slots: " + availableCount;
}

updateDashboard();
function downloadReport() {
    let report = parkingHistory.join("\n");

    let file = new Blob([report], {
        type: "text/plain"
    });

    let link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "ParkingReport.txt";
    link.click();

    URL.revokeObjectURL(link.href);
}
loadSlots();
function searchVehicle() {
    let vehicle = document.getElementById("vehicleNumber").value.trim().toUpperCase();

    let index = parkingSlots.indexOf(vehicle);

    if (index === -1) {
        alert("Vehicle not found!");
    } else {
        alert("Vehicle found in Slot " + (index + 1));
    }
}
function clearSearch() {
    document.getElementById("vehicleNumber").value = "";
    document.getElementById("message").textContent = "";
}
function showReceipt() {
    let vehicle = document.getElementById("vehicleNumber").value.trim().toUpperCase();

    let index = parkingSlots.indexOf(vehicle);

    if (index === -1) {
        alert("Vehicle not found!");
    } else {
        alert("PARKING RECEIPT\nVehicle: " + vehicle +
              "\nSlot: " + (index + 1) +
              "\nParking Fee: ₹20 per hour");
    }
}
function downloadReceipt() {
    let vehicle = document.getElementById("vehicleNumber").value.trim().toUpperCase();
    let index = parkingSlots.indexOf(vehicle);

    if (index === -1) {
        alert("Vehicle not found!");
        return;
    }

    let receipt = "SMART PARKING RECEIPT\n" +
        "Vehicle: " + vehicle + "\n" +
        "Slot: " + (index + 1) + "\n" +
        "Parking Fee: ₹20 per hour";

    let file = new Blob([receipt], { type: "text/plain" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "ParkingReceipt.txt";
    link.click();
    URL.revokeObjectURL(link.href);
}
function logout() {
    window.location.href = "login.html";
}
function bookSlot() {
    let vehicle = document.getElementById("bookVehicle").value.trim().toUpperCase();

    if (vehicle === "") {
        alert("Enter Vehicle Number!");
        return;
    }

    if (parkingSlots.includes(vehicle)) {
        alert("Vehicle already parked!");
        return;
    }

    let emptySlot = parkingSlots.indexOf(null);

    if (emptySlot === -1) {
        alert("Parking is full!");
        return;
    }

    parkingSlots[emptySlot] = vehicle;
    saveSlots();
    displaySlots();
    updateDashboard();

    alert("Parking Slot Booked Successfully!");
    document.getElementById("bookVehicle").value = "";
}
function cancelBooking() {
    let vehicle = document.getElementById("bookVehicle").value.trim().toUpperCase();

    let index = parkingSlots.indexOf(vehicle);

    if (index === -1) {
        alert("Booking not found!");
        return;
    }

    parkingSlots[index] = null;

    saveSlots();
    displaySlots();
    updateDashboard();

    alert("Booking Cancelled Successfully!");
    document.getElementById("bookVehicle").value = "";
}