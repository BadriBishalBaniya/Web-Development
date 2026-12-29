/*3. Write this one yourself. Add up the even numbers from 1 to 10 and print Total: 30. Here's a plan to follow:

Create total with the value 0, before the loop.
Loop i from 1 to 10.
Inside the loop, if i is even, add it to total.
After the loop, print total. */

let total = 0 ;
for (let i =1 ; i<=10 ; i++){
    if(i%2===0){
        total=total+i;
    }
}
console.log(`Total: ${total}`);