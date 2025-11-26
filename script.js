function reset ()
{
    location.reload();
}

const timerFlash = document.getElementById('timerFlash');
let timeFlash = 300;
let intervalIdFlash = null;

function clickFlash() {
    if (intervalIdFlash) {
        clearInterval(intervalIdFlash);
        intervalIdFlash = null;
    }
    timeFlash = 300;
    timerFlash.textContent = timeFlash + " s";

    intervalIdFlash = setInterval(function () {
        if (timeFlash > 0) {
            timeFlash--;
            timerFlash.textContent = timeFlash + " s";
        } else {
            clearInterval(intervalIdFlash);
            intervalIdFlash = null;
            timerFlash.textContent = "300 s";
        }
    }, 1000);
}

const timerTp = document.getElementById('timerTp');
let timeTp = 360;
let intervalIdTp = null;

function clickTp() {
    if (intervalIdTp) {
        clearInterval(intervalIdTp);
        intervalIdTp = null;
    }
    timeTp = 360;
    timerTp.textContent = timeTp + " s";

    intervalIdTp = setInterval(function () {
        if (timeTp > 0) {
            timeTp--;
            timerTp.textContent = timeTp + " s";
        } else {
            clearInterval(intervalIdTp);
            intervalIdTp = null;
            timerTp.textContent = "360 s";
        }
    }, 1000);
}

const timerHeal = document.getElementById('timerHeal');
let timeHeal = 240;
let intervalIdHeal = null;

function clickHeal() {
    if (intervalIdHeal) {
        clearInterval(intervalIdHeal);
        intervalIdHeal = null;
    }
    timeHeal = 240;
    timerHeal.textContent = timeHeal + " s";

    intervalIdHeal = setInterval(function () {
        if (timeHeal > 0) {
            timeHeal--;
            timerHeal.textContent = timeHeal + " s";
        } else {
            clearInterval(intervalIdHeal);
            intervalIdHeal = null;
            timerHeal.textContent = "240 s";
        }
    }, 1000);
}

const timerGhost = document.getElementById('timerGhost');
let timeGhost = 240;
let intervalIdGhost = null;

function clickGhost() {
    if (intervalIdGhost) {
        clearInterval(intervalIdGhost);
        intervalIdGhost = null;
    }
    timeGhost = 240;
    timerGhost.textContent = timeGhost + " s";

    intervalIdGhost = setInterval(function () {
        if (timeGhost > 0) {
            timeGhost--;
            timerGhost.textContent = timeGhost + " s";
        } else {
            clearInterval(intervalIdGhost);
            intervalIdGhost = null;
            timerGhost.textContent = "240 s";
        }
    }, 1000);
}

const timerExhaust = document.getElementById('timerExhaust');
let timeExhaust = 210;
let intervalIdExhaust = null;

function clickExhaust() {
    if (intervalIdExhaust) {
        clearInterval(intervalIdExhaust);
        intervalIdExhaust = null;
    }
    timeExhaust = 210;
    timerExhaust.textContent = timeExhaust + " s";

    intervalIdExhaust = setInterval(function () {
        if (timeExhaust > 0) {
            timeExhaust--;
            timerExhaust.textContent = timeExhaust + " s";
        } else {
            clearInterval(intervalIdExhaust);
            intervalIdExhaust = null;
            timerExhaust.textContent = "210 s";
        }
    }, 1000);
}

const timerCleanse = document.getElementById('timerCleanse');
let timeCleanse = 210;
let intervalIdCleanse = null;

function clickCleanse() {
    if (intervalIdCleanse) {
        clearInterval(intervalIdCleanse);
        intervalIdCleanse = null;
    }
    timeCleanse = 210;
    timerCleanse.textContent = timeCleanse + " s";

    intervalIdCleanse = setInterval(function () {
        if (timeCleanse > 0) {
            timeCleanse--;
            timerCleanse.textContent = timeCleanse + " s";
        } else {
            clearInterval(intervalIdCleanse);
            intervalIdCleanse = null;
            timerCleanse.textContent = "210 s";
        }
    }, 1000);
}

const timerBarrier = document.getElementById('timerBarrier');
let timeBarrier = 180;
let intervalIdBarrier = null;

function clickBarrier() {
    if (intervalIdBarrier) {
        clearInterval(intervalIdBarrier);
        intervalIdBarrier = null;
    }
    timeBarrier = 180;
    timerBarrier.textContent = timeBarrier + " s";

    intervalIdBarrier = setInterval(function () {
        if (timeBarrier > 0) {
            timeBarrier--;
            timerBarrier.textContent = timeBarrier + " s";
        } else {
            clearInterval(intervalIdBarrier);
            intervalIdBarrier = null;
            timerBarrier.textContent = "180 s";
        }
    }, 1000);
}

const timerIgnite = document.getElementById('timerIgnite');
let timeIgnite = 180;
let intervalIdIgnite = null;

function clickIgnite() {
    if (intervalIdIgnite) {
        clearInterval(intervalIdIgnite);
        intervalIdIgnite = null;
    }
    timeIgnite = 180;
    timerIgnite.textContent = timeIgnite + " s";

    intervalIdIgnite = setInterval(function () {
        if (timeIgnite > 0) {
            timeIgnite--;
            timerIgnite.textContent = timeIgnite + " s";
        } else {
            clearInterval(intervalIdIgnite);
            intervalIdIgnite = null;
            timerIgnite.textContent = "180 s";
        }
    }, 1000);
}

const timerSmite = document.getElementById('timerSmite');
let timeSmite = 90;
let intervalIdSmite = null;

function clickSmite() {
    if (intervalIdSmite) {
        clearInterval(intervalIdSmite);
        intervalIdSmite = null;
    }
    timeSmite = 90;
    timerSmite.textContent = timeSmite + " s";

    intervalIdSmite = setInterval(function () {
        if (timeSmite > 0) {
            timeSmite--;
            timerSmite.textContent = timeSmite + " s";
        } else {
            clearInterval(intervalIdSmite);
            intervalIdSmite = null;
            timerSmite.textContent = "90 s";
        }
    }, 1000);
}






