const CONFIG = {
    whatsapp: {
        numero: "5354609144", 
        grupoOficial: "https://chat.whatsapp.com/JYbinPH1LzP9brvPm2PYED" 
    },
    
    textoMovil: "★ CARLOS E ISANEY ★ PRODUCTOS UNICOS ENCARGOS PUERTA DE GOLPE 🧁🥐🥖🍰🎂★",
    imgPromocional: "1pHcS3ZbeLiWw1sXSJWnP3V8E1JVsuM1v", 
    
    costoDomicilio: { CUP: 150, USD: 1.5 },
    minimoCompra: { CUP: 300, USD: 3 },
    
    zonasEntrega: ["📍 PUERTA DE GOLPE ", "📍 PALENQUE", "📍 COLMENAR", "📍 PLAN CAFE", "📍 ENTRONQUE DE PILOTOS"],

    ruleta: {
        activa: true,
        // IMPORTANTE: Cuando cambies esta fecha, los intentos de los usuarios se reiniciarán automáticamente.
        fechaVisible: "2026-02-02", 
        horaInicio: 0, 
        horaFin: 24,    
        intentosMaximos: 10,
        premioNombre: "DERECHO A PARTICIPAR EN EL SORTEO ESPECIAL",
        codigoVerificacion: "TOKEN-VIP-98", 
        sonidoUrl: "https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3" 
    },

    productosOcultos: [], 

    productos: [
        { id: 1, nombre: "Marquesitas", precioCUP: 80, precioUSD: 0.50, img: "1dZoUG24fmZDWQgTecN73UWm7cF8-z4H0", img2: "1igbaBlmro7J8O6aKUeza2RLcq_6iCyl6", img3: "1TgcsdOyehpyK069pdT67vX-T1cqtf_HT", cat: "Alimentos" },
        { id: 2, nombre: "Mini pastel", precioCUP: 200, precioUSD: 0.70, img: "1qTHAu-X1ob2WXVpGab_fMXYMiaSEk63B", img2: "", img3: "", cat: "Alimentos" },
        { id: 3, nombre: "Roscas de chocolate", precioCUP: 60, precioUSD: 0.40, img: "1AxxfkUo-zz5Je74jhLZpiNYszCCalaFB", img2: "", img3: "", cat: "Alimentos" },
        { id: 4, nombre: "Tartaleta de chocolate", precioCUP: 60, precioUSD: 0.40, img: "1B2bOCQA1ETEH3ClefXGAlw2zMQe905MY", img2: "", img3: "", cat: "Alimentos" },
        { id: 5, nombre: "Helado de chocolate", precioCUP: 100, precioUSD: 0.50, img: "1qfJMF930PWrnDbba81IlCitjzXIXD-Bf", img2: "", img3: "", cat: "Alimentos" },
        { id: 6, nombre: "Galletas variadas", precioCUP: 120, precioUSD: 0.60, img: "10ZvkAqi9VrLzzq-9QyJHu2-LP4Ak3oI-", img2: "", img3: "", cat: "Alimentos" },
        { id: 7, nombre: "Dulces", precioCUP: 60, precioUSD: 0.40, img: "17of22JKEgfyrsnDnKlhvQ3qzj1quze73", img2: "", img3: "", cat: "Alimentos" },
        { id: 8, nombre: "Vaso de merengue y masa pastelera", precioCUP: 200, precioUSD: 1.00, img: "1a72-WV1q1e8n57LxCPYoce-7j3r6gNhG", img2: "", img3: "", cat: "Alimentos" },
        { id: 9, nombre: "De masa de coco", precioCUP: 60, precioUSD: 6.00, img: "1hKkQ4XtBqFLqDgdXLcimZYYo0Ur0luuN", img2: "", img3: "", cat: "Alimentos" },
        { id: 10, nombre: "De vainilla", precioCUP: 60, precioUSD: 6.00, img: "1-eWcMWr2KMwzxrM8vat6bOr14VjlKdzq", img2: "", img3: "", cat: "Alimentos" },
        { id: 11, nombre: "Pasta de menta", precioCUP: 700, precioUSD: 1.60, img: "1vn07MCytsSuKH7afymwuNZHhSDoCNdgn", img2: "", img3: "", cat: "Otros" },
        { id: 12, nombre: "Tostadora", precioCUP: 20000, precioUSD: 60.00, img: "1i6dtseVwkr54wKrcDQxuqpAVfRTShBcB", img2: "", img3: "", cat: "Otros" }
    ]
};