document
    .getElementById("insertion")
    .addEventListener(
        "click",
        async () => {

            try{

                isTerminated = false;

                await insertionSort();
            }
            catch(error){

                console.log(error.message);
            }
        }
    );

async function insertionSort(){

    disableControls();

    resetStats();

    setStatus("Sorting Running...");

    updateInfo(
        "Insertion Sort",
        "O(n²)",
        "O(1)",
        "Yes"
    );

    const bars =
        document.getElementsByClassName("bar");

    let speed =
        201 -
        document.getElementById("speed").value;

    for(let i = 1; i < array.length; i++){

        let key = array[i];

        let j = i - 1;

        while(j >= 0 && array[j] > key){

            await checkPaused();

            checkTerminated();

            comparisons++;

            swaps++;

            updateStats();

            array[j + 1] = array[j];

            updateBars(array);

            bars[j].style.background =
                "red";

            await sleep(speed);

            bars[j].style.background =
                "#38bdf8";

            j--;
        }

        array[j + 1] = key;

        updateBars(array);
    }

    for(let i = 0; i < bars.length; i++){

        bars[i].style.background =
            "lime";
    }

    setStatus("Sorting Completed ✅");

    enableControls();
}