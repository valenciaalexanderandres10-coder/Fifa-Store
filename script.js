let total = 0;
let logueado = false;

const lista = document.getElementById("lista");
const modal = document.getElementById("modal");
const contenido = document.getElementById("contenidoModal");

/* AGREGAR */
function agregar(nombre, precio){
    let li = document.createElement("li");
    li.textContent = nombre + " - $" + precio;
    lista.appendChild(li);

    total += precio;
    document.getElementById("total").innerText = total;
}

/* RESUMEN FUNCIONANDO */
function verResumen(){
    if(total === 0){
        alert("Carrito vacío");
        return;
    }

    contenido.innerHTML = `
    <h3>Resumen</h3>
    <p>Total: $${total}</p>
    <button onclick="comprar()">Finalizar compra</button>
    `;

    modal.style.display = "block";
}

/* LOGIN + COMPRA BIEN */
function comprar(){
    if(!logueado){
        mostrarLogin();
        return;
    }

    contenido.innerHTML = `
    <h3>Compra exitosa</h3>
    <p>Total: $${total}</p>
    `;

    modal.style.display = "block";
}

function mostrarLogin(){
    contenido.innerHTML = `
    <h3>Login</h3>
    <input id="user" placeholder="Usuario"><br><br>
    <input id="pass" type="password" placeholder="Contraseña"><br><br>
    <button onclick="login()">Entrar</button>
    `;

    modal.style.display = "block";
}

function login(){
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if(u !== "" && p !== ""){
        logueado = true;
        alert("Login correcto");
        cerrarModal();
    } else {
        alert("Completa los datos");
    }
}

/* PAGOS FUNCIONANDO */
function abrirPago(tipo){
    let html = "<h3>Datos de pago</h3>";

    if(tipo==="tarjeta"){
        html += `<input id="n" placeholder="Número"><br><br>
                 <input id="c" placeholder="CVV">`;
    }

    if(tipo==="nequi"){
        html += `<input id="t" placeholder="Teléfono"><br><br>
                 <input id="co" placeholder="Código">`;
    }

    if(tipo==="transferencia"){
        html += `<input id="b" placeholder="Banco">`;
    }

    html += `<br><br><button onclick="guardarPago()">Guardar</button>`;

    contenido.innerHTML = html;
    modal.style.display = "block";
}

function guardarPago(){
    alert("Datos guardados correctamente");
    cerrarModal();
}

/* OTROS */
function cerrarModal(){
    modal.style.display = "none";
}

function irCarrito(){
    document.getElementById("carrito").scrollIntoView();
}

/* BUSCADOR */
function filtrar(){
    let v = document.getElementById("buscador").value.toLowerCase();
    document.querySelectorAll(".card").forEach(c=>{
        c.style.display = c.innerText.toLowerCase().includes(v) ? "block" : "none";
    });
}