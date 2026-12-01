// Footer year
document.getElementById("yr").textContent = new Date().getFullYear();

// Contact form (Web3Forms)
const form = document.getElementById("contactForm");
const msg = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = form.querySelector("button");
  btn.disabled = true;
  msg.className = "status-msg";
  msg.textContent = "Sending…";

  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });
    const data = await res.json();
    if (data.success) {
      msg.classList.add("ok");
      msg.textContent = "Thanks, your message is in. I'll reply soon.";
      form.reset();
    } else {
      throw new Error(data.message || "failed");
    }
  } catch (err) {
    msg.classList.add("err");
    msg.textContent = "That didn't go through. You can email me directly instead.";
  } finally {
    btn.disabled = false;
  }
});
