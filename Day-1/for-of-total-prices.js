/*3. Write this one yourself. Use for...of to add up these prices and print Total: 60:

const prices = [10, 20, 30];
 */

let total = 0;
const prices = [10, 20, 30];

for (const price of prices) {
    total += price;
}
console.log(`Total: ${total}`);   // Total: 60