function dubai(fname,budget)
{
    return `${fname} your tour confirm in dubai with budget ${budget}`;
}

function london(fname,budget)
{
    return `${fname} your tour confirm in london with budget ${budget}`;
}

function usa(fname,budget)
{
    return `${fname} your tour confirm in usa with budget ${budget}`;
}

function goa(fname,budget)
{
    return `${fname} your tour confirm in goa with budget ${budget}`;
}

function travel(file,cb)
{
    let ans = cb(file.name,file.amount);
    console.log(ans);
    
}

let fname = "tejas";
let budget = 5001;

if(budget > 5000)
{
    travel({name:fname,amount:budget},london);

}
else if(budget > 4000)
{
    travel({name:fname,amount:budget},usa);
}
else if(budget > 3000)
{
    travel({name:fname,amount:budget},dubai)
}
else if(budget > 2000)
{
    travel({name:fname,amount:budget},goa);
}

else{
    console.log("budget is low");
}