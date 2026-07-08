const form = document.getElementById("trafficForm");
const result = document.getElementById("result");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const road = document.getElementById("road").value;
    const vehicles = document.getElementById("vehicles").value;
    const level = document.getElementById("level").value;

    const data = {
        road,
        vehicles,
        level
    };

    result.innerHTML = `
        <h3>Traffic Report Submitted</h3>
        <p><b>Road:</b> ${road}</p>
        <p><b>Vehicle Count:</b> ${vehicles}</p>
        <p><b>Congestion Level:</b> ${level}</p>
    `;

    try {
        const response = await fetch("http://localhost:5000/report", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const message = await response.json();
        console.log(message);
    } catch (error) {
        console.log("Backend not running.");
    }

    form.reset();
});