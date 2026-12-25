// Menú de la cabecera, común a todas las páginas de viajes y al inicio
(function(){
  var barra = document.querySelector('nav');
  var boton = barra.querySelector('.hamburguesa');
  var conSub = barra.querySelector('.con-sub');
  var abreSub = barra.querySelector('.abre-sub');

  function menu(abierto){
    barra.classList.toggle('abierto', abierto);
    boton.setAttribute('aria-expanded', String(abierto));
    boton.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
  }
  function submenu(abierto){
    if(!conSub) return;
    conSub.classList.toggle('abierto', abierto);
    abreSub.setAttribute('aria-expanded', String(abierto));
  }
  function cerrarTodo(){ menu(false); submenu(false); }

  boton.addEventListener('click', function(){ menu(!barra.classList.contains('abierto')); });
  // tras el salto al ancla: si se oculta antes, el navegador no desplaza
  barra.querySelectorAll('#menu a').forEach(function(a){
    a.addEventListener('click', function(){ setTimeout(cerrarTodo, 0); });
  });
  document.addEventListener('click', function(e){
    if(!barra.contains(e.target)) cerrarTodo();
    else if(conSub && !conSub.contains(e.target)) submenu(false);
  });
  document.addEventListener('keydown', function(e){
    if(e.key !== 'Escape') return;
    if(barra.classList.contains('abierto')) boton.focus();
    else if(conSub && conSub.classList.contains('abierto')) abreSub.focus();
    cerrarTodo();
  });
  if(conSub){
    abreSub.addEventListener('click', function(){ submenu(!conSub.classList.contains('abierto')); });
    // al salir con el tabulador, se cierra
    conSub.addEventListener('focusout', function(e){
      if(e.relatedTarget && !conSub.contains(e.relatedTarget)) submenu(false);
    });
  }
})();
