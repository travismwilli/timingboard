function togglePassword() {
    const password1 = document.getElementById("password1");
    const password2 = document.getElementById("password2");

    const type = password1.type === "password" ? "text" : "password";

    password1.type = type;
    if (password2) {
        password2.type = type;
    }
}


function switchLeaderboard() {
    const selection = document.getElementById("scoring-types").value;

    const allTime = document.getElementById("alltimeraw-board");
    const standard = document.getElementById("standard-board");
    const noleagueexclusives = document.getElementById("noleagueexclusives-board");
    const raceweekend = document.getElementById("raceweekend-board");

    if (selection === "alltimeraw") {
        allTime.style.display = "block";
        standard.style.display = "none";
        noleagueexclusives.style.display = "none";
        raceweekend.style.display = "none";
    } else if (selection ==="standard") {
        allTime.style.display = "none";
        standard.style.display = "block";
        noleagueexclusives.style.display = "none";
        raceweekend.style.display = "none";
    } else if (selection ==="noleagueexclusives") {
        allTime.style.display = "none";
        standard.style.display = "none";
        noleagueexclusives.style.display = "block";
        raceweekend.style.display = "none";
    }  else if (selection ==="raceweekend") {
        allTime.style.display = "none";
        standard.style.display = "none";
        noleagueexclusives.style.display = "none";
        raceweekend.style.display = "block";
    } 
    
}    