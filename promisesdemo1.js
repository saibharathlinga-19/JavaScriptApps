const bubbleGame = new Promise((resolve,reject) => {
    const number = Math.floor(Math.random() * 10) + 1;
    if(number >= 5) {
        resolve("high score");
    }
}) 