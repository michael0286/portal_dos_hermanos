export const sucursalesData = {
    sucursal: {
        titulo: "Nuestra Tienda",
        tarjetas: [
            {
                imagen: "img/Frontalnocheoptimizado.jpg",
                alt: "Fachada de la tienda en Juticalpa",
                titulo: "Fachada Principal",
                descripcion:
                    "Ubicada sobre una de las avenidas más transitadas de Juticalpa, con parqueo disponible para clientes."
            },
            {
                imagen: "img/Areadetrabajoptimizado.jpg",
                alt: "Area de trabajo en juticalpa",
                titulo: "Area de trabajo",
                descripcion:
                    "Explora nuestra colección en el lugar donde fabricamos los muebles."
            },
            {
                imagen: "img/Personaloptimizado.jpg",
                alt: "Personal atendiendo a un cliente",
                titulo: "Atención Personalizada",
                descripcion:
                    "Nuestro equipo te asesora en la elección de muebles y combinaciones de decoración para tu hogar."
            }
        ]
    },
    ubicacion: {
        titulo: "Ubicación y Horarios",
        tarjetas: [
            {
                titulo: "Dirección",
                lineas: [
                    "Sucursal Juticalpa, Olancho, barrio el Castaño."
                ]
            },
            {
                titulo: "Horario de Atención",
                lineas: [
                    "Lunes a viernes: 8:00 a.m. – 6:00 p.m.",
                    "Sábados: 8:00 a.m. – 4:00 p.m.",
                    "Domingos: Cerrado"
                ]
            },
            {
                titulo: "Cómo Llegar",
                lineas: [
                    "Sucursal Juticalpa, Olancho, barrio el Castaño, cerca de la terminal de buses, enfrente de la Gasolinera Texaco"
                ]
            }
        ],
        mapa: {
            src: "https://www.google.com/maps?q=Juticalpa,+Olancho,+Honduras&output=embed",
            title: "Mapa de ubicación de la sucursal en Juticalpa"
        }
    },
    contacto: {
        titulo: "Información de contacto",
        tarjetas: [
            {
                titulo: "Teléfono",
                texto: "+504 9505-4111",
                href: "tel:+50495054111",
                externo: false
            },
            {
                titulo: "WhatsApp",
                texto: "Escríbenos por WhatsApp",
                href: "https://wa.me/50497369617",
                externo: true
            },
            {
                titulo: "Correo Electrónico",
                texto: "comercial2hnos@gmail.com",
                href: "mailto:comercial2hnos@gmail.com",
                externo: false
            }
        ]
    }
};

export default sucursalesData;