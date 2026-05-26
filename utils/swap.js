function swap(arr, i, j){

    swaps++;

    updateStats();

    let temp = arr[i];

    arr[i] = arr[j];

    arr[j] = temp;
}