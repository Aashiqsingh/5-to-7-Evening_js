   
const wordHandler = (file)=>  `${file.fname} handle with wordHandler.`



const pngHandler = (file)=> `${file.fname} handle with pngHandler.`


const pdfHandler = (file)=> `${file.fname} handle with pdfHandler.`


const jpgHandler = (file)=> `${file.fname} handle with jpgHandler.`


// const Handler = (option)=>{
//     // {name:fileName,cb:wordHandler,size:"1000kb"}
//     let ans = option.cb(
//         {
//             fname:option.name,
//             size:option.size
//         }
//     );

//     return ans;

//     // console.log(ans);
// }

const Handler = (option)=> option.cb({fname:option.name,size:option.size});

    

    // console.log(ans);



let fileName = "abc.jpg";
let ans;

if(fileName.endsWith(".word"))
{
    ans = Handler({name:fileName,cb:wordHandler,size:"1000kb"})
}
else if(fileName.endsWith(".png"))
{
    ans = Handler({name:fileName,cb:pngHandler,size:"1000kb"})
}
else if(fileName.endsWith(".pdf")){
    ans = Handler({name:fileName,cb:pdfHandler,size:"1000kb"})
}
else if(fileName.endsWith(".jpg"))
{
    ans = Handler({name:fileName,cb:jpgHandler,size:"1000kb"})
}
else{
    console.log("Invalid file type.")
}
console.log(ans);
