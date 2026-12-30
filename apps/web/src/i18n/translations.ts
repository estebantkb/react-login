import { createContext, useContext } from 'react'

const english: Record<string, string> = {
  // Login and registration
  'Nuestro proyecto': 'Our project',
  'Herramientas útiles, hechas en equipo.': 'Useful tools, built as a team.',
  'Inicia sesión para acceder a nuestras aplicaciones.': 'Log in to access our applications.',
  'Nuestro equipo': 'Our team',
  'Bienvenido de nuevo': 'Welcome back',
  'Iniciar sesión': 'Log in',
  'Ingresa tus datos para continuar al panel principal.': 'Enter your details to continue to the dashboard.',
  '¿No tienes cuenta?': "Don't have an account?",
  Regístrate: 'Sign up',
  Usuario: 'Username',
  Contraseña: 'Password',
  'Ingresa tu usuario': 'Enter your username',
  'Ingresa tu contraseña': 'Enter your password',
  'Entrar al panel': 'Go to dashboard',
  'El usuario o la contraseña no son correctos.': 'Incorrect username or password.',
  'Volver al inicio de sesión': 'Back to login',
  'Únete a nuestro proyecto': 'Join our project',
  'Crear cuenta': 'Create account',
  'Completa tus datos para probar el formulario de registro.': 'Fill in your details to try the registration form.',
  'Nombre completo': 'Full name',
  'Tu nombre': 'Your name',
  'Correo electrónico': 'Email',
  'tu@correo.com': 'you@example.com',
  'Mínimo 8 caracteres': 'At least 8 characters',
  'Confirmar contraseña': 'Confirm password',
  'Repite tu contraseña': 'Repeat your password',
  'Ingresa tu nombre.': 'Enter your name.',
  'Ingresa un correo válido.': 'Enter a valid email.',
  'La contraseña debe tener al menos 8 caracteres.': 'Password must be at least 8 characters.',
  'Las contraseñas no coinciden.': 'Passwords do not match.',
  Gracias: 'Thank you',
  'El formulario se validó correctamente. Esta práctica no guarda cuentas todavía.':
    'The form was validated successfully. This demo does not save accounts yet.',

  // Dashboard
  Aplicaciones: 'Applications',
  'Aplicaciones disponibles': 'Available applications',
  'Cerrar sesión': 'Log out',
  'Volver al panel': 'Back to dashboard',
  'Panel principal': 'Main panel',
  'Este es el punto de partida del proyecto. Desde aquí puedes abrir tres aplicaciones: sumar dos números, usar una calculadora y explorar personajes de Rick & Morty desde una API externa. Elige una tarjeta para empezar.':
    'This is the starting point of the project. From here you can open three applications: add two numbers, use a calculator and explore Rick & Morty characters from an external API. Choose a card to start.',
  'Abrir aplicación': 'Open application',
  Suma: 'Sum',
  'Suma dos números y consulta el resultado.': 'Add two numbers and see the result.',
  Calculadora: 'Calculator',
  'Realiza operaciones matemáticas básicas.': 'Perform basic math operations.',
  'Consulta personajes de Rick & Morty.': 'Browse Rick & Morty characters.',
  '¿Qué hace cada aplicación?': 'What does each application do?',
  'Acepta números enteros, decimales y negativos.': 'Accepts whole, decimal and negative numbers.',
  'Avisa si falta alguno de los dos números.': 'Warns you if one of the two numbers is missing.',
  'Permite limpiar los campos para empezar de nuevo.': 'Lets you clear the fields to start again.',
  'Suma, resta, multiplica y divide.': 'Adds, subtracts, multiplies and divides.',
  'Permite encadenar varias operaciones seguidas.': 'Lets you chain several operations in a row.',
  'Avisa si intentas dividir entre cero.': 'Warns you if you try to divide by zero.',
  'Obtiene los datos en vivo desde una API externa.': 'Gets live data from an external API.',
  'Permite buscar personajes por nombre.': 'Lets you search characters by name.',
  'Muestra el detalle y los episodios de cada personaje.': 'Shows the details and episodes of each character.',

  // Sum and calculator
  'Suma de dos números': 'Sum of two numbers',
  'Ingresa los valores para calcular la suma': 'Enter the values to calculate the sum',
  'Por favor, ingresa ambos números.': 'Please enter both numbers.',
  'Uno o ambos valores no son números válidos.': 'One or both values are not valid numbers.',
  'Ej:': 'e.g.',
  Sumar: 'Add',
  Limpiar: 'Clear',
  Resultado: 'Result',
  Restar: 'Subtract',
  Multiplicar: 'Multiply',
  Dividir: 'Divide',
  'Borrar último dígito': 'Delete last digit',
  'Calcular resultado': 'Calculate result',
  'No se puede dividir entre cero.': 'Cannot divide by zero.',
  'El resultado está fuera del rango permitido.': 'The result is out of range.',

  // API
  'Explorador de Rick & Morty': 'Rick & Morty Explorer',
  'Consulta los personajes de la API de Rick & Morty. Haz clic en una tarjeta para ver todos los detalles.':
    'Browse characters from the Rick & Morty API. Click any card to view full details.',
  'Buscar personajes por nombre': 'Search characters by name',
  'Buscar personaje por nombre...': 'Search character by name...',
  'Borrar búsqueda': 'Clear search',
  'Cargando personajes...': 'Loading characters...',
  'personaje encontrado': 'character found',
  'personajes encontrados': 'characters found',
  Página: 'Page',
  de: 'of',
  'No se pudieron cargar los personajes.': 'Could not load the characters.',
  Reintentar: 'Retry',
  'No se encontraron personajes': 'No characters found',
  'Prueba con otro nombre o borra la búsqueda.': 'Try another search term or clear the filter.',
  Paginación: 'Pagination',
  Anterior: 'Previous',
  Siguiente: 'Next',
  'Ver todos los detalles': 'Click for full details',
  'Cerrar ventana': 'Close popup',
  Especie: 'Species',
  Tipo: 'Type',
  Género: 'Gender',
  Origen: 'Origin',
  'Última ubicación': 'Last location',
  'Cantidad de episodios': 'Episodes count',
  Creado: 'Created',
  'Aparece en los episodios': 'Appears in episodes',
}

export type Language = 'es' | 'en'

export const LanguageContext = createContext<Language>('en')

/** Returns a function that translates a Spanish text to the selected language. */
export function useTranslate() {
  const language = useContext(LanguageContext)

  return (text: string) => (language === 'en' ? (english[text] ?? text) : text)
}
