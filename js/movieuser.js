const handleDate=async (id ,name) =>{
 


localStorage.setItem("cd",id );

 const responce1 = await fetch(`http://localhost:3000/movie`);
    const mdata = await responce1.json();


  
localStorage.setItem("CINEMA_Name",name);

window.location.href = 'date_user.html';

}

const handleDisplay = async () => {
  try {
    let localMOVIE =  JSON.parse(localStorage.getItem("MOVIE"));

    const responce = await fetch('http://localhost:3000/cinema');
    const cdata = await responce.json();



    

  const responce1 = await fetch(`http://localhost:3000/movie`);
    const mdata = await responce1.json();


    let fdata=mdata.filter((v,i)=>v.movie_name === localMOVIE)

    
    const cid=fdata.map((v)=>v.Cinema_id);
 
let  filterdata= cdata.filter((v)=> cid.includes(v.id));


    let print = `
    
  
`;

     filterdata.map((v, i) => {
  print =print+ `
       <div class="swiper-slide"  onclick="handleDate('${v.id}','${v.cinema_name}')" >
          <div class="box1">
            <div class="imgBox">
              <img src="image/client/${v.cinema_img}" width="50px" height="50px">
              <div class="icon">
                <i class="far fa-heart"></i>
                <i class="fas fa-share-alt"></i>
                <i class="fas fa-plus"></i>
              </div>
            </div>
            <div class="content">
              <i class="fas fa-play"></i>
            </div>
            <div class="text">
                <h3>${v.cinema_name}</h3>
              <div class="time flex">
                <span>1 hr 20 min</span>
             
              </div>
            </div>
          </div>
        </div>`
    
    });

    document.getElementById('cinema_list').innerHTML = print;

       new Swiper(".myCinemaSlider", {
      slidesPerView: 4,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        1024: { slidesPerView: 4 },
        768: { slidesPerView: 2 },
        480: { slidesPerView: 1 },
      },
    });
  } catch (error) {
  }
}

const handlebtn = async () => {

  const ldata = localStorage.getItem("Login");


  let print = ``;

  if (ldata === "true") {
    print = print + `
    <a class="button2"  onclick="handlelogout()">Sign out</a>
    
    `;


  } else {

    print = print + `
      
      <a class="button2"  onclick="handlereg()">Register</a>
    
    `;

  }

  document.getElementById('dombtn').innerHTML = print;
}

const handlereg = () => {
  window.location.href = 'register.html'

}
const handlelogout = () => {

  const ldata = localStorage.getItem("Login");

  localStorage.setItem("Login", "false");
    localStorage.removeItem("User_id");

  handlebtn();
}

window.onload = function () {
  handleDisplay();
  handlebtn();
//   moviedisplay();
};