document
    .getElementById("merge")
    .addEventListener(
        "click",
        async () => {

            try{

                isTerminated = false;

                disableControls();

                resetStats();

                setStatus("Sorting Running...");

                updateInfo(
                    "Merge Sort",
                    "O(n log n)",
                    "O(n)",
                    "Yes"
                );

                await mergeSort(0, array.length - 1);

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

async function mergeSort(left, right){

    if(left >= right){

        return;
    }

    const mid =
        Math.floor((left + right) / 2);

    await mergeSort(left, mid);

    await mergeSort(mid + 1, right);

    await merge(left, mid, right);
}

async function merge(left, mid, right){

    let speed =
        201 -
        document.getElementById("speed").value;

    let leftArr =
        array.slice(left, mid + 1);

    let rightArr =
        array.slice(mid + 1, right + 1);

    let i = 0;
    let j = 0;
    let k = left;

    while(
        i < leftArr.length &&
        j < rightArr.length
    ){

        await checkPaused();

        checkTerminated();

        comparisons++;

        updateStats();

        await sleep(speed);

        if(leftArr[i] <= rightArr[j]){

            array[k] = leftArr[i];

            i++;
        }
        else{

            array[k] = rightArr[j];

            j++;
        }

        swaps++;

        updateStats();

        updateBars(array);

        k++;
    }

    while(i < leftArr.length){

        array[k] = leftArr[i];

        i++;
        k++;

        updateBars(array);

        await sleep(speed);
    }

    while(j < rightArr.length){

        array[k] = rightArr[j];

        j++;
        k++;

        updateBars(array);

        await sleep(speed);
    }
}