document.addEventListener('DOMContentLoaded', function() {

    const formulario = document.getElementById('form-reserva');
    const STORAGE_KEY = 'reservasAulas';

    formulario.addEventListener('submit', function(event) {
        event.preventDefault();

        const nombre = document.getElementById('nombre').value;
        const apellido = document.getElementById('apellido').value;
        const aula = document.getElementById('aula').value;
        const fecha = document.getElementById('fecha').value;
        const horario = document.getElementById('horario').value;

        const partesHorario = horario.split('-');

        const inicio = partesHorario[0];
        const fin = partesHorario[1];

        const reserva = {
            id: Date.now().toString(),
            nombre: nombre,
            apellido: apellido,
            aula: aula,
            fecha: fecha,
            inicio: inicio,
            fin: fin
        };

        try {
            let reservas = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            ) || [];

            reservas.push(reserva);

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(reservas)
            );

            alert('La reserva se ha realizado correctamente.');

            window.location.href = 'reservaAulas.html';

        } catch (error) {

            console.error('Error al guardar la reserva:', error);

            alert('No se ha podido guardar la reserva.');
        }
    });
});
