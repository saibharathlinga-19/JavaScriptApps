//array in java script
//ways to create array
let p_names=["realme","vivo","samsung","LG"];
let prices=new Array(73873,44224,44324,23434);
//to get array values
console.log(p-names[2]);
for(let names = p_names){
    console.log();
}
//using for each method
let names = p-names.foreach(
    (val) =>{
        console.log(val);
    }
) 
//to add elements
//push method,unshift method splice method
p_names.push("onepus")
{
    console.log(names);
}
p_names.splice(2,0,"oppo","moto");
for (let names of p_names){

    console.log(names);
}
// to remove elemnets
//pop method,shift,splice,can be used to delete delete e
p_names.pop();
for(let names of p_names){
    console.log(names);
}
//remove the last elements 
p_names.shift();