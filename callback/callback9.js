const wordHandler = (file)=>{
    // {
    //         fname:option.name,
    //         size:option.size
    //     }
    return `${file.fname} handle with wordHandler.`
}

const pngHandler = (file)=>{
    return `${file.fname} handle with pngHandler.`
}

const pdfHandler = (file)=>{
    return `${file.fname} handle with pdfHandler.`
}

const jpgHandler = (file)=>{
    return `${file.fname} handle with jpgHandler.`
}

const Handler = (option)=>{
    // {name:fileName,cb:wordHandler,size:"1000kb"}
    // let ans = option.cb(
    //     {
    //         fname:option.name,
    //         size:option.size
    //     }
    // );

    // console.log(ans);

    console.log (option.cb(
        {
            fname:option.name,
            size:option.size
        }
    )
)

    
    
}

let fileName = "abc.word";

if(fileName.endsWith(".word"))
{
    Handler({name:fileName,cb:wordHandler,size:"1000kb"})
}
else if(fileName.endsWith(".png"))
{
    Handler({name:fileName,cb:pngHandler,size:"1000kb"})
}
else if(fileName.endsWith(".pdf")){
    Handler({name:fileName,cb:pdfHandler,size:"1000kb"})
}
else if(fileName.endsWith(".jpg"))
{
    Handler({name:fileName,cb:jpgHandler,size:"1000kb"})
}
else{
    console.log("Invalid file type.")
}