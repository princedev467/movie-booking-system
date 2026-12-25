/* Seat selection fixes: booking with no seat selected, booking while
   logged out (null Login passed), crash when no seat record matched,
   double-booking seats sold in the meantime, price trusted from
   localStorage, no success feedback/redirect, 4 sequential fetches. */
let selectedseat = [];
let seatdata = null;
const seatKey = () => ({
  c_id: localStorage.getItem("cd"),
  movie_id: localStorage.getItem("Movie_Id"),
  time_show: BookFlix.safeParse("time_show", null),
});
const findSeatRecord = (sdata) => {
  const k = seatKey();
  return sdata.find((v) => String(v.Cinema_id) === String(k.c_id)
    && String(v.Movie_id) === String(k.movie_id) && v.Time_show === k.time_show);
};
const renderBill = () => {
  const total = seatdata ? seatdata.Charge * selectedseat.length : 0;
  document.getElementById("bildata").innerHTML = selectedseat.length
    ? `<p>Seats: ${selectedseat.map((s) => s + 1).join(", ")}</p><p>Price per seat: Rs ${seatdata.Charge}</p><p><strong>Total: Rs ${total}</strong></p>`
    : "<p>Select your seats to see the total.</p>";
};
const handlebutton = (index) => {
  const btn = document.getElementById("seat_" + index);
  const at = selectedseat.indexOf(index);
  if (at >= 0) { selectedseat.splice(at, 1); btn.classList.remove("myStyle"); btn.setAttribute("aria-pressed", "false"); }
  else { selectedseat.push(index); selectedseat.sort((a, b) => a - b); btn.classList.add("myStyle"); btn.setAttribute("aria-pressed", "true"); }
  renderBill();
};
const handlebookseat = async () => {
  if (!BookFlix.isLoggedIn() || !localStorage.getItem("User_id")) { window.location.href = "login.html"; return; }
  if (!selectedseat.length) { alert("Please select at least one seat."); return; }
  try {
    const sdata = await BookFlix.api("/Seat");
    const record = findSeatRecord(sdata);
    if (!record) { alert("This show is no longer available. Please pick another show time."); return; }
    const taken = selectedseat.filter((i) => record.Seat[i] === "s");
    if (taken.length) { alert("Seat(s) " + taken.map((s) => s + 1).join(", ") + " were just booked. Please choose again."); window.location.reload(); return; }
    selectedseat.forEach((i) => { record.Seat[i] = "s"; });
    await BookFlix.api("/Seat/" + record.id, { method: "PUT", body: JSON.stringify(record), headers: { "Content-Type": "application/json" } });
    const k = seatKey();
    await BookFlix.api("/Booking", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Cinema_id: k.c_id, Movie_id: k.movie_id, Date: localStorage.getItem("date"),
        Time: k.time_show, Seats: selectedseat.join(","), Prize: record.Charge * selectedseat.length,
        User_id: localStorage.getItem("User_id") }) });
    alert("Booking successful!");
    window.location.href = "booking.html";
  } catch (error) { alert("Booking failed. Start json-server and try again."); }
};
const handleseat = async () => {
  if (!BookFlix.isLoggedIn()) { window.location.href = "login.html"; return; }
  try {
    const sdata = await BookFlix.api("/Seat");
    seatdata = findSeatRecord(sdata);
    if (!seatdata) {
      document.getElementById("seatbtn").innerHTML = '<p class="empty-state">No seats are set up for this show yet. <a href="movie.html">Pick another movie</a>.</p>';
      return;
    }
    document.getElementById("seatbtn").innerHTML = seatdata.Seat.map((v, i) =>
      v === "s"
        ? `<button id="seat_${i}" class="button4" disabled aria-label="Seat ${i + 1} sold">${i + 1}</button>`
        : `<button id="seat_${i}" class="button3" aria-pressed="false" aria-label="Seat ${i + 1}" onclick="handlebutton(${i})">${i + 1}</button>`
    ).join("");
    document.getElementById("mdata").innerHTML =
      `<h2 class="seat-main">Movie: ${BookFlix.safeParse("MOVIE", "")}</h2>
       <h3 class="seat-second">Cinema: ${localStorage.getItem("CINEMA_Name") || ""}</h3>
       <h4 class="seat-third">Date: ${localStorage.getItem("date") || ""}</h4>
       <h4 class="seat-third">Time: ${seatKey().time_show || ""}</h4>`;
    renderBill();
  } catch (error) {
    document.getElementById("seatbtn").innerHTML = '<p class="empty-state">Could not load seats. Start json-server and refresh.</p>';
  }
};
window.addEventListener("DOMContentLoaded", handleseat);
