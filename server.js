const express = require("express");
const app = express();
app.get("/", (_req, res) => res.send("meta-port-compose up on " + port));
const port = process.env.PORT || 5001;
app.listen(port, () => console.log("meta-port-compose listening on " + port));
