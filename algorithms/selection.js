document
    .getElementById("selection")
    .addEventListener(
        "click",
        async () => {

            try{

                isTerminated = false;

                await selectionSort();
            }
            catch(error){

                console.log(error.message);
            }
        }
    );

async function selectionSort(){

    disableControls();

    resetStats();

    setStatus("Sorting Running...");

    updateInfo(
        "Selection Sort",
        "O(n²)",
        "O(1)",
        "No"
    );

    const bars =
        document.getElementsByClassName("bar");

    let speed =
        201 -
        document.getElementById("speed").value;

    for(let i = 0; i < array.length; i++){

        let minIndex = i;

        for(let j = i + 1; j < array.length; j++){

            await checkPaused();

            checkTerminated();

            comparisons++;

            updateStats();

            bars[j].style.background =
                "red";

            bars[minIndex].style.background =
                "yellow";

            await sleep(speed);

            if(array[j] < array[minIndex]){

                bars[minIndex].style.background =
                    "#38bdf8";

                minIndex = j;
            }

            bars[j].style.background =
                "#38bdf8";
        }

        swap(array, i, minIndex);

        updateBars(array);

        swaps++;

        updateStats();

        bars[i].style.background =
            "lime";
    }

    setStatus("Sorting Completed ✅");

    enableControls();
}