const science =(fname,per)=>{
    return `${fname} your admision confirm in science with per ${per}`
    
}

const commerce =(fname,per)=>{
    return `${fname} your admision confirm in commerce with per ${per}`
}

const arts =(fname,per)=>{
    return `${fname} your admision confirm in arts with per ${per}`
}


// const admission = (option)=>{
//     // {name,per,cb}
//     // {
//     //     name:fullname,
//     //     per:percentage,
//     //     cb:science
//     // }
//     let ans = option.cb(option.name,option.per);
    
//     return ans;
    
    
// }

const admission = (option)=>{
    // {name,per,cb}
    // {
    //     name:fullname,
    //     per:percentage,
    //     cb:science
    // }
    return option.cb(option.name,option.per);
    
   
    
    
}

let fullName = "tejas";
let percentage = 92;

let ans;
if(percentage > 90)
{
    ans = admission({
        name:fullName,
        per:percentage,
        cb:science}
    );
}
else if(percentage > 70)
{
    ans = admission({name:fullName,per:percentage,cb:commerce})
}
else if(percentage > 50)
{
    ans = admission({name:"kavyaa",per:percentage,cb:arts,file:"2000kb"})
}
else{
    console.log("you are not eligible for admission");
}


console.log(ans);
