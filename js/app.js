//☺ Variables y constantes
const Modalcart = document.getElementById("carrito");
let carrito = [];
const alojamientos = [
    {
        id: 1, 
        nombre: 'Howard Johnson Hotel Piedras Moras', 
        precio: 1000,
    },
    {
        id: 2, 
        nombre: 'Posada La Ensenada', 
        ciudad: "Villa Yacanto, Argentina", 
        precio: 1300,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento2/1.webp",
        imagen2: "../img/alojamientos/alojamiento2/2.webp",
        imagen3: "../img/alojamientos/alojamiento2/3.webp",
        estrellas: 4.0
    },
    {
        id: 3, 
        nombre: 'Castelmar Hotel', 
        ciudad: "Florianopolis, Brasil", 
        precio: 1250,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento3/1.webp",
        imagen2: "../img/alojamientos/alojamiento3/2.webp",
        imagen3: "../img/alojamientos/alojamiento3/3.webp",
        estrellas: 4.0
    },
    {
        id: 4, 
        nombre: 'Hotel Presidente', 
        ciudad: "Santiago de Chile, Chile", 
        precio: 1350,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento4/1.webp",
        imagen2: "../img/alojamientos/alojamiento4/2.webp",
        imagen3: "../img/alojamientos/alojamiento4/3.webp",
        estrellas: 4.0
    },
    {
        id: 5, 
        nombre: 'Hotel Ibis', 
        ciudad: "Montevideo, Uruguay", 
        precio: 1500,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento5/1.webp",
        imagen2: "../img/alojamientos/alojamiento5/2.webp",
        imagen3: "../img/alojamientos/alojamiento5/3.webp",
        estrellas: 4.0
    },
    {
        id: 6, 
        nombre: 'Leonardo Boutique', 
        ciudad: "Madrid, España", 
        precio: 1650,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento6/1.webp",
        imagen2: "../img/alojamientos/alojamiento6/2.webp",
        imagen3: "../img/alojamientos/alojamiento6/3.webp",
        estrellas: 4.0
    },
    {
        id: 7, 
        nombre: 'Hotel 52', 
        ciudad: "Playa del Carmen, México", 
        precio: 1800,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento7/1.webp",
        imagen2: "../img/alojamientos/alojamiento7/2.webp",
        imagen3: "../img/alojamientos/alojamiento7/3.webp",
        estrellas: 4.0
    },
    {
        id: 8, 
        nombre: 'Howard Johnson Hotel Piedras Moras', 
        ciudad: "Almafuerte, Argentina", 
        precio: 1000,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento1/1.webp",
        imagen2: "../img/alojamientos/alojamiento1/2.webp",
        imagen3: "../img/alojamientos/alojamiento1/3.webp",
        estrellas: 4.0
    },
    {
        id: 9, 
        nombre: 'Posada La Ensenada', 
        ciudad: "Villa Yacanto, Argentina", 
        precio: 1300,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento2/1.webp",
        imagen2: "../img/alojamientos/alojamiento2/2.webp",
        imagen3: "../img/alojamientos/alojamiento2/3.webp",
        estrellas: 4.0
    },
    {
        id: 10, 
        nombre: 'Castelmar Hotel', 
        ciudad: "Florianopolis, Brasil", 
        precio: 1250,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento3/1.webp",
        imagen2: "../img/alojamientos/alojamiento3/2.webp",
        imagen3: "../img/alojamientos/alojamiento3/3.webp",
        estrellas: 4.0
    },
    {
        id: 11, 
        nombre: 'Hotel Presidente', 
        ciudad: "Santiago de Chile, Chile", 
        precio: 1350,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento4/1.webp",
        imagen2: "../img/alojamientos/alojamiento4/2.webp",
        imagen3: "../img/alojamientos/alojamiento4/3.webp",
        estrellas: 4.0
    },
    {
        id: 12, 
        nombre: 'Hotel Ibis', 
        ciudad: "Montevideo, Uruguay", 
        precio: 1500,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento5/1.webp",
        imagen2: "../img/alojamientos/alojamiento5/2.webp",
        imagen3: "../img/alojamientos/alojamiento5/3.webp",
        estrellas: 4.0
    },
    {
        id: 13, 
        nombre: 'Leonardo Boutique', 
        ciudad: "Madrid, España", 
        precio: 1650,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento6/1.webp",
        imagen2: "../img/alojamientos/alojamiento6/2.webp",
        imagen3: "../img/alojamientos/alojamiento6/3.webp",
        estrellas: 4.0
    },
    {
        id: 14, 
        nombre: 'Hotel 52', 
        ciudad: "Playa del Carmen, México", 
        precio: 1800,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento7/1.webp",
        imagen2: "../img/alojamientos/alojamiento7/2.webp",
        imagen3: "../img/alojamientos/alojamiento7/3.webp",
        estrellas: 4.0
    },
    {
        id: 15, 
        nombre: 'Howard Johnson Hotel Piedras Moras', 
        ciudad: "Almafuerte, Argentina", 
        precio: 1000,
        descripcion: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam atque temporibus blanditiis illo, officia soluta, illum suscipit itaque eveniet quia consectetur hic aliquid fugiat amet voluptate numquam! Atque, impedit cum.",
        servicios: ["wifi", "habitacion", "gym", "aire", "piscina"],
        imagen1: "../img/alojamientos/alojamiento1/1.webp",
        imagen2: "../img/alojamientos/alojamiento1/2.webp",
        imagen3: "../img/alojamientos/alojamiento1/3.webp",
        estrellas: 4.0
    },];
//☺ Funciones
function saveOnLocalStorage(){
    localStorage.setItem('carrito', JSON.stringify(carrito))
};
function agregarAlCarrito(id) {
    if (carrito.length < 1) {
        do {
            const dias = document.getElementById(`Cant-dias${id}`).value;
            const habitaciones = document.getElementById(`Cant-habitaciones${id}`).value;
            const adultos = document.getElementById(`Cant-adultos${id}`).value;
            const ninos = document.getElementById(`Cant-ninos${id}`).value;        
            carrito.push({
                hotel: alojamientos[id].nombre,
                ciudad: alojamientos[id].ciudad,
                ninos: ninos,
                dias: dias,
                habitaciones: habitaciones,
                adultos: adultos,
                total: (alojamientos[id].precio * dias) + (alojamientos[id].precio * adultos) + (alojamientos[id].precio * ninos * 0.5) + (alojamientos[id].precio * habitaciones)
            });
            alert('Reserva agregada correctamente. Dirijase al carrito para finalizar la reserva.')
            saveOnLocalStorage();
            mostrarCarrito();    
        } while (carrito.length < 1);
    } else {
        alert('No puedes agregar más de un elemento por reserva. Dirijase al carrito para finalizar la reserva actual.')
    };
};
const obtenerLocalStorage = () => {
    const ls = localStorage.getItem('carrito') ? JSON.parse(localStorage.getItem('carrito')) : [];
    if (ls.length > 0) {
        carrito = ls;
        mostrarCarrito()
    }
}
function mostrarCarrito(){
    Modalcart.innerHTML = "";
    const contenedorCarrito = document.createElement("div");
    contenedorCarrito.innerHTML = `<table class="table table-hover">
        <thead>
            <tr>
                <th scope="col"><b>Cliente:</b></th>
                <th scope="col" id="cliente"><input type="text" required class="form-control" id="nombreCliente" placeholder="Ingrese su nombre" aria-describedby="emailHelp"></th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><b>Hotel</b></td>
                <td id="NombreHotel">${carrito[0].hotel}</td>
            </tr>
            <tr>
                <td><b>Días</b></td>
                <td id="NombreHotel">${carrito[0].dias}</td>
            </tr>
            <tr>
                <td><b>Adultos</b></td>
                <td id="CantAdultos">${carrito[0].adultos}</td>
            </tr>
            <tr>
                <td><b>Niños</b></td>
                <td id="CantNinos">${carrito[0].ninos}</td>
            </tr>
            <tr>
                <td><b>Habitaciones</b></td>
                <td id="CantHabitaciones">${carrito[0].habitaciones}</td>
            </tr>
        </tbody>
        </table>
        <div class="text-center shadow-lg p-3 mb-3 bg-body rounded"><b>Total a pagar: 💲${carrito[0].total}</b></div><br>
        <div class="row g-3">
            <div class="col-12 mb-3">
                <label for="CheckIn" class="form-label">Seleccione la fecha de ingreso:</label>
                <input type="date" class="form-control" name="CheckIn" id="CheckIn">
            </div>
            <div class="col-12 mb-3">
                <label for="exampleDataList" class="form-label">Seleccione el método de pago:</label>
                <select class="form-select" id="selectorPago" aria-label="Default select example">
                    <option value="efectivo">Efectivo</option>
                    <option value="tdc">Tarjeta de crédito</option>
                    <option value="tdd">Tarjeta de débito</option>
                    <option value="mp">MercadoPago</option>
                    <option value="pgz">Paganza</option>
                    <option value="cheque">Cheque</option>
                </select>
            </div>
        </div>
        <div class="mb-3">
            <th scope="col">e-Mail:</th>
            <th scope="col" id="cliente"><input type="email" class="form-control" id="emailCliente" aria-describedby="emailHelp"></th>
        </div>
        <div class="modal-footer justify-content-center">
            <button type="button" class="btn btn-success" onClick="confirmarCompra()">Confirmar reserva</button>
            <button type="button" class="btn btn-danger" onClick="vaciarCarrito()">Vaciar carrito</button>
        </div>
        `
        Modalcart.appendChild(contenedorCarrito)
};
function confirmarCompra(){
    const nombreCliente = document.getElementById('nombreCliente').value;
    const emailCliente = document.getElementById('emailCliente').value;
    const date = new Date(document.getElementById('CheckIn').value);
    const fechaIngreso = date.getDate() + "/" + (date.getMonth()+1) + "/" + date.getFullYear()
    Modalcart.innerHTML = "";
    const contenedorFinalizarCompra = document.createElement("div");
    contenedorFinalizarCompra.innerHTML = `<h5 class="text-center">Compra finalizada</h5
    <h3>Muchas gracias por tu reserva <b>${nombreCliente}</b> te esperamos el ${fechaIngreso}, recibirás tu comprobante al correo electónico: <b>${emailCliente}</b>.</h3>`
    Modalcart.appendChild(contenedorFinalizarCompra);
    carrito.pop();
    setTimeout(vaciarCarrito, 4000);
};
function vaciarCarrito(){
    carrito.pop();
    localStorage.clear();
    Modalcart.innerHTML = "";
    const contenedorCarrito = document.createElement("div");
    contenedorCarrito.innerHTML = `<a href="index.html"><img src="../img/carritovacio.gif" alt="Su carrito se encuentra vacío" class="imgCarrito"></a>`
    Modalcart.appendChild(contenedorCarrito);
};
obtenerLocalStorage()