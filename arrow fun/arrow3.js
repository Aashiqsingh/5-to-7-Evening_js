const wordHandler = (file)=>{
    console.log(file + " handle with wordHandler");
    
}

const pngHandler = (file)=>{
    console.log(file + " handle with pngHandler");
}

const pdfHandler = (file)=>{
    console.log(file + " handle with pdfHandler");
}


let fileName = "abc.word";

if(fileName.endsWith(".word"))
{
    wordHandler(fileName);
}
else if(fileName.endsWith(".png"))
{
    pngHandler(fileName);
}
else if(fileName.endsWith(".pdf"))
{
    pdfHandler(fileName);
}
else{
    console.log("Invalid file name");
}

