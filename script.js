let array = [];


/* =========================
   PAUSE / TERMINATE
========================= */

let isPaused = false;

let isTerminated = false;


/* =========================
   CHECK PAUSED
========================= */

async function checkPaused(){

    while(isPaused){

        await sleep(100);
    }
}


/* =========================
   CHECK TERMINATED
========================= */

function checkTerminated(){

    if(isTerminated){

        enableControls();

        setStatus("Sorting Stopped ❌");

        throw new Error(
            "Sorting Terminated"
        );
    }
}


/* =========================
   ELEMENTS
========================= */

const generateBtn =
    document.getElementById("generate");

const sizeSlider =
    document.getElementById("size");

const allButtons =
    document.querySelectorAll("button");

const allSliders =
    document.querySelectorAll("input");


/* =========================
   PAUSE BUTTON
========================= */

document
    .getElementById("pause")
    .addEventListener(
        "click",
        () => {

            isPaused = true;

            setStatus("Paused ⏸️");
        }
    );


/* =========================
   RESUME BUTTON
========================= */

document
    .getElementById("resume")
    .addEventListener(
        "click",
        () => {

            isPaused = false;

            setStatus(
                "Sorting Running..."
            );
        }
    );


/* =========================
   TERMINATE BUTTON
========================= */

document
    .getElementById("terminate")
    .addEventListener(
        "click",
        () => {

            isPaused = false;

            isTerminated = true;
        }
    );


/* =========================
   STATS
========================= */

let comparisons = 0;

let swaps = 0;


/* =========================
   RESET STATS
========================= */

function resetStats(){

    comparisons = 0;

    swaps = 0;

    updateStats();
}


/* =========================
   UPDATE STATS
========================= */

function updateStats(){

    document
        .getElementById("comparisons")
        .innerText =

        `Comparisons: ${comparisons}`;


    document
        .getElementById("swaps")
        .innerText =

        `Swaps: ${swaps}`;
}


/* =========================
   UPDATE INFO
========================= */

function updateInfo(
    name,
    time,
    space,
    stable
){

    document
        .getElementById("algo-name")
        .innerText =

        `Current Algorithm: ${name}`;


    document
        .getElementById("time-complexity")
        .innerText =

        `Time Complexity: ${time}`;


    document
        .getElementById("space-complexity")
        .innerText =

        `Space Complexity: ${space}`;


    document
        .getElementById("stability")
        .innerText =

        `Stable: ${stable}`;
}


/* =========================
   STATUS
========================= */

function setStatus(message){

    document
        .getElementById("status-message")
        .innerText = message;
}


/* =========================
   VICTORY EFFECT
========================= */

function showVictoryEffect(){

    const popup =
        document.getElementById(
            "victory-popup"
        );


    popup.style.display =
        "block";


    /* PLAY SOUND */

    document
        .getElementById(
            "success-sound"
        )
        .play();


    /* GLOW BARS */

    const bars =
        document.querySelectorAll(".bar");

    bars.forEach(bar => {

        bar.classList.add("sorted");
    });


    /* HIDE POPUP */

    setTimeout(() => {

        popup.style.display =
            "none";

    }, 2000);
}


/* =========================
   RANDOM ARRAY
========================= */

function generateArray(){

    isPaused = false;

    isTerminated = false;

    array = [];


    for(
        let i = 0;
        i < sizeSlider.value;
        i++
    ){

        array.push(

            Math.floor(
                Math.random() * 500
            ) + 10
        );
    }


    renderBars(array);

    resetStats();

    setStatus("Ready 🚀");
}


/* =========================
   CUSTOM ARRAY
========================= */

document
    .getElementById("use-custom")
    .addEventListener(
        "click",
        () => {

            isPaused = false;

            isTerminated = false;

            const input =

                document
                .getElementById(
                    "custom-array"
                )
                .value;


            if(input.trim() === ""){

                alert(
                    "Please enter array values"
                );

                return;
            }


            const values =

                input

                .split(",")

                .map(num =>

                    parseInt(
                        num.trim()
                    )
                );


            if(values.some(isNaN)){

                alert(

                    "Invalid input. Use comma separated integers."
                );

                return;
            }


            array = values;

            renderBars(array);

            resetStats();

            setStatus(
                "Custom Array Loaded ✅"
            );
        }
    );


/* =========================
   DISABLE CONTROLS
========================= */

function disableControls(){

    allButtons.forEach(button => {

        if(

            button.id !== "pause" &&

            button.id !== "resume" &&

            button.id !== "terminate"

        ){

            button.disabled = true;
        }
    });


    allSliders.forEach(slider => {

        slider.disabled = true;
    });
}


/* =========================
   ENABLE CONTROLS
========================= */

function enableControls(){

    allButtons.forEach(button => {

        button.disabled = false;
    });


    allSliders.forEach(slider => {

        slider.disabled = false;
    });
}


/* =========================
   EVENTS
========================= */

generateBtn.addEventListener(

    "click",

    generateArray
);


sizeSlider.addEventListener(

    "input",

    generateArray
);


/* =========================
   INITIAL ARRAY
========================= */

generateArray();