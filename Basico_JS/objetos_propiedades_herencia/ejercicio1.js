class empleado {
    constructor(nombre, cargo, salario) {
        this.nombre = nombre;
        this.cargo = cargo;
        this.salario = salario;
        this.activo = true;
    }

    presentarse (){
        return `Hola, soy ${this.nombre} y trabajo como ${this.cargo}`;
    }
    calcularSalarioAnual (){
        return this.salario * 12
    }
    desactivar (){
        this.activo = false
        return `${this.nombre} a sido desactivado`;
    }
    info (){
        return `Nombre: ${this.nombre} | Cargo: ${this.cargo} | Salario mensual: ${this.salario} | Activo: ${this.activo};`
    }
}

const emp1 = new empleado("Carlos", "Desarrollador", 6000000);
const emp2 = new empleado("Angie", "Base de datos", 5000000);
const emp3 = new empleado("Juan", "QA", 4000000);

console.log (emp1.presentarse());
console.log (emp1.calcularSalarioAnual());
console.log (emp1.info());

console.log (emp2.presentarse());
console.log (emp2.calcularSalarioAnual());
console.log (emp2.info());

console.log (emp3.presentarse());
console.log (emp3.calcularSalarioAnual());
console.log (emp3.info());

emp2.desactivar();
console.log(emp2.info());


class Lider extends empleado {
    constructor (nombre, salario, equipo) {
        super(nombre, "Lider de equipo", salario);
        this.equipo = equipo;
    }
    presetarEquipo(){
        return `Mi equipo esta formado por: ${this.equipo.join(",")}`;
    }
    agregarMiembro(nombre){
        this.equipo.push(nombre);
        return `Nombre de nuevo integrante de equipo`;
    }
    info(){
        return `${super.info()} | Equipo: ${this.equipo.leider} personas`;
    }
}  

const lider1 = new Lider("Yeison", 5000000, ["Juan", "Ana"]);
const lider2 = new Lider("Valentina", 5800000, ["Alejandro", "Karo"]);

console.log(lider1.presetarEquipo());
console.log(lider1.calcularSalarioAnual());
console.log(lider1.desactivar());

lider2.agregarMiembro("Sofia");
console.log(lider2.presetarEquipo());

const e1 = new Empleado("pedro", "Backend", 7500000);
const e2 = new Empleado("Ana", "Frontend", 5500000);
const e3 = new Empleado("Juan", "QA", 6000000);
const e4 = new Empleado("Diego", "DevOps", 8500000);

const l1 = Lider("Laura", 8000000, ["Pedro", "Sofia"]);
const l2 = Lider("Javier", 8000000, ["Luis", "Carlso"]);

const todos = [e1, e2, e3, e4, l1, l2];

let totalMensual = 0;
for (let persona of todos){
    totalMensual += persona.salario;
}
let totalAnual = totalAnual * 12;

console.log("Costo mensual:", totalMensual);
console.log("Costo anual", totalAnual);

e3.desactivar();
console.log(e3.info());

console.log(l1.info());
console.log(l1.presetarEquipo());

console.log(l2.info());
console.log(l2.presetarEquipo());


