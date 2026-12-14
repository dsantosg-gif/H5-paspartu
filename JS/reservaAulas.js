
document.addEventListener('DOMContentLoaded', function() {

    const calendarEl = document.getElementById('calendar');

    const STORAGE_KEY = 'reservasAulas';

    // Obtener reservas guardadas
    function obtenerReservas() {

        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (error) {
            console.error('Error al cargar reservas:', error);
            return [];
        }

    }

    const calendar = new FullCalendar.Calendar(calendarEl, {

        initialView: 'timeGridWeek',

        locale: 'es',
        firstDay: 1,
        weekends: false,

        // Horario completo
        slotMinTime: '08:15:00',
        slotMaxTime: '22:00:00',

        slotDuration: '00:25:00',
        slotLabelInterval: '00:25:00',

        slotLabelFormat: {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        },

        allDaySlot: false,

        height: 'auto',

        // Mostrar inicio y fin de cada intervalo
        slotLabelContent: function(arg) {

            const inicio = arg.date;

            const fin = new Date(
                inicio.getTime() + 25 * 60 * 1000
            );

            function formatoHora(fecha) {
                return fecha.toLocaleTimeString('es-ES', {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false
                });
            }

            return {
                html: formatoHora(inicio) + ' - ' + formatoHora(fin)
            };

        },

        headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,listWeek'
        },

        buttonText: {
            today: 'Hoy',
            month: 'Mes',
            week: 'Semana',
            list: 'Lista'
        },

        // Cargar reservas desde localStorage
        events: function(fetchInfo, successCallback, failureCallback) {

            try {

                const reservas = obtenerReservas();

                const eventos = reservas.map(function(reserva) {

                    return {
                        id: reserva.id,

                        title: 'Aula ' + reserva.aula +
                               ' - ' + reserva.nombre +
                               ' ' + reserva.apellido,

                        start: reserva.fecha + 'T' + reserva.inicio + ':00',

                        end: reserva.fecha + 'T' + reserva.fin + ':00',

                        backgroundColor: '#3788d8',
                        borderColor: '#286090',

                        extendedProps: {
                            nombre: reserva.nombre,
                            apellido: reserva.apellido,
                            aula: reserva.aula,
                            fecha: reserva.fecha,
                            horario: reserva.inicio + ' - ' + reserva.fin
                        }

                    };

                });

                successCallback(eventos);

            } catch (error) {

                failureCallback(error);

            }

        },

        // Mostrar información al pulsar una reserva
        eventClick: function(info) {

            const evento = info.event;
            const datos = evento.extendedProps;

            alert(
                'DATOS DE LA RESERVA\n\n' +
                'Nombre: ' + datos.nombre + '\n' +
                'Apellido: ' + datos.apellido + '\n' +
                'Aula: ' + datos.aula + '\n' +
                'Fecha: ' + datos.fecha + '\n' +
                'Horario: ' + datos.horario
            );

        }

    });

    calendar.render();

    // Actualizar calendario si cambian las reservas desde otra pestaña
    window.addEventListener('storage', function(e) {

        if (e.key === STORAGE_KEY) {
            calendar.refetchEvents();
        }

    });

});
