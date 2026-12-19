export interface Member {
    number: number;
    name: string;
    shortName: string;
    role: string;
    dato: string;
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
    /** Números de lámina (1 al 7) de quienes sí asistieron; el resto aparece como hueco FALLA */
    attendees: number[];
    tiltClass: string;
}

export const members: Member[] = [
    {
        number: 1,
        name: "Leonel Cruzado",
        shortName: "Leish",
        role: "DeveloperBorracho",
        dato: "Fan #67 de Olivia Rodrigo",
        tiltClass: "tilt-left-sm",
        photo: "/presentation/Leonel.png",
        instagram: "https://www.instagram.com/leonl_chz/",
    },
    {
        number: 2,
        name: "Oscar Castañeda",
        shortName: "Oscar",
        role: "[completar]",
        dato: "[completar]",
        tiltClass: "tilt-right-sm",
    },
    {
        number: 3,
        name: "Ricardo Moreno",
        shortName: "Ginecólogo",
        role: "Pussy Eater/Tester",
        dato: "Scrotum of Power.",
        tiltClass: "tilt-left-md",
        photo: "/presentation/Ricardo.png",
    },
    {
        number: 4,
        name: "Danghelo Rodriguez",
        shortName: "Danghelo",
        role: "[completar]",
        dato: "[completar]",
        tiltClass: "tilt-right-md",
    },
    {
        number: 5,
        name: "Franco Gutierrez",
        shortName: "Quiero keke",
        role: "Rey demonio de Rocket",
        dato: "Noviembre 2025, calaverita los que saben",
        tiltClass: "tilt-left-sm",
        photo: "/presentation/Franco.png",
    },
    {
        number: 6,
        name: "Luciana Villar",
        shortName: "VillarLuci28",
        role: "Arquigympussyrat",
        dato: "Closet Lesbian with scissors",
        tiltClass: "tilt-right-sm",
        photo: "/presentation/Villar.png",
    },
    {
        number: 7,
        name: "Eduardo Quispe",
        shortName: "Eduardo",
        role: "[completar]",
        dato: "[completar]",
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
            "Nos despedimos del colegio oño",
        image: "/chau.jpeg",
        attendees: [1, 2, 3, 4, 7],
        tiltClass: "tilt-left-sm",
    },
    {
        id: "antitonazo",
        pageNumber: 2,
        title: "Antitonazo",
        date: "Diciembre del 2025",
        description:
            "Tonazo csm, la antifija",
        image: "/dec.jpeg",
        attendees: [1, 2, 3, 4, 5, 6, 7],
        tiltClass: "tilt-right-sm",
    },
    {
        id: "coney-park-2026",
        pageNumber: 3,
        title: "Coney Park 2026",
        date: "Enero del 2026",
        description:
            "Tarde entre 2 de los más fieles del grupo y el único más falla.",
        image: "/falla.jpg",
        attendees: [1, 3, 5],
        tiltClass: "tilt-left-sm",
    },
    {
        id: "san-valentin-2026",
        pageNumber: 4,
        title: "Salida de San Valentín",
        date: "Febrero del 2026",
        description:
            "Son terriblemente lamentables",
        image: null,
        emptyPhotoCaption: "NADA",
        attendees: [],
        tiltClass: "tilt-right-sm",
    },
    {
        id: "Webadas",
        pageNumber: 5,
        title: "Webones",
        date: "Febrero del 2026",
        description:
            "Salimos a webear bro",
        image: "/ono.png",
        emptyPhotoCaption: "NADA",
        attendees: [1, 3, 4, 5, 6],
        tiltClass: "tilt-left-sm",
    },
    {
        id: "reu",
        pageNumber: 6,
        title: "Cumple de Leish",
        date: "Noviembre del 2026",
        description: "Llegaron las antifallas",
        image: "/CumpleL.png", // Reemplaza null por "/nombre-de-tu-foto.jpg" cuando la subas a public/
        emptyPhotoCaption: "[completar foto]",
        attendees: [1, 2, 3, 4, 5, 6, 7],
        tiltClass: "tilt-right-sm",
    },
];

export const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/nosotros", label: "Nosotros" },
    { href: "/salidas", label: "Salidas" },
    { href: "/juegos", label: "Juegos" },
    { href: "/contacto", label: "Contacto" },
];
