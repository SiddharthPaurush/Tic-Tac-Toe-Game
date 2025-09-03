const gameInfo = document.querySelector(".game-info")
const boxes = document.querySelectorAll(".box")
const newGameBtn = document.querySelector(".btn")

let currentPlayer;
let gameGrid;

let winningPositions =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]


//lets create a function to initialise the game

function initialise(){
    currentPlayer="X"
    gameGrid=["","","","","","","","",""]
    // UI par bhi empty karna hai
    boxes.forEach((box,index) => {
        box.innerText = ""
        boxes[index].style.pointerEvents = "all"
       //one more thing,intialise boxes with initial css properties
        box.classList = `box box${index +1}`
    })
    newGameBtn.classList.remove("active")
    gameInfo.innerText=`Current Player - ${currentPlayer}`
}

initialise()


boxes.forEach((box,index) => {
    box.addEventListener("click",() => {
        handleClick(index)
    })
})


function handleClick(index){
    if(gameGrid[index] === ""){
        boxes[index].innerText = currentPlayer
        gameGrid[index] = currentPlayer
        boxes[index].style.pointerEvents = "none"

        swapTurn()

        checkGameOver()
    }
}

function swapTurn(){
    if(currentPlayer === "X"){
        currentPlayer = "0"
    }
    else{
        currentPlayer = "X"
    }
    gameInfo.innerText =`Current Player - ${currentPlayer}`
}

function checkGameOver(){
    let answer = ""

    winningPositions.forEach( position => {

        if((gameGrid[position[0]] !== "" && gameGrid[position[1]] !== "" && gameGrid[position[2]] !== "")
        && (gameGrid[position[0]] === gameGrid[position[1]]) && (gameGrid[position[1]] === gameGrid[position[2]]))
    {
        //check if x win or 0
        if(gameGrid[position[0]] === "X"){
            answer = "X"
        }
        else{
            answer = "0"
        }

        boxes.forEach(box => {
            box.style.pointerEvents = "none"
        })


        //now we know who is winner
        boxes[position[0]].classList.add("win")
        boxes[position[1]].classList.add("win")
        boxes[position[2]].classList.add("win")
    }
      //ui pe display
      if(answer !== ""){
        gameInfo.innerText = `Winner Player - ${answer}`
        newGameBtn.classList.add("active")
      }

      //lets check whether there is tie
      let fillCount = 0

      gameGrid.forEach(box => {
        if(box !== ""){
            fillCount++
        }
      })
      if(fillCount === 9){
        gameInfo.innerText = "Game Tied !"
        newGameBtn.classList.add("active")
      }

  })
}

newGameBtn.addEventListener("click" , initialise)