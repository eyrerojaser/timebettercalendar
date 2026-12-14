/* TIME · idiomas (Español / English)
   Traduce la pantalla al vuelo: cada texto en español se cambia por su versión en inglés
   (y se restaura al volver a español). Lo que la persona escribe (metas, notas…) nunca se traduce.
   Para agregar o corregir una frase en inglés, edita la lista EN de abajo. */
(function () {
  'use strict';
  var EN = {
    'Compartir mi calendario': 'Share my calendar',
    'Deja que tu esposo, tu hijo o quien tú quieras vea tu calendario. Solo ven, no pueden cambiar nada, y tú decides qué actividades son privadas.': 'Let your spouse, your child or anyone you choose see your calendar. They can only view it, not change anything, and you decide which activities are private.',
    'Cambiar código': 'Change code',
    'Dejar de compartir': 'Stop sharing',
    'Ver el calendario de otra persona': "View someone else's calendar",
    'Pega el código que te mandaron': 'Paste the code you were sent',
    'Agregar': 'Add',
    'Quitar': 'Remove',
    'Tu nombre (así te verán)': 'Your name (how they will see you)',
    'Traer mi Google, Apple o Samsung Calendar': 'Bring in my Google, Apple or Samsung Calendar',
    'Pega el enlace de tu calendario, o sube el archivo .ics. Tus citas aparecen aquí en otro color, solo para ver.': 'Paste your calendar link, or upload the .ics file. Your events show up here in another color, view-only.',
    'Pega el enlace de tu calendario': 'Paste your calendar link',
    'Agregar enlace': 'Add link',
    'Subir un archivo .ics': 'Upload an .ics file',
    '¿Dónde encuentro el enlace?': 'Where do I find the link?',
    '🔒 Privada: no se muestra a quien comparte mi calendario': '🔒 Private: hidden from people I share my calendar with',
    'Importado · se actualiza solo': 'Imported · updates automatically',
    'Importado de archivo': 'Imported from file',
    'Ya no se comparte': 'No longer shared',
    'Calendario importado': 'Imported calendar',
    'Calendario compartido': 'Shared calendar',
    // ---- Pantalla de código y marca ----
    'Ej. Crecer en tecnología': 'e.g. Grow in tech',
    'Todavía no hay fotos aquí. Las fotos que agregues en tus días y en My Vision van a aparecer en esta galería.': 'No photos here yet. The photos you add to your days and to My Vision will appear in this gallery.',
    '¡Bienvenida!': 'Welcome!',
    'Notas': 'Notes', 'Notas rápidas': 'Quick notes', 'Enfoque de la semana': 'Focus of the week', 'Pendientes': 'To-do', 'Ideas': 'Ideas', 'Citas': 'Appointments', 'Gratitud': 'Gratitude', 'Reflexión de la semana': 'Reflection of the week', 'Escribe aquí…': 'Write here…', 'Título del cuadro': 'Box title', 'Color de los cuadros': 'Box color', 'Página de notas de la semana': 'Weekly notes page', 'Tema': 'Theme',
    'Planea, organiza y alcanza tus metas': 'Plan, Organize and Achieve Your Goals',
    'Obtener mi calendario': 'Get My Calendar',
    '¿Ya tienes un código?': 'Already have a code?',
    'Escribe tu código de activación': 'Enter your activation code',
    'Activar ahora': 'Activate Now',
    'Calendario TIME en un iPhone': 'TIME calendar on an iPhone',
    'Tu espacio para planear tus metas, cuidar tus días y soñar en grande.': 'Your space to plan your goals, take care of your days and dream big.',
    'Escribe el código de compra que te aparece al pagar para empezar.': 'Enter the purchase code you got after paying to get started.',
    'Código de compra': 'Purchase code',
    'Activar mi calendario': 'Activate my calendar',
    '¿Aún no tienes código?': "Don't have a code yet?",
    'Compra tu calendario aquí': 'Get your calendar here',
    'Idioma': 'Language',
    '¿Perdiste tu código? Recupéralo con tu correo': 'Lost your code? Get it back with your email',
    'Correo con el que compraste': 'Email you used to buy',
    'Enviarme el código': 'Send me the code',
    'Si ese correo tiene una compra, te enviamos el código. Revisa también tu carpeta de spam.': 'If that email has a purchase, we sent you the code. Check your spam folder too.',
    'Escribe un correo válido.': 'Enter a valid email.',
    'La recuperación por correo no está disponible ahora. Escríbenos a edigitalstudio25@gmail.com y te ayudamos.': 'Email recovery is not available right now. Write to edigitalstudio25@gmail.com and we will help you.',
    'Este código se activó en otro dispositivo y se cerró aquí. Escríbelo otra vez para volver a entrar.': 'This code was activated on another device and was closed here. Enter it again to get back in.',
    'Demasiados intentos. Espera un rato e inténtalo de nuevo.': 'Too many attempts. Wait a while and try again.',
    'No se pudo enviar el correo. Inténtalo de nuevo en un momento.': 'Could not send the email. Try again in a moment.',
    'Sin conexión. Conéctate a Internet e inténtalo de nuevo.': 'No connection. Connect to the Internet and try again.',
    'Políticas': 'Policies', 'Política de reembolsos': 'Refund policy', 'Términos y condiciones': 'Terms and conditions', 'Política de privacidad': 'Privacy policy',
    'Escribe tu código completo (12 letras y números).': 'Enter your full code (12 letters and numbers).',
    'Ese código no es válido. Revísalo y vuelve a escribirlo.': "That code isn't valid. Check it and type it again.",
    'Este código ya no está activo. Escríbenos y lo resolvemos.': 'This code is no longer active. Write to us and we will sort it out.',
    'Este código ya se usó en el máximo de dispositivos. Escríbenos y lo resolvemos.': 'This code has already been used on the maximum number of devices. Write to us and we will sort it out.',
    'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.': 'Too many attempts. Wait a few minutes and try again.',
    'No se pudo activar. Revisa tu conexión e inténtalo de nuevo.': 'Could not activate. Check your connection and try again.',
    'Sin conexión. Conéctate a Internet para activarlo la primera vez.': 'No connection. Connect to the Internet to activate it the first time.',
    // ---- Navegación y encabezado ----
    'Metas': 'Goals', 'Calendario': 'Calendar', 'Galería': 'Gallery', 'My Vision': 'My Vision',
    'Mi perfil': 'My profile', 'Configuración': 'Settings', 'Agregar': 'Add',
    'Secciones': 'Sections', 'Estación del año': 'Season', 'Automático': 'Auto', 'Automático, según el mes': 'Auto, based on the month',
    'Instalar app en este dispositivo': 'Install app on this device',
    'Mes anterior': 'Previous month', 'Mes siguiente': 'Next month',
    'Portada': 'Cover', 'Portada del mes': 'Cover of the month',
    'Mis metas': 'My goals', 'Mis metas de este mes': 'My goals this month', 'Meta del mes': 'Goal of the month',
    'Lo que imaginas hoy, lo construyes mañana.': 'What you imagine today, you build tomorrow.',
    'Sueña · Planifica · Hazlo': 'Dream · Plan · Do it',
    'Disciplina hoy, la vida que amo mañana': 'Discipline today, the life I love tomorrow',
    'Disciplina hoy, la vida que amo mañana.': 'Discipline today, the life I love tomorrow.',
    // ---- Meses y días ----
    'enero': 'January', 'febrero': 'February', 'marzo': 'March', 'abril': 'April', 'mayo': 'May', 'junio': 'June',
    'julio': 'July', 'agosto': 'August', 'septiembre': 'September', 'octubre': 'October', 'noviembre': 'November', 'diciembre': 'December',
    'domingo': 'Sunday', 'lunes': 'Monday', 'martes': 'Tuesday', 'miércoles': 'Wednesday', 'jueves': 'Thursday', 'viernes': 'Friday', 'sábado': 'Saturday',
    'dom': 'sun', 'lun': 'mon', 'mar': 'tue', 'mié': 'wed', 'jue': 'thu', 'vie': 'fri', 'sáb': 'sat',
    'Domingo': 'Sunday', 'Lunes': 'Monday', 'La semana empieza el': 'The week starts on', 'Primer día de la semana': 'First day of the week',
    // ---- Estaciones ----
    'Primavera': 'Spring', 'Verano': 'Summer', 'Otoño': 'Autumn', 'Invierno': 'Winter',
    'Lo que siembras hoy florece mañana: un mes lleno de ganas nuevas.': 'What you plant today blooms tomorrow: a month full of fresh energy.',
    'Días largos, energía de sobra y un verano lleno de luz.': 'Long days, plenty of energy and a summer full of light.',
    'Nuevos hábitos, nuevas oportunidades, un otoño lleno de posibilidades.': 'New habits, new opportunities, an autumn full of possibilities.',
    'Calma, enfoque y calor de hogar: un invierno para crecer hacia adentro.': 'Calm, focus and the warmth of home: a winter to grow inward.',
    'La primavera me recuerda que siempre se puede volver a empezar.': 'Spring reminds me that I can always start again.',
    'El verano me recuerda que la alegría también es una meta.': 'Summer reminds me that joy is also a goal.',
    'El otoño me recuerda que soltar también es crecer.': 'Autumn reminds me that letting go is also growing.',
    'El invierno me recuerda que descansar también es avanzar.': 'Winter reminds me that resting is also moving forward.',
    // ---- Metas ----
    'Agrega tu primera meta': 'Add your first goal', 'Nueva meta': 'New goal', 'metas cumplidas': 'goals done', 'Escribe tu meta': 'Write your goal',
    'Ya tienes el máximo de metas este mes': "You've reached the goal limit for this month",
    'Foto de la meta': 'Goal photo', 'Eliminar meta': 'Delete goal', 'Marcar como cumplida': 'Mark as done', 'Meta cumplida': 'Goal done',
    '¿Qué quieres lograr?': 'What do you want to achieve?', 'Escribe lo que quieres lograr. Una cosa por línea.': 'Write what you want to achieve. One thing per line.',
    'sin título': 'untitled',
    // ---- Día ----
    'Mis propósitos del día': "My day's intentions", 'Enfoque de hoy': "Today's focus", 'Foto del día': 'Photo of the day',
    'Marcar como completado': 'Mark as completed', 'Día completado': 'Day completed', 'Completado': 'Completed', 'completado': 'completed', 'hoy': 'today',
    'Categoría': 'Category', 'Categorías': 'Categories', 'Tus categorías': 'Your categories', 'Agregar categoría': 'Add category', 'Nueva categoría': 'New category',
    'Ej. Familia, Salud, Viajes': 'e.g. Family, Health, Travel', 'Escribe un nombre para la categoría': 'Enter a name for the category',
    'Duración': 'Duration', 'Sin duración': 'No duration', '15 min': '15 min', '30 min': '30 min', '45 min': '45 min', '1 hora': '1 hour', '1 h 30 min': '1 h 30 min', '2 horas': '2 hours', '3 horas': '3 hours',
    'Repetir': 'Repeat', 'No se repite': 'Does not repeat', 'Cada día': 'Every day', 'Cada semana': 'Every week', 'Cada mes': 'Every month', 'Días elegidos': 'Chosen days',
    'Hasta (opcional)': 'Until (optional)', 'Los cambios y la eliminación se aplican a toda la serie.': 'Changes and deleting apply to the whole series.', 'Elige al menos un día': 'Pick at least one day', 'Se repite': 'Repeats',
    'Hábitos': 'Habits', 'Mis hábitos': 'My habits', 'Nuevo hábito': 'New habit', 'Hábito': 'Habit', 'Editar hábito': 'Edit habit', 'Esta semana': 'This week', 'Semana anterior': 'Previous week', 'Semana siguiente': 'Next week',
    '¿Qué hábito quieres crear?': 'What habit do you want to build?', 'Ej. Tomar agua': 'e.g. Drink water', '¿Cada cuánto?': 'How often?', 'Todos los días': 'Every day', 'Algunas veces por semana': 'A few times a week', '¿Cuántas veces por semana?': 'How many times a week?',
    'Guardar hábito': 'Save habit', 'Eliminar hábito': 'Delete habit', 'Hábito guardado': 'Habit saved', 'Hábito eliminado': 'Habit deleted', 'Escribe el nombre del hábito': 'Write the habit name',
    'Un hábito a la vez': 'One habit at a time', 'Crea tu primer hábito, diario o semanal, y marca los días que cumplas. Verás tu progreso en círculos de colores.': 'Create your first habit, daily or weekly, and check off the days you do it. You will see your progress in colored circles.', 'Crear mi primer hábito': 'Create my first habit',
    'Tu progreso de la semana': 'Your progress this week', ' vez por semana': ' time a week', ' veces por semana': ' times a week',
    'Semana': 'Week', 'Mi semana': 'My week', 'Actividad': 'Activity', 'Prioridades de la semana': 'Weekly priorities', 'Lo más importante de esta semana': 'The most important thing this week', 'Prioridad cumplida': 'Priority done',
    'Ocupado': 'Busy', 'Disponible': 'Available', 'Ver mi día por horas': 'See my day by hours', 'Días de la semana': 'Days of the week',
    'Stickers': 'Stickers', 'Más pequeño': 'Smaller', 'Más grande': 'Bigger', 'Girar a la izquierda': 'Rotate left', 'Girar a la derecha': 'Rotate right', 'Duplicar': 'Duplicate', 'Quitar sticker': 'Remove sticker', 'Cambiar tamaño': 'Resize',
    'Papeles estampados': 'Patterned papers', 'Recto': 'Straight', 'Nueva nota': 'New note', 'Ir a esta semana': 'Go to this week', 'Nota de la semana': 'Weekly note', 'Editar nota': 'Edit note', 'Tipo': 'Type', 'Nota': 'Note', 'Lista': 'List', 'Idea': 'Idea', 'Recordatorio': 'Reminder', 'Reflexión': 'Reflection', 'Escribe aquí': 'Write here', 'Fecha de la nota': 'Note date', 'Eliminar nota': 'Delete note', '¿Seguro? Toca otra vez': 'Sure? Tap again', 'Nota eliminada': 'Note deleted', 'Esta semana': 'This week', 'Ej. Ideas para esta semana': 'E.g. Ideas for this week', 'Listas, ideas, recordatorios, reflexiones…': 'Lists, ideas, reminders, reflections…', 'Todavía no hay notas esta semana. Toca “Nueva nota” para empezar tu cuaderno.': 'No notes this week yet. Tap “New note” to start your notebook.', 'No escribiste notas en esta semana.': 'You did not write notes this week.', 'Papel agregado': 'Paper added', 'Fondo borrado': 'Background deleted', '¿Borrar?': 'Delete?', 'Mis stickers': 'My stickers', 'Subir': 'Upload', 'Quitar este fondo': 'Remove this background', 'Claridad': 'Brightness', 'Subir mi propio fondo': 'Upload my own background', 'Quitar foto': 'Remove photo', 'Sticker agregado': 'Sticker added', 'Sticker borrado': 'Sticker deleted', 'Fondo agregado': 'Background added', 'Fondo quitado': 'Background removed', 'Enderezar': 'Straighten', 'Girar': 'Rotate', 'Papel estampado': 'Patterned paper', 'Papel de fondo': 'Background paper', 'Papel de fondo del día': 'Day background paper', 'Sin papel': 'No paper', 'La más importante': 'The most important', 'Sin color': 'No color', 'Fondo': 'Background', 'Color de fondo': 'Background color', 'Bono: planner imprimible': 'Bonus: printable planner', 'Un regalo por tu compra: el planner para imprimir en casa (tamaño carta). Se descarga en PDF.': 'A gift with your purchase: the printable planner (US Letter size), as a PDF download.', 'Planner en español': 'Planner in Spanish', 'Planner in English': 'Planner in English', '¡Es esta!': 'This one!', 'Adorno': 'Sticker', 'Sin adorno': 'No sticker', 'Adorno de la cita': 'Event sticker', 'Quitar': 'Remove', 'Quitar foto': 'Remove photo', 'Foto': 'Photo', 'Fotos': 'Photos', 'Agregar fotos': 'Add photos', 'Agregar una foto': 'Add a photo', 'Cambiar': 'Change',
    'Listo': 'Done', 'Guardar': 'Save', 'Cerrar': 'Close', 'Color': 'Color', 'Todo': 'All',
    'Alguna foto no se pudo leer.': 'Some photo could not be read.', 'No se pudo leer esa foto. Prueba con otra.': 'Could not read that photo. Try another one.',
    // ---- Categorías por defecto ----
    'Tecnología': 'Technology', 'Negocios': 'Business', 'Contenido': 'Content', 'Casa': 'Home', 'Personal': 'Personal', 'Estudio': 'Study',
    // ---- Actividades ----
    'Actividades con hora': 'Timed activities', 'Agregar actividad': 'Add activity', 'Nueva actividad': 'New activity', 'Editar actividad': 'Edit activity',
    'Actividad': 'Activity', 'Guardar actividad': 'Save activity', 'Eliminar actividad': 'Delete activity', 'Actividad guardada': 'Activity saved', 'Actividad eliminada': 'Activity deleted',
    'Actividad guardada. Activa las notificaciones para recibir el aviso.': 'Activity saved. Turn on notifications to receive the alert.',
    '¿Qué vas a hacer?': 'What are you going to do?', 'Ej. Reunión con clienta': 'e.g. Meeting with a client', 'Escribe qué vas a hacer': 'Enter what you are going to do', 'Elige una fecha': 'Pick a date',
    'Sin hora': 'No time', 'Elegir hora': 'Choose time', 'Minutos': 'Minutes', 'AM o PM': 'AM or PM',
    'Fecha': 'Date', 'Hora': 'Time', 'Color de la cita': 'Event color', 'Todo el día': 'All day', 'Recordatorio': 'Reminder', 'Recordatorios': 'Reminders',
    'Marcar actividad como hecha': 'Mark activity as done',
    'Sin recordatorio': 'No reminder', 'A la hora': 'At the time', 'a la hora': 'at the time', '15 minutos antes': '15 minutes before', '30 minutos antes': '30 minutes before', '1 hora antes': '1 hour before',
    '15 min antes': '15 min before', '30 min antes': '30 min before', '1 h antes': '1 h before',
    'Elige una hora para poder activar un recordatorio.': 'Pick a time to turn on a reminder.',
    'Azul': 'Blue', 'Lila': 'Lilac', 'Rosa': 'Pink', 'Verde': 'Green', 'Amarillo': 'Yellow', 'Naranja': 'Orange',
    'Toca de nuevo para eliminar': 'Tap again to delete', 'Toca otra vez para confirmar': 'Tap again to confirm',
    // ---- Fechas importantes ----
    'Fechas importantes': 'Important dates', 'Fecha importante': 'Important date', 'Agregar fecha importante': 'Add important date', 'Fecha importante guardada': 'Important date saved',
    '¿Qué se celebra?': 'What are we celebrating?', 'Ej. Cumpleaños de mamá': "e.g. Mom's birthday", 'Escribe qué se celebra': 'Enter what is being celebrated',
    'Tipo': 'Type', 'Cumpleaños': 'Birthday', 'Aniversario': 'Anniversary', 'Otro': 'Other', 'Se repite cada año': 'Repeats every year', 'Nombre': 'Name',
    'Año Nuevo': "New Year's Day", 'Día de Martin Luther King Jr.': 'Martin Luther King Jr. Day', 'Día de San Valentín': "Valentine's Day", 'Día de los Presidentes': "Presidents' Day",
    'Día de San Patricio': "St. Patrick's Day", 'Domingo de Pascua': 'Easter Sunday', 'Día de las Madres': "Mother's Day", 'Día de los Caídos': 'Memorial Day', 'Día del Padre': "Father's Day",
    'Juneteenth': 'Juneteenth', 'Día de la Independencia': 'Independence Day', 'Día del Trabajo': 'Labor Day', 'Halloween': 'Halloween', 'Día de los Veteranos': "Veterans Day",
    'Día de Acción de Gracias': 'Thanksgiving', 'Nochebuena': 'Christmas Eve', 'Navidad': 'Christmas Day', 'Fin de Año': "New Year's Eve",
    // ---- My Vision ----
    'Metas futuras': 'Future goals', 'Viajes': 'Travel', 'Ingresos': 'Income', 'Proyectos': 'Projects', 'Ideas': 'Ideas', 'Inspiración': 'Inspiration',
    'Nueva nota': 'New note', 'Mi nota': 'My note', 'Mis notas': 'My notes', 'Nota sin título': 'Untitled note', 'Título': 'Title', 'Eliminar nota': 'Delete note', 'Lograda': 'Achieved', 'Marcar como lograda': 'Mark as achieved',
    'Filtrar por tema': 'Filter by topic', 'Filtrar galería': 'Filter gallery', 'Tema': 'Topic', 'Nota eliminada': 'Note deleted', 'No hay notas en este tema todavía.': 'No notes in this topic yet.',
    'Ej. Viaje a Japón': 'e.g. Trip to Japan', 'Escribe tu meta o tu idea: qué quieres lograr, cuánto, para cuándo…': 'Write your goal or idea: what you want to achieve, how much, by when…',
    'Aquí guardas tus metas futuras, viajes, ideas de ingresos, proyectos e inspiración. Toca “Nueva nota” para empezar y agrega fotos desde tu teléfono.': 'Here you keep your future goals, trips, income ideas, projects and inspiration. Tap “New note” to start and add photos from your phone.',
    'Ver foto': 'View photo',
    // ---- Configuración ----
    'Tu nombre': 'Your name', 'Tu frase de portada': 'Your cover phrase',
    'Activar recordatorios': 'Turn on reminders', 'Probar aviso': 'Test alert', 'Desactivar': 'Turn off',
    'Recibe un aviso antes de cada actividad, a la hora que elijas.': 'Get an alert before each activity, at the time you choose.',
    'Al guardar te pediremos permiso para enviarte notificaciones.': 'When you save, we will ask for permission to send you notifications.',
    'Activos. Los avisos llegan a este dispositivo aunque la app esté cerrada.': 'On. Alerts reach this device even when the app is closed.',
    'Activos solo con la app abierta. Para recibirlos con la app cerrada, la app debe publicarse con GitHub y Netlify (ver README).': 'On only while the app is open.',
    'Recordatorios desactivados en este dispositivo': 'Reminders are off on this device',
    'Este navegador no permite notificaciones': 'This browser does not allow notifications', 'Este navegador no permite notificaciones.': 'This browser does not allow notifications.',
    'Las notificaciones están bloqueadas para esta app. Actívalas en los ajustes del navegador o del teléfono y vuelve aquí.': 'Notifications are blocked for this app. Turn them on in your browser or phone settings and come back here.',
    'Las notificaciones están bloqueadas para esta app. Actívalas en los ajustes del navegador o del teléfono.': 'Notifications are blocked for this app. Turn them on in your browser or phone settings.',
    'En iPhone o iPad, primero instala la app (Compartir → Agregar a pantalla de inicio) y activa los recordatorios desde ahí.': 'On iPhone or iPad, first install the app (Share → Add to Home Screen) and turn on reminders from there.',
    'No se pudo activar el aviso con la app cerrada en este dispositivo. Con la app abierta, los recordatorios sí funcionan.': 'Could not turn on closed-app alerts on this device. Reminders still work while the app is open.',
    'Sin conexión con el servicio de avisos. Se reintentará.': 'No connection to the alert service. It will retry.',
    'Aviso de prueba': 'Test alert', 'Así se verá un recordatorio.': 'This is how a reminder will look.', 'No se pudo mostrar el aviso': 'Could not show the alert',
    'Cierra la app. En 1 minuto debe llegar un aviso.': 'Close the app. An alert should arrive in 1 minute.',
    '¡Funciona! Este aviso llegó con la app cerrada.': 'It works! This alert arrived with the app closed.',
    'Sincronizar mis dispositivos': 'Sync my devices', 'Activar sincronización': 'Turn on sync', 'Ya tengo un código': 'I already have a code', 'Pega tu código': 'Paste your code',
    'Conectar': 'Connect', 'Copiar': 'Copy', 'Sincronizar ahora': 'Sync now', 'Código copiado': 'Code copied', 'Selecciona el código y cópialo': 'Select the code and copy it',
    'Ten tu calendario igual en la computadora y en el teléfono. Actívalo primero en el dispositivo que ya tiene tus datos.': 'Keep your calendar the same on your computer and your phone. Turn it on first on the device that already has your data.',
    'Esta función se activa al publicar la app con GitHub o con la terminal de Netlify (no arrastrando la carpeta). Mientras tanto, usa el respaldo.': 'This feature is not available yet. In the meantime, use the backup.',
    'Sincronización activa': 'Sync is on', 'Sincronización activada': 'Sync turned on', 'Sincronización desactivada en este dispositivo': 'Sync is off on this device',
    'Sincronizando…': 'Syncing…', 'Activando…': 'Turning on…', 'Conectando…': 'Connecting…', 'Guardando…': 'Saving…', 'Guardado automáticamente': 'Saved automatically',
    'Subiendo fotos…': 'Uploading photos…', 'Ya se está sincronizando. Espera un momento.': 'Already syncing. Wait a moment.', 'Sincronizado': 'Synced', 'No se pudo sincronizar. Revisa tu conexión.': 'Could not sync. Check your connection.',
    'Sin conexión. Se sincroniza al volver.': 'Offline. It will sync when you are back online.',
    'No se pudo sincronizar. Se reintentará en un momento.': 'Could not sync. It will retry in a moment.',
    'El código tiene 24 letras y números': 'The code has 24 letters and numbers',
    'Este navegador no permite guardar: tus cambios se perderán al cerrar': 'This browser does not allow saving: your changes will be lost when you close it',
    'Guía': 'Guide', 'Guía rápida (PDF)': 'Quick guide (PDF)',
    'Respaldo': 'Backup', 'Descargar respaldo': 'Download backup', 'Importar respaldo': 'Import backup', 'Respaldo descargado': 'Backup downloaded',
    'Descarga una copia de todo (metas, días y fotos) o pasa tu calendario a otro dispositivo. Al importar, se reemplazan los meses que vengan en el archivo.': 'Download a copy of everything (goals, days and photos) or move your calendar to another device. When you import, the months in the file are replaced.',
    'Ese archivo no es un respaldo de TIME': 'That file is not a TIME backup', 'Ese archivo no es un respaldo válido': 'That file is not a valid backup',
    'Gana dinero recomendando TIME': 'Earn money recommending TIME', 'Recibe $5 por cada persona que compre TIME con tu enlace. Se paga solo, a tu cuenta.': 'Get $5 for every person who buys TIME with your link. It is paid automatically to your account.', 'Quiero mi enlace de afiliada': 'I want my affiliate link',
    'Instalar app': 'Install app', 'Instalar en este dispositivo': 'Install on this device', '¡App instalada!': 'App installed!',
    'Ábrela como una app, con su propio ícono y sin la barra del navegador.': 'Open it like an app, with its own icon and no browser bar.',
    'En iPhone o iPad: toca el botón Compartir de Safari y elige “Agregar a pantalla de inicio”.': 'On iPhone or iPad: tap Safari’s Share button and choose “Add to Home Screen”.',
    'En tu navegador abre el menú y elige “Instalar app” (o “Agregar a pantalla de inicio” en el celular).': 'In your browser, open the menu and choose “Install app” (or “Add to Home Screen” on your phone).',
    'Mes de ejemplo': 'Sample month', 'Borrar el ejemplo y empezar': 'Delete the sample and start',
    'Llenamos este mes con datos de ejemplo para que veas cómo funciona. Cuando quieras, bórralo: se borran solo los datos de ejemplo, no lo que tú agregues nuevo.': 'We filled this month with sample data so you can see how it works. Delete it whenever you like: only the sample data is removed, not what you add yourself.',
    'Listo: tu calendario está en blanco': 'Done: your calendar is now blank',
    // ---- Datos de ejemplo ----
    'Revisar mis metas del mes': 'Review my goals for the month', 'Planear mi semana y mis prioridades': 'Plan my week and my priorities', 'Cita con el dentista': 'Dentist appointment',
    'Grabar contenido nuevo': 'Record new content', 'Limpiar y organizar la casa': 'Clean and organize the house', 'Clase en línea: 1 hora': 'Online class: 1 hour',
    'Reunión con mi equipo': 'Meeting with my team', 'Día de descanso y spa en casa': 'Rest day and spa at home', 'Hacer la compra del mes': 'Do the monthly grocery shopping',
    'Terminar mi proyecto principal': 'Finish my main project', 'Cena con mi familia': 'Dinner with my family', 'Revisar mis finanzas': 'Review my finances', 'Escribir mis logros del mes': 'Write my wins of the month',
    'Ahorrar para mis vacaciones': 'Save for my vacation', 'Ejercicio 3 veces por semana': 'Exercise 3 times a week', 'Leer un libro este mes': 'Read a book this month',
    'Llamada con proveedor': 'Call with supplier', 'Cita de uñas': 'Nail appointment', 'Clase en línea': 'Online class', 'Reunión de equipo': 'Team meeting', 'Entrega del proyecto': 'Project deadline', 'Cena en familia': 'Family dinner',
    'Viaje soñado': 'Dream trip', 'Una semana frente al mar. Ahorrar un poco cada mes y reservar con tiempo.': 'A week by the sea. Save a little each month and book early.',
    'Mi proyecto': 'My project', 'Lanzar mi proyecto personal y tener mis primeros clientes.': 'Launch my personal project and get my first clients.',
    'Idea de ingreso extra': 'Extra income idea', 'Crear una guía digital con lo que ya sé y venderla.': 'Create a digital guide with what I already know and sell it.',
    'Frase que me inspira': 'A phrase that inspires me'
  };

  var MONTHS_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var lang = 'es';
  try { var saved = localStorage.getItem('mc-lang'); if (saved === 'en' || saved === 'es') lang = saved; } catch (e) {}
  var listeners = [];

  function lookup(k) { return Object.prototype.hasOwnProperty.call(EN, k) ? EN[k] : undefined; }
  function monthEn(m) { return EN[m] || m; }

  // Frases con partes variables (números, nombres, horas…)
  var RULES = [
    [/^(\d{1,2}) de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)$/, function (m) { return monthEn(m[2]) + ' ' + m[1]; }],
    [/^(\d+) actividad(es)?$/, function (m) { return m[1] + (m[1] === '1' ? ' activity' : ' activities'); }],
    [/^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) (\d{4})$/, function (m) { return monthEn(m[1]) + ' ' + m[2]; }],
    [/^TIME · (\S+) (\d{4})$/, function (m) { return 'TIME · ' + monthEn(m[1]) + ' ' + m[2]; }],
    [/^Meta (\d+): (.*)$/, function (m) { return 'Goal ' + m[1] + ': ' + tr(m[2]); }],
    [/^Quitar categoría (.*)$/, function (m) { return 'Remove category ' + m[1]; }],
    [/^Editar actividad (.*)$/, function (m) { return 'Edit activity ' + m[1]; }],
    [/^Ver foto de (.*)$/, function (m) { return 'View photo of ' + tr(m[1]); }],
    [/^Foto (\d+)$/, function (m) { return 'Photo ' + m[1]; }],
    [/^Color (.*)$/, function (m) { return 'Color ' + tr(m[1]); }],
    [/^Recordatorio: (.*)$/, function (m) { return 'Reminder: ' + m[1]; }],
    [/^Sincronizado a las (.*)$/, function (m) { return 'Synced at ' + m[1]; }],
    [/^Es ahora · (.*)$/, function (m) { return "It's now · " + m[1]; }],
    [/^En 1 hora · (.*)$/, function (m) { return 'In 1 hour · ' + m[1]; }],
    [/^En (\d+) minutos · (.*)$/, function (m) { return 'In ' + m[1] + ' minutes · ' + m[2]; }],
    [/^“(.*)”$/, function (m) { return '“' + tr(m[1]) + '”'; }],
    [/^(.*)\. Usa este mismo código en tus otros dispositivos\.$/, function (m) { return tr(m[1]) + '. Use this same code on your other devices.'; }],
    [/^El servicio de avisos respondió con un error \((\d+)\)\. Se reintentará\.$/, function (m) { return 'The alert service returned an error (' + m[1] + '). It will retry.'; }]
  ];

  function tr(s) {
    if (typeof s !== 'string') return s;
    var t = s.trim();
    if (!t) return s;
    var lead = s.slice(0, s.indexOf(t)), trail = s.slice(s.indexOf(t) + t.length);
    var hit = lookup(t);
    if (hit !== undefined) return lead + hit + trail;
    for (var i = 0; i < RULES.length; i++) {
      var m = RULES[i][0].exec(t);
      if (m) return lead + RULES[i][1](m) + trail;
    }
    if (t.indexOf(', ') > 0) {                               // etiquetas de accesibilidad: "5 de octubre, hoy, 2 actividades"
      var parts = t.split(', '), changed = false;
      var out = parts.map(function (p) { var q = tr(p); if (q !== p) changed = true; return q; });
      if (changed) return lead + out.join(', ') + trail;
    }
    return s;
  }
  function T(s) { return lang === 'en' ? tr(s) : s; }

  /* ---- Traducción de la pantalla ---- */
  var ATTRS = ['aria-label', 'placeholder', 'title', 'alt'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1 };

  function procText(n) {
    var cur = n.nodeValue;
    if (n.__en !== undefined && cur === n.__en) {            // lo escribimos nosotros
      if (lang === 'es') { n.nodeValue = n.__es; n.__en = undefined; }
      return;
    }
    n.__es = cur; n.__en = undefined;
    if (lang === 'en') { var t = tr(cur); if (t !== cur) { n.__en = t; n.nodeValue = t; } }
  }
  function procAttr(el, name) {
    var cur = el.getAttribute(name); if (cur == null) return;
    var rec = el.__a && el.__a[name];
    if (rec && rec.en !== undefined && cur === rec.en) {
      if (lang === 'es') { el.setAttribute(name, rec.es); rec.en = undefined; }
      return;
    }
    el.__a = el.__a || {}; el.__a[name] = { es: cur, en: undefined };
    if (lang === 'en') { var t = tr(cur); if (t !== cur) { el.__a[name].en = t; el.setAttribute(name, t); } }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (!(root.parentNode && SKIP[root.parentNode.nodeName])) procText(root); return; }
    if (root.nodeType !== 1) return;
    for (var i = 0; i < ATTRS.length; i++) if (root.hasAttribute(ATTRS[i])) procAttr(root, ATTRS[i]);
    if (SKIP[root.nodeName]) return;
    for (var c = root.firstChild; c; c = c.nextSibling) walk(c);
  }
  var obs = null;
  function start() {
    walk(document.documentElement);
    obs = new MutationObserver(function (recs) {
      for (var i = 0; i < recs.length; i++) {
        var r = recs[i];
        if (r.type === 'characterData') { if (!(r.target.parentNode && SKIP[r.target.parentNode.nodeName])) procText(r.target); }
        else if (r.type === 'attributes') procAttr(r.target, r.attributeName);
        else for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
      }
    });
    obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  function syncSwitches() {
    document.documentElement.setAttribute('lang', lang);
    var bs = document.querySelectorAll('.langsw [data-lang]');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', String(bs[i].getAttribute('data-lang') === lang));
  }
  function setLang(l) {
    if (l !== 'en' && l !== 'es') return;
    lang = l;
    try { localStorage.setItem('mc-lang', l); } catch (e) {}
    walk(document.documentElement);
    syncSwitches();
    listeners.forEach(function (f) { try { f(lang); } catch (e) {} });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.langsw [data-lang]');
    if (b) setLang(b.getAttribute('data-lang'));
  });

  window.I18N = {
    t: T,
    lang: function () { return lang; },
    locale: function () { return lang === 'en' ? 'en-US' : 'es'; },
    set: setLang,
    add: function (dict) { for (var k in dict) EN[k] = dict[k]; walk(document.documentElement); },
    onChange: function (f) { listeners.push(f); }
  };

  function boot() { syncSwitches(); start(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
