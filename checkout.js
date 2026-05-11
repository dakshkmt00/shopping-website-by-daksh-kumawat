const cart = JSON.parse(localStorage.getItem("cart")) || [];

const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
);

document.getElementById("total").innerText = total;

function generateQR() {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();

    if (!name || !phone || !address) {
        alert("Fill all details");
        return;
    }

    const data = `Name:${name}, Phone:${phone}, Amount:${total}`;

    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"), {
        text: data,
        width: 200,
        height: 200
    });

    localStorage.removeItem("cart");
}