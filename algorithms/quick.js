document
    .getElementById("quick")
    .addEventListener(
        "click",
        async () => {

            try{

                isTerminated = false;

                disableControls();

                resetStats();

                setStatus("Sorting Running...");

                updateInfo(
                    "Quick Sort",
                    "O(n log n)",
                    "O(log n)",
                    "No"
                );

                await quickSort(
                    0,
                    array.length - 1
                );

                const bars =
                    document.getElementsByClassName("bar");

                for(let i = 0; i < bars.length; i++){

                    bars[i].style.background =
                        "lime";
                }

                setStatus("Sorting Completed ✅");

                enableControls();
            }
            catch(error){

                console.log(error.message);
            }
        }
    );

async function quickSort(low, high){

    if(low < high){

        const pivotIndex =
            await partition(low, high);

        await quickSort(low, pivotIndex - 1);

        await quickSort(pivotIndex + 1, high);
    }
}

async function partition(low, high){

    let speed =
        201 -
        document.getElementById("speed").value;

    const pivot =
        array[high];

    let i = low - 1;

    for(let j = low; j < high; j++){

        await checkPaused();

        checkTerminated();

        comparisons++;

        updateStats();

        await sleep(speed);

        if(array[j] < pivot){

            i++;

            swap(array, i, j);

            updateBars(array);

            swaps++;

            updateStats();
        }
    }

    swap(array, i + 1, high);

    updateBars(array);

    swaps++;

    updateStats();

    return i + 1;
}