
let update = null;

const handlechange = async () => {
  try {

    const cinema = document.getElementById("cinema_list").value;


   let  cinema_id = cinema;
    const responce = await fetch('http://localhost:3000/movie');
    const data = await responce.json();

    const tdata = data.filter((v, i) => v.Cinema_id === cinema);
    let print = `
       <option value="0">Select Movie</option>
      
      `
    tdata.map((v, i) => {
      print = print + `
      <option value="${v.id}">${v.movie_name}</option>
           
     `;
    })

    document.getElementById('movie_list').innerHTML = print;

  } catch (error) {

  }
}
const handleSubmit = async () => {

  event.preventDefault();

  const cinema = document.getElementById("cinema_list").value;
  const movie = document.getElementById("movie_list").value;



}

const handlecinema = async () => {
  try {
    const responce = await fetch('http://localhost:3000/cinema');
    const data = await responce.json();


  let  cdata = data;



    let print = `
     <option value="0">Select Cinema List </option>
      
`
    data.map((v, i) => {
      print = print + `
      <option value="${v.id}">${v.cinema_name}</option>
     `;
    });

    document.getElementById('cinema_list').innerHTML = print;

  } catch (error) {
  }
}

const handlemovie = async () => {
  try {
    const responce = await fetch(`http://localhost:3000/movie`);
    const data = await responce.json();


   

    let print = `
     <option value="0">Select Movie List</option>
      
        `;

    data.map((v, i) => {
      print = print + `
      <option value="${v.id}">${v.movie_name}</option>
           
     `;
    })
    document.getElementById('movie_list').innerHTML = print;
  } catch (error) {
  }
}



const handleTime = async () => {
  const cinema = document.getElementById("cinema_list").value;
  const movie = document.getElementById("movie_list").value;

  const start = document.getElementById('start_date').value;
  const end = document.getElementById('end_date').value



 
  const time = document.getElementsByName('time');
  let timedata = [];

  for (let i = 0; i < time.length; i++) {
    timedata.push(time[i].value);
  }


  let obj = {
    time_start: start,
    time_end: end,
    Cinema_id: cinema,
    Movie_id: movie,
    Time_show: timedata
  }


  if (update === null) {
    try {
      const responce = await fetch('http://localhost:3000/time', {
        method: "POST",
        body: JSON.stringify(obj),
        headers: {
          "Content-Type": "application/json"
        }
      });

      const data = await responce.json();

    } catch (error) {

    }
  } else {
    try {
      const responce = await fetch(`http://localhost:3000/time/${update}`, {
        method: "PUT",
        body: JSON.stringify(obj),
        headers: {
          "Content-Type": "application/json"
        }
      });

      const data = await responce.json();

    } catch (error) {

    }
  }

}

const timelist = async () => {
  try {
    const responce = await fetch('http://localhost:3000/time');
    const data = await responce.json();


    let print = `
      <div class="table-responsive">
        <table class="table table-bordered table-striped table-hover align-middle">
          <thead class="table-dark">
            <tr>

             <th>Cinema_Name</th>
             <th>Movie_Name
             </th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
    `

  

const responce1 = await fetch('http://localhost:3000/cinema');
    const cdata = await responce1.json();

 const responce2 = await fetch(`http://localhost:3000/movie`);
    const mdata = await responce2.json();


    data.map(v => {

      const cinema_obj = cdata.find(v1 => v1.id == v.Cinema_id);
      const movie_obj = mdata.find(v2 => v2.id == v.Movie_id);


      print += `
        <tr>
          <td>${cinema_obj?.cinema_name}</td>
          <td>${movie_obj?.movie_name}</td>
          <td>${v.time_start}</td>
          <td>${v.time_end}</td>
         
            <td>${v.Time_show}</td>
          <td>
            <a class="btn btn-danger btn-sm me-2" onclick="handledel('${v.id}')">
              <i class="fa-solid fa-trash"></i>
            </a>
            <a class="btn btn-primary btn-sm me-2" onclick="handleedit('${v.id}')">
              <i class="fa-solid fa-pen"></i>
            </a>
          </td>
        </tr>
      `;
    });

    print += `
          </tbody>
        </table>
      </div>
    `;

    document.getElementById('disp').innerHTML = print;

  } catch (error) {

  }
}

const handleDisplay = (timedata = '') => { //data get
  if (event) {
    event.preventDefault();
  }


  let divele = document.createElement('div');

  let inpele = document.createElement('input');
  inpele.setAttribute("type", "time");
  inpele.setAttribute("name", "time");
  inpele.setAttribute("value", timedata); //set value

  let btnE = document.createElement('button');
  btnE.setAttribute("onclick", "handleDisplay()");
  btnE.textContent = '+';


  let ref = document.getElementById('add');

  ref.appendChild(divele);
  divele.appendChild(inpele);
  divele.appendChild(btnE);
  



  if (add.children.length > 0) {
    let btnD = document.createElement('button');
    btnD.addEventListener('click', function () {
      event.target.parentNode.remove();
    });
    btnD.textContent = '-';
    divele.appendChild(btnD);
  }




}
const handledel = async (id) => {

  try {
    const responce = await fetch(`http://localhost:3000/time/${id}`, {
      method: "DELETE"
    });


    const data = await responce.json();

  } catch (error) {
  }

}

const handleedit = async (id) => {
  const responce = await fetch(`http://localhost:3000/time`);
  const data = await responce.json()

  

  const obj = data.find(v => v.id === id);

  document.getElementById('start_date').value = obj.time_start;
  document.getElementById('end_date').value = obj.time_end;
  
  document.getElementById('cinema_list').value = obj.Cinema_id;
   await handlemovie();
  document.getElementById('movie_list').value = obj.Movie_id;
 

  const td = obj.Time_show;




  document.getElementById('add').innerHTML = ''; //empty mate

  for (let i = 0; i < td.length; i++) {
    handleDisplay(td[i]); //function data pass

  }

  update = id;
}


window.onload = function () {
  
  handlecinema();
    timelist();

};

const Time_admin = document.getElementById('Time_admin');
Time_admin.addEventListener("submit", function () {

  
    handleTime();


});

