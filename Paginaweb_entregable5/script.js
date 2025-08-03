/**
 * Función para desplazarse a una sección específica de la página.
 * @param {string} sectionId El ID de la sección a la que se desea desplazar.
 */
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth' // Desplazamiento suave
        });
    }
}