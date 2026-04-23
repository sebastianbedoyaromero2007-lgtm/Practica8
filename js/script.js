//JSON BASE DE DATOS
const paquetes ={
    basico:{
        nombre: "paquete Básico",
        precio: 500000,
        servicio: ["sonido", "Decoración Básica"]
    },
    medio:{
        nombre: "paquete medio",
        precio: 1000000,
        servicio: ["Sonido", "Decoración Básica", "DJ"]
    },

    premium:{
        nombre: "paquete premium",
        precio: 2000000,
        servicio: ["Sonido", "Decoración Básica", "DJ",
        "Fotografia y video profesional"]
        
    }
}
const logoBase64 ="data:image/jpeg;base64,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"



const recuperarDatos=()=>{
    let cliente = document.getElementById("cliente").value
    let evento = document.getElementById("evento").value
    let paquete = document.getElementById("paquete").value
    
    procesarCotizacion(cliente, evento, paquete)

    }

const procesarCotizacion=(cliente,evento,paquete)=>{
    let datospaquete = paquetes[paquete]
    let subtotal = datospaquete.precio
    let iva = subtotal * 0.19
    let total =subtotal + iva

    let numero = generarNumero()
    let fecha = obtenerFecha()


    generarpdf(cliente,evento,datospaquete,subtotal,iva,total,numero,
    fecha)
}

const generarNumero=()=>{
    return `COT-${Math.floor(Math.random() * 10000)}`
}

const obtenerFecha=()=>{
    return new Date().toLocaleDateString()
}
const generarpdf=(cliente,evento,datospaquete,subtotal,iva,total,numero,
    //prueba unitaria de los datos del paquete
    fecha)=>{
   // console.log(datospaquete)

    const {jsPDF}= window.jspdf
    const doc= new jsPDF()

    //logo
    doc.addImage(logoBase64, "jpeg", 150,10,40,40)
    //TITULO
    doc.setFontSize(18)
    doc.text("COTIZACIÓN EVENTO", 20, 20)

    //informacion
    doc.setFontSize(11)
    doc.text(`Número de cotizacion: ${numero}`,20, 30)
    doc.text(`Fecha de cotización: ${fecha}`, 20, 40)
    doc.text(`Cliente de cotización: ${cliente}`, 20, 50)
    doc.text(` Evento de cotización: ${evento}` ,20, 60)
    doc.text(`Paquete Seleccionado: ${datospaquete.nombre}`,20, 70)

    //Tabla servicios con el autotable
    let serviciosTabla = []

    for(let i = 0; i < datospaquete.servicio.length; i++){
        serviciosTabla.push([datospaquete.servicio[i]])
    }

    doc.autoTable({
        startY: 65,
        head:[["Servicios incluidos"]],
        body: serviciosTabla
    })




    //Totales
    let y = doc.lastAutoTable.finalY + 10

    doc.text(`Subtotal: $${subtotal}`, 20, y)
    doc.text(`Iva (19%) ${iva}`,20, y + 6)
    doc.text(`Total: $${total}`,20, y  + 12)

    //Pie
    doc.text("Gracias  por confiar en nosotros" , 20, y + 40)

    doc.save(`Cotizacion_${numero}`)


}






