;(function () {
  'use strict'
  // The site is built only when the docs change, so the browser gives the year
  var year = document.getElementById('footer-year')
  if (year) year.textContent = new Date().getFullYear()
})()
