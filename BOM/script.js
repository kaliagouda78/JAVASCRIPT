console.log(window)
//window -- website details
console.log(window.location)
// window -- geolocation
window.navigator.geolocation.getCurrentPosition((res) => console.log(res.coords.latitude, res.coords.longitude));
// video recording
document.getElementById('btn').addEventListener('click', () =>
{
    window.navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then((res) =>
            document.getElementById('vd').srcObject = res)
        .catch((err)=>console.log(err))
})

/// local storage and session storage

localStorage.setItem('name',"PRASAD")
console.log(localStorage.getItem("name"));
localStorage.removeItem('name');
localStorage.clear()

//sessionStorage




