function CopyDivsToTextArea()
{
    let divs = document.getElementsByTagName("div");
    let textToTransfer = "";
    let pattern = new RegExp("myInvisibleDiv");
    for(let i=0;i<divs.length;i++)
    {
        if(pattern.test(divs[i].className))
        {
            textToTransfer += (divs[i].innerText || divs[i].textContent);
        }
    }
    document.getElementById("input").value = textToTransfer;
}

