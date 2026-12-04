var form = document.getElementById("expenseForm");
var list = document.getElementById("list");

var API_URL = "http://localhost:3000/api/expenses";

var expenses = [];

// Percent labels drawn on each slice
var percentLabels = {
    id: "percentLabels",
    afterDatasetsDraw: function(chart) {

        var ctx = chart.ctx;
        var meta = chart.getDatasetMeta(0);
        var values = chart.data.datasets[0].data;

        var total = values.reduce(function(sum, value) {
            return sum + Number(value);
        }, 0);

        if (!total) {
            return;
        }

        meta.data.forEach(function(arc, index) {

            var percent = (Number(values[index]) / total) * 100;

            if (percent < 5) {
                return;
            }

            var position = arc.tooltipPosition();

            ctx.save();
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 14px Arial";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(Math.round(percent) + "%", position.x, position.y);
            ctx.restore();

        });
    }
};

// Create Chart
var chart = new Chart(document.getElementById("expenseChart"), {
    type: "pie",
    data: {
        labels: ["Food", "Transport", "Study", "Other"],
        datasets: [{
            data: [0, 0, 0, 0],
            backgroundColor: [
                "#3498db",
                "#e67e22",
                "#2ecc71",
                "#9b59b6"
            ]
        }]
    },
    plugins: [percentLabels],
    options: {
        plugins: {
            legend: {
                labels: {
                    usePointStyle: true,
                    pointStyle: "circle",
                    boxWidth: 10,
                    boxHeight: 10,
                    padding: 15
                }
            },
            tooltip: {
                callbacks: {
                    label: function(context) {

                        var values = context.dataset.data;

                        var total = values.reduce(function(sum, value) {
                            return sum + Number(value);
                        }, 0);

                        var percent = total
                            ? Math.round((Number(context.parsed) / total) * 100)
                            : 0;

                        return " " + Number(context.parsed).toFixed(2) +
                            " (" + percent + "%)";
                    }
                }
            }
        }
    }
});

// Display Expenses
function displayExpenses() {

    list.innerHTML = "";

    var total = 0;
    var food = 0;
    var transport = 0;
    var study = 0;
    var other = 0;

    expenses.forEach(function(expense) {

        var row = list.insertRow();

        row.insertCell().textContent = expense.name;
        row.insertCell().textContent =
            Number(expense.amount).toFixed(2);
        row.insertCell().textContent = expense.category;

        // Delete Button
        var deleteCell = row.insertCell();

        var deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteExpense(expense._id);
        });

        deleteCell.appendChild(deleteButton);

        total += Number(expense.amount);

        if (expense.category == "Food") {
            food += Number(expense.amount);
        }
        else if (expense.category == "Transport") {
            transport += Number(expense.amount);
        }
        else if (expense.category == "Study") {
            study += Number(expense.amount);
        }
        else {
            other += Number(expense.amount);
        }

    });

    // Update Total
    document.getElementById("total").textContent =
        total.toFixed(2);

    // Update Chart
    chart.data.datasets[0].data = [
        food, transport, study, other
    ];

    chart.update();
}

// GET: Load Expenses
async function loadExpenses() {

    try {

        var response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load expenses");
        }

        expenses = await response.json();

        displayExpenses();

    } catch (error) {

        console.log(error);
        alert("Cannot load expenses from server");

    }
}

// POST: Add Expense
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;
    var amount = Number(document.getElementById("amount").value);
    var category = document.getElementById("category").value;

    if (name == "" || amount <= 0) {
        return;
    }

    var expense = {
        name: name,
        amount: amount,
        category: category
    };

    try {

        var response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(expense)
        });

        if (!response.ok) {
            throw new Error("Failed to add expense");
        }

        var newExpense = await response.json();

        expenses.push(newExpense);

        displayExpenses();

        form.reset();

    } catch (error) {

        console.log(error);
        alert("Cannot add expense");

    }

});

// DELETE: Remove Expense
async function deleteExpense(id) {

    try {

        var response = await fetch(API_URL + "/" + id, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete expense");
        }

        expenses = expenses.filter(function(expense) {
            return expense._id !== id;
        });

        displayExpenses();

    } catch (error) {

        console.log(error);
        alert("Cannot delete expense");

    }

}

// Date and Time
function updateTime() {

    var now = new Date();

    document.getElementById("date").textContent =
        now.toDateString();

    document.getElementById("time").textContent =
        now.toLocaleTimeString();

}

updateTime();

setInterval(updateTime, 1000);

// Start Application
loadExpenses();
