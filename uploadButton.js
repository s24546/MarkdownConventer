if (window.File && window.FileReader && window.FileList && window.Blob) {
    function showFile() {
        let preview = document.getElementById('show-text');
        let file = document.querySelector('input[type=file]').files[0];
        let reader = new FileReader()
        let textFile = /text.*/;
        if (file.type.match(textFile)) {
            reader.onload = function (event) {
                document.getElementById("show-text").innerHTML = "";
                document.getElementById("show-text").append(event.target.result);
            }
        } else {
            preview.innerHTML = "<span class='error'>It doesn't seem to be a text file!</span>";
        }
        reader.readAsText(file);
    }
} else {
    alert("Your browser is too old to support HTML5 File API");
}

