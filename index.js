
// async function fetchData() {
//     try {
//         const response = await fetch("http://localhost:3000/users")
//         const datas = await response.json()
//         const list = document.querySelector("#list")
//         for (let data of datas) {
//             const items = document.createElement("div")
//             items.innerHTML = `<img src="${data.imageURL}" height="100px" alt="image">
//                                         <p>${data.id}</p>
//                                         <p>${data.name}</p>
//                                         <p>${data.email}</p>`
//             list.appendChild(items)
//         }

//     } catch (err) {
//         console.error("fetch error", err);
//     }
// }
// fetchData()

// //postform
// let postForm = document.querySelector("#postForm123")
// console.log(postForm);

// postForm.addEventListener("submit", (e) => {
//     e.preventDefault()
    
//     let id = document.querySelector("#userId").value.trim()
//     let name = document.querySelector("#userName").value.trim()
//     let email = document.querySelector("#userEmail").value.trim()
//     let imageURL = document.querySelector("#imageURL").value;
//     if (!id || !name || !email) return
    
//     const newData = { id, name, email, imageURL }
    
//     async function sendData() {
//         const response = await fetch("http://localhost:3000/users", {
//             method: "POST",
//             headers: { "content-type": "application/json" },
//             body: JSON.stringify(newData)
//         })
//         postForm.reset()
//         console.log(newData);
        
//     }

//     sendData()
// })