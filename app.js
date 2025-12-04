async function apicall(){
    //logic which fetch the data
 let result=await fetch("https://meowfacts.herokuapp.com/")
 let finalresult=await result.json();
 document.getElementById("result").innerHTML=finalresult.data[0]
}