// {/* <footer>
//     <div class="footer">
//       <div class="content-footer">
//         <div class="logo-cinepop-footer">
//           <img src="../asset/icons/logo-footer.svg" alt="CinePop logo">
//           <h1>Cine<span>Pop</span></h1>
//         </div>
//         <p>Pick tonight's movie, choose your seat, and walk in with a ticket already in your pocket.</p>
//       </div>
//       <nav class="menu">
//         <a href="#">EXPLORE</a>
//         <a href="../public/home-page.html">Now Showing</a>
//         <a href="../public/browse-movie.html">Browse all movies</a>
//         <a href="./admin-dashboard.html">Admin dashboard</a>
//         <a href="../user/user-owened-ticket.html">Bookings</a>
//         <a href="../user/user-profile.html">Profile</a>
//       </nav>
//       <nav class="menu">
//         <a href="#">BOX OFFICE</a>
//         <a href="./admin-dashboard.html">Admin panel</a>
//         <a href="#">Schedules</a>
//       </nav>
//     </div>
//     <p class="copyright">© 2026 CinePop.</p>
//   </footer> */}

$("body").append(

  $("<footer>").append(

    $("<div>").addClass("footer").append(
       
      $("<div>").addClass("content-footer").append(
        $("<img>")
        .attr('src', '../asset/icons/logo-footer.svg')
        .attr('alt', 'CinePop logo'),
        $("<h1>").text("Cine").append($("<span>"))
       ),
       $("<p>").text("Pick tonight's movie, choose your seat, and walk in with a ticket already in your pocket.")
    ),

    $("<nav>").addClass("menu").append(
      $("<a>").attr('href', '#').text("EXPLORE"),
      $("<a>").attr('href', '../public/home-page.html').text("Now Showing"),
      $("<a>").attr('href', '../public/browse-movie.html').text("Browse all movies"),
      $("<a>").attr('href', './admin-dashboard.html').text("Admin dashboard"),
      $("<a>").attr('href', '../user/user-owened-ticket.html').text("Bookings"),
      $("<a>").attr('href', '../user/user-profile.html').text("Profile")
    ),

    $("<nav>").addClass("menu").append(
      $("<a>").attr('href', '#').text("BOX OFFICE"),
      $("<a>").attr('href', './admin-dashboard.html').text("Admin panel"),
      $("<a>").attr('href', '#').text("Schedules"),
    ),

    $("<p>").addClass("copyright").text("© 2026 CinePop.")
  )
)