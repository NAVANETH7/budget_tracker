let balance = 0;

function addTransaction() {
    let title = document.getElementById("title").value;
    let amount = document.getElementById("amount").value;
    let type = document.getElementById("type").value;

    if (title === "" || amount === "") {
        alert("Please enter all fields");
        return;
    }

    amount = Number(amount);

    let li = document.createElement("li");
    li.classList.add(type);

    li.innerHTML = `
        ${title} - ₹${amount}
        <div class="actions">
            <button onclick="markCompleted(this)">✔</button>
            <button onclick="deleteItem(this, ${amount}, '${type}')">❌</button>
        </div>
    `;

    document.getElementById("list").appendChild(li);

    if (type === "income") {
        balance += amount;
    } else {
        balance -= amount;
    }

    updateBalance();

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";
}

function deleteItem(btn, amount, type) {
    let li = btn.parentElement.parentElement;

    if (!li.classList.contains("completed")) {
        if (type === "income") balance -= amount;
        else balance += amount;
    }

    li.remove();
    updateBalance();
}

function markCompleted(btn) {
    let li = btn.parentElement.parentElement;
    li.classList.toggle("completed");
}

function updateBalance() {
    document.getElementById("balance").innerText = balance;
}
