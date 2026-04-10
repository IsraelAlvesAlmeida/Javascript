const qrcode = document.querySelector('.qr-code');
const imgQrcode = document.querySelector('.qr-code img');
const inputText = document.getElementById('inputText');
const btn = document.querySelector("#btn");
const aviso = document.querySelector(".aviso");


function generateQRCode() {

    const text = inputText.value.trim();

    if (text === "") {
        aviso.innerText = "Preencha o campo!";
        setTimeout(() => {
            aviso.innerText = "";
        }, 2000);
        return;
    }

    btn.innerText = "Gerando código..."

    imgQrcode.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=` + text;

    imgQrcode.addEventListener("load", () => {
        qrcode.classList.remove("d-none");
    })

    btn.innerText = "Gerar QrCode";
}

document.querySelector('#btn').addEventListener('click', () => {
    generateQRCode();

});

