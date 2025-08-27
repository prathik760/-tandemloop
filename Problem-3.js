// Problem-3: Custom Pattern

function customOddNumbers(x) {
    let count = (x % 2 === 0) ? x - 1 : x;
    let result = [];
    for (let i = 0; i < count; i++) {
        result.push(2 * i + 1);
    }
    console.log(result.join(", "));
}

customOddNumbers(4);  // Output: 1, 3, 5
customOddNumbers(5);  // Output: 1, 3, 5, 7, 9
