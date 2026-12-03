

function science(name,per)
{
    console.log(name + " ur admision confirm in science stream with per " +per);
    
}

function commerce(name,per)
{
    console.log(name + " ur admision confirm in commerce stream with per " +per);
    
}
function arts(name,per)
{
    console.log(name + " ur admision confirm in arts stream with per " +per);
    
}


let per = parseInt(prompt("Enter percentage :"));

let firstName = "shreya";
if(per > 90)
{
    science("kavya",per);
}
else if(per > 70)
{
    commerce(firstName,per);
}
else if(per > 50)
{
    arts(firstName,per);
}
else{
    console.log("try next year...");
    
}