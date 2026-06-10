// =========================================
// Thinkly – Data: Cursos y Tutores
// =========================================

const RAMAS = {
  matematicas: {
    nombre: "Escuela de Matemáticas",
    cursos: [
      "Cálculo I",
      "Cálculo II",
      "Cálculo III",
      "Álgebra Lineal",
      "Ecuaciones Diferenciales"
    ]
  },
  fisica: {
    nombre: "Escuela de Física",
    cursos: [
      "Física General I",
      "Física General II",
      "Física General III",
      "Física Aplicada a Farmacia",
      "Física para Ciencias Médicas"
    ]
  },
  quimica: {
    nombre: "Escuela de Química",
    cursos: [
      "Química General I",
      "Química General II",
      "Química General Intensiva",
      "Química Orgánica I",
      "Química Orgánica II",
      "Química General y Cualitativa",
      "Química Analítica",
      "Fisicoquímica"
    ]
  },
  biologia: { nombre: "Escuela de Biología", cursos: [] },
  medicina:  { nombre: "Escuela de Medicina",  cursos: [] }
};

// ---- TUTORES POR CURSO ----
// Cada tutor tiene: id, nombre, foto (ruta o null), titulo, bio, precio,
// calificacion, sesiones, modalidad, whatsapp, email,
// disponibilidad: { "YYYY-MM-DD": ["HH:MM", ...] }

const TUTORES_POR_CURSO = {

  // ── MATEMÁTICAS ──────────────────────────────────────────
  "Cálculo I": [
    {
      id: "t001",
      nombre: "Andrés Mora Solano",
      foto: null,
      titulo: "Lic. Matemáticas – UCR",
      bio: "Egresado con honores de la Escuela de Matemáticas de la UCR. Más de 4 años impartiendo tutorías de Cálculo I a estudiantes de Ingeniería, Ciencias y Arquitectura. Especialista en límites, derivadas e integrales con enfoque aplicado.",
      precio: "₡8.000 / hora",
      calificacion: 4.9,
      sesiones: 320,
      modalidad: "Virtual y Presencial",
      whatsapp: "50688001234",
      email: "andres.mora.tutor@gmail.com",
      tags: ["Límites", "Derivadas", "Integrales", "Regla de la cadena"],
      disponibilidad: {
        "2025-07-07": ["08:00", "10:00", "14:00", "16:00"],
        "2025-07-08": ["09:00", "11:00", "15:00"],
        "2025-07-09": ["08:00", "13:00", "17:00"],
        "2025-07-10": ["10:00", "14:00"],
        "2025-07-14": ["08:00", "10:00", "15:00"],
        "2025-07-15": ["09:00", "13:00", "16:00"]
      }
    },
    {
      id: "t002",
      nombre: "Valeria Jiménez Rojas",
      foto: null,
      titulo: "Bachiller Matemáticas – TEC",
      bio: "Estudiante de Maestría en Matemática Aplicada. Cuatro semestres como asistente de cátedra en Cálculo I. Metodología enfocada en ejercicios por pasos, con énfasis en preparación para exámenes.",
      precio: "₡7.000 / hora",
      calificacion: 4.8,
      sesiones: 185,
      modalidad: "Virtual",
      whatsapp: "50688005678",
      email: "valeria.jimenez.tec@gmail.com",
      tags: ["Límites", "Continuidad", "Aplicaciones de derivadas", "Exámenes"],
      disponibilidad: {
        "2025-07-07": ["11:00", "13:00", "17:00"],
        "2025-07-09": ["10:00", "14:00"],
        "2025-07-11": ["09:00", "15:00", "17:00"],
        "2025-07-14": ["11:00", "13:00"],
        "2025-07-16": ["10:00", "14:00", "16:00"]
      }
    }
  ],

  "Cálculo II": [
    {
      id: "t003",
      nombre: "Diego Castro Herrera",
      foto: null,
      titulo: "Lic. Ingeniería Matemática – UCR",
      bio: "Ingeniero Matemático con énfasis en análisis numérico. Amplia experiencia en integrales múltiples, series y sucesiones. Apoya especialmente a estudiantes de Ingeniería y Computación.",
      precio: "₡8.500 / hora",
      calificacion: 4.9,
      sesiones: 260,
      modalidad: "Virtual y Presencial",
      whatsapp: "50688009876",
      email: "diego.castro.math@gmail.com",
      tags: ["Integrales múltiples", "Series de Taylor", "Sucesiones", "Coordenadas polares"],
      disponibilidad: {
        "2025-07-08": ["08:00", "10:00", "15:00"],
        "2025-07-09": ["09:00", "13:00"],
        "2025-07-10": ["08:00", "14:00", "16:00"],
        "2025-07-15": ["10:00", "12:00", "17:00"]
      }
    }
  ],

  "Cálculo III": [
    {
      id: "t004",
      nombre: "Sofía Vargas Méndez",
      foto: null,
      titulo: "MSc. Matemáticas – UCR",
      bio: "Máster en Matemáticas con énfasis en análisis vectorial. Docente universitaria a tiempo parcial y tutora privada con amplio dominio de Cálculo vectorial, teoremas integrales y ecuaciones en derivadas parciales.",
      precio: "₡10.000 / hora",
      calificacion: 5.0,
      sesiones: 140,
      modalidad: "Virtual",
      whatsapp: "50688003344",
      email: "sofia.vargas.calc3@gmail.com",
      tags: ["Gradiente", "Divergencia", "Rotacional", "Teorema de Stokes", "Gauss"],
      disponibilidad: {
        "2025-07-07": ["09:00", "15:00"],
        "2025-07-10": ["10:00", "14:00"],
        "2025-07-11": ["08:00", "13:00", "17:00"],
        "2025-07-14": ["09:00", "15:00"]
      }
    }
  ],

  "Álgebra Lineal": [
    {
      id: "t005",
      nombre: "Carlos Salas Fonseca",
      foto: null,
      titulo: "Lic. Matemáticas – UNA",
      bio: "Especialista en álgebra matricial y transformaciones lineales. Domina herramientas como determinantes, valores propios, espacios vectoriales y transformaciones. Ha apoyado a más de 200 estudiantes de diversas carreras.",
      precio: "₡7.500 / hora",
      calificacion: 4.7,
      sesiones: 210,
      modalidad: "Virtual y Presencial",
      whatsapp: "50688007711",
      email: "carlos.salas.algebra@gmail.com",
      tags: ["Matrices", "Determinantes", "Valores propios", "Espacios vectoriales"],
      disponibilidad: {
        "2025-07-07": ["10:00", "14:00", "16:00"],
        "2025-07-08": ["09:00", "11:00"],
        "2025-07-09": ["13:00", "15:00"],
        "2025-07-14": ["10:00", "14:00"],
        "2025-07-15": ["09:00", "13:00"]
      }
    }
  ],

  "Ecuaciones Diferenciales": [
    {
      id: "t006",
      nombre: "Mariana Blanco Arce",
      foto: null,
      titulo: "MSc. Ingeniería Eléctrica – UCR",
      bio: "Especialista en modelado matemático y ecuaciones diferenciales ordinarias y parciales. Enfocada en aplicaciones reales de la ingeniería. Domina métodos de series, transformada de Laplace y sistemas dinámicos.",
      precio: "₡9.000 / hora",
      calificacion: 4.8,
      sesiones: 175,
      modalidad: "Virtual",
      whatsapp: "50688002255",
      email: "mariana.blanco.ec@gmail.com",
      tags: ["Laplace", "ED Ordinarias", "Series de potencia", "Sistemas dinámicos"],
      disponibilidad: {
        "2025-07-08": ["08:00", "13:00"],
        "2025-07-09": ["10:00", "15:00"],
        "2025-07-11": ["09:00", "14:00", "16:00"],
        "2025-07-15": ["08:00", "13:00"]
      }
    }
  ],

  // ── FÍSICA ───────────────────────────────────────────────
  "Física General I": [
    {
      id: "t007",
      nombre: "Pablo Arias Núñez",
      foto: null,
      titulo: "Lic. Física – UCR",
      bio: "Físico con enfoque en mecánica clásica y cinemática. Experiencia apoyando a estudiantes de Ingeniería en sus primeros cursos de Física. Metodología basada en resolución de problemas tipo examen.",
      precio: "₡7.500 / hora",
      calificacion: 4.8,
      sesiones: 290,
      modalidad: "Virtual y Presencial",
      whatsapp: "50688004433",
      email: "pablo.arias.fisica@gmail.com",
      tags: ["Cinemática", "Dinámica", "Energía", "Movimiento circular"],
      disponibilidad: {
        "2025-07-07": ["08:00", "10:00", "15:00"],
        "2025-07-09": ["09:00", "14:00"],
        "2025-07-11": ["10:00", "16:00"],
        "2025-07-14": ["08:00", "13:00", "15:00"]
      }
    }
  ],

  "Física General II": [
    {
      id: "t008",
      nombre: "Lucía Rojas Quesada",
      foto: null,
      titulo: "Lic. Física – TEC",
      bio: "Especialista en electromagnetismo y óptica. Cuatro años como tutora de Física General II para carreras de Ingeniería Eléctrica y Electrónica. Enfoque en comprensión conceptual y resolución de problemas.",
      precio: "₡8.000 / hora",
      calificacion: 4.9,
      sesiones: 230,
      modalidad: "Virtual",
      whatsapp: "50688006622",
      email: "lucia.rojas.electro@gmail.com",
      tags: ["Electrostática", "Magnetismo", "Circuitos DC", "Ley de Faraday"],
      disponibilidad: {
        "2025-07-07": ["11:00", "14:00"],
        "2025-07-08": ["09:00", "15:00"],
        "2025-07-10": ["10:00", "13:00", "17:00"],
        "2025-07-15": ["09:00", "14:00"]
      }
    }
  ],

  "Física General III": [
    {
      id: "t009",
      nombre: "Rafael Monge Solís",
      foto: null,
      titulo: "MSc. Física – UCR",
      bio: "Máster en Física con enfoque en ondas, óptica y física moderna. Ha apoyado a estudiantes de Física e Ingeniería durante 5 años. Excelente habilidad para simplificar conceptos complejos.",
      precio: "₡9.500 / hora",
      calificacion: 4.9,
      sesiones: 160,
      modalidad: "Virtual y Presencial",
      whatsapp: "50688008844",
      email: "rafael.monge.fis3@gmail.com",
      tags: ["Ondas", "Óptica", "Relatividad", "Física cuántica básica"],
      disponibilidad: {
        "2025-07-08": ["08:00", "14:00"],
        "2025-07-09": ["10:00", "15:00"],
        "2025-07-11": ["09:00", "13:00"],
        "2025-07-14": ["10:00", "16:00"]
      }
    }
  ],

  "Física Aplicada a Farmacia": [
    {
      id: "t010",
      nombre: "Tatiana Vindas Porras",
      foto: null,
      titulo: "Lic. Biofísica – UCR",
      bio: "Biofísica con experiencia en aplicaciones de la física a ciencias de la salud. Orientada a estudiantes de Farmacia con énfasis en fluidos, termodinámica y electricidad aplicados a procesos farmacéuticos.",
      precio: "₡8.500 / hora",
      calificacion: 4.7,
      sesiones: 120,
      modalidad: "Virtual",
      whatsapp: "50688001199",
      email: "tatiana.vindas.bio@gmail.com",
      tags: ["Fluidos", "Termodinámica", "Electricidad aplicada", "Farmacología física"],
      disponibilidad: {
        "2025-07-07": ["10:00", "15:00"],
        "2025-07-09": ["09:00", "13:00"],
        "2025-07-10": ["11:00", "16:00"],
        "2025-07-15": ["10:00", "14:00"]
      }
    }
  ],

  "Física para Ciencias Médicas": [
    {
      id: "t011",
      nombre: "Juan Diego Picado",
      foto: null,
      titulo: "Lic. Física Médica – UCR",
      bio: "Especializado en física aplicada a diagnóstico médico, radiología y biomecánica. Apoya a estudiantes de Medicina, Enfermería y Terapia. Conoce el programa oficial de la UCR y del TEC para esta asignatura.",
      precio: "₡9.000 / hora",
      calificacion: 4.8,
      sesiones: 98,
      modalidad: "Virtual y Presencial",
      whatsapp: "50688005577",
      email: "juandiego.picado.fisica@gmail.com",
      tags: ["Biomecánica", "Óptica médica", "Radiología básica", "Fluidos biológicos"],
      disponibilidad: {
        "2025-07-08": ["09:00", "13:00", "17:00"],
        "2025-07-10": ["10:00", "15:00"],
        "2025-07-11": ["08:00", "14:00"],
        "2025-07-14": ["09:00", "13:00"]
      }
    }
  ],

  // ── QUÍMICA ──────────────────────────────────────────────
  "Química General I": [
    {
      id: "t012",
      nombre: "Fernanda Orozco Mora",
      foto: null,
      titulo: "Lic. Química – UCR",
      bio: "Licenciada en Química con vocación docente. Amplio dominio de estequiometría, tabla periódica, enlace químico y reacciones. Ha guiado a más de 400 estudiantes en su primer contacto con la Química universitaria.",
      precio: "₡7.500 / hora",
      calificacion: 4.9,
      sesiones: 412,
      modalidad: "Virtual y Presencial",
      whatsapp: "50688003322",
      email: "fernanda.orozco.qca@gmail.com",
      tags: ["Estequiometría", "Enlace químico", "Tabla periódica", "Soluciones"],
      disponibilidad: {
        "2025-07-07": ["08:00", "10:00", "14:00", "16:00"],
        "2025-07-08": ["09:00", "13:00"],
        "2025-07-09": ["10:00", "15:00"],
        "2025-07-14": ["08:00", "11:00", "15:00"],
        "2025-07-15": ["09:00", "13:00", "17:00"]
      }
    },
    {
      id: "t013",
      nombre: "Sebastián Chaves Ugalde",
      foto: null,
      titulo: "Bachiller Química – TEC",
      bio: "Estudiante avanzado de Química con excelentes calificaciones. Apoya a estudiantes de primer ingreso en los conceptos fundamentales de la materia.",
      precio: "₡6.500 / hora",
      calificacion: 4.6,
      sesiones: 95,
      modalidad: "Virtual",
      whatsapp: "50688007788",
      email: "sebastian.chaves.qca@gmail.com",
      tags: ["Estequiometría", "Gases ideales", "Molalidad", "pH básico"],
      disponibilidad: {
        "2025-07-09": ["11:00", "15:00"],
        "2025-07-10": ["09:00", "14:00"],
        "2025-07-11": ["10:00", "16:00"],
        "2025-07-15": ["11:00", "15:00"]
      }
    }
  ],

  "Química General II": [
    {
      id: "t014",
      nombre: "Adriana Varela Segura",
      foto: null,
      titulo: "Lic. Química – UCR",
      bio: "Experta en termodinámica química, electroquímica y equilibrio. Ha trabajado como asistente de laboratorio y tutora. Domina la materia del segundo semestre con profundidad teórica y práctica.",
      precio: "₡8.000 / hora",
      calificacion: 4.8,
      sesiones: 190,
      modalidad: "Virtual y Presencial",
      whatsapp: "50688009911",
      email: "adriana.varela.qca2@gmail.com",
      tags: ["Termodinámica", "Equilibrio ácido-base", "Electroquímica", "Cinética"],
      disponibilidad: {
        "2025-07-07": ["10:00", "13:00", "16:00"],
        "2025-07-09": ["09:00", "14:00"],
        "2025-07-11": ["10:00", "15:00"],
        "2025-07-14": ["08:00", "12:00"]
      }
    }
  ],

  "Química General Intensiva": [
    {
      id: "t015",
      nombre: "Marco Solano Leiva",
      foto: null,
      titulo: "Lic. Bioquímica – UCR",
      bio: "Bioquímico con experiencia en el curso intensivo. Maneja los contenidos de QGI y QGII comprimidos. Ideal para estudiantes que necesitan refuerzo rápido y eficiente antes de exámenes.",
      precio: "₡9.000 / hora",
      calificacion: 4.7,
      sesiones: 145,
      modalidad: "Virtual",
      whatsapp: "50688004466",
      email: "marco.solano.bioquim@gmail.com",
      tags: ["Revisión intensiva", "Estequiometría avanzada", "Termodinámica", "Equilibrio"],
      disponibilidad: {
        "2025-07-08": ["08:00", "12:00", "16:00"],
        "2025-07-10": ["09:00", "14:00"],
        "2025-07-11": ["10:00", "15:00"],
        "2025-07-15": ["08:00", "13:00"]
      }
    }
  ],

  "Química Orgánica I": [
    {
      id: "t016",
      nombre: "Daniela Ureña Campos",
      foto: null,
      titulo: "MSc. Química Orgánica – UCR",
      bio: "Máster en Química Orgánica con énfasis en síntesis y reactividad. Cuatro años de experiencia como tutora de cursos orgánicos. Especialista en nomenclatura, estereoquímica y mecanismos de reacción.",
      precio: "₡10.000 / hora",
      calificacion: 5.0,
      sesiones: 220,
      modalidad: "Virtual y Presencial",
      whatsapp: "50688006600",
      email: "daniela.urena.orga@gmail.com",
      tags: ["Nomenclatura IUPAC", "Estereoquímica", "Mecanismos SN1/SN2", "Alcanos/Alquenos"],
      disponibilidad: {
        "2025-07-07": ["09:00", "13:00", "17:00"],
        "2025-07-09": ["10:00", "14:00"],
        "2025-07-10": ["08:00", "15:00"],
        "2025-07-14": ["09:00", "13:00", "16:00"]
      }
    }
  ],

  "Química Orgánica II": [
    {
      id: "t017",
      nombre: "Esteban Quesada Mora",
      foto: null,
      titulo: "Lic. Química Orgánica – TEC",
      bio: "Especialista en compuestos carbonílicos, síntesis multi-paso y química de grupos funcionales complejos. Apoya a estudiantes de Química, Biología y Farmacia en QO2.",
      precio: "₡9.500 / hora",
      calificacion: 4.8,
      sesiones: 155,
      modalidad: "Virtual",
      whatsapp: "50688002288",
      email: "esteban.quesada.orga2@gmail.com",
      tags: ["Compuestos carbonílicos", "Aromáticos", "Síntesis multi-paso", "Espectroscopía IR"],
      disponibilidad: {
        "2025-07-08": ["10:00", "14:00"],
        "2025-07-09": ["09:00", "13:00", "17:00"],
        "2025-07-11": ["10:00", "15:00"],
        "2025-07-15": ["09:00", "14:00"]
      }
    }
  ],

  "Química General y Cualitativa": [
    {
      id: "t018",
      nombre: "Paola Méndez Arroyo",
      foto: null,
      titulo: "Lic. Química Analítica – UCR",
      bio: "Con experiencia en análisis cualitativo y cuantitativo, Paola ha acompañado a estudiantes de carreras de Ciencias de la Tierra y Agronomía. Domina la identificación de cationes, aniones y equilibrios iónicos.",
      precio: "₡8.000 / hora",
      calificacion: 4.7,
      sesiones: 130,
      modalidad: "Virtual y Presencial",
      whatsapp: "50688007744",
      email: "paola.mendez.cualit@gmail.com",
      tags: ["Análisis cualitativo", "Cationes", "Aniones", "Equilibrios iónicos"],
      disponibilidad: {
        "2025-07-07": ["11:00", "14:00"],
        "2025-07-09": ["09:00", "15:00"],
        "2025-07-10": ["10:00", "13:00"],
        "2025-07-14": ["11:00", "16:00"]
      }
    }
  ],

  "Química Analítica": [
    {
      id: "t019",
      nombre: "Rodrigo Fallas Jiménez",
      foto: null,
      titulo: "MSc. Química Analítica – UCR",
      bio: "Máster en Química Analítica con experiencia en métodos volumétricos, espectroscopia y cromatografía. Orientado a estudiantes de Química, Farmacia y Biología.",
      precio: "₡9.500 / hora",
      calificacion: 4.9,
      sesiones: 108,
      modalidad: "Virtual",
      whatsapp: "50688003311",
      email: "rodrigo.fallas.analitica@gmail.com",
      tags: ["Volumetría", "Espectroscopia UV-Vis", "Cromatografía", "Estadística analítica"],
      disponibilidad: {
        "2025-07-08": ["09:00", "14:00"],
        "2025-07-10": ["10:00", "16:00"],
        "2025-07-11": ["08:00", "13:00", "17:00"],
        "2025-07-15": ["10:00", "14:00"]
      }
    }
  ],

  "Fisicoquímica": [
    {
      id: "t020",
      nombre: "Andrea Bejarano Solís",
      foto: null,
      titulo: "MSc. Fisicoquímica – UCR",
      bio: "Especialista en termodinámica estadística, cinética química y electroquímica avanzada. Ha impartido tutorías de Fisicoquímica durante 3 años para carreras de Química y Farmacia.",
      precio: "₡10.000 / hora",
      calificacion: 4.9,
      sesiones: 88,
      modalidad: "Virtual y Presencial",
      whatsapp: "50688005599",
      email: "andrea.bejarano.fq@gmail.com",
      tags: ["Termodinámica estadística", "Cinética química", "Espectroscopía", "Electroquímica"],
      disponibilidad: {
        "2025-07-07": ["10:00", "14:00"],
        "2025-07-09": ["09:00", "13:00"],
        "2025-07-10": ["10:00", "15:00"],
        "2025-07-14": ["08:00", "14:00", "17:00"]
      }
    }
  ]
};
