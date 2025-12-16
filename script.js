document.addEventListener('DOMContentLoaded', function() {
    const titlu = document.getElementById('titlu-monitorizare');
    const container = document.getElementById('container-imagini');
    
    // Selectam sursele imaginilor existente
    const imaginiOriginale = document.querySelectorAll('.img-monitorizare');
    const surseImagini = Array.from(imaginiOriginale).map(img => img.src);

    titlu.addEventListener('dblclick', function() {
        // Schimbam continutul containerului pentru slide-show
        container.innerHTML = '';
        const slideImg = document.createElement('img');
        slideImg.style.width = "70%";
        slideImg.style.display = "block";
        slideImg.style.margin = "0 auto";
        slideImg.style.borderRadius = "10px";
        container.appendChild(slideImg);

        let index = 0;

        function pornesteSlideShow() {
            slideImg.src = surseImagini[index];
            index = (index + 1) % surseImagini.length;
        }

        // Pornim prima imagine si setam intervalul de 3 secunde
        pornesteSlideShow();
        setInterval(pornesteSlideShow, 3000); 
        
        // Feedback vizual
        titlu.innerText = "Mod Slide-show Activ";
        titlu.style.color = "#e67e22";
    });
});