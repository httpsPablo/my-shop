const buyBtn = document.getElementById("buyBtn");
const status = document.getElementById("status");

buyBtn.addEventListener("click", async () => {
  const user = document.getElementById("user").value.trim();
  const product = document.getElementById("product").value.trim();

  if (!user || !product) {
    status.innerText = "❌ Completa todos los campos";
    return;
  }

  try {
    const response = await fetch(
      "https://us-central1-my-shop-8d1f8.cloudfunctions.net/new_order",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user, product, date: new Date().toISOString() }),
      }
    );

    if (response.ok) {
      status.innerText = "✅ Pedido enviado con éxito!";
      document.getElementById("user").value = "";
      document.getElementById("product").value = "";
    } else {
      status.innerText = "❌ Error al enviar pedido";
    }
  } catch (err) {
    console.error(err);
    status.innerText = "❌ Error de conexión";
  }
});
