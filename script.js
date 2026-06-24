        // Menu mobile
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');
        const navOverlay = document.getElementById('navOverlay');
        const navbar = document.getElementById('navbar');

        function toggleMenu() {
            navMenu.classList.toggle('active');
            navOverlay.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        }

        navToggle.addEventListener('click', toggleMenu);
        navOverlay.addEventListener('click', toggleMenu);

        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });

        // Hero Slides data
        const slides = [
            { text: "État de sérénité totale", image: 0 },
            { text: "Intimité et élégance", image: 1 },
            { text: "Chantez, dansez, vibrez", image: 2 },
            { text: "Le dimanche en terrasse", image: 3 },
            { text: "Vos moments, notre scène", image: 4 },
            { text: "Les enfants s'amusent, vous vous détendez", image: 5 }
        ];

        let currentSlide = 0;
        const sliderText = document.getElementById('sliderText');
        const dots = document.querySelectorAll('.hero-dot');
        const bgSlides = document.querySelectorAll('.hero-slide');
        let slideInterval;

        function goToSlide(index) {
            sliderText.classList.add('fade');

            setTimeout(() => {
                currentSlide = index;
                sliderText.textContent = slides[index].text;
                sliderText.classList.remove('fade');

                dots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === index);
                });

                bgSlides.forEach((slide, i) => {
                    slide.classList.toggle('active', i === index);
                });
            }, 300);
        }

        function nextSlide() {
            const next = (currentSlide + 1) % slides.length;
            goToSlide(next);
        }

        function startSlider() {
            slideInterval = setInterval(nextSlide, 5000);
        }

        function stopSlider() {
            clearInterval(slideInterval);
        }

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                stopSlider();
                goToSlide(parseInt(dot.dataset.index));
                startSlider();
            });
        });

        startSlider();
        
                // ===== SLIDER ESPACES =====
        const sliderWrapper = document.getElementById('sliderWrapper');
        const sliderDots = document.querySelectorAll('.slider-dot');
        const cards = document.querySelectorAll('.space-card');

        // Fonction d'expansion des cartes
        function toggleExpand(card) {
            const allCards = document.querySelectorAll('.space-card');
            const isExpanded = card.classList.contains('expanded');

            // Ferme toutes les cartes
            allCards.forEach(c => c.classList.remove('expanded'));

            // Ouvre si elle n'était pas déjà ouverte
            if (!isExpanded) {
                card.classList.add('expanded');
                // Scroll doux vers la carte
                card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        }

        // Synchronisation des dots avec le scroll
        if (sliderWrapper) {
            sliderWrapper.addEventListener('scroll', () => {
                const scrollLeft = sliderWrapper.scrollLeft;
                const cardWidth = cards[0]?.offsetWidth + 20 || 360; // gap
                const activeIndex = Math.round(scrollLeft / cardWidth);

                sliderDots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === activeIndex);
                });
            });

            // Click sur les dots
            sliderDots.forEach(dot => {
                dot.addEventListener('click', () => {
                    const index = parseInt(dot.dataset.index);
                    const card = cards[index];
                    if (card) {
                        card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                    }
                });
            });
        }
        
                // ===== SECTION SPECIALITES =====
        function toggleCategory(card) {
            const allCards = document.querySelectorAll('.category-card');
            const isExpanded = card.classList.contains('expanded');

            // Ferme toutes les cartes
            allCards.forEach(c => c.classList.remove('expanded'));

            // Ouvre si pas déjà ouverte
            if (!isExpanded) {
                card.classList.add('expanded');
                // Scroll doux vers la carte
                setTimeout(() => {
                    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        }
                // ===== SECTION GALERIE - Lightbox =====
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                const src = img.getAttribute('src');
                const alt = img.getAttribute('alt');
                
                // Créer la lightbox
                const lightbox = document.createElement('div');
                lightbox.style.cssText = `
                    position: fixed;
                    inset: 0;
                    background: rgba(0,0,0,0.92);
                    backdrop-filter: blur(20px);
                    z-index: 9999;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                    opacity: 0;
                    animation: fadeIn 0.3s ease forwards;
                    cursor: pointer;
                `;
                
                // Contenu
                lightbox.innerHTML = `
                    <div style="max-width: 90vw; max-height: 90vh; position: relative;">
                        <img src="${src}" alt="${alt}" style="max-width: 100%; max-height: 90vh; border-radius: 16px; object-fit: contain; box-shadow: 0 40px 120px rgba(0,0,0,0.6);">
                        <button style="position: absolute; top: -3rem; right: 0; background: none; border: none; color: white; font-size: 2rem; cursor: pointer; transition: 0.2s; opacity: 0.6;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.6'">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `;
                
                document.body.appendChild(lightbox);
                document.body.style.overflow = 'hidden';
                
                // Fermer au clic
                lightbox.addEventListener('click', (e) => {
                    if (e.target === lightbox) {
                        closeLightbox(lightbox);
                    }
                });
                
                // Fermer avec la touche Echap
                const escHandler = (e) => {
                    if (e.key === 'Escape') {
                        closeLightbox(lightbox);
                        document.removeEventListener('keydown', escHandler);
                    }
                };
                document.addEventListener('keydown', escHandler);
                
                // Bouton fermer
                const closeBtn = lightbox.querySelector('button');
                closeBtn.addEventListener('click', () => closeLightbox(lightbox));
            });
        });
        
        function closeLightbox(lightbox) {
            lightbox.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => {
                lightbox.remove();
                document.body.style.overflow = '';
            }, 300);
        }
        
        // Ajouter les animations keyframes si elles n'existent pas
        if (!document.getElementById('lightboxStyles')) {
            const styleSheet = document.createElement('style');
            styleSheet.id = 'lightboxStyles';
            styleSheet.textContent = `
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                @keyframes fadeOut {
                    from { opacity: 1; transform: scale(1); }
                    to { opacity: 0; transform: scale(0.95); }
                }
            `;
            document.head.appendChild(styleSheet);
        }

                // ===== SECTION PROGRAMME - Animation au scroll =====
        const dayCards = document.querySelectorAll('.day-card');
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, observerOptions);
        
        dayCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });

                // ===== SECTION PROGRAMME - Animation au scroll =====
        const programmeCards = document.querySelectorAll('.programme-card');
        
        const programmeObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 150);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        programmeCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            programmeObserver.observe(card);
        });

                // ===== SECTION ÉVÉNEMENTS - Vidéos =====
        function playVideo(container) {
            const video = container.querySelector('video');
            const cover = container.querySelector('.video-cover');
            const overlay = container.querySelector('.video-play-overlay');

            if (video.classList.contains('playing')) {
                video.pause();
                video.classList.remove('playing');
                cover.classList.remove('hidden');
                overlay.style.opacity = '1';
                overlay.style.pointerEvents = 'auto';
            } else {
                video.classList.add('playing');
                cover.classList.add('hidden');
                overlay.style.opacity = '0';
                overlay.style.pointerEvents = 'none';
                video.play().catch(e => console.log('Autoplay prevented:', e));
            }
        }

                // ===== SECTION AVIS - Animation au scroll =====
        const avisCards = document.querySelectorAll('.avis-card');
        
        const avisObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 150);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        avisCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            avisObserver.observe(card);
        });

                // ===== WHATSAPP FLOTTANT =====
        const whatsappFloat = document.getElementById('whatsappFloat');
        const hero = document.querySelector('.hero'); // Le hero est la première section

        function checkScroll() {
            if (hero) {
                const heroBottom = hero.getBoundingClientRect().bottom;
                if (heroBottom < 0) {
                    whatsappFloat.classList.add('visible');
                } else {
                    whatsappFloat.classList.remove('visible');
                }
            } else {
                // Si pas de hero, afficher après un certain scroll
                if (window.scrollY > 200) {
                    whatsappFloat.classList.add('visible');
                } else {
                    whatsappFloat.classList.remove('visible');
                }
            }
        }

        window.addEventListener('scroll', checkScroll);
        checkScroll();

                // ===== MODAL DE RÉSERVATION =====
        const modal = document.getElementById('reservationModal');
        const selectedSpaceInput = document.getElementById('selectedSpace');
        const dateInput = document.getElementById('dateReservation');

        // Définir la date minimale à aujourd'hui
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);

        // Ouvrir le modal
        function openModal(spaceName) {
            selectedSpaceInput.value = spaceName;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        // Fermer le modal
        function closeModal() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            document.getElementById('reservationForm').reset();
        }

        // Fermer en cliquant sur l'overlay
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Fermer avec la touche Echap
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });

        // Soumission du formulaire
        function submitReservation(event) {
            event.preventDefault();

            const form = document.getElementById('reservationForm');
            const formData = new FormData(form);

            const nom = formData.get('nom');
            const whatsapp = formData.get('whatsapp');
            const date = formData.get('date');
            const heure = formData.get('heure');
            const espace = formData.get('espace');
            const typeEvent = formData.get('type_evenement');
            const nbPersonnes = formData.get('nb_personnes');

            // Formater le message WhatsApp
            const message = `Bonjour Le Nirvana 👋

Je souhaite réserver un espace :

📌 Espace : ${espace}
👤 Nom : ${nom}
📱 WhatsApp : ${whatsapp}
📅 Date : ${date}
⏱️ Heure : ${heure}
🎉 Type d'événement : ${typeEvent}
🧑‍🧑‍🧒 Nombre de personnes : ${nbPersonnes}

Merci de me confirmer la disponibilité.`;

            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/2290163020202?text=${encodedMessage}`;

            // Ouvrir WhatsApp
            window.open(whatsappUrl, '_blank');

            // Fermer le modal après l'envoi
            closeModal();

            // Message de confirmation
            alert('✅ Votre demande a été envoyée avec succès ! Nous vous contacterons sous 24h.');
        }

            // ===== MODAL DE COMMANDE =====
        const commandModal = document.getElementById('commandModal');
        const cmdCategory = document.getElementById('cmdCategory');
        const cmdPlat = document.getElementById('cmdPlat');

        // Base de données des plats par catégorie
        const platsData = {
            'Entrees': [
                'Nems à la viande',
                'Beignets de crevettes croustillants',
                'Samoussas aux viandes épicées',
                'Soupe piquante de viande aux légumes frais',
                'Salade César',
                'Salade Composée Nirvana'
            ],
            "Mets d'Afrique": [
                "N'dolé",
                'Tchieboudienne',
                'I Kedjenou poulet',
                'Couscous'
            ],
            'Plats du terroir': [
                'Sauces royales (crincri, Assrokouin, Gombo, Mantindjan)',
                'Moyo poisson ou poulet',
                'Atassi',
                'Igname pilée et ses sauces',
                'Sauces tomates (poisson frais, Blôkôtô ou viande de mouton)'
            ],
            'Grillades & classiques': [
                'Poisson du jour braisé (sole, bar, dorade ou Tilapia)',
                'Poulet braisé mariné aux épices locales Suya',
                'Brochette de boeuf',
                'Poulet roti'
            ],
            "A la découverte des mets du monde": [
                'Salade d\'avocat crevettes',
                'Salade de saumon fumé',
                'Steak frites classique avec sauce au poivre',
                'Côtelettes d\'agneau avec légumes sautés à l\'ail',
                'Filets de poisson grillés avec pommes de terre sautées',
                'Tagliatelles aux fruits de mer sauce crémeuse',
                'Soupe de fruits de mer épicés (crevettes, calamars et gambas)'
            ],
            'Desserts': [
                'Boule de glace au sodabi',
                'Sorbet à la mangue',
                'Ananas flambés',
                'Moelleux au chocolat'
            ]
        };

        // Mettre à jour la liste des plats selon la catégorie sélectionnée
        function updatePlats() {
            if (!cmdCategory || !cmdPlat) return;
            
            const category = cmdCategory.value;
            cmdPlat.innerHTML = '<option value="">Sélectionnez un plat...</option>';

            if (category && platsData[category]) {
                platsData[category].forEach(plat => {
                    const option = document.createElement('option');
                    option.value = plat;
                    option.textContent = plat;
                    cmdPlat.appendChild(option);
                });
            }
        }

        // Ouvrir le modal de commande
        function openCommandModal() {
            if (!commandModal) return;
            
            commandModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Réinitialiser le formulaire
            const form = document.getElementById('commandForm');
            if (form) form.reset();
            
            if (cmdPlat) {
                cmdPlat.innerHTML = '<option value="">Sélectionnez d\'abord une catégorie</option>';
            }
        }

        // Fermer le modal de commande
        function closeCommandModal() {
            if (!commandModal) return;
            
            commandModal.classList.remove('active');
            document.body.style.overflow = '';
            
            const form = document.getElementById('commandForm');
            if (form) form.reset();
        }

        // Fermer en cliquant sur l'overlay
        if (commandModal) {
            commandModal.addEventListener('click', function(e) {
                if (e.target === commandModal) {
                    closeCommandModal();
                }
            });
        }

        // Fermer avec la touche Echap
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && commandModal && commandModal.classList.contains('active')) {
                closeCommandModal();
            }
        });

        // Soumission du formulaire de commande
        function submitCommand(event) {
            event.preventDefault();

            const form = document.getElementById('commandForm');
            if (!form) return;
            
            const formData = new FormData(form);

            const nom = formData.get('nom') || 'Non renseigné';
            const whatsapp = formData.get('whatsapp') || 'Non renseigné';
            const categorie = formData.get('categorie') || 'Non renseigné';
            const plat = formData.get('plat') || 'Non renseigné';
            const quantite = formData.get('quantite') || '1';
            const instructions = formData.get('instructions') || 'Aucune instruction spéciale';

            // Formater le message WhatsApp - Sans émojis pour éviter les problèmes d'affichage
            const message = `Bonjour,

Je souhaite passer une commande au Nirvana.

MA COMMANDE :
- Categorie : ${categorie}
- Plat : ${plat}
- Quantite : ${quantite}

NOM : ${nom}
WHATSAPP : ${whatsapp}

Instructions speciales : ${instructions}

Merci de me confirmer la disponibilite et le montant total.`;

            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/2290163020202?text=${encodedMessage}`;

            // Ouvrir WhatsApp
            window.open(whatsappUrl, '_blank');

            // Fermer le modal après l'envoi
            closeCommandModal();

            // Message de confirmation
            alert('Votre commande a ete envoyee avec succes ! Nous vous contacterons sous 24h pour la confirmation.');
        }