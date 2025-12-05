const url = "https://api.github.com/users";

const searchButton = document.querySelector(".first_button");
const searchinput = document.querySelector(".search_input");
const followersPara = document.querySelector(".followers_para")
const followingPara = document.querySelector(".following_para")
const reposePara = document.querySelector(".repos_para");
const checkButton = document.querySelector(".second_button");
const profilecontainer = document.querySelector(".card");
const loadingelement = document.querySelector(".loading");

const profileGenerator = (profile) =>{
    return `
     <div class="card">
             <div class="profile">
                <div class="image_div">
                        <img src="pngtree-smiling-emoji-png-image_2762424.jpg" alt="" style="height: 70px; border-radius: 50%; display: inline-block; background: transparent;">
                        <ul style="align-self: center;">
                            <h3>${profile.name}</h2>
                            <h4>@${profile.login}</h3>
                        </ul>
                </div>
                <a href="${profile.url}" target="_blank">
                     <button class="second_button" style="width: 100px; background-color: grey; color: white; height: fit-content; padding: 10px; cursor: pointer;">
                    check profile
                </button>
                </a>
             </div>
             <div class="about">
                <h2 style="font-weight: 600;">About</h2>
                <p class="second_para">${profile.bio}</p>
             </div>
             <div class="follower">
                <ul>
                    <h3>followers</h3>
                    <p class="followers_para">${profile.followers}</p>
                </ul>
                <ul>
                    <h3>Followings</h3>
                    <p class="following_para">${profile.following}</p>
                </ul>
                <ul>
                    <h3>Repos</h3>
                    <p class="repos_para">${profile.public_repos}</p>
                </ul>
             </div>
            </div>
    `
}
const fetchapi = async () =>{

    const userName = searchinput.value;

     await fetch(`${url}/${userName}`)
    .then((response)=>{
        return response.json();
    })
    .then((data)=>{
        loadingelement.innerText = "";
        profilecontainer.innerHTML = profileGenerator(data);
    })
}

searchButton.addEventListener("click",fetchapi);
