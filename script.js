document.addEventListener('DOMContentLoaded', () => {

    // Lógica para o Acordeão
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            // Pega o item ativo atual
            const activeItem = document.querySelector('.accordion-header.active');

            // Se houver um item ativo e não for o que foi clicado, fecha ele
            if (activeItem && activeItem !== header) {
                activeItem.classList.remove('active');
                const activeContent = activeItem.nextElementSibling;
                activeContent.style.maxHeight = 0;
                activeContent.style.padding = '0 20px';
            }

            // Abre ou fecha o item clicado
            header.classList.toggle('active');
            const content = header.nextElementSibling;
            
            if (header.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
                content.style.padding = '0 20px 20px';
            } else {
                content.style.maxHeight = 0;
                content.style.padding = '0 20px';
            }
        });
    });

});