function singapore(option)
{
    console.log(option);
    
    return option.fname + " ur tour confirm in singapore with budget " + option.amount;
}
function dubai(option)
{
    return option.fname + " ur tour confirm in singapore with budget " + option.amount;
}
function goa(option)
{
    return option.fname + " ur tour confirm in singapore with budget " + option.amount;
}


let budget = parseInt(prompt("Enter amount :"));
let ans;

if(budget > 4000)
{
    ans = singapore(
        {
            fname:"shreya",
            amount:budget,
            size:"1000kb"
        }
        );
}
else if(budget > 3000)
{
    ans = dubai({fname:"shreya",amount:budget,size:"2000kb"});
}
else if(budget > 2000)
{
    ans = goa({fname:"shreya",amount:budget,size:"3000kb"});
}
else{
    console.log("No..");
}

console.log(ans);



