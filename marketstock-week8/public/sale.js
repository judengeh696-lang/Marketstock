/* exported submitSale */

function showError(message) {
  alert(message); // simple placeholder: replace with an element on your page
}

function showReceipt(sale) {
  alert(`Sale recorded. Total: ${sale.total}`);
}

async function submitSale(sale) {
  const button = document.querySelector("#confirm");
  button.disabled = true; // stop double-taps creating two sales
  try {
    const response = await fetch("/api/sales", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(sale),
    });
    const data = await response.json();
    if (!response.ok) {
      showError(data.message); // e.g. "Only 3 Sugar (1 kg) in stock"
      return;
    }
    showReceipt(data);
  } catch {
    showError("No connection. Check your data and try again.");
  } finally {
    button.disabled = false;
  }
}
