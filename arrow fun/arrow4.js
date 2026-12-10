// const wordHandler = (file)=>{
//     return file + " handle with wordHandler"
    
// }

// const pngHandler = (file)=>{
//     return file + " handle with pngHandler"
// }

// const pdfHandler = (file)=>{
//     return file + " handle with pdfHandler"
// }


const wordHandler = (file)=> file + " handle with wordHandler"
    


const pngHandler = (file)=> file + " handle with pngHandler"


const pdfHandler = (file)=> file + " handle with pdfHandler"


let fileName = "abc.word";
let ans;

if(fileName.endsWith(".word"))
{
    ans = wordHandler(fileName);
}
else if(fileName.endsWith(".png"))
{
    ans = pngHandler(fileName);
}
else if(fileName.endsWith(".pdf"))
{
    ans = pdfHandler(fileName);
}
else{
    console.log("Invalid file name");
}
console.log(ans);


