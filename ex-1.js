function Libro(titulo, autor) {
  this.titulo = titulo;
  this.autor = autor;
  this.prestado = false;

  this.prestar = function () {
    if (this.prestado === false) {
      this.prestado = true;
      console.log(`prestando libro: "${this.titulo}"`);
    } else {
      console.log(`error el libro "${this.titulo}" ya esta prestado.`);
    }
  };
}

const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez");
libro1.prestar();
libro1.prestar(); 