// Click-to-reveal email address, to keep it away from address harvesters.
// The address never appears whole in the page source: each button carries the
// user name and domain reversed (data-u, data-d), and the link is built only
// when someone clicks. Usage:
//   <button class="reveal-email" data-u="evad" data-d="gro.elpmaxe">Show email address</button>
document.querySelectorAll(".reveal-email").forEach((btn) => {
  btn.addEventListener("click", () => {
    const flip = (s) => s.split("").reverse().join("");
    const addr = flip(btn.dataset.u) + "@" + flip(btn.dataset.d);
    const link = document.createElement("a");
    link.href = "mailto:" + addr;
    link.textContent = addr;
    btn.replaceWith(link);
    link.focus();
  });
  btn.hidden = false;
});
