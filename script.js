const n8nForm = document.getElementById('n8nForm');
const statusDiv = document.getElementById('status');
const submitBtn = document.getElementById('submitBtn');

n8nForm.addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevents the page from reloading

    // 1. Gather the data
    const payload = {
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };

    // 2. Visual feedback for the user
    submitBtn.disabled = true;
    statusDiv.textContent = "Sending...";
    statusDiv.style.color = "black";

    try {
        // 3. Send to n8n (Replace the URL below with your actual n8n Webhook URL)
        const response = await fetch('https://benl4den.app.n8n.cloud/webhook/send-form-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            statusDiv.textContent = "Success! Message sent. ✅";
            statusDiv.style.color = "green";
            n8nForm.reset(); // Clears the form fields
        } else {
            throw new Error('Server responded with an error');
        }
    } catch (error) {
        statusDiv.textContent = "Error sending message. ❌";
        statusDiv.style.color = "red";
        console.error('Submission Error:', error);
    } finally {
        submitBtn.disabled = false;
    }
});