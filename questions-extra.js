/* ============================================================
   BANCO EXTRA - Posibles preguntas de examen (INVENTADAS)
   Basado en lo visto en clase. Independiente de las 121.
   Composición tipo examen: ~40% SEÑALES DE TRÁNSITO.
   (20 de Señales + 30 de los demás temas = 50 preguntas)
   ============================================================ */

const QUESTIONS_EXTRA = [

  /* ---------- SEÑALES DE TRÁNSITO (40% ≈ 20) ---------- */
  { cat:"Señales", q:"¿Qué forma tienen generalmente las señales preventivas?",
    opts:["Cuadrada en posición de rombo (amarilla)","Circular","Triangular invertida","Octagonal"], a:0 },

  { cat:"Señales", q:"¿Qué señal tiene forma octagonal (8 lados)?",
    opts:["La señal de PARE","Ceda el paso","Curva peligrosa","Zona escolar"], a:0 },

  { cat:"Señales", q:"¿Qué forma tiene la señal de CEDA EL PASO?",
    opts:["Triángulo invertido","Octágono","Círculo","Cuadrado"], a:0 },

  { cat:"Señales", q:"¿De qué color son principalmente las señales informativas?",
    opts:["Azul o verde con letras blancas","Rojo y blanco","Amarillo y negro","Naranja"], a:0 },

  { cat:"Señales", q:"Una línea continua amarilla en el centro de la vía indica:",
    opts:["Prohibido adelantar o invadir el carril contrario","Que puede adelantar libremente","Zona de parqueo","Carril exclusivo de buses"], a:0 },

  { cat:"Señales", q:"Una línea discontinua (segmentada) en la calzada indica:",
    opts:["Que se permite adelantar o cambiar de carril con precaución","Prohibido cruzar siempre","Fin de la vía","Zona peatonal"], a:0 },

  { cat:"Señales", q:"¿Qué indica una señal con un número dentro de un círculo rojo, por ejemplo '60'?",
    opts:["Velocidad máxima permitida","Velocidad mínima obligatoria","Distancia al próximo pueblo","Número de carriles"], a:0 },

  { cat:"Señales", q:"¿Qué indica una señal circular azul con un número, por ejemplo '30'?",
    opts:["Velocidad mínima obligatoria","Velocidad máxima","Prohibido el paso","Zona escolar"], a:0 },

  { cat:"Señales", q:"Una señal con una flecha curva indica:",
    opts:["Curva en la vía","Fin de la carretera","Prohibido girar","Zona de peatones"], a:0 },

  { cat:"Señales", q:"¿Qué representa una señal con la figura de dos niños caminando?",
    opts:["Zona escolar","Zona de hospital","Zona industrial","Zona de parqueo"], a:0 },

  { cat:"Señales", q:"¿Qué indica una señal de 'No pare' (línea amarilla en el sardinel)?",
    opts:["Prohibido detenerse o parquear en ese tramo","Parqueo permitido","Zona de carga","Paradero de bus"], a:0 },

  { cat:"Señales", q:"¿Qué significa una señal con un círculo rojo y una línea diagonal sobre un símbolo?",
    opts:["Prohibición de esa acción","Permiso para esa acción","Información de servicio","Fin de prohibición"], a:0 },

  { cat:"Señales", q:"Una señal de 'curva peligrosa' es de tipo:",
    opts:["Preventiva","Reglamentaria","Informativa","Transitoria"], a:0 },

  { cat:"Señales", q:"¿Qué indica la luz amarilla del semáforo?",
    opts:["Precaución, el rojo está por aparecer","Paso libre","Detenerse totalmente","Avanzar más rápido"], a:0 },

  { cat:"Señales", q:"¿Qué indica una señal de 'Pare' (octágono rojo)?",
    opts:["Detención total y ceder el paso","Reducir la velocidad solamente","Avanzar con precaución","Prohibido girar"], a:0 },

  { cat:"Señales", q:"¿Qué color identifica una señal transitoria o de obras?",
    opts:["Naranja","Verde","Azul","Blanco"], a:0 },

  { cat:"Señales", q:"Las señales luminosas más comunes en una intersección son:",
    opts:["Los semáforos","Las líneas amarillas","Las señales de PARE","Los conos"], a:0 },

  { cat:"Señales", q:"Una señal con la figura de una bicicleta dentro de un círculo rojo indica:",
    opts:["Prohibido el paso de bicicletas","Vía exclusiva para bicicletas","Parqueo de bicicletas","Taller de bicicletas"], a:0 },

  { cat:"Señales", q:"Un cebrado (franjas blancas) sobre la calzada indica:",
    opts:["Paso peatonal (cruce de peatones)","Zona de parqueo","Prohibido cruzar","Carril de bus"], a:0 },

  { cat:"Señales", q:"¿Quién hace las señales corporales o manuales para dirigir el tránsito?",
    opts:["El agente o policía de tránsito","El conductor","El peatón","El semáforo"], a:0 },

  /* ---------- ARTÍCULOS / NORMATIVA ---------- */
  { cat:"Artículos", q:"¿Qué entidad administra la información de conductores y vehículos a nivel nacional?",
    opts:["El RUNT (Registro Único Nacional de Tránsito)","El SOAT","La aseguradora","El taller autorizado"], a:0 },

  { cat:"Artículos", q:"¿Qué documento ampara la atención de víctimas en un accidente de tránsito?",
    opts:["El SOAT","La tarjeta de propiedad","La licencia","La revisión técnico-mecánica"], a:0 },

  { cat:"Artículos", q:"¿Qué acredita la revisión técnico-mecánica y de emisiones contaminantes?",
    opts:["Que el vehículo está en condiciones para transitar","Que el conductor sabe manejar","Que el vehículo es nuevo","Que pagó los impuestos"], a:0 },

  { cat:"Artículos", q:"¿Cuál de estas es una autoridad de tránsito según el CNT?",
    opts:["La Policía Nacional (Dirección de Tránsito y Transporte)","El SOAT","El taller","La grúa"], a:0 },

  { cat:"Artículos", q:"Conducir en estado de embriaguez es una infracción que puede generar:",
    opts:["Suspensión de la licencia, multa e inmovilización","Solo una advertencia","Ninguna sanción","Una felicitación"], a:0 },

  { cat:"Artículos", q:"¿Qué categoría de licencia se requiere para conducir motocicleta?",
    opts:["Categoría A (A1 o A2)","Categoría C2","Categoría B3","No requiere licencia"], a:0 },

  { cat:"Artículos", q:"La tarjeta de propiedad o licencia de tránsito del vehículo sirve para:",
    opts:["Identificar al vehículo y a su propietario","Conducir sin licencia","Reemplazar el SOAT","Pagar peajes"], a:0 },

  { cat:"Artículos", q:"¿Qué se requiere antes de obtener la licencia por primera vez?",
    opts:["Aprobar exámenes teórico y práctico de conducción","Solo pagar","Tener carro propio","Tener 30 años"], a:0 },

  { cat:"Artículos", q:"El comparendo es:",
    opts:["La orden formal de comparecer por una presunta infracción","Un premio","Un permiso de conducción","Una señal de tránsito"], a:0 },

  { cat:"Artículos", q:"¿Qué pasa si no se paga una multa de tránsito ejecutoriada?",
    opts:["No se puede renovar ni recategorizar la licencia","No pasa nada","Se anula sola","Se duplica el SOAT"], a:0 },

  /* ---------- MECÁNICA ---------- */
  { cat:"Mecánica", q:"¿Qué indica que el motor está sobrecalentado?",
    opts:["El indicador de temperatura sube a la zona roja","El nivel de gasolina baja","Las luces parpadean","La radio se apaga"], a:0 },

  { cat:"Mecánica", q:"¿Para qué sirve el embrague (clutch) en un vehículo mecánico?",
    opts:["Para conectar y desconectar el motor de la transmisión al cambiar de marcha","Para frenar","Para acelerar","Para encender las luces"], a:0 },

  { cat:"Mecánica", q:"¿Qué se debe revisar antes de iniciar un viaje largo?",
    opts:["Llantas, frenos, niveles de aceite y agua, y luces","Solo la gasolina","Solo la radio","Nada"], a:0 },

  { cat:"Mecánica", q:"¿Qué sistema permite que el vehículo encienda eléctricamente?",
    opts:["La batería y el motor de arranque","El sistema de frenos","La dirección","El radiador"], a:0 },

  { cat:"Mecánica", q:"¿Qué función cumple el refrigerante (líquido del radiador)?",
    opts:["Mantener la temperatura adecuada del motor","Lubricar las llantas","Frenar el vehículo","Cargar la batería"], a:0 },

  { cat:"Mecánica", q:"Un labrado (dibujo) muy gastado en la llanta provoca:",
    opts:["Menor agarre y mayor riesgo de derrape, sobre todo en lluvia","Mejor frenado","Mayor velocidad","Menos consumo"], a:0 },

  { cat:"Mecánica", q:"¿Qué tipo de freno usa líquido a presión para funcionar?",
    opts:["El freno hidráulico","El freno de mano mecánico","El freno motor","El freno de aire de las bicicletas"], a:0 },

  { cat:"Mecánica", q:"¿Qué pasa si el nivel de aceite del motor es muy bajo?",
    opts:["El motor se desgasta y puede dañarse gravemente","Mejora el rendimiento","Sube la potencia","No pasa nada"], a:0 },

  { cat:"Mecánica", q:"¿Qué elemento filtra las impurezas del combustible?",
    opts:["El filtro de combustible","El filtro de aire","El radiador","La bujía"], a:0 },

  { cat:"Mecánica", q:"¿Para qué sirven las bujías en un motor a gasolina?",
    opts:["Generar la chispa que enciende la mezcla aire-combustible","Frenar el carro","Lubricar el motor","Filtrar el aire"], a:0 },

  /* ---------- SEGURIDAD VIAL ---------- */
  { cat:"Seguridad", q:"¿Qué se debe hacer antes de adelantar a otro vehículo?",
    opts:["Verificar que la vía esté libre, señalizar y tener distancia suficiente","Acelerar sin mirar","Tocar la bocina y pasar","Apagar las luces"], a:0 },

  { cat:"Seguridad", q:"¿Cuál es la primera medida tras un accidente con heridos?",
    opts:["Auxiliar a las víctimas y llamar a emergencias","Huir del lugar","Mover los vehículos de inmediato","Discutir con el otro conductor"], a:0 },

  { cat:"Seguridad", q:"Conducir cansado o con sueño aumenta el riesgo de:",
    opts:["Microsueño y pérdida de control del vehículo","Mejor reacción","Menor consumo","Mayor seguridad"], a:0 },

  { cat:"Seguridad", q:"¿Qué se recomienda al conducir bajo lluvia intensa?",
    opts:["Reducir la velocidad y aumentar la distancia de seguridad","Acelerar","Frenar bruscamente","Apagar las luces"], a:0 },

  { cat:"Seguridad", q:"¿Por qué es peligroso usar el celular mientras se conduce?",
    opts:["Distrae y reduce el tiempo de reacción","Mejora la concentración","Ahorra combustible","Es obligatorio"], a:0 },

  { cat:"Seguridad", q:"En una moto, ¿quiénes deben usar casco?",
    opts:["El conductor y el acompañante (parrillero)","Solo el conductor","Solo de noche","Nadie en ciudad"], a:0 },

  { cat:"Seguridad", q:"¿Qué uso se le da a las luces de estacionamiento o intermitentes (parqueo)?",
    opts:["Advertir que el vehículo está detenido o en emergencia","Adelantar","Indicar mayor velocidad","Apagar el motor"], a:0 },

  { cat:"Seguridad", q:"¿Qué debe hacer el conductor en un cruce peatonal con personas cruzando?",
    opts:["Detenerse y cederles el paso","Acelerar para pasar primero","Tocar la bocina","Adelantar por la derecha"], a:0 },

  { cat:"Seguridad", q:"El consumo de alcohol antes de conducir:",
    opts:["Disminuye reflejos y es una infracción grave","Mejora la conducción","Está permitido en poca cantidad al manejar","No afecta"], a:0 },

  { cat:"Seguridad", q:"¿Qué se debe hacer al escuchar la sirena de una ambulancia o vehículo de emergencia?",
    opts:["Cederle el paso y orillarse si es necesario","Acelerar","Bloquearle el paso","Ignorarla"], a:0 },

  /* ---------- DEFINICIONES ("¿Qué es...?") ---------- */
  { cat:"Definiciones", q:"¿Qué es el SOAT?",
    opts:["El Seguro Obligatorio de Accidentes de Tránsito, que cubre a las víctimas","Un impuesto de rodamiento","La licencia de conducción","La revisión técnico-mecánica"], a:0 },

  { cat:"Definiciones", q:"¿Qué es la licencia de conducción?",
    opts:["Un documento público, personal e intransferible que autoriza a conducir","Un seguro para el vehículo","Un permiso de parqueo","La tarjeta de propiedad"], a:0 },

  { cat:"Definiciones", q:"¿Qué es la licencia de tránsito (tarjeta de propiedad)?",
    opts:["El documento que identifica al vehículo y a su propietario","El seguro obligatorio","El permiso del conductor","Un comparendo"], a:0 },

  { cat:"Definiciones", q:"¿Qué es la revisión técnico-mecánica?",
    opts:["La verificación de que el vehículo está en condiciones para transitar","Un seguro contra robo","Un impuesto anual","Una multa"], a:0 },

  { cat:"Definiciones", q:"¿Qué es un comparendo?",
    opts:["La orden de comparecer por una presunta infracción de tránsito","Un premio al buen conductor","Un permiso especial","Una señal de tránsito"], a:0 },

  { cat:"Definiciones", q:"¿Qué es el RUNT?",
    opts:["El Registro Único Nacional de Tránsito que centraliza la información","Una aseguradora","Un taller autorizado","Un tipo de licencia"], a:0 },

  { cat:"Definiciones", q:"¿Qué es una infracción de tránsito?",
    opts:["El incumplimiento de una norma de tránsito","Un accidente menor","Un trámite del RUNT","Un tipo de señal"], a:0 },

  { cat:"Definiciones", q:"¿Qué es un peatón?",
    opts:["La persona que transita a pie por las vías","El que conduce una moto","El pasajero de un bus","El agente de tránsito"], a:0 },

  { cat:"Definiciones", q:"¿Qué es un conductor según el Código Nacional de Tránsito?",
    opts:["La persona capacitada para operar un vehículo","El dueño del vehículo","Cualquier pasajero","El mecánico"], a:0 },

  { cat:"Definiciones", q:"¿Qué es una vía?",
    opts:["La zona destinada al tránsito de vehículos, personas y animales","Solo la autopista","Solo el andén","El parqueadero"], a:0 },

  { cat:"Definiciones", q:"¿Qué es la calzada?",
    opts:["La parte de la vía destinada a la circulación de vehículos","El andén para peatones","El separador central","La berma"], a:0 },

  { cat:"Definiciones", q:"¿Qué es el andén?",
    opts:["La franja de la vía destinada al tránsito de peatones","El carril de los buses","La zona de parqueo","El centro de la vía"], a:0 },

  { cat:"Definiciones", q:"¿Qué es un automotor o vehículo automotor?",
    opts:["El vehículo que se mueve por su propio motor","Una bicicleta","Un coche de bebé","Una carreta de tracción animal"], a:0 },

  { cat:"Definiciones", q:"¿Qué es un agente de tránsito?",
    opts:["La autoridad encargada de vigilar y controlar el tránsito","Un conductor profesional","Un funcionario del RUNT","Un instructor de manejo"], a:0 },

  { cat:"Definiciones", q:"¿Qué es la velocidad máxima?",
    opts:["El límite de velocidad que no se debe sobrepasar en una vía","La velocidad recomendada solamente","La velocidad mínima obligatoria","Una sugerencia opcional"], a:0 },

  { cat:"Definiciones", q:"¿Qué es la prelación?",
    opts:["La prioridad o preferencia de paso de un actor vial sobre otro","Una multa","Un seguro","Un tipo de carril"], a:0 },

  { cat:"Definiciones", q:"¿Qué es una intersección?",
    opts:["El punto donde se cruzan o se unen dos o más vías","El final de una autopista","Una zona de parqueo","Un puente peatonal"], a:0 },

  { cat:"Definiciones", q:"¿Qué es la inmovilización de un vehículo?",
    opts:["La suspensión temporal de su circulación por una infracción","La venta del vehículo","Un cambio de placa","El parqueo normal"], a:0 },

  { cat:"Definiciones", q:"¿Qué es un ciclista?",
    opts:["La persona que conduce una bicicleta","El que maneja una moto","El peatón","El pasajero de un taxi"], a:0 },

  { cat:"Definiciones", q:"¿Qué es la embriaguez al conducir?",
    opts:["Conducir bajo efectos del alcohol o sustancias, lo cual es una infracción grave","Conducir cansado","Conducir de noche","Conducir rápido"], a:0 }

];
