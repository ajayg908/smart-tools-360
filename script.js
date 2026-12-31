const searchBox = document.querySelector(".hero input");
const toolCards = document.querySelectorAll(".tool-card");

searchBox.addEventListener("input", function () {
    const searchText = searchBox.value.toLowerCase().trim();

    toolCards.forEach(function (card) {
        const toolName = card.innerText.toLowerCase();

        if (toolName.includes(searchText)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
});
// AGE CALCULATOR
function calculateAge() {
    const dob = document.getElementById("dob").value;
    const result = document.getElementById("ageResult");

    if (!dob) {
        result.innerText = "Please select your date of birth.";
        return;
    }

    const birth = new Date(dob + "T00:00:00");
    const today = new Date();

    if (birth > today) {
        result.innerText = "Future date is not valid.";
        return;
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
        months--;
        days += new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerText =
        years + " Years, " + months + " Months, " + days + " Days";
}


// PERCENTAGE CALCULATOR
function calculatePercentage() {
    const obtained = Number(document.getElementById("obtained").value);
    const total = Number(document.getElementById("total").value);
    const result = document.getElementById("percentageResult");

    if (
        document.getElementById("obtained").value === "" ||
        document.getElementById("total").value === "" ||
        obtained < 0 || total <= 0 || obtained > total
    ) {
        result.innerText = "Please enter valid marks.";
        return;
    }

    const percentage = (obtained / total) * 100;
    result.innerText = "Percentage: " + percentage.toFixed(2) + "%";
}


// GST CALCULATOR
function calculateGST() {
    const amount = Number(document.getElementById("amount").value);
    const rate = Number(document.getElementById("gstRate").value);
    const result = document.getElementById("gstResult");

    if (
        document.getElementById("amount").value === "" ||
        document.getElementById("gstRate").value === "" ||
        amount < 0 || rate < 0
    ) {
        result.innerText = "Please enter valid amount and GST rate.";
        return;
    }

    const gst = amount * rate / 100;
    const total = amount + gst;

    result.innerText =
        "GST Amount: ₹" + gst.toFixed(2) +
        " | Total Amount: ₹" + total.toFixed(2);
}


// EMI CALCULATOR
function calculateEMI() {
    const loan = Number(document.getElementById("loan").value);
    const interest = Number(document.getElementById("interest").value);
    const years = Number(document.getElementById("years").value);
    const result = document.getElementById("emiResult");

    if (
        document.getElementById("loan").value === "" ||
        document.getElementById("interest").value === "" ||
        document.getElementById("years").value === "" ||
        loan <= 0 || interest < 0 || years <= 0
    ) {
        result.innerText = "Please enter valid loan details.";
        return;
    }

    const monthlyRate = interest / 12 / 100;
    const months = years * 12;

    let emi;

    if (monthlyRate === 0) {
        emi = loan / months;
    } else {
        emi = loan * monthlyRate *
            Math.pow(1 + monthlyRate, months) /
            (Math.pow(1 + monthlyRate, months) - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - loan;

    result.innerText =
        "Monthly EMI: ₹" + emi.toFixed(2) +
        " | Total Interest: ₹" + totalInterest.toFixed(2) +
        " | Total Payment: ₹" + totalPayment.toFixed(2);
}
