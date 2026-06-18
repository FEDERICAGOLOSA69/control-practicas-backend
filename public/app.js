const formulario = document.getElementById('registroForm');
const listaRegistros = document.getElementById('listaRegistros');
const totalHorasTexto = document.getElementById('totalHoras');
const buscador = document.getElementById('buscador');

let totalHoras = 0;

cargarRegistros()

buscador.addEventListener('input', () => {
    cargarRegistros();
});

formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const entrada = document.getElementById('entrada').value;
    const salida = document.getElementById('salida').value;

    const nuevoRegistro = {
        alumno: document.getElementById('alumno').value,
        matricula: document.getElementById('matricula').value,
        escuela: document.getElementById('escuela').value,
        empresa: document.getElementById('empresa').value,
        fecha: document.getElementById('fecha').value,
        entrada,
        salida,
        actividad: document.getElementById('actividad').value,
        horas: calcularHoras(entrada, salida)
    };

    const respuesta = await fetch('/registros', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(nuevoRegistro)
    });

if (respuesta.ok) {

    alert('✅ Registro guardado correctamente');

    formulario.reset();
    cargarRegistros();

} else {

    alert('Error al guardar registro');

}
});

function calcularHoras(entrada, salida) {
    const inicio = new Date(`1970-01-01T${entrada}`);
    const fin = new Date(`1970-01-01T${salida}`);

    return (fin - inicio) / (1000 * 60 * 60);
}

async function cargarRegistros() {

    const respuesta = await fetch('/registros');
    const registros = await respuesta.json();
    const textoBusqueda = buscador.value.toLowerCase();


    listaRegistros.innerHTML = '';

    totalHoras = 0;

registros.forEach(registro => {

    const coincide =
        registro.alumno.toLowerCase().includes(textoBusqueda) ||
        registro.matricula.toLowerCase().includes(textoBusqueda);

    if (!coincide && textoBusqueda !== '') return;

    totalHoras += registro.horas;

    const div = document.createElement('div');

    div.innerHTML = `
        <div class="registro">

            <p><strong>Alumno:</strong> ${registro.alumno}</p>
            <p><strong>Matrícula:</strong> ${registro.matricula}</p>
            <p><strong>Escuela:</strong> ${registro.escuela}</p>
            <p><strong>Empresa:</strong> ${registro.empresa}</p>
            <p><strong>Fecha:</strong> ${registro.fecha}</p>
            <p><strong>Entrada:</strong> ${registro.entrada}</p>
            <p><strong>Salida:</strong> ${registro.salida}</p>
            <p><strong>Actividad:</strong> ${registro.actividad}</p>
            <p><strong>Horas:</strong> ${registro.horas}</p>

<button onclick="editarRegistro('${registro._id}')">
    Editar
</button>

<button
    class="btn-eliminar"
    onclick="eliminarRegistro('${registro._id}')">
    🗑️ Eliminar
</button>

            <hr>

        </div>
    `;

    listaRegistros.appendChild(div);

});

const restantes =
    (488 - totalHoras).toFixed(1);

const porcentaje =
    ((totalHoras / 488) * 100).toFixed(1);

totalHorasTexto.textContent =
`${totalHoras} / 488 horas (Faltan ${restantes} horas) | ${porcentaje}%`;

const textoPorcentaje =
    document.getElementById('porcentaje');

const barraProgreso =
    document.getElementById('progreso');

if (textoPorcentaje) {
    textoPorcentaje.textContent =
        `${porcentaje}% completado`;
}

if (barraProgreso) {
    barraProgreso.style.width =
        `${porcentaje}%`;
}

if (totalHoras >= 488) {

    alert(
        '🎉 ¡Felicidades! Has completado las 488 horas requeridas.'
    );

}

}
async function eliminarRegistro(id) {

    const confirmar = confirm(
        '¿Eliminar este registro?'
    );

    if (!confirmar) return;

    await fetch(`/registros/${id}`, {
        method: 'DELETE'
    });

    cargarRegistros();
}

async function editarRegistro(id) {

    const alumno = prompt("Alumno:");
    if (alumno === null) return;

    const matricula = prompt("Matrícula:");
    if (matricula === null) return;

    const escuela = prompt("Escuela:");
    if (escuela === null) return;

    const empresa = prompt("Empresa:");
    if (empresa === null) return;

    const fecha = prompt("Fecha (YYYY-MM-DD):");
    if (fecha === null) return;

    const entrada = prompt("Hora de entrada:");
    if (entrada === null) return;

    const salida = prompt("Hora de salida:");
    if (salida === null) return;

    const actividad = prompt("Actividad:");
    if (actividad === null) return;

    const horaEntrada = new Date(`2000-01-01 ${entrada}`);
    const horaSalida = new Date(`2000-01-01 ${salida}`);

    const horas =
        (horaSalida - horaEntrada) / (1000 * 60 * 60);

    await fetch(`/registros/${id}`, {

        method: 'PUT',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({

            alumno,
            matricula,
            escuela,
            empresa,
            fecha,
            entrada,
            salida,
            actividad,
            horas

        })

    });

    cargarRegistros();
}