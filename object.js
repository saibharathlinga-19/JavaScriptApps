// objects in js
const movieinfo = {
    title:"akhanda2",
    hero:"Balayya",
    director:"Boyapati",
};
// how to get director name
console.log(movieinfo.director);
console.log(movieinfo["hero"]);
//for in 
for (let info in movieinfo){
    console.log(movieinfo[info]);
}
// advanced methods
// object.keys
Object.keys(movieinfo).forEach((key) => {
    console.log(key);
});
// object.values
Object.values(movieinfo).forEach((values) => {
    console.log(values);
});
//Object .entries
Object.entries(movieinfo).forEach((entry) => {
    console.log(entry[0] + " " + entry[1]);
});
for(let [info,infovalue] of Object.entries(movieinfo)){
    console.log(info +" " + infovalue);
}
//nested object
const myObj = {
    name: "John",
    age: 30,
    cars: [
      {name:"Ford", models:["Fiesta", "Focus", "Mustang"]},
      {name:"BMW", models:["320", "X3", "X5"]},
      {name:"Fiat", models:["500", "Panda"]},
    ],
  };
  console.log(myObj.cars[0].models);
  // cart object
  const cartitems={
    product:[
        {pid:1001,pname:"drone",price:1500},
        {pid:1002,pname:"Ac",price:30000},
    ],
    shippingAddress:
    {street:"venkateswara street",area:"madugula",pincode: 522415},
    userinfo: { name: "sai bharath" , id: 101},

  };
  console.log(cartitems.userinfo.name);
   