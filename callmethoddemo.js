// call method
const movieinfo = {
    moviedetails : function(rating,review){
        return this.heroname+" "+ this.villanname+" "+rating+" "+review;
    }
}
const bhaubhali = {
    heroname : "prabhas",
    villanname :" rana"
}
//console.log(movieinfo.moviedetails.call(bhaubhali,4,"good movie"));
//by using apply method
console.log(movieinfo.moviedetails.apply(bhaubhali,[[4,"Good movie"]]));