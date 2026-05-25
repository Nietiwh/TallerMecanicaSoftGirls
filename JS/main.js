// ===== FUNCIONALIDADES PRINCIPALES =====

// 1. SLIDER AUTOMÁTICO PARA BANNERES
function inicializarSlider() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    let indiceActual = 0;
    
    function mostrarSlide(indice) {
        slides.forEach((slide, i) => {
            slide.classList.remove('activo');
            if (i === indice) {
                slide.classList.add('activo');
            }
        });
    }
    
    function siguiente() {
        indiceActual = (indiceActual + 1) % slides.length;
        mostrarSlide(indiceActual);
    }
    
    // Cambiar slide cada 5 segundos
    setInterval(siguiente, 5000);
    
    // Mostrar el primer slide
    mostrarSlide(0);
}

// 2. MODALES INTERACTIVOS
function abrirModal(servicio) {
    const modal = document.getElementById('modalServicio');
    const titulo = document.getElementById('modalTitulo');
    const contenido = document.getElementById('modalContenido');
    
    const servicios = {
        mantenimiento: {
            titulo: 'SERVICIO DE MANTENIMIENTO',
            contenido: `
                <p><strong>Descripción completa:</strong></p>
                <p>Nuestro servicio de mantenimiento integral incluye:</p>
                <ul class="lista-servicios">
                    <li>✓ Cambio de aceite y filtros de aire</li>
                    <li>✓ Revisión de sistema de frenado (pastillas y discos)</li>
                    <li>✓ Inspección de suspensión y dirección</li>
                    <li>✓ Alineación y balanceo de llantas</li>
                    <li>✓ Escaneo computarizado preventivo</li>
                    <li>✓ Revisión de fluidos (refrigerante, líquido de frenos)</li>
                </ul>
                <p><strong>Precio aproximado:</strong> Desde $150,000 COP</p>
                <p><strong>Duración:</strong> 2-3 horas</p>
                <button class="btn btn-custom" onclick="agendar()">Agendar cita</button>
            `
        },
        diagnostico: {
            titulo: 'SERVICIO DIAGNÓSTICO ELECTRÓNICO',
            contenido: `
                <p><strong>Descripción completa:</strong></p>
                <p>Utilizamos tecnología de última generación para diagnosticar problemas:</p>
                <ul class="lista-servicios">
                    <li>✓ Lectura de códigos de error (Check Engine)</li>
                    <li>✓ Diagnóstico de módulos de control electrónico</li>
                    <li>✓ Revisión del sistema de inyección</li>
                    <li>✓ Optimización de consumo de combustible</li>
                    <li>✓ Reporte detallado en digital</li>
                    <li>✓ Asesoría técnica personalizada</li>
                </ul>
                <p><strong>Precio aproximado:</strong> Desde $80,000 COP</p>
                <p><strong>Duración:</strong> 1-2 horas</p>
                <button class="btn btn-custom" onclick="agendar()">Agendar cita</button>
            `
        },
        alistamiento: {
            titulo: 'ALISTAMIENTO TÉCNICO-MECÁNICA',
            contenido: `
                <p><strong>Descripción completa:</strong></p>
                <p>Preparamos tu vehículo para pasar la revisión técnico-mecánica:</p>
                <ul class="lista-servicios">
                    <li>✓ Revisión de luces (delanteras, traseras, freno)</li>
                    <li>✓ Inspección de estado de llantas</li>
                    <li>✓ Detección de fugas de aceite y fluidos</li>
                    <li>✓ Medición de emisión de gases</li>
                    <li>✓ Prueba de frenado bajo normativa legal</li>
                    <li>✓ Ajustes necesarios en el acto</li>
                </ul>
                <p><strong>Precio aproximado:</strong> Desde $120,000 COP</p>
                <p><strong>Duración:</strong> 1.5-2 horas</p>
                <button class="btn btn-custom" onclick="agendar()">Agendar cita</button>
            `
        }
    };
    
    const servicio_info = servicios[servicio];
    if (servicio_info) {
        titulo.textContent = servicio_info.titulo;
        contenido.innerHTML = servicio_info.contenido;
        modal.style.display = 'block';
    }
}

function cerrarModal() {
    const modal = document.getElementById('modalServicio');
    modal.style.display = 'none';
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('modalServicio');
    if (modal && event.target === modal) {
        modal.style.display = 'none';
    }
}

// 3. BUSCADOR DE NOTICIAS
function filtrarNoticias(categoria) {
    const noticias = document.querySelectorAll('.noticia');
    
    noticias.forEach(noticia => {
        if (categoria === 'todas') {
            noticia.style.display = 'block';
        } else {
            const etiqueta = noticia.querySelector('.etiqueta');
            if (etiqueta && etiqueta.textContent.toLowerCase().includes(categoria.toLowerCase())) {
                noticia.style.display = 'block';
            } else {
                noticia.style.display = 'none';
            }
        }
    });
}

// 4. EXPANDIR/CONTRAER NOTICIAS
function toggleNoticia(elemento) {
    const contenido = elemento.querySelector('.contenido-expandible');
    const boton = elemento.querySelector('.btn-expandir');
    
    if (contenido && boton) {
        if (contenido.style.display === 'none') {
            contenido.style.display = 'block';
            boton.textContent = 'Leer menos';
        } else {
            contenido.style.display = 'none';
            boton.textContent = 'Leer más';
        }
    }
}

// 5. FORMULARIO DE AGENDAMIENTO
function agendar() {
    alert('Te redirigiremos al formulario de agendamiento');
    window.location.href = '../HTML/contacto.html';
}

// 6. ANIMAR ELEMENTOS AL SCROLL
function animarAlScroll() {
    const elementos = document.querySelectorAll('.animar-entrada');
    
    const observador = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'deslizar-arriba 0.6s ease forwards';
                observador.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    elementos.forEach(elemento => {
        observador.observe(elemento);
    });
}

// 7. CARRUSEL DE TESTIMONIOS
function inicializarCarruselTestimonios() {
    const testimonios = document.querySelectorAll('.testimonio');
    if (testimonios.length === 0) return;
    
    let actual = 0;
    
    function mostrar(indice) {
        testimonios.forEach((t, i) => {
            t.style.display = i === indice ? 'block' : 'none';
        });
    }
    
    function siguiente() {
        actual = (actual + 1) % testimonios.length;
        mostrar(actual);
    }
    
    function anterior() {
        actual = (actual - 1 + testimonios.length) % testimonios.length;
        mostrar(actual);
    }
    
    // Asignar funciones globales para los botones
    window.siguienteTestimonio = siguiente;
    window.anteriorTestimonio = anterior;
    
    // Mostrar el primero
    mostrar(0);
    
    // Auto-cambiar cada 6 segundos
    setInterval(siguiente, 6000);
}

// 8. CONTADOR DE ESTADÍSTICAS
function animarContadores() {
    const contadores = document.querySelectorAll('.contador');
    
    contadores.forEach(contador => {
        const objetivo = parseInt(contador.dataset.objetivo) || 0;
        const duracion = 2000; // 2 segundos
        const incremento = objetivo / (duracion / 50);
        let actual = 0;
        
        const intervalo = setInterval(() => {
            actual += incremento;
            if (actual >= objetivo) {
                contador.textContent = objetivo + '+';
                clearInterval(intervalo);
            } else {
                contador.textContent = Math.floor(actual) + '+';
            }
        }, 50);
    });
}

// 9. INICIALIZACIÓN AL CARGAR LA PÁGINA
document.addEventListener('DOMContentLoaded', function() {
    inicializarSlider();
    inicializarCarruselTestimonios();
    animarAlScroll();
    
    // Animar contadores cuando se vean en pantalla
    const seccionEstadisticas = document.querySelector('.seccion-estadisticas');
    if (seccionEstadisticas) {
        const observador = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animarContadores();
                observador.unobserve(seccionEstadisticas);
            }
        });
        observador.observe(seccionEstadisticas);
    }
    
    // Aquí puedes agregar más inicializaciones
    console.log('✅ Sistema de Taller de Mecánica cargado correctamente');
});

// 10. SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
    enlace.addEventListener('click', function(e) {
        e.preventDefault();
        const destino = document.querySelector(this.getAttribute('href'));
        if (destino) {
            destino.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
