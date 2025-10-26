async function sendTextToServer() {
    const inputText = document.getElementById('input').value;
    const outputText = document.getElementById('output').value;
    try {
        const response = await fetch('http://localhost:3000/saveData', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ input: inputText, output: outputText }),
        });

        if (response.ok) {
            console.log('Data successfully sent to the server');
        } else {
            console.error('Failed to send data to the server');
        }
    } catch (error) {
        console.error('Error during data submission:', error);
    }
}