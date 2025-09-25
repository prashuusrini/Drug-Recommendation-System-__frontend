document.getElementById("recommendationForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const data = {
        name: formData.get("name"),
        age: formData.get("age"),
        gender: formData.get("gender"),
        symptoms: formData.get("symptoms"),
        history: formData.get("history"),
        allergies: formData.get("allergies")
    };

    fetch("http://localhost:5000/predict", { // Replace with your actual API endpoint
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(result => {
        const outputDiv = document.getElementById("output");
        outputDiv.style.display = "block";
        outputDiv.innerHTML = `
            <h3>Recommended Drugs:</h3>
            <ul>${result.recommendations.map(drug => `<li>${drug}</li>`).join("")}</ul>
        `;
    })
    .catch(err => {
        alert("Error fetching drug recommendations.");
        console.error(err);
    });
});
