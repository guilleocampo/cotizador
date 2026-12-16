const manoDeObra = document.querySelector("#mano-obra");
const botonGenerarPresupuesto = document.querySelector("#generar-presupuesto");
const precioUnitario = document.querySelector("#precio-repuesto");


botonGenerarPresupuesto.addEventListener("click", () =>{
    const campoManoObra = Number(manoDeObra.value);
    const campoPrecioUnitarioRepuesto = Number(precioUnitario.value);
    console.log(campoManoObra + campoPrecioUnitarioRepuesto);
})