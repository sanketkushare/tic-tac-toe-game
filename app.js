let btn = document.querySelectorAll(".btn");
// let restbtn = document.querySelector(".rest");

document.getElementById("rest").addEventListener("click", clear);

function clear() {
    let buttons = document.querySelectorAll(".btn");
    buttons.forEach((button) => {
        button.innerText = "";
    });
}


let turn0 = true;

const winnerpatt = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

btn.forEach((btn) => {
    btn.addEventListener("click", () => {
        console.log("btn click");
        if (turn0) {
            btn.innerText = "X";
            turn0 = false;
        }
        else {
            btn.innerText = "O"
            turn0 = true;
        }
        // btn.disabled = true;

        checkwinner();
    })
})

const checkwinner = () => {
    for (let patt of winnerpatt) {
        // console.log(btn[patt[0]].innerText, btn[patt[1]].innerText, btn[patt[2]].innerText);

        let pos1 = btn[patt[0]].innerText;
        let pos2 = btn[patt[1]].innerText;
        let pos3 = btn[patt[2]].innerText;

        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                setTimeout(() => {
                    alert(`🎉 Winner is ${pos1}`);
                    clear();
                }, 200);


            }

        }

    }
    let allFilled = [...btn].every((b) => b.innerText !== "");
    if (allFilled) {
        setTimeout(() => {
            alert("😅 No one Winner! Try again.");
            clear();
        }, 200);

    }
}
