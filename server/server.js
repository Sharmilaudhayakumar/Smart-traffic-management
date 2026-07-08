const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Smart Traffic Management Backend Running");
});

app.post("/report", (req, res) => {

    console.log("Traffic Report Received");

    console.log(req.body);

    res.json({
        message: "Traffic report received successfully!"
    });

});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});