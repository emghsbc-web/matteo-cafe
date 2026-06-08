(function () {
  "use strict";
  window.__BRAND__ = {
    name: "MATTEO",
    subname: "Café Deli Market",
    tagline: "Café. Deli. Mercado.",
    taglineSub: "Tres locales en Buenos Aires. Una sola razón para volver.",
    year: "2019",
    instagram: "https://instagram.com/matteocafe",
    formspree: "https://formspree.io/f/YOUR_FORM_ID",

    sucursales: [
      {
        id: "paternal",
        name: "Paternal",
        address: "Espinosa 1997",
        phone: "11 2250 5173",
        phoneHref: "tel:+541122505173",
        mapsUrl: "https://maps.google.com/?q=Espinosa+1997,Buenos+Aires",
        horarios: [
          { dias: "Lunes — Viernes", hora: "7:30 — 19:30" },
          { dias: "Sábados",         hora: "7:30 — 19:30" },
          { dias: "Domingos",        hora: "Cerrado" }
        ]
      },
      {
        id: "caballito",
        name: "Caballito",
        address: "José M. Moreno 124",
        phone: "11 7365 5796",
        phoneHref: "tel:+541173655796",
        mapsUrl: "https://maps.google.com/?q=Jose+M+Moreno+124,Buenos+Aires",
        horarios: [
          { dias: "Lunes — Viernes", hora: "8:00 — 20:00" },
          { dias: "Sábados",         hora: "8:00 — 20:00" },
          { dias: "Domingos",        hora: "8:00 — 20:00" }
        ]
      },
      {
        id: "palermo",
        name: "Palermo",
        address: "Acuña de Figueroa 1264",
        phone: "11 2250 5173",
        phoneHref: "tel:+541122505173",
        mapsUrl: "https://maps.google.com/?q=Acuna+de+Figueroa+1264,Buenos+Aires",
        horarios: [
          { dias: "Lunes — Viernes", hora: "7:30 — 19:00" },
          { dias: "Sábados",         hora: "8:00 — 16:00" },
          { dias: "Domingos",        hora: "Cerrado" }
        ]
      }
    ],

    featured: [
      { name: "Croque Monsieur",      desc: "Con papas fritas",           price: 10620, img: "assets/img/croque.jpg",     cat: "sandwiches"  },
      { name: "Hamburguesa Bacon",    desc: "Con papas fritas",           price: 18120, img: "assets/img/burger.jpg",     cat: "hamburguesas"},
      { name: "Ensalada Matteo",      desc: "Nuestra ensalada de autor",  price: 15000, img: "assets/img/ensalada.jpg",   cat: "tartas"      },
      { name: "French Toast",         desc: "Clásico del desayuno",       price: 7500,  img: "assets/img/tostada.jpg",    cat: "desayunos"   },
      { name: "NY Roll Pistacho",     desc: "Pastelería artesanal",       price: 7500,  img: "assets/img/pastry.jpg",     cat: "pasteleria"  },
      { name: "Cheesecake Clásica",   desc: "Horneada en el local",       price: 11250, img: "assets/img/cheesecake.jpg", cat: "pasteleria"  }
    ],

    menu: [
      {
        id: "promo", name: "Promo Almuerzo", emoji: "🍽️",
        items: [
          { name: "Promo Almuerzo + Bebida", desc: "A elección: Omelette c/ jamón y queso · Milanesa de carne · Milanesa de pollo · Costillita de cerdo · Fideos con salsa · Ensalada", price: 11870, img: "assets/img/omelette.jpg", tag: "promo" }
        ]
      },
      {
        id: "sandwiches", name: "Sándwiches", emoji: "🥪",
        items: [
          { name: "Croque Monsieur",        desc: "Con papas fritas", price: 10620, img: "assets/img/croque.jpg"  },
          { name: "Croque Madame",          desc: "Con papas fritas", price: 11250, img: "assets/img/croque.jpg"  },
          { name: "Ciabatta Vegetariana",   desc: "Con papas fritas", price: 12500, img: "assets/img/food-3.jpg"  },
          { name: "Meatball Sándwich",      desc: "Con papas fritas", price: 15000, img: "assets/img/food-3.jpg"  },
          { name: "Ciabatta de Pollo",      desc: "Con papas fritas", price: 15620, img: "assets/img/food-3.jpg"  },
          { name: "Sándwich Criollo",       desc: "Con papas fritas", price: 19370, img: "assets/img/food-3.jpg"  },
          { name: "Ciabatta de Roast Beef", desc: "Con papas fritas", price: 20000, img: "assets/img/food-3.jpg"  }
        ]
      },
      {
        id: "hamburguesas", name: "Hamburguesas, Pizzas y Más", emoji: "🍔",
        items: [
          { name: "Bruschetta con Palta y Huevos",  desc: "Con cherry y huevos revueltos", price: 12500, img: "assets/img/tostada.jpg" },
          { name: "Hamburguesa Veggie",             desc: "Con papas fritas",              price: 12500, img: "assets/img/burger.jpg"   },
          { name: "Bruschetta de Rúcula",           desc: "Con jamón crudo",              price: 12500, img: "assets/img/tostada.jpg"  },
          { name: "Hamburguesa Clásica",            desc: "Con papas fritas",              price: 15620, img: "assets/img/burger.jpg"   },
          { name: "Pizza Individual",               desc: "Rúcula y jamón crudo",         price: 16250, img: "assets/img/pizza.jpg"    },
          { name: "Doble Cheeseburger",             desc: "Con papas fritas",              price: 16870, img: "assets/img/burger.jpg"   },
          { name: "Hamburguesa Champi",             desc: "Con papas fritas",              price: 16870, img: "assets/img/burger.jpg"   },
          { name: "Hamburguesa Nueva",              desc: "Con papas fritas",              price: 18120, img: "assets/img/burger.jpg"   },
          { name: "Hamburguesa Bacon",              desc: "Con papas fritas",              price: 18120, img: "assets/img/burger.jpg"   }
        ]
      },
      {
        id: "tartas", name: "Tartas y Ensaladas", emoji: "🥗",
        items: [
          { name: "Tarta Cebolla Caramelizada", desc: "Con verdes frescos",              price: 10000, img: "assets/img/tarta.jpg"    },
          { name: "Tarta Espinaca",             desc: "Salsa blanca, queso, con verdes", price: 10000, img: "assets/img/tarta.jpg"    },
          { name: "Tarta de Calabaza",          desc: "Con queso y verdes",              price: 10000, img: "assets/img/tarta.jpg"    },
          { name: "Wrap Caesar",                desc: "Con papas fritas",                price: 13750, img: "assets/img/wrap.jpg"     },
          { name: "Ensalada Caesar",            desc: "Fresca y clásica",                price: 15000, img: "assets/img/ensalada.jpg" },
          { name: "Ensalada Matteo",            desc: "Nuestra ensalada de autor",       price: 15000, img: "assets/img/ensalada.jpg" },
          { name: "Wrap Matteo",                desc: "Con verdes frescos",              price: 16250, img: "assets/img/wrap.jpg"     },
          { name: "Wrap Pollo Barbacoa",        desc: "",                                price: 16870, img: "assets/img/wrap.jpg"     },
          { name: "Wrap Braseado",              desc: "Con papas fritas",                price: 17500, img: "assets/img/wrap.jpg"     },
          { name: "Ensalada Caesar con Pollo",  desc: "",                                price: 18750, img: "assets/img/ensalada.jpg" },
          { name: "Ensalada Matteo con Pollo",  desc: "",                                price: 18750, img: "assets/img/ensalada.jpg" }
        ]
      },
      {
        id: "desayunos", name: "Desayunos y Meriendas", emoji: "🍳",
        items: [
          { name: "Tostadas Caseras",            desc: "",                            price: 6250,  img: "assets/img/tostada.jpg" },
          { name: "French Toast",                desc: "",                            price: 7500,  img: "assets/img/tostada.jpg" },
          { name: "Medialuna con Jamón y Queso", desc: "2 unidades",                 price: 7500,  img: "assets/img/food-2.jpg"  },
          { name: "Tostado de Campo",            desc: "Jamón y queso",              price: 8750,  img: "assets/img/food-3.jpg"  },
          { name: "Tostado Árabe",               desc: "Jamón y queso",              price: 8750,  img: "assets/img/food-3.jpg"  },
          { name: "Tostado Jamón y Queso",       desc: "½ porción",                  price: 8120,  img: "assets/img/food-3.jpg"  },
          { name: "Yogurt con Frutos Rojos",     desc: "Con granola artesanal",      price: 9000,  img: "assets/img/food-1.jpg"  },
          { name: "Huevos Revueltos",            desc: "",                            price: 11870, img: "assets/img/omelette.jpg"},
          { name: "Tostado Miga",                desc: "Jamón y queso",              price: 11870, img: "assets/img/food-3.jpg"  }
        ]
      },
      {
        id: "cafeteria", name: "Cafetería", emoji: "☕",
        items: [
          { name: "Té Negro o Inti Zen",           desc: "",                  price: 3750, img: "assets/img/coffee-1.jpg"  },
          { name: "Submarino",                     desc: "",                  price: 5620, img: "assets/img/cafe-latte.jpg"},
          { name: "Café Chico",                    desc: "A elección",        price: 5620, img: "assets/img/coffee-1.jpg"  },
          { name: "Café Frío",                     desc: "Cold brew estilo",  price: 6870, img: "assets/img/cafe-latte.jpg"},
          { name: "Café Saborizado Grande",        desc: "A elección",        price: 7500, img: "assets/img/cafe-latte.jpg"},
          { name: "Café Frío Saborizado",          desc: "A elección",        price: 8750, img: "assets/img/cafe-latte.jpg"}
        ]
      },
      {
        id: "bebidas", name: "Bebidas", emoji: "🥤",
        items: [
          { name: "Aquarius 500 ml",          desc: "",                  price: 3370, img: "assets/img/cafe-latte.jpg" },
          { name: "Coca-Cola en Lata",        desc: "Línea completa",   price: 3750, img: "assets/img/cafe-latte.jpg" }
        ]
      },
      {
        id: "panes", name: "Panes Enteros", emoji: "🍞",
        items: [
          { name: "Pan Blanco",                desc: "",  price: 4750, img: "assets/img/food-2.jpg" },
          { name: "Pan Negro con Semillas",    desc: "",  price: 6870, img: "assets/img/food-2.jpg" },
          { name: "Pan Negro con Frutos Secos",desc: "",  price: 7500, img: "assets/img/food-2.jpg" }
        ]
      },
      {
        id: "pasteleria", name: "Pastelería", emoji: "🧁",
        items: [
          { name: "Medialuna",                        desc: "",  price: 1500,  img: "assets/img/food-2.jpg"     },
          { name: "Scon Dulce",                       desc: "",  price: 2750,  img: "assets/img/pastry.jpg"     },
          { name: "Budín",                            desc: "1 u.", price: 3120, img: "assets/img/pastry.jpg"   },
          { name: "Alfajorcito de Chocolate",         desc: "",  price: 3120,  img: "assets/img/pastry.jpg"     },
          { name: "Alfajorcito de Nuez",              desc: "",  price: 3120,  img: "assets/img/pastry.jpg"     },
          { name: "Alfacoco con Dulce de Leche",      desc: "",  price: 3500,  img: "assets/img/pastry.jpg"     },
          { name: "Cookie Vainilla y Chips",          desc: "",  price: 3750,  img: "assets/img/brownie.jpg"    },
          { name: "Alfajor de Cookie",                desc: "",  price: 3750,  img: "assets/img/pastry.jpg"     },
          { name: "Pepa XL de Batata",                desc: "",  price: 3750,  img: "assets/img/pastry.jpg"     },
          { name: "Pepa XL de Membrillo",             desc: "",  price: 3750,  img: "assets/img/pastry.jpg"     },
          { name: "Croissant",                        desc: "",  price: 4000,  img: "assets/img/food-2.jpg"     },
          { name: "NY Roll Clásico",                  desc: "",  price: 4500,  img: "assets/img/pastry.jpg"     },
          { name: "Alfajor XL de Chocolate",          desc: "",  price: 4620,  img: "assets/img/pastry.jpg"     },
          { name: "Cuadrado de Manzana",              desc: "",  price: 4620,  img: "assets/img/pastry.jpg"     },
          { name: "Alfajor XL de Nuez",               desc: "",  price: 4620,  img: "assets/img/pastry.jpg"     },
          { name: "Cookie Red Velvet",                desc: "",  price: 5000,  img: "assets/img/brownie.jpg"    },
          { name: "Pan de Chocolate",                 desc: "",  price: 5250,  img: "assets/img/brownie.jpg"    },
          { name: "Cookie Rellena de Dulce de Leche", desc: "",  price: 5600,  img: "assets/img/brownie.jpg"    },
          { name: "Lingote de Brownie",               desc: "",  price: 5600,  img: "assets/img/brownie.jpg"    },
          { name: "Pasta Frola",                      desc: "",  price: 5800,  img: "assets/img/pastry.jpg"     },
          { name: "Lemon Pie",                        desc: "",  price: 6250,  img: "assets/img/cheesecake.jpg" },
          { name: "Biscottis",                        desc: "",  price: 6250,  img: "assets/img/pastry.jpg"     },
          { name: "Rol de Canela",                    desc: "",  price: 6250,  img: "assets/img/pastry.jpg"     },
          { name: "Cookie Rellena de Nutella",        desc: "",  price: 6870,  img: "assets/img/brownie.jpg"    },
          { name: "Scon de Queso",                    desc: "",  price: 6870,  img: "assets/img/pastry.jpg"     },
          { name: "Cookie Rellena de Pistacho",       desc: "",  price: 6870,  img: "assets/img/brownie.jpg"    },
          { name: "NY Roll Pistacho",                 desc: "",  price: 7500,  img: "assets/img/pastry.jpg"     },
          { name: "NY Roll Nutella",                  desc: "",  price: 7500,  img: "assets/img/pastry.jpg"     },
          { name: "Chocotorta",                       desc: "",  price: 8750,  img: "assets/img/brownie.jpg"    },
          { name: "Torta Brownie",                    desc: "Porción", price: 11250, img: "assets/img/brownie.jpg" },
          { name: "Oreo",                             desc: "Torta",   price: 11250, img: "assets/img/cheesecake.jpg" },
          { name: "Carrot Cake",                      desc: "",  price: 11250, img: "assets/img/cheesecake.jpg" },
          { name: "Torta Bruce",                      desc: "",  price: 11250, img: "assets/img/cheesecake.jpg" },
          { name: "Red Velvet",                       desc: "",  price: 11250, img: "assets/img/cheesecake.jpg" },
          { name: "Key Lime Pie",                     desc: "",  price: 11250, img: "assets/img/cheesecake.jpg" },
          { name: "Cheesecake Clásica",               desc: "",  price: 11250, img: "assets/img/cheesecake.jpg" }
        ]
      }
    ]
  };
})();
