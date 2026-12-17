export interface Member {
    number: number;
    name: string;
    shortName: string;
    apodo: string;
    role: string;
    dato: string;
    frase: string;
    tiltClass: string;
    photo?: string;
    instagram?: string;
}

export interface Salida {
    id: string;
    pageNumber: number;
    title: string;
    date: string;
    description: string;
    /** Ruta en /public o null cuando nadie salió y queda el hueco vacío en el álbum */
    image: string | null;
    emptyPhotoCaption?: string;
    /** Números de lámina (1 al 5) de quienes sí asistieron; el resto aparece como hueco FALLA */
    attendees: number[];
    tiltClass: string;
}

export const members: Member[] = [
    {
        number: 1,
        name: "Leonel Cruzado",
        shortName: "Leonel",
        apodo: "Leo",
        role: "El que armó la web",
        dato: "Si hay plan o código que sacar adelante, aparece fijo.",
        frase: "Confirmo, pero lleguen temprano.",
        tiltClass: "tilt-left-sm",
        instagram: "https://www.instagram.com/leonl_chz/",
    },
    {
        number: 2,
        name: "Oscar Castañeda",
        shortName: "Oscar",
        apodo: "Oscar",
        role: "Fijo en los planes",
        dato: "De los que no arrugan cuando toca salir a pasear o conversar horas.",
        frase: "Ya estoy saliendo (recién se levanta).",
        tiltClass: "tilt-right-sm",
    },
    {
        number: 3,
        name: "Ricardo Moreno",
        shortName: "Ricardo",
        apodo: "Richi",
        role: "El de las conversas largas",
        dato: "Convierte cualquier sentada rápida en tertulia de tres horas.",
        frase: "Un ratito nomás y nos vamos.",
        tiltClass: "tilt-left-md",
    },
    {
        number: 4,
        name: "Danghelo Rodriguez",
        shortName: "Danghelo",
        apodo: "Danghelo",
        role: "Viajero de rutas largas",
        dato: "Cruza medio Lima si el plan vale la pena y hay buena junta.",
        frase: "Pasen ubicación exacta.",
        tiltClass: "tilt-right-md",
    },
    {
        number: 5,
        name: "Franco Gutierrez",
        shortName: "Franco",
        apodo: "Franco",
        role: "Clásico desde el cole",
        dato: "Presente desde las épocas del uniforme azul con amarillo.",
        frase: "Avísenme con tiempo pe.",
        tiltClass: "tilt-left-sm",
    },
];

// Orden estrictamente cronológico (páginas del álbum)
export const salidas: Salida[] = [
    {
        id: "despedida-colegial",
        pageNumber: 1,
        title: "Despedida colegial",
        date: "Diciembre del 2023",
        description:
            "El grupito despidiéndose del colegio con el buzo puesto. Uno no salió en el encuadre porque siempre será falla.",
        image: "/chau.jpeg",
        attendees: [1, 2, 3, 5],
        tiltClass: "tilt-left-sm",
    },
    {
        id: "antitonazo",
        pageNumber: 2,
        title: "Antitonazo",
        date: "Diciembre del 2025",
        description:
            "Reencuentro a fin de año con mesa llena, vasos de colores y toda la gentita reunida.",
        image: "/dec.jpeg",
        attendees: [1, 2, 3, 4, 5],
        tiltClass: "tilt-right-sm",
    },
    {
        id: "coney-park-2026",
        pageNumber: 3,
        title: "Coney Park 2026",
        date: "Enero del 2026",
        description:
            "Tarde de juegos entre 2 de los más fieles del grupo y el único más falla.",
        image: "/falla.jpg",
        attendees: [1, 2, 4],
        tiltClass: "tilt-left-sm",
    },
    {
        id: "san-valentin-2026",
        pageNumber: 4,
        title: "Salida de San Valentín",
        date: "Febrero del 2026",
        description:
            "Ni siquiera salimos, fuimos tremendas fallas. Queda el hueco en el álbum para que no se olvide.",
        image: null,
        emptyPhotoCaption: "Hueco sin foto: nadie salió ese día",
        attendees: [],
        tiltClass: "tilt-right-sm",
    },
];

export const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/nosotros", label: "Nosotros" },
    { href: "/salidas", label: "Salidas" },
    { href: "/amigo-secreto", label: "Amigo Secreto" },
    { href: "/contacto", label: "Contacto" },
];
