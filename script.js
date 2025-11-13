let currentstate = "";






drawView()
function drawView(){
document.getElementById('main').innerHTML = /*HTML*/ `

    ${Gift()}

    `
}

function HappyBirthday(){
currentstate = "birthday";
drawView();
}

function Gift(){
    if(currentstate == "birthday"){
       return /*HTML*/ `
       <h1>HAPPY BIRTHDAY!!!</h1>
       <div class="photos">
       <img src="images/1.jpg" width="150px">
       <img src="images/2.jpg" width="150px">
       <img src="images/3.png" width="150px">
       <img src="images/4.png" width="150px">
       <img src="images/5.png" width="150px">
       <img src="images/6.png" width="150px">
       <img src="images/7.png" width="150px">
       <img src="images/8.jpg" width="150px">
       </div>
       


       `
    }else{
        return /*HTML*/ `
        <img class="gift" src="images/Gift_Box_in_Red_PNG_Clipart-276.png" alt="imgBrokeHappyBirthday" onclick="HappyBirthday()">
        <h6>birthday? :3</h6>
        `
    }

drawView()
}

