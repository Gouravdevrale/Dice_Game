let button = document.getElementById("roll-button");
// let button = document.querySelector("#roll-button");
let heading = document.querySelector(".head_3");
// let heading = document.getElementsByClassName("head_3")[0];
let dice1_icon = document.getElementById("icon_1");
let dice2_icon = document.getElementById("icon_2");
let card = document.querySelector(".card");
let ul = document.querySelector(".result_list");
const diceIcons = ["",
    "fa-solid fa-dice-one",
    "fa-solid fa-dice-two",
    "fa-solid fa-dice-three",
    "fa-solid fa-dice-four",
    "fa-solid fa-dice-five",
    "fa-solid fa-dice-six"
];

const randomNumber = () =>{
    return Math.floor(Math.random() * 6) + 1;
}
    
const displayDice = () => {
    dice1 = randomNumber();
    dice2 = randomNumber();
    result = dice1 + dice2;

  dice1_icon.style.transform = "rotate(360deg)";
  dice2_icon.style.transform = "rotate(-360deg)";

    dice1_icon.className = diceIcons[dice1];
    dice2_icon.className = diceIcons[dice2];

    setTimeout(() => {
        dice1_icon.style.transform = "rotate(0deg)";
        dice2_icon.style.transform = "rotate(0deg)";
    }, 500);

    if(result ==2 || result == 5 || result == 7){
        heading.innerHTML = "You Win! " + result;
        button.innerText = "Play Again";
        card.style.backgroundColor = "#638b74ff";
    }else if(result == 6 || result == 9 || result == 10 || result == 11){
        heading.innerHTML = "You Lose!  " + result;
        button.innerText = "Play Again";
        card.style.backgroundColor = "red";
    }else{
        heading.innerHTML = "Roll Dice Again " + result;
        button.innerText = "Roll Dice";
        card.style.backgroundColor = "#E5BEB5";
    }

    let li = document.createElement("li");
    const list_name =() =>{
        if(result ==2 || result == 5 || result == 7){
            return "You Win! " + result;
    }else if(result == 6 || result == 9 || result == 10 || result == 11){
            return "You Lose!  " + result;
        }else{
            return "Roll Dice Again " + result;
        }

}
 li.innerText = list_name();
    ul.appendChild(li);
}


button.addEventListener("click", displayDice);