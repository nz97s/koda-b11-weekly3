$("body").prepend($("<header>").addClass("admin-header").append($("<div>").addClass("logo-cinepop")))
$("div.logo-cinepop").append(
  $("<img>").attr('src','../asset/icons/logo-header.svg').attr('alt', 'CinePop logo'),
  $("<h1>").text("CinePop")
  )

$("header.admin-header").append($("<nav>").addClass("header").append(
  $("<a>").attr('href', '../public/home-page.html').text("Now Showing").prepend(
    $("<img>").attr('src', '../asset/icons/icon-now-showing.svg').attr('alt', 'now-showing')),
  $("<a>").attr('href', '../public/browse-movie.html').text("Search movies").prepend(
    $("<img>").attr('src', '../asset/icons/icon-search-real.svg').attr('alt', 'search')),
  $("<a>").addClass("active pill").attr('href', './admin-dashboard.html').text("Admin panel").prepend(
    $("<img>").attr('src', '../asset/icons/icon-admin-nav.svg').attr('alt', 'admin-panel'))
))

$("header.admin-header").append($("<details>").addClass("account-menu").append(
  $("<summary>").addClass("account-button").append(
    $("<span>").addClass("avatar").text("A"),
    $("<span>").addClass("account-text").append(
      $("<strong>").text("Administrator"),
      $("<small>").text("ADMIN")),
    $("<img>").addClass('account-icon').attr('src', '../asset/icons/icon-chevron-down.svg').attr('alt', 'dropdown')
  ),
  $("<div>").addClass("account-dropdown").append(
    $("<a>").attr('href',"../user/user-profile.html").text("Profile").prepend(
      $("<img>").attr('src',"../asset/icons/icon-user-n.svg").attr('alt','profile')
    ),
    $("<a>").attr('href',"../auth-page/auth-login.html").text("Log out").prepend(
      $("<img>").attr('src',"../asset/icons/icon-login.svg").attr('alt','login')
    )
  )
))
