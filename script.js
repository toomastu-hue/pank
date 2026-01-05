let loggedIn = false;
let balance = 1250;

function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const msg = document.getElementById("login-msg");

    if (user === "admin" && pass === "1234") {
        loggedIn = true;
        msg.style.color = "green";
        msg.textContent = "Sisselogimine õnnestus ✅";
    } else {
        msg.style.color = "red";
        msg.textContent = "Vale kasutajanimi või parool ❌";
    }
}

function sendMoney() {
    if (!loggedIn) {
        alert("Palun logi sisse!");
        return;
    }

    const receiver = document.getElementById("receiver").value;
    const amount = Number(document.getElementById("amount").value);

    if (receiver === "" || amount <= 0 || amount > balance) {
        alert("Vigane saaja või summa!");
        return;
    }

    balance -= amount;
    document.getElementById("balance").textContent = balance;

    const li = document.createElement("li");
    li.textContent = `- €${amount} – Ülekanne (${receiver})`;
    document.getElementById("transactions").prepend(li);

    document.getElementById("receiver").value = "";
    document.getElementById("amount").value = "";
}
