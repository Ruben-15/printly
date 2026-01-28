function calculate() {
  const copies = document.getElementById("copies").value;
  const type = document.getElementById("printType").value;
  const side = document.getElementById("side").value;

  let price = type === "bw" ? 2 : 10;
  if (side === "double") price -= 0.5;

  document.getElementById("amount").innerText = copies * price;
}

function placeOrder() {
  calculate();

  const toast = document.getElementById("toast");
  const overlay = document.getElementById("overlay");

  toast.innerText = "✅ Order placed successfully";
  toast.classList.add("show");
  overlay.style.display = "flex";

  setTimeout(() => {
    overlay.style.display = "none";
    toast.innerText = "🖨️ Your print is ready. Please collect.";
  }, 3500);

  setTimeout(() => {
    toast.classList.remove("show");
  }, 6500);
}
