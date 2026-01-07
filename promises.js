//promisesdemo
const movie_rating = new Promise ((resolve,reject)=> {
    let rating = 4.5;
    if (rating > 4) {
        resolve("Good movie");
    
    }
    else {
        reject("Waste of time");
    }
    
});
// to call promise
movie_rating
    .then((result) => {
    console.log(result);
})
.catch((result) => {
    console.log(result);
});