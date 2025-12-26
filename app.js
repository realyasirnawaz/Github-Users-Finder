 
 console.log("Hello, World!");

 let serchbar = document.querySelector("#searchinput")
  let searchbtn = document.querySelector("#serchbtn")

  // console.log(serchbar);
  // console.log(searchbtn);

searchbtn.addEventListener("click",function(){
    let username = serchbar.value;
    console.log(username);
   
    

async function fetchGitHubUser() {
 let api = await fetch(`https://api.github.com/users/${username}`);
 let result = await api.json();
 console.log(result);
  if (!result.name){
        return alert("User Not Found");
          
      }
  console.log(result.repos_url[{}]);
//  Object.keys(result).forEach(key => {
//      console.log(`${key}: ${result[key]}`);
//  }  );
   
let reposSection = '';
// profile details
const profilesection = `<div class="details">
        <img class="user-img" src="${result.avatar_url}" alt="" srcset="">
        <h2 class="name">${result.name}</h2>
        <div class="followdetails">
          <div class="followersSection">
            <p class="Followers">Followers</p>
            <p class="Followers-number">${result.followers}</p>
          </div>
          <div class="followSection">
            <p class="Follow">Follow</p>
            <p class="Follow-number">${result.following}</p>
          </div>
        </div>`
    

     
      

 
  document.querySelector(".first-contanier").innerHTML = profilesection;






fetch(`https://api.github.com/users/${username}/repos`)
  .then(res => res.json())
  .then(repos => {
    const repoNames = repos.map(repo => repo.name);
    console.log(repoNames)
    console.log("login id " , result.login);
    console.log("repo name" , repoNames[0]);

    console.log(repoNames[0]);
     reposSection = ` <h2 class="repostxt">Repos..</h2>
      <div class="containers">

        <div class="repos-div">
          <h2 class="repostmainTXT">${repoNames[0]}</h2>
            <a href="https://github.com/${result.login}/${repoNames[0]}" target="_blank">
               <div class="opentepobtn">
                <button class="openbtn">Open</button>
              </div>
            </a>
        </div>
        <div class="repos-div">
          <h2 class="repostmainTXT">${repoNames[1]}</h2>
            <a href="https://github.com/${result.login}/${repoNames[1]}" target="_blank">
             <div class="opentepobtn">
                <button class="openbtn">Open</button>
              </div>
            </a>
        </div>

        <div class="repos-div">
          <h2 class="repostmainTXT">${repoNames[2]}</h2>
            <a href=" https://github.com/${result.login}/${repoNames[2]}" target="_blank">
             <div class="opentepobtn">
                <button class="openbtn">Open</button>
              </div>
            </a>
        </div>
        <div class="repos-div">
          <h2 class="repostmainTXT">${repoNames[3]}</h2>
            <a href=" https://github.com/${result.login}/${repoNames[3]}" target="_blank">
              <div class="opentepobtn">
                <button class="openbtn">Open</button>
              </div>
            </a>
        </div>
        <div class="repos-div">
          <h2 class="repostmainTXT">${repoNames[4]}</h2>
            <a href=" https://github.com/${result.login}/${repoNames[4]}" target="_blank">
             <div class="opentepobtn">
                <button class="openbtn">Open</button>
              </div>
            </a>
        </div>
        <!-- <div class="repos-div">
        <h1>gello</h1>
      </div> -->
        <div class="repos-div">
          <h2 class="repostmainTXT">${repoNames[5]}</h2>
            <a href=" https://github.com/${result.login}/${repoNames[5]}" target="_blank">
            <div class="opentepobtn">
                <button class="openbtn">Open</button>
              </div>
            </a>
        </div>
      </div>`
      console.log(repoNames[4]);
      console.log(document.querySelector(".second-contanier"));

     document.querySelector(".second-conteiner").innerHTML = reposSection;
     console.log(reposSection);
  });
// document.querySelector(".second-contanier").innerHTML = reposSection;
//   console.log(reposSection);
}

fetchGitHubUser();







})














// async function fetchGitHubUser() {
//  let api = await fetch('https://api.github.com/users/realyasirnawaz');
//  let result = await api.json();
//  console.log(result.name);
//   console.log(result.repos_url[{}]);
//  Object.keys(result).forEach(key => {
//      console.log(`${key}: ${result[key]}`);
//  }  );

// fetch("https://api.github.com/users/realyasirnawaz/repos")
//   .then(res => res.json())
//   .then(repos => {
//     const repoNames = repos.map(repo => repo.name);
//     console.log(repoNames);
//   });
// }

// fetchGitHubUser();

