let nuu_box = document.querySelector(".nnu-box");
let top_box = document.querySelector(".top-box");

function setSize_all() {
    let top_box_height = top_box.offsetHeight;

    nuu_box.style.height = (top_box_height + 10) + "px";
}

setSize_all();