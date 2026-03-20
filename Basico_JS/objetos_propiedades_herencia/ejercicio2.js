class contenido {
    constructor(titulo, genero, anio){
        this.titulo = titulo
        this.genero = genero
        this.anio = anio
        this.disponible = true
    }
    ficha (){
        return `${this.titulo} | ${this.genero} | ${this.anio}`;
    }
    retirar (){
        this.disponible = false
        return `${this.titulo} a sido retirado`;
    }
    estado (){
        return this.disponible ? "Disponible " : "Retirado ";
    }   
}

class peliculas extends contenido {
    constructor (titulo, genero, anio, duracion) {
        super(titulo, genero, anio);
        this.duracion = duracion;
    }
    duracionFormateada(){
        const horas = Math.floor(this.duracion / 60);
        const minutos = this.duracion % 60;
        return `${horas}h ${minutos}min`;
    }
    ficha(){
        return `${super.ficha()} | Duracion: ${this.duracionFormateada()}`;
    }
}
class Serie extends Contenido {
    constructor(titulo, genero, anio, temporadas) {
        super(titulo, genero, anio);
        this.temporadas = temporadas;
        this.episodiosPorTemporada = 0;
    }

    registrarEpisodios(cantidad) {
        this.episodiosPorTemporada = cantidad;
        return `Se registraron ${cantidad} episodios por temporada`;
    }

    totalEpisodios() {
        return this.temporadas * this.episodiosPorTemporada;
    }

    ficha() {
        return `${super.ficha()} | Temporadas: ${this.temporadas} | Total episodios: ${this.totalEpisodios()}`;
    }
}
const peli1 = new Pelicula("Inception", "Sci-Fi", 2010, 148);
const peli2 = new Pelicula("Titanic", "Romance", 1997, 195);
const peli3 = new Pelicula("Interstellar", "Sci-Fi", 2014, 169);

const serie1 = new Serie("Breaking Bad", "Drama", 2008, 5);
const serie2 = new Serie("Stranger Things", "Sci-Fi", 2016, 4);
const serie3 = new Serie("Dark", "Misterio", 2017, 3);

serie1.registrarEpisodios(13);
serie2.registrarEpisodios(10);
serie3.registrarEpisodios(8);

const catalogo = [peli1, peli2, peli3, serie1, serie2, serie3];

console.log("=== CATÁLOGO ===");
for (let i = 0; i < catalogo.length; i++) {
    console.log(catalogo[i].ficha());
}

console.log("\n=== RETIROS ===");
console.log(peli2.retirar());
console.log(serie3.retirar());

console.log("\n=== ESTADOS ===");
console.log(`${peli2.titulo}: ${peli2.estado()}`);
console.log(`${serie3.titulo}: ${serie3.estado()}`);

let disponibles = 0;
for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].disponible) {
        disponibles++;
    }
}

console.log("\n=== DISPONIBLES ===");
console.log(`Total disponibles: ${disponibles}`);

