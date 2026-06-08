const form = document.getElementById("reservationForm");
const liste = document.getElementById("listeReservations");

form.addEventListener("submit", async function(e) {

    e.preventDefault();

    const reservation = {
        nom: document.getElementById("nom").value,
        prenom: document.getElementById("prenom").value,
        date: document.getElementById("date").value,
        personnes: document.getElementById("personnes").value,
        chambre: document.getElementById("chambre").value
    };

    // Envoi vers serveur
    await fetch("http://localhost:3000/reservations", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(reservation)

    });

    form.reset();

    afficherReservations();

});

async function afficherReservations() {

    const response = await fetch("http://localhost:3000/reservations");

    const data = await response.json();

    liste.innerHTML = "";

    data.forEach(r => {

        liste.innerHTML += `
            <div class="card">
                <p><strong>Nom :</strong> ${r.nom}</p>
                <p><strong>Prénom :</strong> ${r.prenom}</p>
                <p><strong>Date :</strong> ${r.date}</p>
                <p><strong>Personnes :</strong> ${r.personnes}</p>
                <p><strong>Chambre :</strong> ${r.chambre}</p>
            </div>
        `;
    });
}

afficherReservations();