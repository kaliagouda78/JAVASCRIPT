async function fetchData (url)
{
    // fetch(url)
    //     .then((res) => res.json())
    //     .then((data)=>console.log(data))
    //     .catch((err) => console.log(err))
   
    try
    {
        const res = await fetch(url)
       const data = await res.json();
        console.log(data);
        displayData(data)
    }
    catch (err)
    {
        console.log(err);
    }

}
document.getElementById('btn').addEventListener('click', function ()
{
    const inp = document.getElementById('inp')
    fetchData(
            `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${inp.value}`,
        )
})
const mainDiv = document.getElementById('main')
function displayData (data)
{
    mainDiv.textContent = '';
    data.drinks.forEach((ele) =>
    {
        const div = document.createElement('div');
        div.classList.add('drink')
        const image = document.createElement('img');
        image.src = ele.strDrinkThumb
        image.alt = ele.strDrink
        const title = document.createElement('h2');
        title.textContent = ele.strDrink;
        const para = document.createElement('p');
        para.textContent = ele.strAlcoholic;
        const instr = document.createElement('p');
        instr.textContent = ele.strInstructions;
        div.append(image, title, para, instr);
        mainDiv.appendChild(div);
    })
}