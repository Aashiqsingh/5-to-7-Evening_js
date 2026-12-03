function science(name,per)
{
    return name + " ur admision confirm in science stream with per " +per
    
}

function commerce(name,per)
{
    return name + " ur admision confirm in commerce stream with per " +per
    
}
function arts(name,per)
{
    return name + " ur admision confirm in arts stream with per " +per
    
}


let per = parseInt(prompt("Enter percentage :"));

let firstName = "shreya";
let ans;
if(per > 90)
{
    ans = science("kavya",per);
}
else if(per > 70)
{
    ans = commerce(firstName,per);
}
else if(per > 50)
{
    ans = arts(firstName,per);
}
else{
    console.log("try next year...");
    
}
console.log(ans);
