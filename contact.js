var form=document.getElementById("form")
form.addEventListener('submit',function(e)
{
    var error=[]
    var success=""
    e.preventDefault()
    // alert("form is submitted")
    var name=document.getElementById("name")
    var name=document.getElementById("email")
    var name=document.getElementById("number")
    var name=document.getElementById("message")
    // if(username.value==""||password.value=="")
    if(name.value=="")
    {
        error.push("please enter user name")
    }
    if(email.value=="")
    {
        error.push("please enter email")
    }
    if(number.value=="")
    {
        error.push("please enter number")
    }
     if(message.value=="")
    {
        error.push("please enter message")
    }
    var msg=document.getElementById("msg")
    msg.innerText=error
    alert("form is successful")


})
