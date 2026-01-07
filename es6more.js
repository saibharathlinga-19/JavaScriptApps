// multi line strings 
//back tick
let desc = "Vignan's Lara Institute of Technology & Science, Guntur (VLITS), is a private, autonomous institute established in 2007.
 The institute is approved by the AICTE and is affiliated with JNTU Kakinada."
console.log(desc);
// stirng interpolation
let firstname = "bharath";
let lastname = "linga";
console,log(`${firstname} ${lastname}`);
// array destructing 
let pnames = ["realme","LG","vivo"];
let [brand1,brand2,brand3] = pnames;
// oblect destructing
const movieinfo = {
    moviename: "bhahubali",
    dierctor: "rajamouli",
    producer: "shobu",
};
let { moviename,director,producer } = movieinfo;
console.log(moviename);
console.log(director);
console.log(producer);
