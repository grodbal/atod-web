document.addEventListener('DOMContentLoaded', () => {

    // ===== EFECTO SCROLL =====
    const header = document.getElementById('mainHeader');
    const scrollThreshold = 50;

    function handleScroll() {
        if (window.scrollY > scrollThreshold) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll);
    // Ejecutar al cargar por si ya hay scroll
    handleScroll();

    // ===== MENÚ MÓVIL =====
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.getElementById('navMenu');
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

    mobileToggle.addEventListener('click', () => {
        const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
        mobileToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');

        const lines = mobileToggle.querySelectorAll('.hamburger-line');
        if (navMenu.classList.contains('active')) {
            lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            lines[1].style.opacity = '0';
            lines[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            lines[0].style.transform = 'none';
            lines[1].style.opacity = '1';
            lines[2].style.transform = 'none';
        }
    });

    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const parent = toggle.closest('.has-dropdown');
            const dropdown = parent.querySelector('.dropdown-menu');
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

            toggle.setAttribute('aria-expanded', !isExpanded);
            dropdown.classList.toggle('show');
        });
    });

    const subItems = document.querySelectorAll('.dropdown-item.has-sub > a');
    subItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (window.innerWidth <= 1200) {
                e.preventDefault();
                const subDropdown = item.nextElementSibling;
                subDropdown.classList.toggle('show');
            }
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.main-nav')) {
            navMenu.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');

            const lines = mobileToggle.querySelectorAll('.hamburger-line');
            lines[0].style.transform = 'none';
            lines[1].style.opacity = '1';
            lines[2].style.transform = 'none';
        }
    });

    // ===== RESALTAR PÁGINA ACTIVA =====
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });


    //=========================================================================================================
    // BANNER PRINCIPAL
    class BannerSlider {
        constructor() {
            this.slides = document.querySelectorAll('.slide');
            this.indicators = document.querySelectorAll('.indicator');
            this.prevBtn = document.querySelector('.slider-btn-prev');
            this.nextBtn = document.querySelector('.slider-btn-next');
            this.sliderContainer = document.querySelector('.slider-container');
            this.currentSlide = 0;
            this.totalSlides = this.slides.length;
            this.autoPlayInterval = null;
            this.autoPlayDelay = 3000;
            
            // Solo inicializar si hay slides y contenedor
            if (this.totalSlides > 0 && this.sliderContainer) {
                this.init();
            }
        }

        init() {
            this.bindEvents();
            this.startAutoPlay();
            this.updateSlide(0);
            
            this.sliderContainer.addEventListener('mouseenter', () => this.stopAutoPlay());
            this.sliderContainer.addEventListener('mouseleave', () => this.startAutoPlay());
            
            this.addTouchSupport();
            this.addKeyboardSupport();
        }

        bindEvents() {
            if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prevSlide());
            if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.nextSlide());
            
            this.indicators.forEach((indicator, index) => {
                indicator.addEventListener('click', () => this.goToSlide(index));
            });
            
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) {
                    this.stopAutoPlay();
                } else {
                    this.startAutoPlay();
                }
            });
        }

        updateSlide(index) {
            if (index < 0 || index >= this.totalSlides) return;
            
            // Validar que existan los elementos antes de quitar clases
            if (this.slides[this.currentSlide]) {
                this.slides[this.currentSlide].classList.remove('active');
            }
            if (this.indicators[this.currentSlide]) {
                this.indicators[this.currentSlide].classList.remove('active');
                this.indicators[this.currentSlide].setAttribute('aria-selected', 'false');
            }
            
            this.currentSlide = index;
            
            if (this.slides[this.currentSlide]) {
                this.slides[this.currentSlide].classList.add('active');
            }
            if (this.indicators[this.currentSlide]) {
                this.indicators[this.currentSlide].classList.add('active');
                this.indicators[this.currentSlide].setAttribute('aria-selected', 'true');
            }
            
            this.lazyLoadImages();
            this.announceSlideChange();
            this.preloadNextImage(this.currentSlide, this.totalSlides); // Añadido: activar precarga
        }

        nextSlide() {
            const nextIndex = (this.currentSlide + 1) % this.totalSlides;
            this.updateSlide(nextIndex);
        }

        prevSlide() {
            const prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
            this.updateSlide(prevIndex);
        }

        goToSlide(index) {
            this.updateSlide(index);
        }

        startAutoPlay() {
            this.stopAutoPlay();
            if (this.totalSlides > 1) { // No autoplay si solo hay 1 slide
                this.autoPlayInterval = setInterval(() => this.nextSlide(), this.autoPlayDelay);
            }
        }

        stopAutoPlay() {
            if (this.autoPlayInterval) {
                clearInterval(this.autoPlayInterval);
                this.autoPlayInterval = null;
            }
        }

        lazyLoadImages() {
            const currentSlide = this.slides[this.currentSlide];
            if (!currentSlide) return;
            
            const img = currentSlide.querySelector('img');
            if (img && img.hasAttribute('data-src')) {
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
            }
        }

        // Movida dentro de la clase para mejor encapsulación
        preloadNextImage(currentIndex, totalSlides) {
            const nextIndex = (currentIndex + 1) % totalSlides;
            const nextSlide = this.slides[nextIndex];
            if (nextSlide) {
                const nextImg = nextSlide.querySelector('img');
                if (nextImg && nextImg.dataset.src) {
                    const tempImg = new Image();
                    tempImg.src = nextImg.dataset.src;
                }
            }
        }

        addTouchSupport() {
            let touchStartX = 0;
            let touchEndX = 0;
            
            this.sliderContainer.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });
            
            this.sliderContainer.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                this.handleSwipe(touchStartX, touchEndX);
            }, { passive: true });
        }

        handleSwipe(startX, endX) {
            const swipeThreshold = 50;
            const diff = startX - endX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
        }

        addKeyboardSupport() {
            document.addEventListener('keydown', (e) => {
                // Evitar conflicto si el usuario está escribiendo en un input
                if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

                const banner = document.querySelector('.hero-banner');
                if (!banner) return;
                
                const bannerInView = banner.getBoundingClientRect().top < window.innerHeight && 
                                   banner.getBoundingClientRect().bottom > 0;
                
                if (!bannerInView) return;
                
                switch(e.key) {
                    case 'ArrowLeft':
                        e.preventDefault();
                        this.prevSlide();
                        break;
                    case 'ArrowRight':
                        e.preventDefault();
                        this.nextSlide();
                        break;
                    case ' ':
                    case 'Enter':
                        // No anular la activación de enlaces, botones y otros controles
                        if (e.target.closest('a, button, select, summary, [tabindex]')) return;
                        e.preventDefault();
                        const servicios = document.querySelector('#servicios');
                        if (servicios) servicios.scrollIntoView({ behavior: 'smooth' });
                        break;
                }
            });
        }

        announceSlideChange() {
            let announcement = document.getElementById('slide-announcement');
            
            if (!announcement) {
                announcement = document.createElement('div');
                announcement.id = 'slide-announcement';
                announcement.setAttribute('aria-live', 'polite');
                announcement.setAttribute('aria-atomic', 'true');
                announcement.style.cssText = 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;';
                document.body.appendChild(announcement);
            }
            
            // Corregido: Validar si existe .slide-title antes de leer textContent
            const titleEl = this.slides[this.currentSlide].querySelector('.slide-title');
            const slideTitle = titleEl ? titleEl.textContent : `Slide ${this.currentSlide + 1}`;
            announcement.textContent = `Slide ${this.currentSlide + 1} de ${this.totalSlides}: ${slideTitle}`;
        }
    }

    // Inicializar el slider
    const slider = new BannerSlider();
    if (slider.totalSlides > 0) {
        window.bannerSlider = slider;
        console.log('✅ Banner slider inicializado correctamente');
    }

    // Optimización de rendimiento (Dentro del DOMContentLoaded)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('loaded');
                    observer.unobserve(entry.target);
                }
            });
        });
        document.querySelectorAll('.slide img').forEach(img => imageObserver.observe(img));
    }

//=============================================================================================================
//SOBRE NOSOTROS
 // ===== PARTICLE FIELD (subtle background) =====
    (function() {
      const canvas = document.getElementById('particle-canvas');
      if (!canvas) return;
      const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const ctx = canvas.getContext('2d', { alpha: true });
      let w = 0, h = 0, dpr = 1;
      function resize() {
        dpr = Math.min(devicePixelRatio || 1, 2);
        w = canvas.width = innerWidth * dpr;
        h = canvas.height = innerHeight * dpr;
        canvas.style.width = innerWidth + 'px';
        canvas.style.height = innerHeight + 'px';
      }
      resize();
      addEventListener('resize', resize);
      const COUNT = innerWidth < 768 ? 450 : 900;
      const particles = [];
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * w, y: Math.random() * h,
          z: Math.random() * 0.8 + 0.2,
          ox: Math.random() * Math.PI * 2, oy: Math.random() * Math.PI * 2,
          color: Math.random() < 0.12 ? 'cyan' : 'white',
        });
      }
      const mouse = { x: 0, y: 0 };
      addEventListener('mousemove', e => {
        mouse.x = (e.clientX / innerWidth - 0.5) * 2;
        mouse.y = (e.clientY / innerHeight - 0.5) * 2;
      });
      let time = 0, visible = true;
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => visible = e.isIntersecting);
      });
      io.observe(canvas);
      function draw() {
        requestAnimationFrame(draw);
        if (!visible || reduceMotion) return;
        time += 0.016;
        ctx.clearRect(0, 0, w, h);
        const driftX = mouse.x * 30 * dpr;
        const driftY = mouse.y * 30 * dpr;
        for (let p of particles) {
          const dx = Math.sin(time * 0.3 + p.ox) * 20 * dpr * p.z + driftX * p.z;
          const dy = Math.cos(time * 0.25 + p.oy) * 20 * dpr * p.z + driftY * p.z;
          const px = p.x + dx, py = p.y + dy;
          const alpha = (0.4 + 0.4 * Math.sin(time * 0.5 + p.ox)) * p.z;
          const size = p.z * (p.color === 'cyan' ? 2.2 : 1.4) * dpr;
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fillStyle = p.color === 'cyan'
            ? `rgba(0, 212, 255, ${alpha * 0.7})`
            : `rgba(255, 255, 255, ${alpha * 0.5})`;
          ctx.fill();
        }
      }
      draw();
    })();

    // ===== IMAGE REVEAL (very soft, staggered) =====
    (function() {
      const imagesEl = document.getElementById('about-images');
      if (!imagesEl) return;
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            imagesEl.classList.add('is-in');
            obs.disconnect();
          }
        });
      }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });
      obs.observe(imagesEl);
    })();

    // ===== CONTENT REVEAL (staggered) =====
    (function() {
      const items = document.querySelectorAll('.about-content .reveal');
      const obs = new IntersectionObserver(entries => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = Array.from(items).indexOf(e.target);
            setTimeout(() => e.target.classList.add('is-in'), idx * 130);
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
      items.forEach(el => obs.observe(el));
    })();

    // ===== PROGRESS BARS (functional + counter) =====
    (function() {
      const items = document.querySelectorAll('.progress-item');
      if (!items.length) return;

      const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const item = e.target;
            const percent = parseInt(item.dataset.percent, 10);
            const fill = item.querySelector('.progress-fill');
            const counter = item.querySelector('.counter');
            const bar = item.querySelector('.progress-bar');

            // Trigger CSS width transition
            requestAnimationFrame(() => {
              fill.style.width = percent + '%';
            });

            // Update aria-valuenow progressively
            if (bar) bar.setAttribute('aria-valuenow', percent);

            // Animate numeric counter (synced with bar duration)
            const duration = 1800;
            const start = performance.now();
            function tick(now) {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              const eased = easeOutCubic(progress);
              const value = Math.round(eased * percent);
              counter.textContent = value;
              if (progress < 1) requestAnimationFrame(tick);
              else counter.textContent = percent;
            }
            requestAnimationFrame(tick);

            item.classList.add('is-in');
            obs.unobserve(item);
          }
        });
      }, { threshold: 0.35, rootMargin: '0px 0px -5% 0px' });

      items.forEach(item => obs.observe(item));
    })();

//=============================================================================================================
//CONTADOR IMAGENES
    (function() {
      const counters = document.querySelectorAll('.atod-counter__number');
      let started = false;

      function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const duration = 2000;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Easing ease-out cúbico
          const ease = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(ease * target);
          el.textContent = current.toLocaleString('es-ES');
          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            el.textContent = target.toLocaleString('es-ES');
          }
        }
        requestAnimationFrame(update);
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !started) {
            started = true;
            counters.forEach((counter, index) => {
              setTimeout(() => animateCounter(counter), index * 200);
            });
            observer.disconnect();
          }
        });
      }, { threshold: 0.4 });

      const section = document.querySelector('.atod-stats');
      if (section) observer.observe(section);
    })();
  
    //========================================================================================================
     
    (function() {
      const track = document.getElementById('cardsTrack');
      if (!track) return;

      var servicios = [
        
        
        
      ];

      function crearCard(s) {
        var article = document.createElement('article');
        article.className = 'card-marquee';
        article.setAttribute('role', 'listitem');
        article.innerHTML =
          '<figure class="card-marquee__figure">' +
            '<img src="' + s.img + '" alt="' + s.titulo + '" loading="lazy">' +
          '</figure>' +
          '<div class="card-marquee__body">' +
            '<h3>' + s.titulo + '</h3>' +
            '<p>' + s.texto + '</p>' +
            '<a href="' + s.link + '" class="card-marquee__btn" aria-label="Ver más sobre ' + s.titulo + '">' +
              'Ver más' +
              '<svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>' +
            '</a>' +
          '</div>';
        return article;
      }

      // Crear las 6 cards originales
      servicios.forEach(function(s) {
        track.appendChild(crearCard(s));
      });

      // Duplicar para loop infinito sin salto brusco
      var originales = Array.from(track.children);
      originales.forEach(function(card) {
        track.appendChild(card.cloneNode(true));
      });
    })();
  
//=============================================================================================================
// CARRUSEL-LOGO
(function(listaMarcas) {
  const track = document.getElementById('marquesinaTrack');
  // Validamos que el track exista y que la lista de marcas sea un array válido
  if (!track || !Array.isArray(listaMarcas)) return;

  const fragment = document.createDocumentFragment();

  // 1. Crear los logos originales en memoria
  listaMarcas.forEach(function(nombre) {
    const div = document.createElement('div');
    div.className = 'marcas-atod__logo';
    // Se remueve role="listitem" y aria-label redundantes; el alt de la imagen es suficiente
    div.innerHTML = `<img src="img/imagens_logos_SEO/logo-adec.jpg" alt="${nombre}" loading="lazy" width="150" height="80">`;
    fragment.appendChild(div);
  });

  // 2. Duplicar en memoria para el loop infinito suave
  const clones = Array.from(fragment.children).map(item => item.cloneNode(true));
  clones.forEach(clon => fragment.appendChild(clon));

  // 3. Una única inyección al DOM (Evita 50 reflows individuales)
  track.appendChild(fragment);
})(typeof marcas !== 'undefined' ? marcas : []); // Pasamos 'marcas' de forma segura

//===========================================================================================================
// El newsletter se envia por Netlify Forms (formulario "newsletter"); ver el bloque de inicializacion inferior.

// Smooth scroll solo para enlaces internos (#) del footer
document.querySelectorAll('.footer-link').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Si NO empieza con '#', deja que el navegador abra el archivo .html normalmente
        if (!href.startsWith('#')) {
            return; 
        }

        e.preventDefault();
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            const menuToggle = document.getElementById('menu-toggle');
            const navMenu = document.getElementById('nav-menu');
            const header = document.querySelector('.header');
            
            if (menuToggle) menuToggle.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
            if (header) header.classList.remove('menu-open');
            
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            
            targetSection.classList.add('active');
            
            document.querySelectorAll('.nav-link').forEach(navLink => {
                navLink.classList.remove('active');
                if (navLink.getAttribute('href') === href) {
                    navLink.classList.add('active');
                }
            });
            
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
});

// Analytics para el newsletter (opcional)
function trackNewsletterEvent(eventType, email) {
    // En producción, aquí se enviaría a Google Analytics o similar
    console.log('Newsletter Event:', {
        event: eventType,
        email: email,
        timestamp: new Date().toISOString()
    });
}

    //=========================================================================================================
    // BOTON SUBIR
    const btnSubir = document.getElementById('btnSubir');
    if (btnSubir) {
        function toggleBtn() {
            if (window.scrollY > 300) {
                btnSubir.classList.add('visible');
            } else {
                btnSubir.classList.remove('visible');
            }
        }

        btnSubir.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        let ticking = false;
        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(function() {
                    toggleBtn();
                    ticking = false;
                });
                ticking = true;
            }
        });
        toggleBtn(); // Estado inicial
    }
});

//=================================================================================================================
// Animaciones de Scroll (Intersection Observer)
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    
                    // Si tiene elementos de timeline, hacerlos visibles
                    if (entry.target.classList.contains('reveal')) {
                        const timelineItems = entry.target.querySelectorAll('.timeline-item');
                        timelineItems.forEach((item, index) => {
                            setTimeout(() => {
                                item.classList.add('visible');
                            }, index * 200);
                        });
                    }
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach(el => {
            observer.observe(el);
        });

        // Animación de Contadores
        const counters = document.querySelectorAll('.counter[data-target]');
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = +counter.getAttribute('data-target');
                    let current = 0;
                    
                    const updateCounter = () => {
                        const increment = target / 50; // Velocidad de la animación
                        if (current < target) {
                            current += increment;
                            counter.innerText = Math.ceil(current);
                            setTimeout(updateCounter, 20);
                        } else {
                            counter.innerText = target + '+'; // Añade el signo de "+" al final
                        }
                    };
                    
                    updateCounter();
                    observer.unobserve(counter); // Dejar de observar una vez animado
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });

    // CONTACTO — Netlify Forms; el éxito solo se muestra después de una respuesta 2xx.
    const formContacto = document.getElementById('formContacto');
    const mensajeExito = document.getElementById('mensajeExito');
    const btnEnviar = document.getElementById('btnEnviar');
    const spinner = document.getElementById('spinner');
    const textoBtn = document.getElementById('textoBtn');

    if (formContacto) {
        const params = new URLSearchParams(window.location.search);
        const setValue = (name, value) => {
            const field = formContacto.elements.namedItem(name);
            if (field && value) field.value = value;
        };
        setValue('pagina_origen', window.location.pathname);
        setValue('utm_source', params.get('utm_source'));
        setValue('utm_medium', params.get('utm_medium'));
        setValue('utm_campaign', params.get('utm_campaign'));
        setValue('utm_content', params.get('utm_content'));
        setValue('utm_term', params.get('utm_term'));

        // Página de ATOD desde la que se llegó al formulario (curso o servicio)
        if (document.referrer) {
            const origen = new URL(document.referrer);
            const pagina = origen.pathname.split('/').pop().replace(/\.html$/, '').toLowerCase();
            if (origen.origin === window.location.origin) {
                if (/^curso-/.test(pagina)) setValue('curso_interes', pagina);
                else if (/^(servicio|reparacion|retapizado)-/.test(pagina)) setValue('servicio_interes', pagina);
            }
        }

        formContacto.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (!formContacto.checkValidity()) {
                formContacto.reportValidity();
                return;
            }
            if (formContacto.dataset.submitting === 'true') return;
            formContacto.dataset.submitting = 'true';
            const errorPrevio = document.getElementById('mensajeErrorContacto');
            if (errorPrevio) errorPrevio.hidden = true;
            btnEnviar.disabled = true;
            spinner.style.display = 'block';
            textoBtn.textContent = 'Enviando...';

            try {
                const response = await fetch(formContacto.action || window.location.pathname, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(new FormData(formContacto)).toString()
                });
                if (!response.ok) throw new Error(`Netlify Forms respondió ${response.status}`);
                formContacto.style.display = 'none';
                if (mensajeExito) mensajeExito.classList.add('activo');
                if (typeof window.atodTrack === 'function') {
                    window.atodTrack('generate_lead', {
                        form_name: formContacto.getAttribute('name') || formContacto.id || 'contacto',
                        lead_source: 'website'
                    });
                }
                formContacto.reset();
            } catch (error) {
                console.error('No fue posible enviar el formulario:', error);
                const errorMessage = document.getElementById('mensajeErrorContacto');
                if (errorMessage) {
                    errorMessage.textContent = 'No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo nuevamente.';
                    errorMessage.hidden = false;
                }
                btnEnviar.disabled = false;
                spinner.style.display = 'none';
                textoBtn.textContent = 'Intentar nuevamente';
                formContacto.dataset.submitting = 'false';
            }
        });
    }

    // Buscador del blog: busca en el texto de los artículos enlazados en «Post Recientes».
    document.querySelectorAll('.search-form').forEach((form) => {
        const normalizar = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const resultados = document.getElementById('searchResults');
            const termino = normalizar(form.querySelector('.search-input').value.trim());
            if (!resultados) return;
            if (!termino) {
                resultados.textContent = 'Escribe un término de búsqueda.';
                return;
            }
            resultados.textContent = 'Buscando...';
            try {
                const enlaces = Array.from(document.querySelectorAll('.recent-post a'));
                const textos = await Promise.all(enlaces.map(async (enlace) => {
                    const respuesta = await fetch(enlace.href);
                    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
                    const pagina = new DOMParser().parseFromString(await respuesta.text(), 'text/html');
                    const articulo = pagina.querySelector('.article-content');
                    return normalizar(`${enlace.textContent} ${articulo ? articulo.textContent : ''}`);
                }));
                const hallados = enlaces.filter((enlace, i) => textos[i].includes(termino));
                resultados.textContent = hallados.length ? '' : 'No se encontraron artículos.';
                hallados.forEach((enlace) => {
                    const fila = document.createElement('p');
                    const copia = document.createElement('a');
                    copia.href = enlace.href;
                    copia.textContent = enlace.textContent;
                    fila.appendChild(copia);
                    resultados.appendChild(fila);
                });
            } catch (error) {
                console.error('Buscador del blog:', error);
                resultados.textContent = 'No se pudo completar la búsqueda. Inténtalo nuevamente.';
            }
        });
    });

    // Newsletter: Netlify Forms (formulario "newsletter"). El aviso a info@atod.com.pe se configura en el panel de Netlify.
    document.querySelectorAll('.newsletter-form').forEach((form) => {
        const status = form.querySelector('.newsletter-status');
        const submit = form.querySelector('button[type="submit"]');
        const origen = form.elements.namedItem('pagina_origen');
        if (origen) origen.value = window.location.pathname;

        const mostrar = (mensaje, tipo) => {
            if (!status) return;
            status.textContent = mensaje;
            status.className = 'newsletter-status newsletter-status--' + tipo;
        };

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }
            if (form.dataset.submitting === 'true') return;
            form.dataset.submitting = 'true';
            if (submit) submit.disabled = true;
            mostrar('Enviando...', 'info');

            try {
                const response = await fetch(form.getAttribute('action') || '/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(new FormData(form)).toString()
                });
                if (!response.ok) throw new Error('Netlify Forms respondió ' + response.status);
                form.reset();
                if (origen) origen.value = window.location.pathname;
                mostrar('¡Gracias, te has suscrito correctamente.', 'ok');
            } catch (error) {
                console.error('No fue posible enviar la suscripción:', error);
                mostrar('No pudimos completar la suscripción. Inténtalo nuevamente.', 'error');
            } finally {
                form.dataset.submitting = 'false';
                if (submit) submit.disabled = false;
            }
        });
    });

    // Normaliza contactos visibles y enlaces telefónicos desde la configuración central.
    if (window.ATOD_CONFIG) {
        const pageName = document.querySelector('h1')?.textContent.trim() || document.title;
        const pathName = window.location.pathname.toLowerCase();
        const courseNames = {
            'curso-unidad-odontologica.html': 'Reparación y Mantenimiento de Unidades Odontológicas',
            'curso-reparacion-pieza-mano.html': 'Reparación de Piezas de Mano',
            'curso-compresora-dental.html': 'Mantenimiento y Reparación de Compresoras',
            'curso-perifericos.html': 'Reparación de Equipos Periféricos',
            'curso-diseno-tecnico-ergonomia.html': 'Diseño Técnico y Ergonomía de Consultorios Dentales',
            'curso-programa-integral.html': 'Programa Integral: Especialista en Equipamiento Dental, Diseño e Infraestructura'
        };
        const currentCourse = Object.entries(courseNames).find(([file]) => pathName.endsWith(file))?.[1]
            || (pathName.includes('disen') ? courseNames['curso-diseno-tecnico-ergonomia.html'] : null);
        const whatsappMessage = currentCourse
            ? window.ATOD_CONFIG.messages.course(currentCourse)
            : window.ATOD_CONFIG.messages.service;

        document.querySelectorAll('[data-atod-phone]').forEach((node) => {
            node.textContent = window.ATOD_CONFIG.phoneDisplay;
            if (node.tagName === 'A') node.href = window.ATOD_CONFIG.phoneHref;
        });
        document.querySelectorAll('[data-atod-coverage]').forEach((node) => {
            node.textContent = window.ATOD_CONFIG.coverage;
        });
        document.querySelectorAll('[data-atod-email]').forEach((node) => {
            node.textContent = window.ATOD_CONFIG.email;
            if (node.tagName === 'A') node.href = window.ATOD_CONFIG.emailHref;
        });
        document.querySelectorAll('[data-atod-facebook]').forEach((node) => {
            if (window.ATOD_CONFIG.social.facebook) node.href = window.ATOD_CONFIG.social.facebook;
        });
        document.querySelectorAll('[data-atod-whatsapp]').forEach((node) => {
            const message = node.dataset.message || whatsappMessage;
            node.href = window.atodWhatsAppUrl(message);
            node.target = '_blank';
            node.rel = 'noopener';
        });

        document.querySelectorAll('.plan__cta, .card-boton[href="#"]').forEach((node) => {
            node.href = window.atodWhatsAppUrl(
                node.classList.contains('plan__cta')
                    ? `${window.ATOD_CONFIG.messages.plan} Plan: ${node.dataset.plan || 'seleccionado'}.`
                    : whatsappMessage
            );
            node.target = '_blank';
            node.rel = 'noopener';
        });

    }

//=========================================================================================================================

