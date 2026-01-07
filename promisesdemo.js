const MovieRating = new Promise((reslove,reject) =>{
    let rating = 4.5;
    if (rating > 4) {
        reslove("good movie");
    }
    else {
        reject("waste of our time");
    }
});    
// call promises
MovieRating().then((resullt) => {
    console.log(result);
}).catch((result) =>{
    console.log(result);
});