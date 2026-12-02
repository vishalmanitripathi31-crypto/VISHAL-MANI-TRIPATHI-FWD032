
// SEARCH ACCOMMODATION

function searchAccommodation() {

    let search = document.getElementById("searchBox").value;

    search = search.toLowerCase().trim();

    if (search == "pg" || search == "pgs") {

        window.location.href = "pgs.html";

    }

    else if (search == "flat" || search == "flats") {

        window.location.href = "flats.html";

    }

    else {

        document.getElementById("result").innerHTML =
        "Please enter PG or Flat.";

    }

}


// PG ACCOMMODATION BUTTON

function showPG() {

    window.location.href = "pgs.html";

}


// FLATS BUTTON

function showFlats() {

    window.location.href = "flats.html";

}
