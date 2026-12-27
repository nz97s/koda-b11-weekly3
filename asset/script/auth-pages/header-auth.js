const header = document.createElement('header')
const nav = document.createElement('nav')
const logoCinepop = {
  div : document.createElement('div'),
  img : document.createElement('img'),
  hOne : document.createElement('h1')
}

const navButton = {
  div : document.createElement('div'),
  anchor : document.createElement('a'),
  img : document.createElement('img')
}

logoCinepop.div.classList.add('logo-cinepop')

logoCinepop.img.setAttribute('src', '../asset/icons/logo-header.svg')
logoCinepop.img.setAttribute('alt', 'cinepop-logo')

logoCinepop.hOne.textContent = "CinePop"
logoCinepop.div.append(logoCinepop.img, logoCinepop.hOne)
nav.append(logoCinepop.div)

navButton.div.classList.add('button-nav')
navButton.anchor.setAttribute('href', '../public/home-page.html')
navButton.img.setAttribute('src', '../asset/icons/icon-arrow-left-sm.svg')
navButton.img.setAttribute('alt', 'arrow-left-icon')
navButton.anchor.prepend(navButton.img)
navButton.anchor.append('Back to home')

navButton.div.append(navButton.anchor)

nav.append(logoCinepop.div,navButton.div)
header.append(nav)

document.body.prepend(header)
