document.addEventListener('DOMContentLoaded', function () {
  // Inicialización de Swiper para el carrusel de imágenes principales
  var swiper = new Swiper('.swiper-container', {
    effect: 'slide',
    loop: true,
    autoplay: {
      delay: 4500,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
    a11y: {
      enabled: true,
      prevSlideMessage: 'Slide anterior',
      nextSlideMessage: 'Siguiente slide',
      paginationBulletMessage: 'Ir al slide {{index}}',
    },
    slidesPerView: 1,
    spaceBetween: 12,
    autoHeight: true,
  });

  // Pausar carrusel al pasar el ratón y reanudar al salir
  var swiperContainer = document.querySelector('.swiper-container');
  if(swiperContainer){
    swiperContainer.addEventListener('mouseenter', function(){
      swiper.autoplay.stop();
    });
    swiperContainer.addEventListener('mouseleave', function(){
      swiper.autoplay.start();
    });
  }

  // Inicialización de Swiper para el carrusel de reseñas (efecto fade/desvanecer)
  var reviewsSwiper = new Swiper('.reviews-swiper-container', {
    effect: 'fade',
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: '.reviews-next',
      prevEl: '.reviews-prev',
    },
    pagination: {
      el: '.reviews-pagination',
      clickable: true,
    },
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
    a11y: {
      enabled: true,
      prevSlideMessage: 'Reseña anterior',
      nextSlideMessage: 'Siguiente reseña',
      paginationBulletMessage: 'Ir a reseña {{index}}',
    },
    slidesPerView: 1,
    spaceBetween: 0,
    fadeEffect: {
      crossFade: true,
    },
  });

  // Inicialización de Swiper para el carrusel de mentoría
  var mentoriaSwiper = new Swiper('.mentoria-swiper-container', {
    effect: 'slide',
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: '.mentoria-next',
      prevEl: '.mentoria-prev',
    },
    pagination: {
      el: '.mentoria-pagination',
      clickable: true,
      bulletActiveClass: 'swiper-pagination-bullet-active',
    },
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },
    a11y: {
      enabled: true,
      prevSlideMessage: 'Servicio anterior',
      nextSlideMessage: 'Siguiente servicio',
      paginationBulletMessage: 'Ir al servicio {{index}}',
    },
    slidesPerView: 1,
    spaceBetween: 12,
    autoHeight: true,
  });

  // Pausar carrusel de mentoría al pasar el ratón y reanudar al salir
  var mentoriaContainer = document.querySelector('.mentoria-swiper-container');
  if(mentoriaContainer){
    mentoriaContainer.addEventListener('mouseenter', function(){
      mentoriaSwiper.autoplay.stop();
    });
    mentoriaContainer.addEventListener('mouseleave', function(){
      mentoriaSwiper.autoplay.start();
    });
  }

  // Modal consulta rápida / WhatsApp
  var openBtn = document.getElementById('open-consulta');
  var modal = document.getElementById('consulta-modal');
  var closeBtn = document.getElementById('close-consulta');
  var cancelBtn = document.getElementById('cancel-consulta');
  var backdrop = document.getElementById('modal-backdrop');
  var form = document.getElementById('consulta-form');

  function showModal(){
    if(!modal) return;
    modal.hidden = false;
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    var first = modal.querySelector('input, textarea, button');
    if(first) first.focus();
  }
  function hideModal(){
    if(!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  // Botón "Solicita una consulta gratis" - Abre Modal
  if(openBtn) openBtn.addEventListener('click', function(e){ 
    e.preventDefault();
    showModal();
  });
  
  // Abrir modal desde otros CTAs (sección About) - También abre Modal
  var openBtn2 = document.getElementById('open-consulta-2');
  if(openBtn2) openBtn2.addEventListener('click', function(e){ 
    e.preventDefault();
    showModal();
  });
  
  // Abrir modal desde CTA final (antes del footer)
  var openBtnFinal = document.getElementById('open-consulta-final');
  if(openBtnFinal) openBtnFinal.addEventListener('click', function(e){ 
    e.preventDefault();
    showModal();
  });
  
  // Abrir modal desde CTA de mentoría
  var openMentoriaBtn = document.getElementById('open-mentoria-consulta');
  if(openMentoriaBtn) openMentoriaBtn.addEventListener('click', function(e){ 
    e.preventDefault();
    showModal();
  });
  
  if(closeBtn) closeBtn.addEventListener('click', hideModal);
  if(cancelBtn) cancelBtn.addEventListener('click', hideModal);
  if(backdrop) backdrop.addEventListener('click', hideModal);


  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      // Recopilar datos del formulario
      var nombre = document.getElementById('nombre').value;
      var email = document.getElementById('email').value;
      var web = document.getElementById('web').value;
      var mensaje = document.getElementById('mensaje').value;
      
      // Construir mensaje para WhatsApp
      var whatsappNumber = '34632367168';
      var webText = web ? `Web/Tienda: ${web}\n` : '';
      var fullMessage = encodeURIComponent(
        'Hola Paco,\n\nMe gustaría solicitar una consulta gratuita.\n\n' +
        'Nombre: ' + nombre + '\n' +
        'Email: ' + email + '\n' +
        webText +
        'Objetivo: ' + mensaje
      );
      
      // Abrir WhatsApp
      window.open('https://wa.me/' + whatsappNumber + '?text=' + fullMessage, '_blank');
      
      // Mostrar feedback
      var feedback = document.getElementById('consulta-feedback');
      feedback.style.display = 'block';
      feedback.textContent = '¡Redirigiendo a WhatsApp! Abre la app o confirma el número.';
      
      setTimeout(hideModal, 1400);
    });
  }

  // Lightbox / imagen ampliada para el carrusel
  var imageModal = document.getElementById('image-modal');
  var imageModalBackdrop = document.getElementById('image-modal-backdrop');
  var imageModalImg = document.getElementById('image-modal-img');
  var imageModalCaption = document.getElementById('image-modal-caption');
  var imageModalClose = document.getElementById('image-modal-close');

  function showImageModal(src, caption){
    if(!imageModal) return;
    imageModalImg.src = src;
    imageModalImg.alt = caption || 'Imagen Pacozom';
    imageModalCaption.textContent = caption || '';
    imageModal.hidden = false;
    imageModal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    if(imageModalClose) imageModalClose.focus();
  }
  function hideImageModal(){
    if(!imageModal) return;
    imageModal.hidden = true;
    imageModal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    imageModalImg.src = '';
    imageModalCaption.textContent = '';
  }

  // Abrir lightbox al hacer click sobre cualquier imagen del carrusel principal
  var carouselImages = document.querySelectorAll('.swiper-container .swiper-slide figure img');
  var imagesArray = Array.prototype.slice.call(carouselImages);
  var currentImageIndex = -1;

  function showByIndex(index){
    if(index < 0 || imagesArray.length === 0) return;
    var i = (index + imagesArray.length) % imagesArray.length; // wrap
    var el = imagesArray[i];
    var src = el.getAttribute('src');
    var fig = el.closest('figure');
    var caption = '';
    if(fig){
      var fc = fig.querySelector('figcaption');
      if(fc) caption = fc.textContent.trim();
    }
    currentImageIndex = i;
    showImageModal(src, caption);
  }

  imagesArray.forEach(function(img, idx){
    img.addEventListener('click', function(e){
      e.preventDefault();
      currentImageIndex = idx;
      var src = img.getAttribute('src');
      var fig = img.closest('figure');
      var caption = '';
      if(fig){
        var fc = fig.querySelector('figcaption');
        if(fc) caption = fc.textContent.trim();
      }
      showImageModal(src, caption);
    });
  });

  // Funciones para navegar entre imágenes en el lightbox
  function showNextImage(){ showByIndex(currentImageIndex + 1); }
  function showPrevImage(){ showByIndex(currentImageIndex - 1); }

  // Controles del modal
  var imageModalPrev = document.getElementById('image-modal-prev');
  var imageModalNext = document.getElementById('image-modal-next');
  if(imageModalPrev) imageModalPrev.addEventListener('click', function(e){ e.stopPropagation(); showPrevImage(); });
  if(imageModalNext) imageModalNext.addEventListener('click', function(e){ e.stopPropagation(); showNextImage(); });

  // Cerrar lightbox
  if(imageModalBackdrop) imageModalBackdrop.addEventListener('click', hideImageModal);
  if(imageModalClose) imageModalClose.addEventListener('click', hideImageModal);
  document.addEventListener('keydown', function(e){
    if(!imageModal) return;
    if(e.key === 'Escape') return hideImageModal();
    // Navegación por teclado cuando el lightbox está abierto
    if(imageModal.hidden === false){
      if(e.key === 'ArrowLeft') { e.preventDefault(); showPrevImage(); }
      if(e.key === 'ArrowRight') { e.preventDefault(); showNextImage(); }
    }
  });

  // Pausar/continuar autoplay del swiper cuando se abre/cierra el modal
  var originalShowImageModal = showImageModal;
  showImageModal = function(src, caption){
    // detener autoplay mientras el lightbox está abierto
    try{ swiper && swiper.autoplay && swiper.autoplay.stop(); }catch(e){}
    originalShowImageModal(src, caption);
  };
  var originalHideImageModal = hideImageModal;
  hideImageModal = function(){
    originalHideImageModal();
    try{ swiper && swiper.autoplay && swiper.autoplay.start(); }catch(e){}
  };

});
