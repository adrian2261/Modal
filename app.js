$(function () {
  var $modal = $('#modalInformacion');
  var $boton = $('#btnAbrirModal');

  // Se ejecuta cuando comienza la apertura del modal.
  $modal.on('show.bs.modal', function () {
    console.log('Evento show.bs.modal: el modal comienza a abrirse.');
    $boton.prop('disabled', true)
          .removeClass('btn-primary')
          .addClass('btn-warning');
  });

  // Se ejecuta cuando el modal ya terminó de abrirse.
  $modal.on('shown.bs.modal', function () {
    console.log('Evento shown.bs.modal: el modal terminó de abrirse.');
  });

  // Se ejecuta cuando comienza el cierre del modal.
  $modal.on('hide.bs.modal', function () {
    console.log('Evento hide.bs.modal: el modal comienza a ocultarse.');
  });

  // Se ejecuta cuando el modal ya terminó de cerrarse.
  $modal.on('hidden.bs.modal', function () {
    console.log('Evento hidden.bs.modal: el modal terminó de ocultarse.');
    $boton.prop('disabled', false)
          .removeClass('btn-warning')
          .addClass('btn-primary');
  });
});
