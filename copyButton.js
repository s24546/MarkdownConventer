function handleClick() {
    let input = document.getElementById("output").value;
    navigator.clipboard.writeText(input);
    alert("Copied Text: " + input);
}