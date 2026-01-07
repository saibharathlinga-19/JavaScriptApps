// validation logic
function validate(){
    //request data gathering login
    let user_name = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    //validation logic
    if (user_name == ""){
        alert("please enter username.");
        return false;
    }
    if(password == ""){
        alert("please enter password");
        return false;
    }
    if(password.length<8){
        alert("password should be minimum 8 characters");
    }
    if(!regex.test(password)){
        alert("password should be alphanum(small letters,capital letters)");
    };
    return true;
}
