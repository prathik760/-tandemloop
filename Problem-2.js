// Problem-2: First x Odd Numbers

function oddNumbers(x) {
    let result = [];
    for (let i = 0; i < x; i++) {
        result.push(2 * i + 1);
    }
    console.log(result.join(", "));
}

oddNumbers(4);  // Output: 1, 3, 5, 7
