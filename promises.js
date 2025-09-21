let h3 = document.querySelector("h3");
let url = "https://catfact.ninja/fact";
// fetch(url).then((res) => {
//     return res.json();
// }).then((data) => {
//     h3.innerText = data.fact;
// })
//     .catch((error) => {
//         console.log(error);
//     })
async function getFact() {
    try {
        let res = await axios.get(url);
        h3.innerText = res.data.fact;
    } catch(error){
        console.log(error);
    }
    console.log("bye bye");
}
getFact();
// async function getFact() {
//     try {
//         let res = await fetch(url);
//         let data = await res.json();
//         h3.innerText = data.fact;
//     } catch (error) {
//         console.log(error);
//     }
//     console.log("bye bye");
// }







