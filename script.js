$(document).ready(function() {

    // 1. EVENTO: Botón para cambiar Tema Claro/Oscuro
    $('#toggle-theme').click(function() {
        $('body').toggleClass('dark-mode');
        
        // Cambiar icono del botón dependiendo del modo
        if ($('body').hasClass('dark-mode')) {
            $(this).html('<i class="bi bi-sun-fill"></i> Claro');
            $(this).removeClass('btn-outline-dark').addClass('btn-outline-light');
        } else {
            $(this).html('<i class="bi bi-moon-stars-fill"></i> Tema');
            $(this).removeClass('btn-outline-light').addClass('btn-outline-dark');
        }
    });

    // 2. EVENTO: Animación al desplazarse (Scroll)
    $(window).scroll(function() {
        $('.fade-section').each(function() {
            var bottom_of_object = $(this).offset().top + $(this).outerHeight() * 0.3;
            var bottom_of_window = $(window).scrollTop() + $(window).height();

            if (bottom_of_window > bottom_of_object) {
                $(this).addClass('fade-in-visible');
            }
        });
    });

    // 3. EVENTO: Validación de Formulario y Cambio de color botón
    $('#contact-form').on('submit', function(e) {
        e.preventDefault(); // Evitar envío real para la demo
        
        var email = $('#email').val();
        var mensaje = $('#mensaje').val();
        var valid = true;

        // Validación simple de email
        if(email.length < 5 || !email.includes('@')) {
            $('#emailError').removeClass('d-none');
            $('#email').addClass('is-invalid');
            valid = false;
        } else {
            $('#emailError').addClass('d-none');
            $('#email').removeClass('is-invalid');
        }

        if(valid) {
            // Efecto visual: cambiar color del botón al enviar con éxito
            $('#btn-enviar')
                .text('¡Enviado!')
                .removeClass('btn-primary')
                .addClass('btn-success');
            
            alert('Gracias por contactarme. (Simulación de envío)');
        }
    });
    
    // Disparar evento scroll al cargar para mostrar elementos visibles
    $(window).trigger('scroll');
});