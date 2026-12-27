const logoCinepopF = {
  div : document.createElement('div'),
  img : document.createElement('img'),
  hOne : document.createElement('h1'),
  span: document.createElement('span')
}

const content = document.createElement('div')
content.classList.add('content')
const paraf = document.createElement('p')

logoCinepopF.div.classList.add('logo-cinepop')

logoCinepopF.img.setAttribute('src', '../asset/icons/logo-header.svg')
logoCinepopF.img.setAttribute('alt', 'cinepop-logo')

logoCinepopF.hOne.textContent = "Cine"
logoCinepopF.span.textContent = "Pop"
logoCinepopF.hOne.append(logoCinepopF.span)
logoCinepopF.div.append(logoCinepopF.img, logoCinepopF.hOne)

content.prepend(logoCinepopF.div)
paraf.textContent = "Pick tonight's movie, choose your seat, and walk in with a ticket already in your pocket."
content.append(paraf)

const container = document.createElement('div')
container.classList.add('footer')

container.append(content)

const navF = {
  navListOne : [{
    href : "#",
    text : "EXPLORE"
  },
  {
    href : "#",
    text : "Now Showing"
  },
  {
    href : "#",
    text : "Browse all movies"
  },
  {
    href : "../auth-page/auth-login.html",
    text : "Login in"
  },
  {
    href : "../auth-page/auth-register.html",
    text : "Sign in"
  }],
  navListTow : [
  {
    href : "#",
    text : "BOX OFFICE"
  },
  {
    href : "#",
    text : "Admin Panel"
  },
  {
    href : "#",
    text : "Schedules"
  }]
}

Object.values(navF).forEach((navList) => {
  const nav = document.createElement('nav')
  nav.classList.add('menu')
  navList.forEach((item) => {
    const anchorF = document.createElement('a')

    anchorF.setAttribute('href', item.href)
    anchorF.textContent = item.text
    nav.append(anchorF)
  })
  container.append(nav)
})

const copyRight  = document.createElement('p')
copyRight.textContent = "© 2026 CinePop."
const footer = document.createElement('footer')
footer.append(container)
footer.append(copyRight)
document.body.append(footer)
  