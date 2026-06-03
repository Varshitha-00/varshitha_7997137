function register()
{

setTimeout(()=>{

fetch(
"https://jsonplaceholder.typicode.com/posts",

{
method:"POST",

body:JSON.stringify({

name:"User"

}),

headers:{
"Content-Type":
"application/json"
}

}

)

.then(response=>response.json())

.then(data=>
alert("Success"))

.catch(error=>
alert("Failed"));

},2000);

}

register();