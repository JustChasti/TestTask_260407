function getCredentials() {
    return {
        id: document.getElementById('idInstance').value,
        token: document.getElementById('apiTokenInstance').value
    };
}

function showResponse(data) {
    document.getElementById('response').value = JSON.stringify(data, null, 2);
}

async function getSettings() {
    const { id, token } = getCredentials();
    const url = `https://api.green-api.com/waInstance${id}/getSettings/${token}`;
    try {
        const res = await fetch(url);
        const data = await res.json();
        showResponse(data);
    } catch (err) {
        showResponse({ error: err.message });
    }
}

async function getStateInstance() {
    const { id, token } = getCredentials();
    const url = `https://api.green-api.com/waInstance${id}/getStateInstance/${token}`;
    try {
        const res = await fetch(url);
        const data = await res.json();
        showResponse(data);
    } catch (err) {
        showResponse({ error: err.message });
    }
}

async function sendMessage() {
    const { id, token } = getCredentials();
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    const url = `https://api.green-api.com/waInstance${id}/sendMessage/${token}`;
    try {
        const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chatId: phone + '@c.us',
                message: message
            })
        });
        const data = await res.json();
        showResponse(data);
    } catch (err) {
        showResponse({ error: err.message });
    }
}

async function sendFileByUrl() {
    const { id, token } = getCredentials();
    const phone = document.getElementById('filePhone').value;
    const fileUrl = document.getElementById('fileUrl').value;
    const filename = fileUrl.split('/').pop();
    const url = `https://api.green-api.com/waInstance${id}/sendFileByUrl/${token}`;
    try {
        const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chatId: phone + '@c.us',
                urlFile: fileUrl,
                fileName: filename
            })
        });
        const data = await res.json();
        showResponse(data);
    } catch (err) {
        showResponse({ error: err.message });
    }
}