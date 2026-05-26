function renderBars(arr){

    const container =
        document.getElementById("array-container");

    container.innerHTML = "";

    const maxValue =
        Math.max(...arr);

    const minValue =
        Math.min(...arr);

    const range =
        maxValue - minValue || 1;


    arr.forEach(value => {

        const wrapper =
            document.createElement("div");

        wrapper.classList.add("bar-wrapper");


        /* LABEL */

        const label =
            document.createElement("span");

        label.classList.add("bar-label");

        label.innerText = value;


        /* BAR */

        const bar =
            document.createElement("div");

        bar.classList.add("bar");


        /* NORMALIZED HEIGHT */

        let normalizedHeight =

            (
                (value - minValue)
                / range
            ) * 75 + 10;

        normalizedHeight =
            Math.max(normalizedHeight, 8);

        bar.style.height =
            `${normalizedHeight}%`;


        /* WIDTH */

        let width =
            Math.floor(900 / arr.length);

        width =
            Math.max(width, 8);

        bar.style.width =
            `${width}px`;


        wrapper.appendChild(label);

        wrapper.appendChild(bar);

        container.appendChild(wrapper);
    });
}


/* =========================
   UPDATE VISUALS
========================= */

function updateBars(arr){

    const wrappers =
        document.querySelectorAll(".bar-wrapper");

    const maxValue =
        Math.max(...arr);

    const minValue =
        Math.min(...arr);

    const range =
        maxValue - minValue || 1;

    wrappers.forEach((wrapper, index) => {

        const label =
            wrapper.querySelector(".bar-label");

        const bar =
            wrapper.querySelector(".bar");


        /* UPDATE LABEL */

        label.innerText =
            arr[index];


        /* UPDATE HEIGHT */

        let normalizedHeight =

            (
                (arr[index] - minValue)
                / range
            ) * 75 + 10;

        normalizedHeight =
            Math.max(normalizedHeight, 8);

        bar.style.height =
            `${normalizedHeight}%`;
    });
}