import { useEffect, useState, useRef } from 'react';

const FloralCorner = ({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) => {
    const getStyle = () => {
        switch(position) {
            case 'tl': return { top: -30, left: -30, transform: 'rotate(0deg)' };
            case 'tr': return { top: -30, right: -30, transform: 'rotate(90deg)' };
            case 'bl': return { bottom: -30, left: -30, transform: 'rotate(-90deg)' };
            case 'br': return { bottom: -30, right: -30, transform: 'rotate(180deg)' };
        }
    };
    
    // Twemoji SVGs
    const cherry = "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f338.svg";
    const herb = "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f33f.svg";
    const hibiscus = "https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/1f33a.svg";
    
    // Using simple drop-shadows to give them a "sticker" or "painted overlay" feel
    const shadow = 'drop-shadow(2px 3px 4px rgba(0,0,0,0.2))';

    return (
        <div style={getStyle()} className="absolute w-40 h-40 pointer-events-none z-30 select-none">
            {/* Base Leaves */}
            <img src={herb} className="absolute top-2 left-6 w-16 h-16 opacity-90" style={{ filter: shadow }} />
            <img src={herb} className="absolute top-8 left-0 w-14 h-14 opacity-90" style={{ filter: shadow, transform: 'scaleX(-1) rotate(-20deg)' }} />
            <img src={herb} className="absolute top-16 left-16 w-12 h-12 opacity-80" style={{ filter: shadow, transform: 'rotate(45deg)' }} />
            
            {/* Secondary Flowers (Hibiscus) */}
            <img src={hibiscus} className="absolute top-0 left-16 w-10 h-10 opacity-90" style={{ filter: shadow }} />
            <img src={hibiscus} className="absolute top-16 left-0 w-10 h-10 opacity-90" style={{ filter: shadow, transform: 'rotate(-90deg)' }} />
            
            {/* Primary Cherry Blossoms */}
            <img src={cherry} className="absolute top-6 left-6 w-14 h-14" style={{ filter: shadow }} />
            <img src={cherry} className="absolute top-12 left-14 w-8 h-8" style={{ filter: shadow, transform: 'rotate(45deg)' }} />
            <img src={cherry} className="absolute top-14 left-4 w-6 h-6" style={{ filter: shadow, transform: 'rotate(-30deg)' }} />
        </div>
    );
};

export default function App() {
    const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    const togglePlay = (e: React.MouseEvent) => {
        e.preventDefault();
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                audioRef.current.play().then(() => {
                    setIsPlaying(true);
                }).catch(err => {
                    console.error("Audio play failed:", err);
                    alert("No se pudo reproducir el audio. A veces Google Drive bloquea las descargas directas u ocurre un problema con el formato. Verifica el enlace.");
                });
            }
        }
    };

    // LÓGICA DE LA CUENTA REGRESIVA
    useEffect(() => {
        const countDownDate = new Date("Jun 12, 2026 19:00:00").getTime();
        
        const timer = setInterval(() => {
            const now = new Date().getTime();
            const distance = countDownDate - now;

            if (distance < 0) {
                clearInterval(timer);
                setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            setTimeLeft({
                days: days.toString().padStart(2, '0'),
                hours: hours.toString().padStart(2, '0'),
                minutes: minutes.toString().padStart(2, '0'),
                seconds: seconds.toString().padStart(2, '0')
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    // ANIMACIONES AL HACER SCROLL (Efecto Reveal)
    useEffect(() => {
        const reveal = () => {
            const reveals = document.querySelectorAll(".reveal");
            for (let i = 0; i < reveals.length; i++) {
                const windowHeight = window.innerHeight;
                const elementTop = reveals[i].getBoundingClientRect().top;
                const elementVisible = 50; 
                if (elementTop < windowHeight - elementVisible) {
                    reveals[i].classList.add("active");
                }
            }
        };
        
        window.addEventListener("scroll", reveal);
        // Pequeño timeout para asegurar que el DOM inicial cargó completo antes de verificar
        setTimeout(reveal, 100); 
        
        return () => window.removeEventListener("scroll", reveal);
    }, []);

    return (
        <div className="app-container">
            <div className="bg-layer"></div>

            {/* SISTEMA DE MARIPOSAS (CSS) */}
            <div className="butterfly-container">
                <div className="fly" style={{ left: '10%', animationDelay: '0s', fontSize: '24px' }}>🦋</div>
                <div className="fly" style={{ left: '70%', animationDelay: '4s', fontSize: '18px' }}>🦋</div>
                <div className="fly" style={{ left: '40%', animationDelay: '8s', fontSize: '28px' }}>🦋</div>
                <div className="fly" style={{ left: '85%', animationDelay: '12s', fontSize: '16px' }}>🦋</div>
            </div>

            {/* MUSIC PLAYER WIDGET (Top flotante) */}
            <div className="fixed top-4 w-full max-w-[480px] z-50 px-4 flex justify-center reveal active">
                <div onClick={togglePlay} className="music-player">
                    <div className="bg-gold-main rounded-full w-8 h-8 flex items-center justify-center text-white">
                        <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'} text-xs ml-1`}></i>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-gold-light text-[10px] uppercase tracking-widest font-bold">Canción Especial</span>
                        <span className="text-white text-xs font-serif italic">
                            {isPlaying ? 'Reproduciendo...' : 'Dale play para reproducir'}
                        </span>
                    </div>
                    <div className="music-bars ml-2" style={{ opacity: isPlaying ? 1 : 0.3 }}>
                        <div className="bar" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}></div>
                        <div className="bar" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}></div>
                        <div className="bar" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}></div>
                        <div className="bar" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}></div>
                    </div>
                </div>
                <audio ref={audioRef} loop>
                    <source src="/music.mp3" type="audio/mpeg" />
                </audio>
            </div>

            {/* NUEVA PORTADA (IMAGEN) */}
            <section className="w-full relative reveal block">
                <img 
                    src="https://lh3.googleusercontent.com/d/1Qk3eLQOCch-7v8bdXU9mmtkK_PO457FD" 
                    alt="Portada de la invitación" 
                    className="w-full h-auto block"
                />
            </section>

            {/* SECCIÓN 3: CUENTA REGRESIVA */}
            <section className="w-full relative reveal flex items-center justify-center">
                {/* Textura de transición superior */}
                <img 
                    src="https://lh3.googleusercontent.com/d/1f2Ufsetjy0gVwyrzAHYMWoQ0cMt_xIET"
                    alt="Textura de transición"
                    className="absolute top-0 left-0 w-full h-auto z-30 pointer-events-none transform -translate-y-1/2"
                />
                <img 
                    src="https://lh3.googleusercontent.com/d/1bmLcAYO9eW8o9otR24Vx8IHKB6jhRhDq" 
                    alt="Fondo Contador" 
                    className="w-full h-auto block"
                />
                
                {/* Posicionamiento absoluto de los números */}
                <div className="absolute inset-0 flex flex-col justify-center items-center z-10 w-full h-full px-4">
                    <div className="grid grid-cols-4 gap-2 md:gap-6 w-full max-w-[450px] mx-auto">
                        <div className="text-center flex flex-col items-center justify-center">
                            <span className="block font-serif text-4xl md:text-6xl text-gray-800 font-bold leading-none">{timeLeft.days}</span>
                        </div>
                        <div className="text-center flex flex-col items-center justify-center">
                            <span className="block font-serif text-4xl md:text-6xl text-gray-800 font-bold leading-none">{timeLeft.hours}</span>
                        </div>
                        <div className="text-center flex flex-col items-center justify-center">
                            <span className="block font-serif text-4xl md:text-6xl text-gray-800 font-bold leading-none">{timeLeft.minutes}</span>
                        </div>
                        <div className="text-center flex flex-col items-center justify-center">
                            <span className="block font-serif text-4xl md:text-6xl text-gray-800 font-bold leading-none">{timeLeft.seconds}</span>
                        </div>
                    </div>
                </div>

                {/* Difuminado inferior */}
                <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#fcf7f9] to-transparent z-20 pointer-events-none" style={{ mixBlendMode: 'screen', opacity: 0.8 }}></div>
            </section>

            {/* SECCIÓN 4: ITINERARIO */}
            <section 
                className="py-16 px-6 reveal relative border border-transparent rounded-xl overflow-visible bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('https://lh3.googleusercontent.com/d/1Hp_2gkPcNkDiLlBBiqRLDuLKdzgYFl0D')` }}
            >
                <div className="absolute inset-0 bg-white/70 rounded-xl pointer-events-none"></div>

                <div className="relative z-10">
                    <FloralCorner position="tl" />
                    <FloralCorner position="tr" />
                    
                    <div className="glass-card text-center mb-10 relative z-10 gold-frame py-8 px-4 rounded-xl">
                        <h2 className="font-title text-6xl text-gold-foil">Itinerario</h2>
                        <div className="h-1 w-20 bg-gold-main mx-auto mt-2 opacity-50 rounded-full"></div>
                    </div>
                    
                    <div className="timeline-container">
                        <div className="timeline-item reveal">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <span className="font-deco text-gold-dark text-sm font-bold block mb-1">7:00 PM</span>
                                <h3 className="font-serif font-bold text-lg text-gray-800">Acceso</h3>
                                <p className="text-xs text-gray-500 mt-1">Llegada de invitados</p>
                            </div>
                        </div>
                        <div className="timeline-item reveal">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <span className="font-deco text-gold-dark text-sm font-bold block mb-1">8:00 PM</span>
                                <h3 className="font-serif font-bold text-lg text-gray-800">Gran Entrada</h3>
                                <p className="text-xs text-gray-500 mt-1">Salida de la Quinceañera</p>
                            </div>
                        </div>
                        <div className="timeline-item reveal">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <span className="font-deco text-gold-dark text-sm font-bold block mb-1">8:30 PM</span>
                                <h3 className="font-serif font-bold text-lg text-gray-800">Vals</h3>
                                <p className="text-xs text-gray-500 mt-1">Momento mágico</p>
                            </div>
                        </div>
                        <div className="timeline-item reveal">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <span className="font-deco text-gold-dark text-sm font-bold block mb-1">9:00 PM</span>
                                <h3 className="font-serif font-bold text-lg text-gray-800">Brindis</h3>
                                <p className="text-xs text-gray-500 mt-1">Salud por los 15</p>
                            </div>
                        </div>
                        <div className="timeline-item reveal">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <span className="font-deco text-gold-dark text-sm font-bold block mb-1">9:30 PM</span>
                                <h3 className="font-serif font-bold text-lg text-gray-800">Fotos</h3>
                                <p className="text-xs text-gray-500 mt-1">Sesión oficial</p>
                            </div>
                        </div>
                        <div className="timeline-item reveal">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <span className="font-deco text-gold-dark text-sm font-bold block mb-1">11:00 PM</span>
                                <h3 className="font-serif font-bold text-lg text-gray-800">Sorpresa</h3>
                                <p className="text-xs text-gray-500 mt-1">Algo especial</p>
                            </div>
                        </div>
                        <div className="timeline-item reveal">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <span className="font-deco text-gold-dark text-sm font-bold block mb-1">11:30 PM</span>
                                <h3 className="font-serif font-bold text-lg text-gray-800">Hora Loca</h3>
                                <p className="text-xs text-gray-500 mt-1">¡A bailar!</p>
                            </div>
                        </div>
                        <div className="timeline-item reveal">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <span className="font-deco text-gold-dark text-sm font-bold block mb-1">12:00 AM</span>
                                <h3 className="font-serif font-bold text-lg text-gray-800">Cumpleaños</h3>
                                <p className="text-xs text-gray-500 mt-1">Fin de recepción</p>
                            </div>
                        </div>
                    </div>
                    
                    <FloralCorner position="bl" />
                    <FloralCorner position="br" />
                </div>

                {/* Difuminado inferior itinerario - superior mapa */}
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#fdfcfc] via-white/80 to-transparent z-20 pointer-events-none"></div>
            </section>

            {/* SECCIÓN 5: UBICACIÓN */}
            <section className="py-12 px-6 reveal relative">
                <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#fdfcfc] via-white/80 to-transparent z-20 pointer-events-none"></div>
                <div className="glass-card gold-frame text-center p-8 relative mt-4">
                    <FloralCorner position="tr" />
                    <FloralCorner position="bl" />
                    <div className="corner corner-tl"></div><div className="corner corner-tr"></div>
                    <div className="corner corner-bl"></div><div className="corner corner-br"></div>
                    
                    <i className="fa-solid fa-map-location-dot text-4xl text-gold-main mb-4"></i>
                    <h2 className="font-deco text-2xl text-gray-800 tracking-widest mb-2">Lugar</h2>
                    <p className="font-sans text-sm mb-8 text-gray-600">Acompáñame a celebrar en esta hermosa locación.</p>
                    
                    <a href="https://maps.app.goo.gl/xGRJyw5iL9yugzvb6" target="_blank" rel="noopener noreferrer" className="btn-premium w-full max-w-[250px]">
                        <i className="fa-solid fa-location-dot"></i> Ver Mapa
                    </a>
                </div>
            </section>

            {/* SECCIÓN 6: DRESS CODE (IMAGEN) */}
            <section className="w-full relative reveal flex items-center justify-center">
                {/* Textura de transición superior */}
                <img 
                    src="https://lh3.googleusercontent.com/d/1f2Ufsetjy0gVwyrzAHYMWoQ0cMt_xIET"
                    alt="Textura de transición"
                    className="absolute top-0 left-0 w-full h-auto z-30 pointer-events-none transform -translate-y-1/2"
                />
                <img 
                    src="https://lh3.googleusercontent.com/d/1V0otkfA1a_MhPVs5c2OMCekfJVo1nFnP" 
                    alt="Dress Code" 
                    className="w-full h-auto block"
                />
                {/* Textura de transición inferior */}
                <img 
                    src="https://lh3.googleusercontent.com/d/1f2Ufsetjy0gVwyrzAHYMWoQ0cMt_xIET"
                    alt="Textura de transición"
                    className="absolute bottom-0 left-0 w-full h-auto z-30 pointer-events-none transform translate-y-1/2"
                />
            </section>

            {/* SECCIÓN 7: CÁMARA Y FOTOS (IMAGEN) */}
            <section className="w-full relative reveal flex items-center justify-center bg-[#fdfcfc]">
                <img 
                    src="https://lh3.googleusercontent.com/d/1YYNriuuHqSED5496PpxLbU_Dt9vOuqIA" 
                    alt="Cámara y Fotos" 
                    className="w-full h-auto block"
                />
                
                {/* Enlace posicionado sobre el área del botón en la imagen */}
                <a 
                    href="https://photos.app.goo.gl/TK3jcAB3bPBRetudA" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="absolute z-10 block"
                    style={{ 
                        bottom: '8%', 
                        left: '10%', 
                        width: '80%', 
                        height: '25%'
                    }}
                >
                    <span className="sr-only">Subir Fotos</span>
                </a>
                
                {/* Textura de transición inferior */}
                <img 
                    src="https://lh3.googleusercontent.com/d/1f2Ufsetjy0gVwyrzAHYMWoQ0cMt_xIET"
                    alt="Textura de transición"
                    className="absolute bottom-0 left-0 w-full h-auto z-30 pointer-events-none transform translate-y-1/2"
                />
            </section>

            {/* SECCIÓN 8: CONFIRMACIÓN ASISTENCIA */}
            <section className="py-16 px-6 reveal">
                <div className="glass-card text-center p-10 rounded-2xl relative z-10 gold-frame">
                    <FloralCorner position="tl" />
                    <FloralCorner position="tr" />
                    <FloralCorner position="bl" />
                    <FloralCorner position="br" />
                    
                    <h2 className="font-title text-4xl md:text-5xl text-gold-foil mb-4 leading-tight">Confirmar<br/>Asistencia</h2>
                    <div className="h-[2px] w-20 bg-gold-main mx-auto mb-8 opacity-60 rounded-full"></div>
                    
                    <p className="font-serif italic text-lg md:text-xl leading-relaxed text-gray-700 font-medium mb-8">
                        Con inmensa alegría te esperamos para compartir este día especial. Le pedimos la gentileza de confirmar su asistencia lo antes posible, así podremos preparar los detalles de la celebración pensando en ti.
                    </p>
                    
                    <a 
                        href="https://wa.me/584245555067?text=Hola%20Anais%2C%20quiero%20confirmar%20mi%20asistencia%20a%20los%2015%20a%C3%B1os%20de%20Nahomy." 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn-premium w-full max-w-[250px] mx-auto inline-block"
                    >
                        <i className="fa-brands fa-whatsapp text-xl mr-2"></i> Confirmar
                    </a>
                </div>
            </section>

            {/* SECCIÓN 9: DESPEDIDA */}
            <section className="min-h-[40vh] flex flex-col items-center justify-center text-center px-6 pb-20 reveal">
                <i className="fa-solid fa-dove text-3xl text-gold-main mb-6 opacity-80"></i>
                <h1 className="font-title text-7xl text-gray-800 mb-2">Te Espero</h1>
                <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-gold-main to-transparent my-4"></div>
                <p className="font-deco text-sm text-gold-dark uppercase tracking-[0.3em]">Para vivir una noche inolvidable</p>
            </section>
        </div>
    );
}
