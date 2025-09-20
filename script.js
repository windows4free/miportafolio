
document.getElementById('contactoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    const respuestaDiv = document.getElementById('respuesta');
    respuestaDiv.innerHTML = '';
  
    if (nombre === '' || email === '' || mensaje === '') {
      respuestaDiv.innerHTML = '<p style="color:red;">Por favor llena todos los campos.</p>';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      respuestaDiv.innerHTML = '<p style="color:red;">El email no es válido.</p>';
      return;
    }

    respuestaDiv.innerHTML = '<p style="color:green;">¡Gracias! Pronto te responderé.</p>';
  

    document.getElementById('contactoForm').reset();
  });