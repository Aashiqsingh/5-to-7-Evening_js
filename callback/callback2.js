function science(fname,per)
{
    // console.log(fname + " your admision confirm in science with per " + per);
    console.log(`${fname} your admision confirm in science with per ${per}`);
    
}

function commerce(fname,per)
{
    // console.log(fname + " your admision confirm in commerce with per " + per);
    console.log(`${fname} your admision confirm in commerce with per ${per}`);
}

function arts(fname,per)
{
    // console.log(fname + " your admision confirm in arts with per " + per);
    console.log(`${fname} your admision confirm in arts with per ${per}`);
}

// cb -- callback
function admission(name,per,cb)
{
    cb(name,per);
}

let fullName = "tejas";
let percentage = 62;

if(percentage > 90)
{
    admission(fullName,percentage,science);
}
else if(percentage > 70)
{
    admission(fullName,percentage,commerce);
}
else if(percentage > 50)
{
    admission(fullName,percentage,arts);
}
else{
    console.log("sorry you are not eligible for admission");
}