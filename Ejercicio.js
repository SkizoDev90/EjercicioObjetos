/*Crear objeto*/
let descripcion;
let prioridad;
let indice;
let agenda = {
    nombre: "kiko",
    tareas : [],
    /*2.1*/
    agregarTarea:function(descripcion,prioridad){
        let encargo = {
            description : descripcion,
            priority : prioridad,
            estate : "pendiente",
        }
        this.tareas.push(encargo);
    },
    /*2.2*/
    listarTareas:function(tareas){
        this.tareas.forEach(element => {
            console.log(element);
        });
    },
    /*2.3*/
    marcarCompletada: function(indice){
        if(indice >= 0 && indice <= this.tareas.length){
            this.tareas[indice].estate="completada"; 
        }else{console.log("El indice no existe")}
    },
    /*2.4*/
    eliminarTarea: function(indice){
        if(indice >= 0 && indice <= this.tareas.length){
            this.tareas.splice(indice,1); 
        }else{console.log("El indice no existe")}
    },
    /*2.5*/
    listarPendientes: function(){
        let sw = 0;
        for(let i = 0; i < this.tareas.length; i++){
            if(this.tareas[i].estate=="pendiente"){
                console.log(this.tareas[i]);
                sw=1;
            }
        }
        if(sw==0){
            console.log("No hay tareas pendientes");
        }
    },
    /*3*/
    ordenarPorPrioridad: function(){
        let aux;
        for(let i = 0; i < this.tareas.length-1; i++){
            let sw=false;
            for(let j = 0; j < this.tareas.length-i-1; j++){
                if(this.tareas[j].priority > this.tareas[j+1].priority){
                    aux = this.tareas[j+1];
                    this.tareas[j+1] = this.tareas[j];
                    this.tareas[j] = aux;
                    sw=true;
                }
            }
            if(sw==false){
                break;
            }
        }
    }
}
agenda.agregarTarea("lavar",3);
agenda.agregarTarea("planchar",1);
agenda.agregarTarea("cocinar",2);
agenda.ordenarPorPrioridad();
agenda.listarTareas();
console.log("");
agenda.marcarCompletada(2);
agenda.listarTareas();
console.log("");
agenda.eliminarTarea(0);
agenda.listarTareas();
console.log("");
agenda.listarPendientes();
console.log("");