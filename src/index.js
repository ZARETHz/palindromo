// imports
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../public/css/main.css';
import Swal from "sweetalert2";

const verificarPalindromo = () => {
    const textoOriginal = document.getElementById('entrada').value;
    const detalleElement = document.getElementById('detalle');


    if (textoOriginal.trim() === "") {
        alert("Por favor, ingresa algún texto.");
        detalleElement.innerHTML = "Ingresa una palabra o frase para comenzar";
        return;
    }

    const textoLimpio = textoOriginal
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');

    const textoInvertido = textoLimpio
        .split('')
        .reverse()
        .join('');

    const esPalindromo = textoLimpio === textoInvertido;

    if (esPalindromo) {
        Swal.fire({
            icon: 'success',
            title: 'Es un Palíndromo',
            text: `La frase "${textoOriginal}" se lee igual al derecho y al revés .`,
        });
    } else {
        Swal.fire({
            icon: 'error',
            title: 'No es un Palíndromo ',
            text: 'La frase no se lee igual al revés. Intenta de nuevo',
        });
    }
    detalleElement.innerHTML = `
        Texto Ingresado Normalizado: ${textoLimpio}<br>
        Texto Volteado Invertido: ${textoInvertido}<br>
        <hr style="margin: 8px 0;">
        Resultado: ${esPalindromo ? ' Coinciden' : ' No coinciden'}
    `;
};

const btnveri = document.getElementById('btnveri');
if (btnveri) {
    btnveri.addEventListener('click', verificarPalindromo);
}


