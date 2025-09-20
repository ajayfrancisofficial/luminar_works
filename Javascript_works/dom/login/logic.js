function login(){
    // alert('login')
    uname=user.value
    //store in local storage
    localStorage.setItem("username",uname)
    //redirect to home
    window.location='home.html'
}
