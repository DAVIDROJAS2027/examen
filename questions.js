/* ============================================================
   BANCO DE PREGUNTAS - Examen Teórico de Conducción
   Basado en lo visto en clase (Ley 769 de 2002 - CNT) +
   preguntas complementarias de práctica.
   Formato: { q: pregunta, opts: [opciones], a: índice correcto, cat: categoría }
   ============================================================ */

const QUESTIONS = [

  /* ---------- SEÑALES DE TRÁNSITO ---------- */
  { cat:"Señales", q:"¿Qué indica una señal transitoria de color naranja?",
    opts:["Obras o situaciones temporales","Zona escolar permanente","Fin de una autopista","Prohibido adelantar"], a:0 },

  { cat:"Señales", q:"¿Qué indica una señal de restricción de peso?",
    opts:["El límite máximo de peso permitido","El peso del vehículo","La velocidad máxima","El número de pasajeros"], a:0 },

  { cat:"Señales", q:"¿Qué sanción tiene no respetar el paso peatonal?",
    opts:["Multa tipo C","Una llamada de atención verbal","Multa tipo A","Ninguna sanción"], a:0 },

  { cat:"Señales", q:"¿Qué indica una señal de fin de prohibición?",
    opts:["Que termina la restricción","Que empieza una nueva restricción","Zona de parqueo","Curva peligrosa"], a:0 },

  { cat:"Señales", q:"¿Qué indica una señal de cruce ferroviario sin barrera?",
    opts:["Precaución extrema","Que el tren no pasa","Vía cerrada","Pare obligatorio del tren"], a:0 },

  { cat:"Señales", q:"¿Qué indica una señal de carril reversible?",
    opts:["Cambio de sentido según el horario","Carril solo para buses","Carril cerrado","Carril de emergencia"], a:0 },

  { cat:"Señales", q:"¿Qué indica una señal de control de velocidad?",
    opts:["Zona vigilada electrónicamente","Velocidad libre","Zona de parqueo","Fin de la vía"], a:0 },

  { cat:"Señales", q:"¿Qué indica una señal de doble sentido?",
    opts:["Circulación en ambos sentidos","Vía de un solo sentido","Prohibido girar","Carril exclusivo"], a:0 },

  { cat:"Señales", q:"¿Cuáles son las señales de tránsito según su clasificación?",
    opts:["Verticales y horizontales","Grandes y pequeñas","Nuevas y viejas","Urbanas y rurales"], a:0 },

  { cat:"Señales", q:"¿Dónde se encuentran las señales horizontales o de demarcación?",
    opts:["En la calzada","En postes a un lado de la vía","En los semáforos","En el vehículo"], a:0 },

  { cat:"Señales", q:"¿Cuál es la forma y color de una señal reglamentaria?",
    opts:["Circular, fondo blanco y borde rojo","Triangular amarilla","Cuadrada azul","Rombo naranja"], a:0 },

  { cat:"Señales", q:"¿Qué artículo establece la prelación de las señales de tránsito?",
    opts:["Artículo 111","Artículo 55","Artículo 130","Artículo 200"], a:0 },

  { cat:"Señales", q:"¿Qué artículo trata la obligatoriedad de obedecer las señales?",
    opts:["Artículo 109","Artículo 131","Artículo 63","Artículo 25"], a:0 },

  { cat:"Señales", q:"¿Qué artículo trata la clasificación y definiciones de las señales?",
    opts:["Artículo 110","Artículo 105","Artículo 82","Artículo 40"], a:0 },

  { cat:"Señales", q:"Según el Art. 116, ¿qué indica que el agente de tránsito muestre su espalda o frente?",
    opts:["Que está cerrada la circulación y debe detenerse","Que puede avanzar","Que debe acelerar","Que gire a la derecha"], a:0 },

  { cat:"Señales", q:"Según el Art. 117, ¿cómo se clasifican los semáforos?",
    opts:["Para vehículos, para peatones y especiales","Rojos, amarillos y verdes","Nuevos y antiguos","Manuales y automáticos"], a:0 },

  { cat:"Señales", q:"¿Cómo se identifican las señales de tránsito según el tipo?",
    opts:["Verticales, horizontales, luminosas, sonoras y corporales","Solo verticales","Solo horizontales","Solo semáforos"], a:0 },

  { cat:"Señales", q:"¿De qué color es la demarcación que separa flujos de sentidos contrarios en la calzada?",
    opts:["Amarilla","Verde","Roja","Negra"], a:0 },

  { cat:"Señales", q:"Una señal de forma triangular generalmente corresponde a:",
    opts:["Señal preventiva","Señal reglamentaria","Señal informativa","Señal de servicio"], a:0 },

  { cat:"Señales", q:"¿Qué indica una luz verde del semáforo vehicular?",
    opts:["Permite el paso","Obliga a detenerse","Indica precaución","Vía cerrada"], a:0 },

  { cat:"Señales", q:"¿Qué debes hacer ante la señal de control de un policía o agente de tránsito?",
    opts:["Detenerse y obedecer las instrucciones","Acelerar para pasar rápido","Ignorarla si hay semáforo","Cambiar de carril sin avisar"], a:0 },

  { cat:"Señales", q:"¿Qué color de fondo distingue a las señales informativas de servicios?",
    opts:["Azul","Rojo","Amarillo","Naranja"], a:0 },

  /* ---------- ARTÍCULOS / NORMATIVA ---------- */
  { cat:"Artículos", q:"¿Qué norma regula el tránsito y el transporte de carga en Colombia?",
    opts:["El Código Nacional de Tránsito (Ley 769 de 2002)","El Código Penal","El Código Civil","La Constitución"], a:0 },

  { cat:"Artículos", q:"¿De qué fecha es la Ley 769, Código Nacional de Tránsito?",
    opts:["6 de agosto de 2002","1 de enero de 2010","15 de mayo de 1993","20 de julio de 2000"], a:0 },

  { cat:"Artículos", q:"¿Cuál es la máxima autoridad de tránsito?",
    opts:["El Ministro de Transporte","La Policía Nacional","El alcalde","El RUNT"], a:0 },

  { cat:"Artículos", q:"¿Qué establece el Artículo 1 del Código Nacional de Tránsito?",
    opts:["El ámbito de aplicación y los principios","Las multas","Las señales","Los semáforos"], a:0 },

  { cat:"Artículos", q:"¿Qué contiene el Artículo 2 del Código Nacional de Tránsito?",
    opts:["Las definiciones","Las sanciones","Las velocidades","Las licencias"], a:0 },

  { cat:"Artículos", q:"¿Qué trata el Artículo 3 del CNT?",
    opts:["Las autoridades de tránsito","Las señales corporales","La cancelación de licencias","El RUNT"], a:0 },

  { cat:"Artículos", q:"¿Qué registra principalmente el RUNT (Art. 8)?",
    opts:["Automotores, conductores, infracciones, licencias, seguros y otros","Solo los carros nuevos","Solo a los peatones","Solo las empresas de transporte"], a:0 },

  { cat:"Artículos", q:"Según el Art. 19, ¿qué edad mínima se requiere para licencia de vehículo particular?",
    opts:["16 años cumplidos","18 años","14 años","21 años"], a:0 },

  { cat:"Artículos", q:"¿Cuál es la edad mínima para conducir vehículo de servicio público categoría C1?",
    opts:["18 años","16 años","21 años","25 años"], a:0 },

  { cat:"Artículos", q:"¿Cuál es la edad mínima para conducir vehículo de servicio público categoría C2?",
    opts:["21 años","18 años","16 años","30 años"], a:0 },

  { cat:"Artículos", q:"Según el Art. 23, ¿en cuánto tiempo máximo debe tramitarse la renovación de la licencia?",
    opts:["24 horas una vez aceptada la documentación","Una semana","Un mes","48 horas"], a:0 },

  { cat:"Artículos", q:"¿Qué establece el Art. 25 sobre licencias de conducción extranjeras?",
    opts:["Son válidas para turistas mientras esté vigente su permanencia","No sirven en Colombia","Valen solo 1 día","Solo valen con traducción oficial"], a:0 },

  { cat:"Artículos", q:"Según el Art. 40, ¿cuándo se cancela la licencia de tránsito de un vehículo?",
    opts:["Por destrucción total, pérdida, exportación o hurto del vehículo","Por cambio de color","Por venta del vehículo","Cada año automáticamente"], a:0 },

  { cat:"Artículos", q:"¿A qué hace referencia el Artículo 55 del CNT?",
    opts:["Al comportamiento del conductor, pasajero o peatón","A las multas","A los semáforos","A la carga peligrosa"], a:0 },

  { cat:"Artículos", q:"¿A qué hace referencia el Artículo 63 del CNT?",
    opts:["Al respeto y prelación de peatones, ciclistas y usuarios de vehículos de movilidad personal","A la separación entre vehículos","A las licencias","Al taxímetro"], a:0 },

  { cat:"Artículos", q:"Según el Art. 58, ¿cuál es una prohibición para los peatones?",
    opts:["Cruzar por sitios no permitidos o remolcarse de vehículos en movimiento","Usar el paso peatonal","Caminar por el andén","Esperar el semáforo"], a:0 },

  { cat:"Artículos", q:"Según el Art. 74, ¿a qué velocidad se debe reducir en zonas escolares y residenciales?",
    opts:["30 km/h","60 km/h","40 km/h","20 km/h"], a:0 },

  { cat:"Artículos", q:"¿En qué casos se debe reducir la velocidad a 30 km/h?",
    opts:["Todas las anteriores (zonas escolares, residenciales y concentración de personas)","Solo en autopistas","Solo de noche","Solo cuando llueve"], a:0 },

  { cat:"Artículos", q:"¿Qué trata el Artículo 82 del CNT?",
    opts:["El cinturón de seguridad","El taxímetro","Las señales","La carga"], a:0 },

  { cat:"Artículos", q:"Según el Art. 89, ¿qué requisito debe cumplir un taxi para prestar servicio?",
    opts:["Tener el taxímetro instalado, funcional y visible","No necesita taxímetro","Tener radio","Llevar dos conductores"], a:0 },

  { cat:"Artículos", q:"¿Qué trata el Artículo 105 del CNT?",
    opts:["La clasificación de las vías para determinar su prelación","El cinturón","Las multas","Las licencias"], a:0 },

  { cat:"Artículos", q:"¿En qué artículo se habla de la separación entre vehículos?",
    opts:["Artículo 108","Artículo 55","Artículo 131","Artículo 19"], a:0 },

  { cat:"Artículos", q:"Según el Art. 108, ¿cuál es la separación mínima entre vehículos a velocidades de hasta 30 km/h?",
    opts:["10 metros","20 metros","25 metros","30 metros"], a:0 },

  { cat:"Artículos", q:"Según el Art. 108, ¿cuál es la separación para velocidades de 80 km/h en adelante?",
    opts:["30 metros","10 metros","15 metros","20 metros"], a:0 },

  { cat:"Artículos", q:"¿Qué establece el Artículo 130 del CNT?",
    opts:["La gradualidad de las sanciones según la gravedad","La definición de conductor","Las señales horizontales","Las licencias extranjeras"], a:0 },

  { cat:"Artículos", q:"Según el Art. 130, ¿qué ocurre con la multa en caso de fuga?",
    opts:["Se duplica la multa","Se elimina","Se reduce a la mitad","No cambia"], a:0 },

  { cat:"Artículos", q:"¿Qué artículo del CNT contempla las multas?",
    opts:["Artículo 131","Artículo 1","Artículo 63","Artículo 105"], a:0 },

  { cat:"Artículos", q:"¿Qué artículos del CNT contemplan las multas y sanciones?",
    opts:["Artículos 131 y 150","Artículos 1 y 2","Artículos 55 y 58","Artículos 19 y 23"], a:0 },

  { cat:"Artículos", q:"¿Qué es la licencia de conducción?",
    opts:["Un documento público, personal e intransferible que autoriza a conducir","Un permiso temporal de 1 año","Un documento que se puede prestar","Un certificado médico"], a:0 },

  { cat:"Artículos", q:"¿Quién es el conductor según el Código Nacional de Tránsito?",
    opts:["La persona capacitada para operar el vehículo","Cualquier pasajero","El dueño del vehículo","El agente de tránsito"], a:0 },

  { cat:"Artículos", q:"¿Cuál NO es causal para suspender la licencia de conducción?",
    opts:["El deterioro del documento","Conducir embriagado","Reincidencia en infracciones graves","Orden judicial"], a:0 },

  { cat:"Artículos", q:"Según el Art. 71, ¿qué se debe hacer al iniciar la marcha del vehículo?",
    opts:["Usar la señal direccional hacia donde se va a ingresar","Tocar la bocina","Acelerar a fondo","Encender las luces altas"], a:0 },

  { cat:"Artículos", q:"¿Cuáles son las autoridades de tránsito según el Art. 3?",
    opts:["Ministro de Transporte, gobernadores, alcaldes, organismos de tránsito, Policía y agentes","Solo la Policía","Solo el alcalde","Solo el RUNT"], a:0 },

  { cat:"Artículos", q:"¿Cuántos títulos tiene la Ley 769 (Código Nacional de Tránsito)?",
    opts:["4 títulos","2 títulos","10 títulos","7 títulos"], a:0 },

  { cat:"Artículos", q:"Según el Art. 6, ¿qué son los organismos de tránsito?",
    opts:["Entidades que ejercen funciones de tránsito en su jurisdicción","Talleres mecánicos","Empresas de seguros","Centros de enseñanza"], a:0 },

  { cat:"Artículos", q:"¿Qué es un Centro de Enseñanza Automovilística (Art. 12)?",
    opts:["Un establecimiento docente que capacita en conducción","Un taller de mecánica","Una aseguradora","Un organismo de tránsito"], a:0 },

  /* ---------- MECÁNICA ---------- */
  { cat:"Mecánica", q:"¿Cuáles son los cuatro tiempos del ciclo del motor?",
    opts:["Admisión, compresión, explosión y escape","Arranque, marcha, freno y parada","Encendido, giro, freno y apagado","Aceleración, freno, giro y escape"], a:0 },

  { cat:"Mecánica", q:"¿Qué es el sistema de frenos?",
    opts:["El sistema utilizado para detener o disminuir el movimiento del vehículo","El sistema que da dirección","El que enciende el motor","El que lubrica el motor"], a:0 },

  { cat:"Mecánica", q:"¿Qué pueden ocasionar los neumáticos con baja presión?",
    opts:["Mayor consumo de combustible y esfuerzo del motor","Mejor frenado","Menor desgaste","Más velocidad"], a:0 },

  { cat:"Mecánica", q:"¿Cada cuántos kilómetros se recomienda rotar los neumáticos?",
    opts:["Entre 6.000 y 8.000 km","Cada 100.000 km","Cada 500 km","Nunca"], a:0 },

  { cat:"Mecánica", q:"¿Cuáles son las funciones del aceite del motor?",
    opts:["Limpiar, lubricar y sellar","Enfriar las llantas","Cargar la batería","Frenar el vehículo"], a:0 },

  { cat:"Mecánica", q:"¿Qué es el sistema de dirección?",
    opts:["El sistema que controla la trayectoria del vehículo","El que detiene el vehículo","El que lubrica el motor","El que enciende las luces"], a:0 },

  { cat:"Mecánica", q:"¿Cuál de los siguientes líquidos, al llegar a un nivel muy bajo, puede ocasionar accidentes?",
    opts:["El líquido de frenos","El agua de la pluma","El refrigerante del aire","El líquido limpiavidrios"], a:0 },

  { cat:"Mecánica", q:"Al conducir a 70 km/h, ¿con qué marcha se obtiene mayor rendimiento de combustible?",
    opts:["Cuarta velocidad","Primera velocidad","Reversa","Segunda velocidad"], a:0 },

  { cat:"Mecánica", q:"¿Qué significa 'poner en marcha el motor'?",
    opts:["Cerrar el circuito del motor para que arranque","Pisar el freno a fondo","Apagar las luces","Bajar la ventana"], a:0 },

  { cat:"Mecánica", q:"Para encender el motor de forma eficiente, ¿qué se recomienda?",
    opts:["No pisar el acelerador al darle arranque","Acelerar a fondo","Pisar el freno y el embrague","Encender las luces altas"], a:0 },

  { cat:"Mecánica", q:"¿Cuál de los siguientes NO forma parte del sistema de un vehículo?",
    opts:["La bomba de aire de inflar llantas","El sistema de frenos","El sistema de dirección","El sistema de lubricación"], a:0 },

  { cat:"Mecánica", q:"¿A quién corresponde el control de emisión de gases contaminantes de los vehículos?",
    opts:["A la policía de tránsito y a las autoridades locales (A y C)","Solo al dueño del carro","Solo al taller","A nadie"], a:0 },

  { cat:"Mecánica", q:"¿Qué buscan garantizar las condiciones técnico-mecánicas, de contaminantes y de operación?",
    opts:["El funcionamiento del vehículo y que pueda transitar en todo el territorio nacional","Solo el color del vehículo","Solo el sonido del motor","Solo la velocidad"], a:0 },

  { cat:"Mecánica", q:"¿Cuántos tipos de aceite se manejan comúnmente en un vehículo?",
    opts:["Tres (mineral, semisintético y sintético)","Uno solo","Diez","Ninguno"], a:0 },

  { cat:"Mecánica", q:"¿Qué es el filtro de aire en un vehículo?",
    opts:["El elemento que limpia el aire que entra al motor","El que filtra el combustible","El que enfría el motor","El que lubrica las llantas"], a:0 },

  { cat:"Mecánica", q:"¿Cuál es la función del freno motor?",
    opts:["Reducir la velocidad levantando el pie del acelerador","Acelerar el vehículo","Encender el motor","Cargar la batería"], a:0 },

  { cat:"Mecánica", q:"En un giro o cambio de carril, el conductor está obligado a usar:",
    opts:["Las luces direccionales","La bocina","Las luces altas","Las luces de freno"], a:0 },

  { cat:"Mecánica", q:"¿Qué importancia tiene el espejo retrovisor izquierdo?",
    opts:["Ver la mínima parte lateral del vehículo y lo más posible de la calzada","Ver solo el interior","Ver el motor","Ver las llantas traseras"], a:0 },

  { cat:"Mecánica", q:"¿Cuáles son las tres partes del kit de arrastre de una moto?",
    opts:["Piñón, cadena y sprocket (corona)","Llanta, freno y luz","Motor, tanque y silla","Casco, guantes y chaleco"], a:0 },

  { cat:"Mecánica", q:"¿Qué se debe revisar al inspeccionar una llanta?",
    opts:["Presión, labrado (dibujo) y estado general","Solo el color","Solo la marca","Solo el rin"], a:0 },

  /* ---------- SEGURIDAD VIAL / CONDUCCIÓN ---------- */
  { cat:"Seguridad", q:"¿Qué debes hacer ante neblina densa?",
    opts:["Reducir la velocidad y usar luces bajas","Acelerar para salir rápido","Usar luces altas","Apagar todas las luces"], a:0 },

  { cat:"Seguridad", q:"¿Qué distancia mínima se debe dejar a los peatones en carretera?",
    opts:["1.5 metros","0.2 metros","5 metros","No hay distancia mínima"], a:0 },

  { cat:"Seguridad", q:"¿Quién es responsable del cinturón de seguridad del pasajero menor de edad?",
    opts:["El conductor","El menor","El otro pasajero","Nadie"], a:0 },

  { cat:"Seguridad", q:"¿Qué hacer si se pincha una llanta en carretera?",
    opts:["Orillarse y señalizar","Frenar bruscamente en la vía","Acelerar","Detenerse en el carril central"], a:0 },

  { cat:"Seguridad", q:"¿Qué hacer ante un derrame de carga peligrosa?",
    opts:["Alejarse y avisar a las autoridades","Tocar la carga","Acercarse a revisar","Continuar la marcha"], a:0 },

  { cat:"Seguridad", q:"¿Qué hacer ante un vehículo detenido en la vía?",
    opts:["Reducir la velocidad y señalizar","Acelerar para pasar","No hacer nada","Tocar la bocina sin reducir"], a:0 },

  { cat:"Seguridad", q:"¿Cómo se debe actuar al circular cerca de ciclistas?",
    opts:["Reducir la velocidad y cederles espacio","Adelantar muy pegado","Tocar la bocina y acelerar","Ignorarlos"], a:0 },

  { cat:"Seguridad", q:"¿Cuándo es obligatorio el chaleco reflectivo?",
    opts:["En vías y de noche o en condiciones de baja visibilidad","Solo en el día","Nunca","Solo en autopistas"], a:0 },

  { cat:"Seguridad", q:"El casco y el cinturón de seguridad hacen parte de la seguridad:",
    opts:["Pasiva","Activa","Mecánica","Eléctrica"], a:0 },

  { cat:"Seguridad", q:"¿Qué es la conducción/condición eficiente?",
    opts:["Conducir optimizando el consumo de combustible y la seguridad","Conducir lo más rápido posible","Conducir sin frenos","Conducir solo de noche"], a:0 },

  { cat:"Seguridad", q:"¿Qué es Visión Cero?",
    opts:["Un proyecto de seguridad vial que busca un sistema sin muertes ni lesiones graves","Una marca de carros","Un tipo de licencia","Una señal de tránsito"], a:0 },

  { cat:"Seguridad", q:"¿Cuáles son los factores de la trilogía vial?",
    opts:["Factor humano, factor vial y factor máquina (vehículo)","Aire, agua y fuego","Norte, sur y centro","Día, tarde y noche"], a:0 },

  { cat:"Seguridad", q:"¿Cuál es una causa humana frecuente de accidentes?",
    opts:["Microsueño, uso del celular o alcohol","Llanta nueva","Vía pavimentada","Buen clima"], a:0 },

  { cat:"Seguridad", q:"¿Qué es el Sistema de Retención Infantil (SRI)?",
    opts:["Un asiento o sistema homologado para transportar niños con seguridad","Un cinturón para adultos","Una silla cualquiera","Un airbag"], a:0 },

  { cat:"Seguridad", q:"¿Mediante qué sistema se sujeta una silla de retención infantil al vehículo?",
    opts:["Sistema ISOFIX","Con cuerdas","Con cinta adhesiva","No se sujeta"], a:0 },

  { cat:"Seguridad", q:"¿Cuál es la distancia recomendada entre el andén y la llanta al parquear?",
    opts:["30 cm","2 metros","1 metro","No hay distancia"], a:0 },

  { cat:"Seguridad", q:"¿Cuándo se puede parquear en vía pública?",
    opts:["Cuando no esté prohibido por señalización","En cualquier lugar","Solo de noche","Nunca"], a:0 },

  { cat:"Seguridad", q:"¿Cuáles son los tipos de parqueo?",
    opts:["En batería, en paralelo y en espina de pescado","Rápido, lento y medio","Alto, bajo y medio","Solo en paralelo"], a:0 },

  { cat:"Seguridad", q:"Si te requieren en un retén y no portas la licencia física, ¿qué puedes hacer?",
    opts:["Mostrar en tiempo real que la licencia se encuentra vigente","Salir corriendo","Negarte a identificarte","Pagar de inmediato"], a:0 },

  { cat:"Seguridad", q:"¿Qué importancia tiene la instrucción de un policía o agente de tránsito?",
    opts:["Todas las anteriores (regula, ordena y prevalece sobre las señales)","Ninguna","Solo de noche","Solo en accidentes"], a:0 },

  { cat:"Seguridad", q:"¿A qué velocidad debes llegar a una intersección?",
    opts:["A 30 km/h","A 80 km/h","A 60 km/h","A la velocidad máxima"], a:0 },

  { cat:"Seguridad", q:"¿Qué deber tiene el motociclista respecto a las luces?",
    opts:["Transitar con las luces delanteras y traseras encendidas","Apagarlas de día","Usar solo luces altas","No usar luces"], a:0 },

  { cat:"Seguridad", q:"¿Cuál es un deber del motociclista al circular?",
    opts:["Transitar por un solo carril y usar el casco reglamentario","Hacer zigzag entre carros","Llevar tres pasajeros","Ir sobre la línea"], a:0 },

  { cat:"Seguridad", q:"¿Qué certificaciones validan un casco de motociclista?",
    opts:["DOT, NTC y ECE (norma colombiana 2205)","Solo la marca","ISO 9000","Ninguna"], a:0 },

  { cat:"Seguridad", q:"¿Cuál es un elemento de protección personal del motociclista?",
    opts:["Casco, guantes, chaleco, calzado y rodilleras","Solo gorra","Solo gafas de sol","Sandalias"], a:0 },

  { cat:"Seguridad", q:"¿Qué es un carril preferencial?",
    opts:["Un carril de uso prioritario para ciertos vehículos","Un carril cerrado","Un carril de parqueo","Un carril de emergencia exclusivo"], a:0 },

  { cat:"Seguridad", q:"¿Qué es una vía arterial?",
    opts:["Una vía principal de alto flujo vehicular","Una vía peatonal","Un callejón","Una vía privada"], a:0 },

  { cat:"Seguridad", q:"¿Qué es el comparendo electrónico?",
    opts:["Una notificación de infracción por medio tecnológico","Una multa pagada en efectivo","Un permiso de conducción","Una señal de tránsito"], a:0 },

  { cat:"Seguridad", q:"¿Qué es una infracción tipo A?",
    opts:["Una infracción leve sin inmovilización","La infracción más grave","Una infracción que va a la cárcel","Una infracción sin multa"], a:0 },

  { cat:"Seguridad", q:"¿Qué es una infracción tipo B?",
    opts:["Una infracción leve con multa","Una infracción penal","Una infracción sin sanción","La más grave de todas"], a:0 },

  { cat:"Seguridad", q:"¿Qué sanción tiene conducir sin licencia?",
    opts:["Multa e inmovilización del vehículo","Solo una advertencia","Cárcel inmediata","Ninguna"], a:0 },

  { cat:"Seguridad", q:"¿Qué significa la sigla SMDLV?",
    opts:["Salario Mínimo Diario Legal Vigente","Sistema Móvil de Licencias","Señal Móvil de Velocidad","Servicio Médico de Vía"], a:0 },

  { cat:"Seguridad", q:"¿Qué tipos de responsabilidad puede tener un conductor en un accidente?",
    opts:["Contravencional, civil y penal","Solo civil","Solo penal","Ninguna"], a:0 },

  { cat:"Seguridad", q:"¿Qué es el I.P.A.T.?",
    opts:["El Informe Policial de Accidentes de Tránsito","Un tipo de licencia","Una señal de tránsito","Un impuesto vehicular"], a:0 },

  { cat:"Seguridad", q:"¿Qué documentos debe portar el conductor para transitar legalmente?",
    opts:["Licencia, tarjeta de propiedad, SOAT y revisión técnico-mecánica (entre otros)","Solo la cédula","Solo el SOAT","Ninguno"], a:0 },

  { cat:"Seguridad", q:"La omisión de socorro tras un accidente se relaciona con responsabilidad:",
    opts:["Penal","Solo civil","Solo administrativa","Ninguna"], a:0 },

  { cat:"Seguridad", q:"¿Qué actitud corresponde a 'conscientemente competente' en el aprendizaje?",
    opts:["Conduce bien pero requiere concentración consciente","No sabe que no sabe","Conduce de forma automática","No sabe nada"], a:0 },

  { cat:"Seguridad", q:"¿Por qué se recomienda usar marchas largas con bajas revoluciones?",
    opts:["Para reducir el consumo de combustible","Para gastar más gasolina","Para dañar el motor","Para frenar más"], a:0 },

  { cat:"Seguridad", q:"Mantener la distancia de seguridad con el vehículo de adelante sirve para:",
    opts:["Conducir de forma más segura y reaccionar a tiempo","Ir más rápido","Gastar más combustible","Adelantar"], a:0 },

  { cat:"Seguridad", q:"Ante una subida o pendiente, una conducción eficiente recomienda:",
    opts:["Anticipar y demorar un poco más para no forzar el motor","Acelerar a fondo siempre","Apagar el motor","Frenar constantemente"], a:0 },

  { cat:"Seguridad", q:"¿Qué se debe hacer al acelerar para una conducción eficiente?",
    opts:["Acelerar de forma progresiva sin pisar el pedal a fondo","Pisar el acelerador al máximo","Acelerar y frenar bruscamente","No acelerar nunca"], a:0 },

  { cat:"Seguridad", q:"¿Cuál es el objetivo del Sistema de Retención Infantil en un choque?",
    opts:["Reducir daños limitando la movilidad del cuerpo del niño","Hacer el viaje más cómodo","Decorar el carro","Aumentar la velocidad"], a:0 },

  { cat:"Seguridad", q:"¿Qué se debe hacer al cruzar una zona escolar?",
    opts:["Reducir la velocidad y extremar precauciones","Acelerar","Tocar la bocina sin reducir","Adelantar"], a:0 }

];
