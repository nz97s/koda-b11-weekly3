$("body").append(

  $("<footer>").append(

    $("<div>").addClass("footer").append(
       
      $("<div>").addClass("content-footer").append(
        $("<div>").addClass("logo-cinepop-footer").append(
          $("<img>")
          .attr('src', '../asset/icons/logo-footer.svg')
          .attr('alt', 'CinePop logo'),
          $("<h1>").text("Cine").append($("<span>").text("Pop"))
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
    ),

    $("<p>").addClass("copyright").text("© 2026 CinePop.")
  )
)