// Visitor statistics (Statcounter). Fill in the two values from your
// Statcounter project, then commit. While they are empty, nothing is loaded.
var SC_PROJECT  = "";   // e.g. "12345678"
var SC_SECURITY = "";   // e.g. "a1b2c3d4"

if (SC_PROJECT && SC_SECURITY) {
  window.sc_project = parseInt(SC_PROJECT, 10);
  window.sc_security = SC_SECURITY;
  window.sc_invisible = 1;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.statcounter.com/counter/counter.js";
  document.head.appendChild(s);
}
