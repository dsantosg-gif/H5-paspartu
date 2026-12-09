const tramoId = [1, 2, 3, 4, 5, 6];
const tramoTurno = ["MAÑANA", "MAÑANA", "MAÑANA", "TARDE", "TARDE", "TARDE"];
const tramoInicio = ["08:30", "09:25", "10:20", "15:30", "16:25", "17:20"];
const tramoFin = ["09:25", "10:20", "11:15", "16:25", "17:20", "18:15"];

const espacioCodigo = ["A101", "A102", "LAB1", "SUM", "BIB"];
const espacioNombre = ["Aula 1.01", "Aula 1.02", "Laboratorio de Informática", "Salón de Usos Múltiples", "Biblioteca"];
const espacioPlanta = [1, 1, 2, 0, 0];
const espacioTipo = ["AULA", "AULA", "LABORATORIO", "SALON", "BIBLIOTECA"];
const espacioEspecial = [false, false, true, true, false];

const usuarioId = [1, 2, 3, 4, 5, 6, 7];
const usuarioNombre = ["Ana López", "Luis Pérez", "Carmen Ruiz", "Jorge Martín", "Rosa Díaz", "Pablo Sanz", "Lucía Gómez"];
const usuarioRol = ["PROFESOR", "PROFESOR", "JEFATURA", "CONSERJE", "LIMPIEZA", "ALUMNO", "ALUMNO"];

const reservaId = [1, 2, 3, 4];
const reservaFecha = ["2026-12-09", "2026-12-09", "2026-12-10", "2026-12-11"];
const reservaEspacio = ["LAB1", "SUM", "A101", "LAB1"];
const reservaTramo = [1, 3, 2, 4];
const reservaSolicitante = [1, 2, 1, 2];
const reservaAsunto = ["Examen de programación", "Charla de orientación", "Recuperación", "Práctica de redes"];
const reservaEstado = ["ACEPTADA", "PENDIENTE", "ACEPTADA", "RECHAZADA"];
const reservaResueltaPor = [3, 0, 3, 3];

const inventarioEspacio = ["LAB1", "LAB1", "SUM", "BIB", "BIB"];
const inventarioMaterial = ["Portátil", "Proyector", "Micrófono", "Tablet", "Calculadora científica"];
const inventarioUnidades = [20, 1, 2, 10, 15];

const accesoId = [1, 2, 3, 4];
const accesoFechaHora = ["2026-12-09 08:25", "2026-12-09 09:30", "2026-12-09 15:00", "2026-12-09 15:45"];
const accesoUsuario = [1, 1, 5, 5];
const accesoEspacio = ["LAB1", "LAB1", "LAB1", "LAB1"];
const accesoMovimiento = ["ENTRADA", "SALIDA", "ENTRADA", "SALIDA"];
const accesoRegistradoPor = [4, 4, 4, 4];

const prestamoId = [1, 2, 3];
const prestamoEspacio = ["BIB", "BIB", "LAB1"];
const prestamoMaterial = ["Tablet", "Calculadora científica", "Portátil"];
const prestamoAlumno = [6, 7, 6];
const prestamoAutoriza = [1, 2, 1];
const prestamoSalida = ["2026-12-01", "2026-12-02", "2026-12-02"];
const prestamoPrevista = ["2026-12-03", "2026-12-04", "2026-12-02"];
const prestamoDevuelto = ["2026-12-03", "", "2026-12-02"];
