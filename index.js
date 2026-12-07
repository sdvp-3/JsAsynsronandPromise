/* fetch("https://dog.ceo/api/breeds/image/random")
.then(response=>response.json())
.then(data=>document.body.innerHTML = `<img src="${data.message}"/>`) */



/* const activityEl = document.getElementById('activity')
fetch("https://apis.scrimba.com/bored/api/activity")
.then(response=>response.json())
.then(data=>activityEl.textContent = data.message)
 */

/* fetch("https://apis.scrimba.com/bored/api/activity")
.then(response=>response.json())
.then(data=>document.getElementById('activity-name').textContent = data.activity) */

document.getElementById('change-btn').addEventListener('click',function(){


  fetch("https://apis.scrimba.com/bored/api/activity")
.then(response=>response.json())
.then(data=>{
  document.getElementById('activity-name').textContent = data.activity
   document.getElementById('title').textContent = "Happy Robot"
  document.getElementById('fun').classList.toggle('fun')


})

})

// 1. Path (URL)
fetch("https://apis.scrimba.com/jsonplaceholder/posts", {
  
  // 2. Method
  method: "get",
  
  // 4. Headers
  headers: {
    "Content-Type": "application/json"
  },
  
  // 3. Body (JS obyektini JSON matniga o'girib yuboramiz)
  body: JSON.stringify({
    title: "Mening birinchi postim",
    body: "HTTP Requestni o'rganyapman!"
  })
})
  .then(res => res.json())
  .then(data => console.log(data)) 