document
    .getElementById("bubble")
    .addEventListener(
        "click",
        async () => {

            try{

                isTerminated = false;

                await bubbleSort();
            }
            catch(error){

                console.log(error.message);
            }
        }
    );

async function bubbleSort(){

    disableControls();

    resetStats();

    setStatus("Sorting Running...");

    updateInfo(
        "Bubble Sort",
        "O(n²)",
        "O(1)",
        "Yes"
    );

    const bars =
        document.getElementsByClassName("bar");

    let speed =
        201 -
        document.getElementById("speed").value;

    for(let i = 0; i < array.length; i++){

        for(
            let j = 0;
            j < array.length - i - 1;
            j++
        ){

            await checkPaused();

            checkTerminated();

            comparisons++;

            updateStats();

            bars[j].style.background =
                "red";

            bars[j + 1].style.background =
                "red";

            await sleep(speed);

            if(array[j] > array[j + 1]){

                swap(array, j, j + 1);

                updateBars(array);

                swaps++;

                updateStats();
            }

            bars[j].style.background =
                "#38bdf8";

            bars[j + 1].style.background =
                "#38bdf8";
        }

        bars[array.length - i - 1]
            .style.background = "lime";
    }

    bars[0].style.background =
        "lime";

    setStatus("Sorting Completed ✅");

    enableControls();
}