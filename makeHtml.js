 converter = new showdown.Converter();

document.getElementById("btn4").addEventListener("click", function() {

    let input = document.getElementById("input").value;
        let textToTransfer = converter.makeHtml(input);
        let pattern = new RegExp("myInvisibleDiv");
        for (let i = 0; i < input.length; i++) {
            if (pattern.test(input[i].className)) {
                textToTransfer += (input[i].innerText || input[i].textContent);
            }
        }
        document.getElementById("output").value = textToTransfer;

});