const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");
const copyBtn = document.getElementById("copyBtn");

translateBtn.addEventListener("click", async () => {
    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    const status = document.getElementById("status");
    status.innerText = "Translating...";

    try {
        const response = await fetch("/translate", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ text, source, target })
        });

        const data = await response.json();

        if (data.error) {
            status.innerText = "Error: " + data.error;
        } else {
            document.getElementById("outputText").value = data.translated_text;
            status.innerText = "Done ✅";
        }

    } catch (error) {
        status.innerText = "Server Error";
    }
});

// Swap languages
swapBtn.addEventListener("click", () => {
    const source = document.getElementById("sourceLang");
    const target = document.getElementById("targetLang");

    [source.value, target.value] = [target.value, source.value];
});

// Copy to clipboard
copyBtn.addEventListener("click", () => {
    const output = document.getElementById("outputText");
    output.select();
    document.execCommand("copy");
}); 