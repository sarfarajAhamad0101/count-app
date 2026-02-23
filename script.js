function evenIncrement() {
    let input = document.getElementById("numberInput");
    let num = parseInt(input.value) || 0;

    if (num % 2 === 0) {
        num += 2;
    } else {
        num += 1;
    }

    input.value = num;

    document.getElementById("result").innerText =
        "Even Number: " + num;
}

function oddDecrement() {
    let input = document.getElementById("numberInput");
    let num = parseInt(input.value) || 0;

    if (num % 2 !== 0) {
        num -= 2;
    } else {
        num -= 1;
    }

    input.value = num;

    document.getElementById("result").innerText =
        "Odd Number: " + num;
}