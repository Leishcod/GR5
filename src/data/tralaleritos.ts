export interface Member {
    name: string;
    shortName: string;
    role: string;
    bio: string;
    badge: string;
    accentClass: string;
    instagram?: string;
}

export interface Salida {
    id: string;
    title: string;
    date: string;
    year: string;
    tag: string;
    fallometro: string;
    description: string;
    image: string;
    featured?: boolean;
}

export const members: Member[] = [
    {
        name: "Leonel Cruzado",
        shortName: "Leonel",
        role: "Developer & Fundador",
        bio: "El arquitecto digital del grupito. Si hay plan o código que armar, ahí está presente.",
        badge: "Dev Oficial",
        accentClass: "from-violet-500/25 to-indigo-500/25 text-violet-300 border-violet-500/30",
        instagram: "https://www.instagram.com/leonl_chz/",
    },
    {
        name: "Oscar Castañeda",
        shortName: "Oscar",
        role: "Miembro Fundador",
        bio: "Siempre listo para las grandes aventuras y para mantener la moral del equipo al tope.",
        badge: "OG 2023",
        accentClass: "from-sky-500/25 to-cyan-500/25 text-sky-300 border-sky-500/30",
    },
    {
        name: "Ricardo Moreno",
        shortName: "Ricardo",
        role: "Estratega de Planes",
        bio: "Pieza clave en las reuniones épicas y en las conversaciones que se extienden horas.",
        badge: "OG 2023",
        accentClass: "from-emerald-500/25 to-teal-500/25 text-emerald-300 border-emerald-500/30",
    },
    {
        name: "Danghelo Rodriguez",
        shortName: "Danghelo",
        role: "Espíritu Aventurero",
        bio: "Dispuesto a cruzar Lima o el Perú entero cuando la salida realmente vale la pena.",
        badge: "OG 2023",
        accentClass: "from-amber-500/25 to-orange-500/25 text-amber-300 border-amber-500/30",
    },
    {
        name: "Franco Gutierrez",
        shortName: "Franco",
        role: "Leyenda del Grupo",
        bio: "Parte indispensable de los 5 originales desde la época colegial hasta las nuevas etapas.",
        badge: "OG 2023",
        accentClass: "from-blue-500/25 to-purple-500/25 text-blue-300 border-blue-500/30",
    },
];

export const salidas: Salida[] = [
    {
        id: "despedida-colegial",
        title: "Despedida Colegial",
        date: "Diciembre del 2023",
        year: "2023",
        tag: "El Origen",
        fallometro: "1 baja reportada",
        description:
            "El grupito se preparaba para decirle ADIÓS al colegio. Además un miembro no estaba presente porque siempre será falla.",
        image: "/chau.jpeg",
        featured: true,
    },
    {
        id: "antitonazo",
        title: "Antitonazo",
        date: "Diciembre del 2025",
        year: "2025",
        tag: "Reencuentro Épico",
        fallometro: "Asistencia masiva",
        description:
            "Salida entre una gran cantidad de miembros (incluido el grupito al mando de la noche).",
        image: "/dec.jpeg",
        featured: true,
    },
    {
        id: "coney-park-2026",
        title: "Coney Park 2026",
        date: "Enero del 2026",
        year: "2026",
        tag: "Arcade & Juegos",
        fallometro: "2 fieles + 1 falla",
        description:
            "Una salida entre 2 de los miembros más fieles y el único más falla.",
        image: "/falla.jpg",
    },
    {
        id: "san-valentin-2026",
        title: "Salida de San Valentín",
        date: "Febrero del 2026",
        year: "2026",
        tag: "Falla Histórica",
        fallometro: "100% Fallas",
        description:
            "Ni siquiera salimos, fuimos tremendas fallas. Queda registrada para la historia.",
        image: "https://elcomercio.pe/resizer/v2/R6OD2M5MBJHUNEIQTBITM4GG4I.jpg?auth=7a7acdafe4025cc5f80f3c3e0914681b240f916f51cf688591a1488e5c52c960&width=980&quality=75&smart=true",
    },
];

export const homeStats = [
    { value: "5", label: "Integrantes Oficiales", sublabel: "Desde el colegio" },
    { value: "2023", label: "Año de Fundación", sublabel: "Perú" },
    { value: "+4", label: "Salidas Registradas", sublabel: "Y contando..." },
    { value: "100%", label: "Hermandad", sublabel: "(Con algunas fallas)" },
];

export const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/nosotros", label: "Nosotros" },
    { href: "/salidas", label: "Salidas" },
    { href: "/amigo-secreto", label: "Amigo Secreto" },
    { href: "/contacto", label: "Contacto" },
];
