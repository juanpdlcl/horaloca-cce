/* Hace trabajoso copiarse el catalogo.
   Hay que ser honesto con lo que esto SI y NO hace:
   - SI quita el "Guardar imagen como" del clic derecho y el arrastrar la foto
     al escritorio, y el "Guardar imagen" de mantener el dedo en el telefono,
     que es por donde se va el 99% de la gente que llega de Instagram.
   - NO impide una captura de pantalla, ni que alguien que sepa abra las
     herramientas del navegador. Eso no lo impide ninguna pagina del mundo.
   Lo que de verdad protege el catalogo es que no exista ningun sitio donde
   bajarselo completo de un tiron. */
(() => {
  const esMedio = (e) => {
    const t = e.target;
    return t && (t.tagName === 'IMG' || t.tagName === 'VIDEO' ||
                 t.tagName === 'PICTURE' || t.closest?.('picture'));
  };
  addEventListener('contextmenu', (e) => { if (esMedio(e)) e.preventDefault(); });
  addEventListener('dragstart',  (e) => { if (esMedio(e)) e.preventDefault(); });
})();
