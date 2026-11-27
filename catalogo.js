// Configuración de Firebase - Aroma Limpio
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBWp7r2uMuToVqva044sZPgDCajFwYipXc",
  authDomain: "aroma-limpio.firebaseapp.com",
  databaseURL: "https://aroma-limpio-default-rtdb.firebaseio.com",
  projectId: "aroma-limpio",
  storageBucket: "aroma-limpio.firebasestorage.app",
  messagingSenderId: "323789488538",
  appId: "1:323789488538:web:90cb8d4575589d732d7a23"
};

// Catálogo base inicial (se sincroniza y actualiza desde Firebase)
const CATALOGO_BASE = [
  // QUÍMICOS
  { id: "alguicida-5l", codigo: "", categoria: "Químicos", nombre: "Alguicida", presentacion: "5 litros", precio: 27999, precioTarjeta: null, imagen: "alguicida-5l.png" },
  { id: "alguicida-1l", codigo: "", categoria: "Químicos", nombre: "Alguicida", presentacion: "1 litro", precio: 7999, precioTarjeta: null, imagen: "alguicida-1l.png" },
  { id: "clarificador-5l", codigo: "", categoria: "Químicos", nombre: "Clarificador", presentacion: "5 litros", precio: 27999, precioTarjeta: null, imagen: "clarificador-5l.png" },
  { id: "clarificador-1l", codigo: "", categoria: "Químicos", nombre: "Clarificador", presentacion: "1 litro", precio: 7999, precioTarjeta: null, imagen: "clarificador-1l.png" },
  { id: "ph-mas-5l", codigo: "", categoria: "Químicos", nombre: "PH Más", presentacion: "5 litros", precio: 27999, precioTarjeta: null, imagen: "ph-mas-5l.png" },
  { id: "ph-mas-1l", codigo: "", categoria: "Químicos", nombre: "PH Más", presentacion: "1 litro", precio: 7999, precioTarjeta: null, imagen: "ph-mas-1l.png" },
  { id: "ph-mas-1kg", codigo: "", categoria: "Químicos", nombre: "PH Más", presentacion: "1 kg", precio: 6999, precioTarjeta: null, imagen: "ph-mas-1kg.png" },
  { id: "ph-menos-5l", codigo: "", categoria: "Químicos", nombre: "PH Menos", presentacion: "5 litros", precio: 27999, precioTarjeta: null, imagen: "ph-menos-5l.png" },
  { id: "ph-menos-1l", codigo: "", categoria: "Químicos", nombre: "PH Menos", presentacion: "1 litro", precio: 7999, precioTarjeta: null, imagen: "ph-menos-1l.png" },
  { id: "cloro-5l", codigo: "", categoria: "Químicos", nombre: "Cloro Líquido", presentacion: "5 litros", precio: 7999, precioTarjeta: null, imagen: "cloro-5l.png" },
  { id: "cloro-granulado-1kg", codigo: "", categoria: "Químicos", nombre: "Cloro Granulado", presentacion: "1 kg", precio: 8999, precioTarjeta: null, imagen: "cloro-granulado-1kg.png" },
  { id: "cloro-pastillas-1kg", codigo: "", categoria: "Químicos", nombre: "Cloro Pastillas", presentacion: "1 kg", precio: 9499, precioTarjeta: null, imagen: "cloro-pastillas-1kg.png" },
  { id: "triple-accion-1kg", codigo: "", categoria: "Químicos", nombre: "Triple Acción", presentacion: "Pastillas 1 kg", precio: 9499, precioTarjeta: null, imagen: "triple-accion-1kg.png" },
  { id: "triple-accion-50g", codigo: "", categoria: "Químicos", nombre: "Triple Acción", presentacion: "Pastillas 50 g", precio: 5999, precioTarjeta: null, imagen: "triple-accion-50g.png" },
  { id: "dr-secuest", codigo: "", categoria: "Químicos", nombre: "Dr Secuest", presentacion: "Recuperador", precio: 9999, precioTarjeta: null, imagen: "dr-secuest.png" },
  { id: "plus-kill", codigo: "", categoria: "Químicos", nombre: "Plus Kill", presentacion: "Súper Alguicida", precio: 9999, precioTarjeta: null, imagen: "plus-kill.png" },
  { id: "knock-out", codigo: "", categoria: "Químicos", nombre: "Knock Out", presentacion: "Insecticida", precio: 5999, precioTarjeta: null, imagen: "knock-out.png" },
  { id: "limpia-bordes", codigo: "", categoria: "Químicos", nombre: "Limpia Bordes", presentacion: "Gel", precio: 9999, precioTarjeta: null, imagen: "limpia-bordes.png" },

  // COMBOS (Con doble precio Efectivo/Transf y Tarjeta)
  { id: "combo-1", codigo: "3291", codigoTarjeta: "3321", categoria: "Combos", nombre: "Combo 1", presentacion: "Cloro 1kg + Alguicida 1L + Clarificador 1L", precio: 19999, precioTarjeta: 21999, imagen: "combo-1.png" },
  { id: "combo-2", codigo: "3292", codigoTarjeta: "3322", categoria: "Combos", nombre: "Combo 2", presentacion: "Cloro 1kg + Alguicida 1L + Clarificador 1L + PH Más 1kg", precio: 24999, precioTarjeta: 26999, imagen: "combo-2.png" },
  { id: "combo-3", codigo: "3293", codigoTarjeta: "3323", categoria: "Combos", nombre: "Combo 3", presentacion: "Cloro 5kg + Alguicida 5L + Clarificador 5L", precio: 87999, precioTarjeta: 98999, imagen: "combo-3.png" },
  { id: "combo-4", codigo: "3294", codigoTarjeta: "3324", categoria: "Combos", nombre: "Combo 4", presentacion: "Cloro 5kg + Alguicida 5L + Clarificador 5L + PH Más 5kg", precio: 109999, precioTarjeta: 122999, imagen: "combo-4.png" },
  { id: "combo-5", codigo: "3940", codigoTarjeta: "4587", categoria: "Combos", nombre: "Combo 5", presentacion: "Cloro 5L + Alguicida DP 400ml + Clarificador DP 400ml", precio: 16999, precioTarjeta: 19999, imagen: "combo-5.png" },

  // SACA HOJAS Y CABOS
  { id: "4013", codigo: "4013", categoria: "Saca Hojas", nombre: "Saca Hojas Profesional", presentacion: "Con bolsa y pala 32mm", precio: 21999, precioTarjeta: null, imagen: "4013.png" },
  { id: "saca-hojas-bolsa-pala-32mm", codigo: "", categoria: "Saca Hojas", nombre: "Saca Hojas con Bolsa", presentacion: "Con pala 32mm", precio: 14999, precioTarjeta: null, imagen: "saca-hojas-bolsa-pala-32mm.png" },
  { id: "saca-hojas-plano-32mm", codigo: "", categoria: "Saca Hojas", nombre: "Saca Hojas Plano 32mm", presentacion: "Para mango telescópico", precio: 6999, precioTarjeta: null, imagen: "saca-hojas-plano-32mm.png" },
  { id: "3233", codigo: "3233", categoria: "Saca Hojas", nombre: "Saca Hojas Plano 19mm", presentacion: "Estándar 19mm", precio: 5999, precioTarjeta: null, imagen: "3233.png" },
  { id: "4578", codigo: "4578", categoria: "Saca Hojas", nombre: "Saca Hojas Plano c/ Pala", presentacion: "19mm", precio: 5999, precioTarjeta: null, imagen: "4578.png" },
  { id: "4579", codigo: "4579", categoria: "Saca Hojas", nombre: "Saca Hojas Plano c/ Pala", presentacion: "32mm", precio: 6999, precioTarjeta: null, imagen: "4579.png" },
  { id: "3361", codigo: "3361", categoria: "Saca Hojas", nombre: "Mango Telescópico", presentacion: "2.40m / 32mm", precio: 41999, precioTarjeta: null, imagen: "3361.png" },

  // BOYAS Y ACCESORIOS
  { id: "3228", codigo: "3228", categoria: "Boyas y Accesorios", nombre: "Boya Hongo Chica", presentacion: "Dosificador flotante", precio: 2999, precioTarjeta: null, imagen: "3228.png" },
  { id: "3229", codigo: "3229", categoria: "Boyas y Accesorios", nombre: "Boya Hongo Grande", presentacion: "Dosificador flotante", precio: 4499, precioTarjeta: null, imagen: "3229.png" },
  { id: "4580", codigo: "4580", categoria: "Boyas y Accesorios", nombre: "Boya con Regulador Chica", presentacion: "Dosificador regulable", precio: 6999, precioTarjeta: null, imagen: "4580.png" },
  { id: "boya-regulador-mediana", codigo: "", categoria: "Boyas y Accesorios", nombre: "Boya con Regulador Mediana", presentacion: "Dosificador regulable", precio: 9999, precioTarjeta: null, imagen: "boya-regulador-mediana.png" },
  { id: "4016", codigo: "4016", categoria: "Boyas y Accesorios", nombre: "Boya con Regulador Grande", presentacion: "Dosificador regulable", precio: 13999, precioTarjeta: null, imagen: "4016.png" },
  { id: "ionizador-solar", codigo: "", categoria: "Boyas y Accesorios", nombre: "Ionizador Solar", presentacion: "Purificador de agua", precio: 69999, precioTarjeta: null, imagen: "ionizador-solar.png" },
  { id: "4581", codigo: "4581", categoria: "Boyas y Accesorios", nombre: "Repuesto Mango Telescópico", presentacion: "Acople plástico", precio: 3999, precioTarjeta: null, imagen: "4581.png" },
  { id: "3359", codigo: "3359", categoria: "Boyas y Accesorios", nombre: "Unión de Manguera", presentacion: "Conector azul", precio: 3499, precioTarjeta: null, imagen: "3359.png" },
  { id: "kit-laboratorio", codigo: "", categoria: "Boyas y Accesorios", nombre: "Kit Laboratorio", presentacion: "Medidor PH y Cloro", precio: 13999, precioTarjeta: null, imagen: "kit-laboratorio.png" },

  // MANGUERAS
  { id: "3363", codigo: "3363", categoria: "Mangueras", nombre: "Manguera Pileta 1\"", presentacion: "Por metro (1 pulgada)", precio: 2999, precioTarjeta: null, imagen: "3363.png" },
  { id: "3364", codigo: "3364", categoria: "Mangueras", nombre: "Manguera Pileta 1 ¼\"", presentacion: "Por metro (1 ¼ pulgadas)", precio: 3499, precioTarjeta: null, imagen: "3364.png" },
  { id: "1684", codigo: "1684", categoria: "Mangueras", nombre: "Manguera Pileta 1 ½\"", presentacion: "Por metro (1 ½ pulgadas)", precio: 3999, precioTarjeta: null, imagen: "1684.png" },
  { id: "3365", codigo: "3365", categoria: "Mangueras", nombre: "Manguera Pileta 2\"", presentacion: "Por metro (2 pulgadas)", precio: 7499, precioTarjeta: null, imagen: "3365.png" },
  { id: "4596", codigo: "4596", categoria: "Mangueras", nombre: "Manguera Pileta 1\" x 10m", presentacion: "Rollo 10 metros", precio: 14999, precioTarjeta: null, imagen: "4596.png" },
  { id: "4597", codigo: "4597", categoria: "Mangueras", nombre: "Manguera Pileta 1 ¼\" x 10m", presentacion: "Rollo 10 metros", precio: 19999, precioTarjeta: null, imagen: "4597.png" },
  { id: "4598", codigo: "4598", categoria: "Mangueras", nombre: "Manguera Pileta 1 ½\" x 10m", presentacion: "Rollo 10 metros", precio: 21999, precioTarjeta: null, imagen: "4598.png" },

  // HOGAR (Sin precio en placa original; listos para asignar precio)
  { id: "cif-bioactive", codigo: "", categoria: "Hogar", nombre: "Detergente Cif BioActive", presentacion: "x5 Poder", precio: 0, precioTarjeta: null, imagen: "cif-bioactive.png" },
  { id: "detergente-aroma-limpio", codigo: "", categoria: "Hogar", nombre: "Detergente Aroma Limpio", presentacion: "Bidón suelto", precio: 0, precioTarjeta: null, imagen: "detergente-aroma-limpio.png" },
  { id: "magistral-500ml", codigo: "", categoria: "Hogar", nombre: "Magistral Ultra Limón", presentacion: "Botella 500 ml", precio: 0, precioTarjeta: null, imagen: "magistral-500ml.png" },
  { id: "magistral-doypack-450ml", codigo: "", categoria: "Hogar", nombre: "Magistral Recarga Limón", presentacion: "Doypack 450 ml", precio: 0, precioTarjeta: null, imagen: "magistral-doypack-450ml.png" },
  { id: "ayudin-1l", codigo: "", categoria: "Hogar", nombre: "Lavandina Ayudín Original", presentacion: "Botella 1 L", precio: 0, precioTarjeta: null, imagen: "ayudin-1l.png" },
  { id: "ayudin-2l", codigo: "", categoria: "Hogar", nombre: "Lavandina Ayudín Original", presentacion: "Botella 2 L", precio: 0, precioTarjeta: null, imagen: "ayudin-2l.png" },
  { id: "lavandina-aroma-limpio-5l", codigo: "", categoria: "Hogar", nombre: "Lavandina Aroma Limpio", presentacion: "Bidón 5 L", precio: 0, precioTarjeta: null, imagen: "lavandina-aroma-limpio-5l.png" }
];

// Formateador de moneda ARS ($27.999)
function formatearPrecio(valor) {
  if (!valor || Number(valor) <= 0) return "CONSULTAR";
  return "$" + Number(valor).toLocaleString("es-AR");
}