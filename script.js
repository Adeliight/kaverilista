let kaverit = [];

var lista = document.getElementById("lista");
var nimiInput = document.getElementById("nimi");
var nimiForm = document.getElementById("nimiForm");
var poistaBtn = document.getElementById("poistaBtn");
var jarjestaBtn = document.getElementById("jarjesta");

function paivitaLista() {
    lista.innerHTML = "";

    for (var i = 0; i < kaverit.length; i++) {
        lista.innerHTML += "<li>" + kaverit[i] + "</li>";
    }
}

nimiForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var nimi = nimiInput.value.trim();

    if (nimi === "") {
        alert("Syötä nimi");
        return;
    }

    if (kaverit.indexOf(nimi) !== -1) {
        alert("Kaveri on jo listassa");
        return;
    }

    kaverit.push(nimi);
    paivitaLista();
    nimiInput.value = "";
});

poistaBtn.addEventListener("click", function () {
    var nimi = nimiInput.value.trim();

    if (nimi === "") {
        alert("Syötä nimi ensin");
        return;
    }

    var loytyi = false;

    for (var i = 0; i < kaverit.length; i++) {
        if (kaverit[i] === nimi) {
            kaverit.splice(i, 1);
            loytyi = true;
            break;
        }
    }

    if (loytyi) {
        paivitaLista();
        nimiInput.value = "";
        alert("Kaveri poistettu");
    } else {
        alert("Kaveria ei löytynyt");
    }
});

jarjestaBtn.addEventListener("click", function () {
    kaverit.sort();
    paivitaLista();
});