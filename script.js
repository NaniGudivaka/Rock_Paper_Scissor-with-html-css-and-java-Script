let object = JSON.parse(localStorage.getItem("object")) || {
        wins: 0,
        losses: 0,
        Ties: 0,
      };

      // if(!object){
      //   object = {
      //         wins: 0,
      //         losses: 0,
      //         Ties:0
      //       };

      //}
      // if(object === null){

      //     object = {
      //       wins: 0,
      //       losses: 0,
      //       Ties:0
      //     };

      // }

      function resetFunction() {
        object = {
          wins: 0,
          losses: 0,
          Ties: 0,
        };

        localStorage.removeItem("object");
        document.querySelector(".js-final1-score").innerHTML =
          `wins: ${object.wins}, losses: ${object.losses}, Ties: ${object.Ties}`;
      }

      function playerPick(playerMove) {
        const computerMove = playerName();

        let result = "";

        if (playerMove === "Scissor") {
          if (computerMove === "Rock") {
            result = "You lose..";
          } else if (computerMove === "Paper") {
            result = "You win..";
          } else if (computerMove === "Scissor") {
            result = "Tie..!!";
          }
        } else if (playerMove === "Paper") {
          if (computerMove === "Rock") {
            result = "You win..";
          } else if (computerMove === "Paper") {
            result = "Tie..!!";
          } else if (computerMove === "Scissor") {
            result = "You lose..";
          }
        } else if (playerMove === "Rock") {
          if (computerMove === "Rock") {
            result = "Tie..!!";
          } else if (computerMove === "Paper") {
            result = "You lose..";
          } else if (computerMove === "Scissor") {
            result = "You win..";
          }
        }

        if (result === "You win..") {
          object.wins += 1;
        } else if (result === "You lose..") {
          object.losses += 1;
        } else if (result === "Tie..!!") {
          object.Ties += 1;
        } else {
        }

        localStorage.setItem("object", JSON.stringify(object));

        // console.log(result);
        document.querySelector(".js-final2-score").innerHTML = `${result}`;

        document.querySelector(".js-final-score").innerHTML = `
        You
        <img src="images/${playerMove}-emoji.png" class="images">
        <img src="images/${computerMove}-emoji.png" class="images">
        computer pick
        `;

        document.querySelector(".js-final1-score").innerHTML =
          `wins: ${object.wins}, losses: ${object.losses}, Ties: ${object.Ties}`;
      }

      function playerName() {
        const randomNumber = Math.random();

        let computerMove = "";

        if (randomNumber >= 0 && randomNumber < 1 / 3) {
          computerMove = "Rock";
        } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
          computerMove = "Paper";
        } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
          computerMove = "Scissor";
        }

        return computerMove;
      }