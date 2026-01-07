// promises chaining
const ticketBooking = () => {
    return new Promise((resolve,reject) => {
        console.log(msg+"Ticket booked.");
    });
};
const popcorn =() => {
    return new Promise((relove,reject) => {
        console.log(msg+"Buy popcorn");
    });
};
const coke = () => {
    return new promise((resolve,reject) => {
        console.log(msg+"Get coke.");
    });
};
ticketBooking().then(() => {
    return popcorn(result);
}).then((result) => {
    return coke(result);
}).then((result) => {
    return "movie";
})
.catch((error) => {
    console.log(error);
});

