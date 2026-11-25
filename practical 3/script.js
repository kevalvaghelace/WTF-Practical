// Variables and scope examples
var bankName = "Secure Bank";       // var has function scope
let accountType = "Savings";        // let has block scope
const minimumIncome = 15000;        // const cannot be reassigned

function checkEligibility() {
    let income = Number(document.getElementById("income").value);
    let age = Number(document.getElementById("age").value);
    let message = "";

    // Relational, logical and conditional operators
    if (income <= 0 || age <= 0) {
        message = "Please enter a valid income and age.";
    } else if (age >= 18) {
        // Nested if statement
        if (income >= minimumIncome) {
            message = "You meet the basic demo conditions. Final approval depends on the bank.";
        } else {
            message = "Income is below the demo minimum.";
        }
    } else {
        message = "Applicant must be at least 18 years old.";
    }

    document.getElementById("eligibilityResult").textContent = message;
}

function calculateEMI(principal, annualRate, months) {
    let monthlyRate = annualRate / 12 / 100;

    if (monthlyRate === 0) {
        return principal / months;
    }

    let factor = Math.pow(1 + monthlyRate, months);
    return principal * monthlyRate * factor / (factor - 1);
}

function showEMI() {
    const amount = Number(document.getElementById("amount").value);
    const rate = Number(document.getElementById("rate").value);
    const months = Number(document.getElementById("months").value);
    const output = document.getElementById("emiResult");

    if (amount <= 0 || rate < 0 || months <= 0) {
        output.textContent = "Enter a positive amount, valid rate and number of months.";
        return;
    }

    let emi = calculateEMI(amount, rate, months);
    output.textContent = "Estimated monthly EMI: ₹" + emi.toFixed(2);
}

function simpleInterest(principal, rate, time) {
    return (principal * rate * time) / 100;
}

function showInterest() {
    let principal = Number(document.getElementById("principal").value);
    let rate = Number(document.getElementById("simpleRate").value);
    let years = Number(document.getElementById("years").value);
    let output = document.getElementById("interestResult");

    if (principal <= 0 || rate < 0 || years <= 0) {
        output.textContent = "Please enter valid values in all fields.";
    } else {
        let interest = simpleInterest(principal, rate, years);
        output.textContent = "Simple interest: ₹" + interest.toFixed(2) +
            " | Total amount: ₹" + (principal + interest).toFixed(2);
    }
}

function showSummary() {
    let balance = 5000;
    let output = "<strong>For loop - monthly balance:</strong><br>";

    // for loop
    for (let month = 1; month <= 3; month++) {
        balance = balance + 500;
        output += "Month " + month + ": ₹" + balance + "<br>";
    }

    // while loop
    let count = 1;
    output += "<br><strong>While loop - deposits:</strong><br>";
    while (count <= 2) {
        output += "Deposit " + count + ": ₹500<br>";
        count++;
    }

    // do-while loop runs at least once
    let number = 1;
    output += "<br><strong>Do-while loop:</strong><br>";
    do {
        output += "Statement " + number + " generated<br>";
        number++;
    } while (number <= 1);

    // switch statement
    let account = "savings";
    let accountMessage = "";
    switch (account) {
        case "savings":
            accountMessage = "Savings account selected.";
            break;
        case "current":
            accountMessage = "Current account selected.";
            break;
        default:
            accountMessage = "Unknown account type.";
    }

    output += "<br>" + accountMessage + " (" + accountType + ")";
    document.getElementById("summaryResult").innerHTML = output;
}
