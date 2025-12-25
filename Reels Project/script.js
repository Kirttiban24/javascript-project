const reels = [
    {
        isMuted:true,
        username: "rahul_codes",
        likeCount: 1240,
        isLiked: false,
        commentCount: 120,
        caption: "Modeling is fun 🚀",
        video: "./reels/js-learn.mp4",
        userProfile: "https://images.unsplash.com/photo-1678286742832-26543bb49959?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        shareCount: 45,
        isFollowed: true
    },
    {
        isMuted:true,
        username: "tech_girl",
        likeCount: 9800,
        isLiked: true,
        commentCount: 430,
        caption: "Frontend development is fun 💻✨",
        video: "./reels/frontend.mp4",
        userProfile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        shareCount: 210,
        isFollowed: false
    },
    {
        isMuted:true,
        username: "dev_amit",
        likeCount: 560,
        isLiked: false,
        commentCount: 78,
        caption: "Debugging code late night 😴",
        video: "./reels/debug.mp4",
        userProfile: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        shareCount: 19,
        isFollowed: false
    },
    {
        isMuted:true,
        username: "creative_ui",
        likeCount: 15400,
        isLiked: true,
        commentCount: 980,
        caption: "Minimal UI designs ❤️",
        video: "./reels/design.mp4",
        userProfile: "https://images.unsplash.com/photo-1463453091185-61582044d556?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        shareCount: 560,
        isFollowed: true
    },
    {
        isMuted:true,
        username: "js_master",
        likeCount: 3200,
        isLiked: false,
        commentCount: 250,
        caption: "Understanding closures in JS 🔥",
        video: "./reels/clousers.mp4",
        userProfile: "https://images.unsplash.com/photo-1530268729831-4b0b9e170218?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        shareCount: 89,
        isFollowed: false
    },
    {
        isMuted:true,
        username: "daily_vlogs",
        likeCount: 22100,
        isLiked: true,
        commentCount: 1340,
        caption: "Morning routine 🌅",
        video: "./reels/vlog.mp4",
        userProfile: "https://images.unsplash.com/photo-1610899632935-dbf6bb9654c8?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        shareCount: 870,
        isFollowed: true
    },
    {
        isMuted:true,
        username: "fitness_life",
        likeCount: 8700,
        isLiked: false,
        commentCount: 540,
        caption: "Consistency is the key 💪",
        video: "./reels/gym.mp4",
        userProfile: "https://images.unsplash.com/photo-1613685044678-0a9ae422cf5a?q=80&w=1965&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        shareCount: 300,
        isFollowed: false
    },
    {
        isMuted:true,
        username: "music_vibes",
        likeCount: 19300,
        isLiked: true,
        commentCount: 1100,
        caption: "Feel the music 🎶",
        video: "./reels/music.mp4",
        userProfile: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        shareCount: 720,
        isFollowed: true
    },
    {
        isMuted:true,
        username: "travel_with_me",
        likeCount: 28700,
        isLiked: false,
        commentCount: 2100,
        caption: "Exploring new places 🌍",
        video: "./reels/travel.mp4",
        userProfile: "https://images.unsplash.com/photo-1504150558240-0b4fd8946624?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        shareCount: 1500,
        isFollowed: false
    },
    {
        isMuted:true,
        username: "college_diaries",
        likeCount: 4100,
        isLiked: false,
        commentCount: 320,
        caption: "College life memories 🎓",
        video: "./reels/college.mp4",
        userProfile: "https://images.unsplash.com/photo-1561089489-f13d5e730d72?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        shareCount: 140,
        isFollowed: true
    }
];

var allReels = document.querySelector(".all-reels");

var isMuted = true

function addData(){
    var sum = ""
    reels.forEach(function (elem,idx) {
        sum = sum + ` <div class="reel">
            <video autoplay loop ${elem.isMuted?"muted":""} src="${elem.video}"></video>
            <div class="mute" id=${idx}>
                ${elem.isMuted?'<i class="ri-volume-mute-line"></i>':'<i class="ri-volume-up-line"></i>'}
            </div>
                <div class="bottom">
                    <div class="user">
                        <img src="${elem.userProfile}" alt="">
                        <h4>${elem.username}</h4>
                        <button id=${idx} class="follow">${elem.isFollowed?"Unfollow":"Follow"}</button>
                    </div>
                    <h3>${elem.caption}</h3> 
                </div>
                <div class="right">
                    <div id=${idx} class="like">
                        <h4 class="like-icon">${elem.isLiked?'<i class="love ri-heart-3-fill"></i>':'<i class="ri-heart-3-line"></i>'}</h4>
                        <h6>${elem.likeCount}</h6>
                    </div>
                    <div class="comment">
                        <h4 class="comment-icon"><i class="ri-chat-3-line"></i></h4>
                        <h6>${elem.commentCount}</h6>
                    </div>
                    <div class="share">
                        <h4 class="share-icon"><i class="ri-send-plane-line"></i></h4>
                        <h6>${elem.shareCount}</h6>
                    </div>
                    <div class="menu">
                        <h4 class="menu-icon"><i class="ri-more-2-fill"></i></h4>
                    </div>
                </div>
            </div>`
    })

    allReels.innerHTML = sum
}

addData();

allReels.addEventListener('click',function(dets){
    if(dets.target.className == "like"){
        if(!reels[dets.target.id].isLiked){
            reels[dets.target.id].likeCount++
            reels[dets.target.id].isLiked = true
        }else{
            reels[dets.target.id].likeCount--
            reels[dets.target.id].isLiked = false
        }
    }
    addData() 

    if(dets.target.className == "follow"){
        if(!reels[dets.target.id].isFollowed){
            reels[dets.target.id].isFollowed = true
        }else{
            reels[dets.target.id].isFollowed = false
        }
        
    }
    addData()
    
    if(dets.target.className == "mute"){
        if(!reels[dets.target.id].isMuted){
            reels[dets.target.id].isMuted = true
        }else{
            reels[dets.target.id].isMuted = false
        }
        
    }
})