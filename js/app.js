//☺ Variables y constantes
const Modalcart = document.getElementById("carrito");
let carrito = [];
//☺ Funciones
const getData = async () => {
    try {
        await fetch("https://script.google.com/macros/s/AKfycbwkIPRw4AaMHnvg2mbp30tC5rOPkO8MobLcDEY8UeHJsmxNbvS11KOgekwkJsb2_nY/exec?type=get")
        .then((res)=> res.json())
        .then((data)=>{
            localStorage.setItem('data', JSON.stringify(data))
            document.getElementById('spinner').classList.add('d-none')
            mostrarAlojamientos(data)
            obtenerLocalStorage()
            return data;
        })
    } catch (error) {
        console.error(error);
    }
} 

function renderizarServicios(hotel) {
    const mapaServicios = {
        wifi: {
            src: "../img/iconos/wifi.png",
            alt: "Servicio Wifi incluido",
            title: "Servicio Wifi incluido"
        },
        habitacion: {
            src: "../img/iconos/service.png",
            alt: "Servicio a la habitación incluido",
            title: "Servicio a la habitación incluido"
        },
        aire: {
            src: "../img/iconos/air.png",
            alt: "Servicio aire acondicionado incluido",
            title: "Servicio aire acondicionado incluido"
        },
        gym: {
            src: "../img/iconos/gym.png",
            alt: "Servicio gimnasio incluido",
            title: "Servicio gimnasio incluido"
        },
        piscina: {
            src: "../img/iconos/piscina.png",
            alt: "Servicio piscina incluida",
            title: "Servicio piscina incluida"
        }
    };
    const listaDeServicios = hotel.servicios.split(', ');
    const serviciosHTML = listaDeServicios
        .map(nombreServicio => {
            const servicio = mapaServicios[nombreServicio];
            if (servicio) {
                return `<img src="${servicio.src}" alt="${servicio.alt}" title="${servicio.title}" class="servicio">`;
            }
            return '';
        })
        .join('\n');

    return serviciosHTML;
}

function saveOnLocalStorage(){
    localStorage.setItem('carrito', JSON.stringify(carrito))
};

const mostrarAlojamientos = (data) => {
    let contenedor = document.getElementById('container-alojamientos')
    data.forEach((hotel, indice) => {
        const iconosDeServicios = renderizarServicios(hotel)
        const estrellas = () => {
            const iconoEstrella = `<img src="../img/iconos/star.png" alt="cuatro estrellas" class="star">`;
            return iconoEstrella.repeat(parseInt(hotel.estrellas));
        };
        
        card = document.createElement("div")
        card.classList.add('col-12', 'col-md-6', 'col-lg-4', 'wow', 'animate__zoomIn')
        card.innerHTML = `<div class="card alojamiento">
            <div class="card-body">
            <img src="${hotel.imagen1}" class="d-block w-100 mb-2" alt="Puerta de entrada del hotel Hispano">
            <h5 class="card-title text-center h5">${hotel.nombre}</h5>
                <p class="card-text text-center mb-1"><small class="text-muted">${hotel.ciudad}</small></p>
                <div class="estrellas d-flex mb-3 mx-auto justify-content-center" id="estrellas">
                    ${estrellas()}
                </div> 
                <div class="servicios justify-content-center d-flex mx-auto">
                    ${iconosDeServicios}
                </div>  
            </div>
            <div class="modal-footer d-flex justify-content-center">
                <button type="button" class="btn btn-skyblue text-light" data-bs-toggle="modal" data-bs-dismiss="modal" data-bs-target="#Modal-Compra${indice}">Ver más información</button>
            </div>              
        </div>

        <div class="modal fade" id="Modal-Compra${indice}" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header d-flex justify-content-center">
                        <div class="col-12 mx-auto mb-0">
                            <h4 class="text-center">${hotel.nombre}</h4>
                            <p class="card-text text-center">
                                <small class="text-muted">${hotel.ciudad}</small>
                            </p>
                        </div>
                    </div>
                    <div class="modal-body container">
                        <div id="carouselExampleIndicators${indice}" class="carousel slide">
                            <div class="carousel-indicators">
                                <button type="button" data-bs-target="#carouselExampleIndicators${indice}" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                                <button type="button" data-bs-target="#carouselExampleIndicators${indice}" data-bs-slide-to="1" aria-label="Slide 2"></button>
                                <button type="button" data-bs-target="#carouselExampleIndicators${indice}" data-bs-slide-to="2" aria-label="Slide 3"></button>
                            </div>
                            <div class="carousel-inner">
                                <div class="carousel-item active">
                                <img src="${hotel.imagen1}" class="d-block w-100 mx-auto h-50" alt="imagen ${hotel.nombre}">
                                </div>
                                <div class="carousel-item">
                                <img src="${hotel.imagen2}" class="d-block w-100 mx-auto h-50" alt="imagen ${hotel.nombre}">
                                </div>
                                <div class="carousel-item">
                                <img src="${hotel.imagen3}" class="d-block w-100 mx-auto h-50" alt="imagen ${hotel.nombre}">
                                </div>
                            </div>
                            <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators${indice}" data-bs-slide="prev">
                                <span class="carousel-control-prev-icon bg-primary" aria-hidden="true"></span>
                                <span class="visually-hidden">Previous</span>
                            </button>
                            <button class="carousel-control-next " type="button" data-bs-target="#carouselExampleIndicators${indice}" data-bs-slide="next">
                                <span class="carousel-control-next-icon bg-primary" aria-hidden="true"></span>
                                <span class="visually-hidden">Next</span>
                            </button>
                            </div>
                        <div class="row">

                            <div class="row mb-5">
                                <p class="card-text descripcion-alojamiento mt-3">${hotel.descripcion}</p>
                                <h4 class="card-text serv-inc text-center"><b>Servicios incluídos:</b></h4>
                                <div class="servicios justify-content-center d-flex mx-auto">
                                    ${iconosDeServicios}
                                </div>            
                            </div> 
                            <p class="btn"><b>Precio: $${hotel.precio}</b></p>                          
                            <div class="col-12 col-sm-6 mx-auto">
                                <label for="CheckIn" class="form-label">Checkin:</label>
                                <input type="date" class="form-control" name="CheckIn" id="checkIn${indice}" required>
                            </div>
                            <div class="col-12 col-sm-6 mx-auto">
                                <label for="CheckIn" class="form-label">Checkout:</label>
                                <input type="date" class="form-control" name="CheckOut" id="checkOut${indice}" required>
                            </div>
                            <div class="col-12 col-sm-4 mx-auto">
                                <span class="text-center">Habitaciones</span>
                                <input type="number" id="Cant-habitaciones${indice}" class="form-control" aria-label="Cantidad de niños" min="1">
                            </div>
                            <div class="col-12 col-sm-4 mx-auto">
                                <span class="text-center">Adultos</span>
                                <input type="number" id="Cant-adultos${indice}" class="form-control" aria-label="Cantidad de adultos" min="1">
                            </div>
                            <div class="col-12 col-sm-4 mx-auto">
                                <span class="text-center">Niños</span>
                                <input type="number" id="Cant-ninos${indice}" class="form-control" aria-label="Cantidad de niños" min="0">
                            </div>        
                        </div>
                    </div>
                    <div class="modal-footer justify-content-center">
                        <button type="button" class="btn btn-skyblue w-30 text-light" onClick="agregarAlCarrito(${indice})" data-bs-dismiss="modal">Agregar al carrito</button>
                    </div>
                </div>
            </div>
        </div>
        `
        contenedor.appendChild(card);
    });

};

function agregarAlCarrito(indice) {
    const data = JSON.parse(localStorage.getItem('data'));
    let checkIn, checkOut, dias, habitaciones, adultos, ninos;
    if (carrito.length < 1) {
            checkIn = document.getElementById(`checkIn${indice}`).value;
                let ingreso = new Date(checkIn);
                checkOut = document.getElementById(`checkOut${indice}`).value;
                let salida = new Date(checkOut);
                dias = (parseInt((salida - ingreso)/(1000*60*60*24)));
                habitaciones = document.getElementById(`Cant-habitaciones${indice}`).value
                adultos = document.getElementById(`Cant-adultos${indice}`).value
                ninos = document.getElementById(`Cant-ninos${indice}`).value
                if(checkIn && checkOut && dias>=1 && habitaciones>0 && adultos>0 && ninos >=0){
                    carrito.push({
                        hotel: data[indice].nombre,
                        ciudad: data[indice].ciudad,
                        ninos: ninos,
                        dias: dias,
                        checkIn: checkIn,
                        checkOut: checkOut,
                        habitaciones: habitaciones,
                        adultos: adultos,
                        total: (data[indice].precio * dias) + (data[indice].precio * adultos) + (data[indice].precio * ninos * 0.5) + (data[indice].precio * habitaciones)
                    });
                    Swal.fire({
                        title: 'Reservación confirmada!',
                        text: 'Dirijase al carrito para finalizar la reserva.',
                        icon: 'success',
                        showConfirmButton: false,
                        timer: 2500,
                });
            saveOnLocalStorage();
            mostrarCarrito();    
            } else{
                Swal.fire({
                    title: 'Datos incompletos!',
                    text: 'Por favor, complete todos los datos antes de agregar al carrito.',
                    icon: 'error',
                    showConfirmButton: false,
                    timer: 2500,
                });
            }
        } else {
            Swal.fire({
            title: 'Reserva pendiete!',
            text: 'No puedes agregar mas de una reserva al mismo tiempo. Dirijase al carrito para finalizar o cancelar la reserva actual',
            icon: 'error',
            showConfirmButton: false,
            timer: 2500,
        });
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
                <th scope="col"><b>Nombre:</b></th>
                <th scope="col"><input type="text" required class="form-control" id="nombreCliente" placeholder="Ingrese su nombre" aria-describedby="emailHelp"></th>
            </tr>
            <tr>
                <th scope="col"><b>e-Mail:</b></th>
                <th scope="col"><input type="email" class="form-control" id="emailCliente" aria-describedby="emailHelp" placeholder="Ingrese su e-mail"></th>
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
                <label for="horaIngreso" class="form-label">Seleccione la hora de ingreso:</label>
                <input type="time" class="form-control" name="horaIngreso" id="horaIngreso">
            </div>
        </div>
        <div class="modal-footer justify-content-center">
            <button type="button" class="btn btn-success" onClick="confirmarCompra()">Confirmar reserva</button>
            <button type="button" class="btn btn-danger" onClick="vaciarCarrito()">Vaciar carrito</button>
        </div>
        `
    Modalcart.appendChild(contenedorCarrito)
};

function confirmarCompra() {
    const cart = JSON.parse(localStorage.getItem('carrito'));
    const nombreCliente = document.getElementById('nombreCliente').value;
    const emailCliente = document.getElementById('emailCliente').value;
    const horaIngreso = document.getElementById('horaIngreso').value;
    const formatearFecha = (fechaRecibida) => {
        const fecha = new Date(fechaRecibida);
        const dia = String(fecha.getDate()).padStart(2, '0');
        const mes = String(fecha.getMonth() + 1).padStart(2, '0');
        const anio = fecha.getFullYear();
        return `${dia}/${mes}/${anio}`;
    }
    const fechaIngreso = formatearFecha(cart[0].checkIn);
    const fechaSalida = formatearFecha(cart[0].checkOut)
    if(nombreCliente && emailCliente && horaIngreso){
        Modalcart.innerHTML = "";
        const contenedorFinalizarCompra = document.createElement("div");
        contenedorFinalizarCompra.innerHTML = `
            <h4 class="text-center">Reserva finalizada</h4>
            <h5>
                Muchas gracias por tu reserva, <b>${nombreCliente}</b>.
                Te esperamos el <b>${fechaIngreso}</b> a las <b>${horaIngreso} horas.</b>
            </h5>
            <h5>
                Recibirás tu comprobante en el correo electrónico: <b>${emailCliente}</b>.
            </h5>`;
        enviarDatosReserva({
            nombre: nombreCliente,
            email: emailCliente,
            fechaIngreso: fechaIngreso,
            horaIngreso: horaIngreso,
            hotel: cart[0].hotel,
            ciudad: cart[0].ciudad,
            checkOut: fechaSalida,
            total: cart[0].total,
        })
        Modalcart.appendChild(contenedorFinalizarCompra);
        setTimeout(
            vaciarCarrito,
        4000);
    } else {
        Swal.fire({
            title: 'Datos incompletos!',
            text: 'Por favor, complete todos los datos antes de confirmar la reserva.',
            icon: 'error',
            showConfirmButton: false,
            timer: 2500,
        });
    }
}

async function enviarDatosReserva(datos = {}) {
    try {
        fetch(`https://script.google.com/macros/s/AKfycbwkIPRw4AaMHnvg2mbp30tC5rOPkO8MobLcDEY8UeHJsmxNbvS11KOgekwkJsb2_nY/exec?type=reserva&nombre=${datos.nombre}&email=${datos.email}&fechaIngreso=${datos.fechaIngreso}&horaIngreso=${datos.horaIngreso}&checkOut=${datos.checkOut}&hotel=${datos.hotel}&total=${datos.total}&ciudad=${datos.ciudad}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
            })
            .catch(error => console.log(error))
    } catch (error) {
        console.error(error);
    }
}

function vaciarCarrito(){
    carrito.pop();
    localStorage.setItem('carrito', [])
    Modalcart.innerHTML = "";
    const contenedorCarrito = document.createElement("div");
    contenedorCarrito.innerHTML = `<a href="index.html"><img src="../img/carritovacio.gif" alt="Su carrito se encuentra vacío" class="imgCarrito"></a>`
    Modalcart.appendChild(contenedorCarrito);
};

getData()