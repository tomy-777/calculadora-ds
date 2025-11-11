const pantalla = document.getElementById('pantalla');

function agregar(valor) {
  // Si hay "Error", se limpia antes de agregar algo nuevo
  if (pantalla.textContent === 'Error') {
    pantalla.textContent = '';
  }

  if (pantalla.textContent === '0' && valor !== '.') {
    pantalla.textContent = valor;
  } else {
    pantalla.textContent += valor;
  }
}

function limpiar() {
  pantalla.textContent = '0';
}

function borrar() {
  pantalla.textContent = pantalla.textContent.slice(0, -1) || '0';
}

function calcular() {
  try {
    const resultado = eval(
      pantalla.textContent.replace('÷', '/').replace('×', '*')
    );
    if (resultado === Infinity || isNaN(resultado)) {
      pantalla.textContent = 'Error';
    } else {
      pantalla.textContent = resultado;
    }
  } catch {
    pantalla.textContent = 'Error';
  }
}