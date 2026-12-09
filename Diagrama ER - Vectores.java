public class ReservasEscuela {

    static int[]    tramoId     = {1, 2, 3, 4, 5, 6};
    static String[] tramoTurno  = {"MAÑANA", "MAÑANA", "MAÑANA", "TARDE", "TARDE", "TARDE"};
    static String[] tramoInicio = {"08:30", "09:25", "10:20", "15:30", "16:25", "17:20"};
    static String[] tramoFin    = {"09:25", "10:20", "11:15", "16:25", "17:20", "18:15"};

    static String[]  espacioCodigo   = {"A101", "A102", "LAB1", "SUM", "BIB"};
    static String[]  espacioNombre   = {"Aula 1.01", "Aula 1.02", "Laboratorio de Informática", "Salón de Usos Múltiples", "Biblioteca"};
    static int[]     espacioPlanta   = {1, 1, 2, 0, 0};
    static String[]  espacioTipo     = {"AULA", "AULA", "LABORATORIO", "SALON", "BIBLIOTECA"};
    static boolean[] espacioEspecial = {false, false, true, true, false};

    static int[]    usuarioId     = {1, 2, 3, 4, 5, 6, 7};
    static String[] usuarioNombre = {"Ana López", "Luis Pérez", "Carmen Ruiz", "Jorge Martín", "Rosa Díaz", "Pablo Sanz", "Lucía Gómez"};
    static String[] usuarioRol    = {"PROFESOR", "PROFESOR", "JEFATURA", "CONSERJE", "LIMPIEZA", "ALUMNO", "ALUMNO"};
    static int[]    reservaId          = {1, 2, 3, 4};
    static String[] reservaFecha       = {"2026-12-09", "2026-12-09", "2026-12-10", "2026-12-11"};
    static String[] reservaEspacio     = {"LAB1", "SUM", "A101", "LAB1"};
    static int[]    reservaTramo       = {1, 3, 2, 4};
    static int[]    reservaSolicitante = {1, 2, 1, 2};
    static String[] reservaAsunto      = {"Examen de programación", "Charla de orientación", "Recuperación", "Práctica de redes"};
    static String[] reservaEstado      = {"ACEPTADA", "PENDIENTE", "ACEPTADA", "RECHAZADA"};
    static int[]    reservaResueltaPor = {3, 0, 3, 3};

    static String[] inventarioEspacio  = {"LAB1", "LAB1", "SUM", "BIB", "BIB"};
    static String[] inventarioMaterial = {"Portátil", "Proyector", "Micrófono", "Tablet", "Calculadora científica"};
    static int[]    inventarioUnidades = {20, 1, 2, 10, 15};

    static int[]    accesoId            = {1, 2, 3, 4};
    static String[] accesoFechaHora     = {"2026-12-09 08:25", "2026-12-09 09:30", "2026-12-09 15:00", "2026-12-09 15:45"};
    static int[]    accesoUsuario       = {1, 1, 5, 5};
    static String[] accesoEspacio       = {"LAB1", "LAB1", "LAB1", "LAB1"};
    static String[] accesoMovimiento    = {"ENTRADA", "SALIDA", "ENTRADA", "SALIDA"};
    static int[]    accesoRegistradoPor = {4, 4, 4, 4};

    static int[]    prestamoId       = {1, 2, 3};
    static String[] prestamoEspacio  = {"BIB", "BIB", "LAB1"};
    static String[] prestamoMaterial = {"Tablet", "Calculadora científica", "Portátil"};
    static int[]    prestamoAlumno   = {6, 7, 6};
    static int[]    prestamoAutoriza = {1, 2, 1};
    static String[] prestamoSalida   = {"2026-12-01", "2026-12-02", "2026-12-02"};
    static String[] prestamoPrevista = {"2026-12-03", "2026-12-04", "2026-12-02"};
    static String[] prestamoDevuelto = {"2026-12-03", "", "2026-12-02"};
