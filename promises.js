let h3 = document.querySelector("h3");
let url = "https://catfact.ninja/fact";
fetch(url).then((res) => {
    return res.json();
}).then((data) => {
    h3.innerText = data.fact;
})
    .catch((error) => {
        console.log(error);
    })





