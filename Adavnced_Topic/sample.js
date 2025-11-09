// console.log("first")
// // console.log("middle")
// setTimeout(()=>console.log("middle"),2000)
// console.log("end")





// setInterval(() => {
//     console.log("This will display after 5 seconds")
// },5000);




// const Mypromise = new Promise((resolve,reject) => {
//     const success = false
//     if(success){
//         resolve("Task completed successfully");}
//     else{
//         reject("Task failed")
//     }
    
// });
// Mypromise.then(message=>console.log(message))
// Mypromise.catch(error=>console.log(error))




// fetching api:-
// fetch("https://jsonplaceholder.typicode.com/posts")
// .then(response=>response.json())
// .then(data=>console.log(data))
// .then(error=>console.error("error",error));




// try {
//     let result=10/a;
//     console.log("Result:",result);
// }
// catch(error) {
//     console.error("An error occured",error);
// }
// finally {
//     console.log("Execution finished")
// }



function divide(a,b){
    if (b===0){
        throw new Error("Can't divide by zero!");
    }
    return a/b;
}
try{
    console.log(divide(10,0));
}
catch(error){
    console.error(error)
}










