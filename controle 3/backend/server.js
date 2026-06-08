const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const fichier = "reservations.json";


// GET
app.get("/reservations", (req, res) => {

    fs.readFile(fichier, "utf8", (err, data) => {

        if (err) {
            return res.json([]);
        }

        res.json(JSON.parse(data));
    });

});


// POST
app.post("/reservations", (req, res) => {

    const nouvelleReservation = req.body;

    fs.readFile(fichier, "utf8", (err, data) => {

        let reservations = [];

        if (!err && data) {
            reservations = JSON.parse(data);
        }

        reservations.push(nouvelleReservation);

        fs.writeFile(
            fichier,
            JSON.stringify(reservations, null, 2),
            () => {

                res.json({
                    message: "Réservation ajoutée"
                });

            }
        );

    });

});

app.listen(3000, () => {

    console.log("Serveur lancé sur port 3000");

});