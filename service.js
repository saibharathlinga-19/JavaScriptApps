// api calling asyncwait
const GetDetails = async() =>{
    // request data gathering logic
    let userId = document.getElementById("userid").value;
    let para = document.getElementById("simple");
    let result = document.getElementById("sample");
    para.style.display = "block";
        //business logic
    try{
        await Promise.all([fetch("https://jsonplaceholder.typicode.com/users/")])
    }
    catch(error){
        result.innerHTML = <h3>something went wrong....</h3>

    }
} 