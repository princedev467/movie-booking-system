/* My Bookings fixes: crashed when booked movie/cinema was deleted,
   no empty/login state, invalid table markup, raw seat indexes shown. */
const handleBooking = async () => {
  const box = document.getElementById("user_info");
  const user_id = localStorage.getItem("User_id");
  if (!BookFlix.isLoggedIn() || !user_id) {
    box.innerHTML = '<p class="empty-state">Please <a href="login.html">login</a> to see your bookings.</p>'; return;
  }
  try {
    const [udata, mdata, cdata] = await Promise.all([BookFlix.api("/Booking"), BookFlix.api("/movie"), BookFlix.api("/cinema")]);
    const mine = udata.filter((v) => String(v.User_id) === String(user_id));
    if (!mine.length) { box.innerHTML = '<p class="empty-state">No bookings yet. <a href="movie.html">Browse movies</a> and book your first show.</p>'; return; }
    box.innerHTML = mine.map((v) => {
      const movie = mdata.find((m) => String(m.id) === String(v.Movie_id)) || {};
      const cinema = cdata.find((c) => String(c.id) === String(v.Cinema_id)) || {};
      const seats = String(v.Seats || "").split(",").filter(Boolean).map((s) => Number(s) + 1).join(", ");
      return `<div class="user_data"><img src="image/movie/${movie.movie_poster || "movie1.webp"}" width="90" height="90" alt="Movie poster">
        <div><h3>${movie.movie_name || "Movie"}</h3><p>${cinema.cinema_name || "Cinema"} - ${v.Date || ""} - ${v.Time || ""}</p>
        <p>Seats: ${seats || "-"} - Total: Rs ${v.Prize || 0}</p></div></div>`;
    }).join("");
  } catch (error) { box.innerHTML = '<p class="empty-state">Could not load bookings. Start json-server and refresh.</p>'; }
};
window.addEventListener("DOMContentLoaded", handleBooking);
