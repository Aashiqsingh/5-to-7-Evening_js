const science =(fname,per)=>{
    return `${fname} your admision confirm in science with per ${per}`
    
}

const commerce =(fname,per)=>{
    return `${fname} your admision confirm in commerce with per ${per}`
}

const arts =(fname,per)=>{
    return `${fname} your admision confirm in arts with per ${per}`
}


const admission = (option)=>{
    // {name,per,cb}
    // {
    //     name:fullname,
    //     per:percentage,
    //     cb:science
    // }
    let ans = option.cb(option.name,option.per);
    console.log(ans);
    
    
}

let fullName = "tejas";
let percentage = 52;

if(percentage > 90)
{
    admission({
        name:fullName,
        per:percentage,
        cb:science}
    );
}
else if(percentage > 70)
{
    admission({name:fullName,per:percentage,cb:commerce})
}
else if(percentage > 50)
{
    admission({name:"kavyaa",per:percentage,cb:arts,file:"2000kb"})
}
else{
    console.log("you are not eligible for admission");
}


