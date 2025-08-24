// const mainDiv = document.getElementById('main');
// function getData ()
// {
//     fetch(`https://dummyjson.com/quotes/random`)
//         .then( (res)=>res.json() )
//         .then((data)=>displayData(data))
//         .catch((err)=>console.log(err))
// }
// setInterval(()=>getData(),10000)
// function displayData (data)
// {
//     mainDiv.textContent = '';
//     const quotation = document.createElement('h2');
//     quotation.textContent = data.quote;
//     const author = document.createElement('p');
//     author.textContent = data.author;
//     mainDiv.append(quotation,author)
// }
// const mainDiv = document.getElementById('main');

// function getData() {
//     fetch(`https://official-joke-api.appspot.com/random_joke`)
//         .then((res) => res.json()) // <-- Fixed here
//         .then((data) => displayData(data))
//         .catch((err) => console.log("error", err)); 
// }

// setInterval(() => {
//      getData();
// }, 10000);

// function displayData(data) {
//     mainDiv.textContent = ''; // or mainDiv.innerHTML = '';
//     const quotation = document.createElement('h2');
//     quotation.textContent = data.setup;
//     const author = document.createElement('p');
//     setTimeout(()=>{
//  author.textContent = data.punchline;
//     },5000)
   
//     mainDiv.append(quotation, author);
// }

// // Call once to show a joke immediately (optional)
// getData();
function fetchData ()
{
    const inp = document.getElementById('inp')
    fetch(
        `https://www.omdbapi.com/?i=tt3896198&apikey=fa24b9e0=${inp.value}`
    )
        .then((res) => res.json())
        .then((data) => displayData(data))
        .catch((err) => console.log(err))
}
document.getElementById('btn').addEventListener('click', fetchData)
function displayData (data)
{
    const temp = document.createElement('h2');
    temp.innerHTML = data.Title
    const icon = document.createElement('img');
    icon.src = data.Title;
   
    const msg = document.createElement('p');
    msg.textContent = data.Ratings
    document.getElementById("main").append(icon,msg,temp)

}
