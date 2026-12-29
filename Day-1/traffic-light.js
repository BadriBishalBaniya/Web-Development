/*3. Write this one yourself. Create a variable light and use switch to print Stop for "red", Wait for "yellow", Go for "green", and Invalid light for anything else.
 */

let light = "yellow";
switch(light){
    case "red":
        console.log("Stop");
        break;
    
    case "yellow":
        console.log("wait");
        break;

    case "green":
        console.log("go");
        break;

    default:
        console.log("Invalid Light");
}