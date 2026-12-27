// Contenido del curso. Cada módulo tiene objetivos, secciones con código,
// errores comunes, ejercicios con solución y preguntas de repaso.
// String.raw conserva las barras invertidas de Python (\n) tal como se escriben.
const py = String.raw;

const MODULOS = [
{
  titulo: 'Introducción',
  resumen: 'Qué es un programa, cómo lo ejecuta Python y cómo leer un error sin asustarse.',
  objetivos: ['Escribir y ejecutar tu primer programa', 'Distinguir error de sintaxis, de ejecución y de lógica', 'Planificar una solución antes de programarla'],
  secciones: [
    { titulo: 'Un programa es una lista de instrucciones',
      html: '<p>Un programa le dice al computador qué hacer, paso a paso y en orden. Python lee tus instrucciones de arriba hacia abajo y las ejecuta una por una. <code>print</code> muestra en pantalla lo que pongas entre paréntesis.</p>',
      codigo: py`print("Hola, mundo")
print("Estoy aprendiendo Python")
print(3 + 4)` },
    { titulo: 'Texto con comillas, cálculos sin comillas',
      html: '<p>Lo que va entre comillas se muestra tal cual. Sin comillas, Python lo calcula. Si separas valores con comas, <code>print</code> los muestra en la misma línea con un espacio entre ellos.</p>',
      codigo: py`print("3 + 4")
print(3 + 4)
print("El resultado es", 3 + 4)` },
    { titulo: 'Tres tipos de error',
      html: '<ul><li><strong>De sintaxis:</strong> la instrucción está mal escrita, por ejemplo falta un paréntesis. El programa ni siquiera comienza.</li><li><strong>De ejecución:</strong> el programa comienza, pero se detiene en una operación imposible.</li><li><strong>De lógica:</strong> el programa termina sin quejas, pero el resultado es incorrecto.</li></ul><p>Este ejemplo se detiene a propósito. Ejecútalo y mira la última línea del mensaje: ahí está la causa.</p>',
      codigo: py`print("Antes del error")
print(10 / 0)
print("Esta línea nunca se ejecuta")`, falla: true },
    { titulo: 'Primero el plan, después el código',
      html: '<p>Un <strong>algoritmo</strong> es una serie de pasos claros que siempre termina. Antes de programar, escríbelo en español. Por ejemplo, para saber cuánto paga cada persona en una cena:</p><ol><li>Anota el total de la cuenta.</li><li>Súmale el 10 % de propina.</li><li>Divide por la cantidad de personas.</li></ol>',
      codigo: py`cuenta = 36000
con_propina = cuenta * 1.10
print("Cada persona paga", round(con_propina / 4))` }
  ],
  errores: ['Escribir <code>Print</code> con mayúscula. Python distingue mayúsculas de minúsculas.', 'Olvidar cerrar las comillas o el paréntesis.', 'Usar comillas curvas copiadas de un documento de Word en vez de comillas rectas.'],
  ejercicios: [
    { enunciado: 'Muestra tu nombre, tu ciudad y tu comida favorita, cada uno en su propia línea.', pista: 'Necesitas tres instrucciones print.', solucion: py`print("Camila")
print("Valparaíso")
print("Pastel de choclo")` },
    { enunciado: 'Calcula y muestra cuántos minutos hay en una semana, con un texto que lo explique.', pista: 'Multiplica días, horas y minutos.', solucion: py`print("Minutos en una semana:", 7 * 24 * 60)` },
    { enunciado: 'Dibuja una casa pequeña usando solo print y símbolos del teclado.', pista: 'Parte por el techo y avanza línea por línea.', solucion: py`print("   /^^^\\")
print("  /^^^^^\\")
print("  | [ ] |")
print("  |_____|")` }
  ],
  preguntas: [
    { p: '¿Qué muestra print("2 + 2")?', o: ['4', '2 + 2', 'Un error'], c: 1, e: 'Está entre comillas, así que Python lo trata como texto.' },
    { p: 'Un programa termina sin errores, pero calcula mal el promedio. ¿Qué error es?', o: ['De sintaxis', 'De ejecución', 'De lógica'], c: 2, e: 'Python hizo exactamente lo que se le pidió. Lo equivocado era la instrucción.' },
    { p: '¿Qué ocurre con print("Hola" si falta el paréntesis final?', o: ['Muestra Hola', 'Error de sintaxis', 'Muestra Hola y avisa'], c: 1, e: 'El programa no llega a comenzar.' }
  ]
},
{
  titulo: 'Números y cadenas',
  resumen: 'Guardar datos en variables, calcular con ellos y trabajar con texto.',
  video: { id: 'L6MqX3VgNxw', titulo: 'Variables en Python' },
  objetivos: ['Crear variables con buenos nombres', 'Usar los operadores aritméticos', 'Leer datos con input y convertirlos', 'Dar formato a los resultados'],
  secciones: [
    { titulo: 'Variables', html: '<p>Una variable es un nombre que apunta a un valor. El signo <code>=</code> no significa «es igual a», sino «guarda esto con este nombre». Puedes cambiar el valor cuando quieras.</p>', codigo: py`saldo = 5000
print(saldo)
saldo = saldo - 1200
print(saldo)
print(type(saldo), type(3.5), type("hola"))` },
    { titulo: 'Operadores', html: '<p>Además de <code>+ - * /</code>, hay tres muy útiles: <code>//</code> da la parte entera de una división, <code>%</code> da el resto y <code>**</code> eleva a una potencia. Juntos, <code>//</code> y <code>%</code> sirven para repartir cantidades.</p>', codigo: py`minutos = 135
print(minutos // 60, "horas y", minutos % 60, "minutos")
print(7 / 2)
print(2 ** 10)` },
    { titulo: 'Leer datos', html: '<p><code>input</code> siempre entrega texto. Para calcular, conviértelo con <code>int</code> (enteros) o <code>float</code> (decimales). En esta página, las respuestas se escriben en el cuadro «Entradas», una por línea.</p>', codigo: py`nombre = input("¿Cómo te llamas? ")
edad = int(input("¿Cuántos años tienes? "))
print("Hola,", nombre)
print("El próximo año tendrás", edad + 1)`, entradas: 'Rosa\n29' },
    { titulo: 'Cadenas de texto', html: '<p>Cada carácter tiene una posición que parte en 0. Con <code>texto[a:b]</code> obtienes desde la posición <code>a</code> hasta justo antes de <code>b</code>.</p>', codigo: py`palabra = "Araucaria"
print(len(palabra))
print(palabra[0], palabra[-1])
print(palabra[0:4])
print(palabra.upper())
print(palabra.replace("a", "o"))` },
    { titulo: 'Texto con formato', html: '<p>Una <strong>f-string</strong> lleva una <code>f</code> antes de las comillas y permite poner valores entre llaves. <code>:.2f</code> muestra dos decimales.</p>', codigo: py`producto = "Pan amasado"
kilos = 1.5
precio = 2390
print(f"{producto}: {kilos} kg por {kilos * precio:.0f} pesos")
print(f"Un tercio es {1 / 3:.2f}")` }
  ],
  errores: ['Sumar texto con un número: <code>"Edad: " + 20</code> falla. Usa una f-string.', 'Olvidar convertir el resultado de <code>input</code>.', 'Creer que <code>palabra[1]</code> es la primera letra. La primera es <code>palabra[0]</code>.'],
  ejercicios: [
    { enunciado: 'Pide una temperatura en grados Celsius y muéstrala en Fahrenheit con un decimal.', pista: 'Multiplica por 9/5 y suma 32.', entradas: '18', solucion: py`celsius = float(input("Grados Celsius: "))
fahrenheit = celsius * 9 / 5 + 32
print(f"{celsius} °C son {fahrenheit:.1f} °F")` },
    { enunciado: 'Un cajero entrega $87.000 con la menor cantidad de billetes de $20.000, $10.000, $5.000, $2.000 y $1.000. ¿Cuántos billetes de cada uno?', pista: 'Usa // para contar billetes y % para lo que queda.', solucion: py`monto = 87000
print("De 20000:", monto // 20000)
monto = monto % 20000
print("De 10000:", monto // 10000)
monto = monto % 10000
print("De 5000:", monto // 5000)
monto = monto % 5000
print("De 2000:", monto // 2000)
monto = monto % 2000
print("De 1000:", monto // 1000)` },
    { enunciado: 'Pide un nombre y un apellido, y muestra las iniciales en mayúscula, por ejemplo G. M.', pista: 'Toma la posición 0 de cada texto.', entradas: 'gabriela\nmistral', solucion: py`nombre = input("Nombre: ")
apellido = input("Apellido: ")
print(f"{nombre[0].upper()}. {apellido[0].upper()}.")` }
  ],
  preguntas: [
    { p: '¿Cuánto es 17 % 5?', o: ['3', '2', '3.4'], c: 1, e: '17 contiene tres veces 5, que son 15, y sobran 2.' },
    { p: '¿Qué tipo entrega input()?', o: ['Siempre texto', 'Un número si escribes un número', 'Depende'], c: 0, e: 'Por eso hay que convertir con int o float.' },
    { p: 'Si s = "Python", ¿qué es s[1:3]?', o: ['"Pyt"', '"yt"', '"yth"'], c: 1, e: 'Incluye las posiciones 1 y 2. La 3 queda fuera.' }
  ]
},
{
  titulo: 'Decisiones',
  resumen: 'Hacer que el programa elija un camino con if, elif y else.',
  video: { id: 'StinWs4VRGw', titulo: 'Decisiones en Python: if, else y elif' },
  objetivos: ['Comparar valores', 'Elegir entre dos o más caminos', 'Combinar condiciones con and, or y not', 'Validar los datos que entran'],
  secciones: [
    { titulo: 'if y else', html: '<p>Si la condición se cumple, se ejecuta el bloque con sangría que sigue al <code>if</code>. Si no, el del <code>else</code>. La sangría, de cuatro espacios, indica qué líneas pertenecen a cada bloque.</p>', codigo: py`nota = 4.5
if nota >= 4.0:
    print("Aprobaste")
else:
    print("Esta vez no alcanzó")
print("Fin")` },
    { titulo: 'Comparar', html: '<p>Los operadores son <code>&lt; &gt; &lt;= &gt;= == !=</code>. Para preguntar si dos valores son iguales se usa <code>==</code>, con doble signo. Al comparar textos, Python sigue el orden de sus códigos: todas las mayúsculas van antes que las minúsculas.</p>', codigo: py`print(5 == 5.0)
print("casa" == "Casa")
print("Zorro" < "abeja")` },
    { titulo: 'Varios caminos con elif', html: '<p>Python revisa las condiciones en orden y se queda con la <strong>primera</strong> que se cumple. Por eso el orden importa.</p>', codigo: py`temperatura = 12
if temperatura < 5:
    print("Abrígate mucho")
elif temperatura < 15:
    print("Lleva una chaqueta")
elif temperatura < 25:
    print("Está agradable")
else:
    print("Hace calor")` },
    { titulo: 'Combinar condiciones', html: '<p><code>and</code> exige que se cumplan ambas, <code>or</code> pide al menos una y <code>not</code> invierte el resultado. Python también permite encadenar: <code>18 &lt;= edad &lt; 65</code>.</p>', codigo: py`edad = 20
estudia = True
if edad < 18 or estudia:
    print("Tarifa rebajada")
if 18 <= edad < 65 and not estudia:
    print("Tarifa normal")` },
    { titulo: 'Validar datos', html: '<p>Revisa los datos antes de usarlos. <code>isdigit()</code> dice si un texto tiene solo dígitos, así evitas que <code>int</code> falle.</p>', codigo: py`texto = input("¿Cuántas entradas quieres? ")
if not texto.isdigit():
    print("Escribe un número entero, por favor")
elif int(texto) > 6:
    print("El máximo es 6")
else:
    print("Reservadas:", int(texto))`, entradas: 'cuatro' }
  ],
  errores: ['Usar <code>=</code> en vez de <code>==</code> dentro de un if.', 'Olvidar los dos puntos al final de la línea.', 'Escribir <code>if dia == "sábado" or "domingo"</code>. Siempre se cumple. Lo correcto es <code>dia == "sábado" or dia == "domingo"</code>.'],
  ejercicios: [
    { enunciado: 'Pide un número entero e indica si es par o impar.', pista: 'Mira el resto al dividir por 2.', entradas: '37', solucion: py`numero = int(input("Número: "))
if numero % 2 == 0:
    print("Es par")
else:
    print("Es impar")` },
    { enunciado: 'Una tienda descuenta 10 % desde $20.000 y 20 % desde $50.000. Pide el monto y muestra el total a pagar.', pista: 'Comprueba primero el monto más alto.', entradas: '52000', solucion: py`monto = int(input("Monto: "))
if monto >= 50000:
    descuento = 0.20
elif monto >= 20000:
    descuento = 0.10
else:
    descuento = 0
print(f"Total: {monto * (1 - descuento):.0f}")` },
    { enunciado: 'Pide los tres lados de un triángulo e indica si es equilátero, isósceles, escaleno o imposible.', pista: 'Es imposible si un lado mide lo mismo o más que la suma de los otros dos.', entradas: '5\n5\n8', solucion: py`a = float(input("Lado a: "))
b = float(input("Lado b: "))
c = float(input("Lado c: "))
if a >= b + c or b >= a + c or c >= a + b:
    print("Con esos lados no se forma un triángulo")
elif a == b == c:
    print("Equilátero")
elif a == b or b == c or a == c:
    print("Isósceles")
else:
    print("Escaleno")` }
  ],
  preguntas: [
    { p: 'Si x = 10, ¿qué rama se ejecuta en: if x > 5 … elif x > 8 … else …?', o: ['La de if', 'La de elif', 'Las dos primeras'], c: 0, e: 'Solo se ejecuta la primera que se cumple.' },
    { p: '¿Cuál compara correctamente?', o: ['if x = 3:', 'if x == 3:', 'if x equals 3:'], c: 1, e: 'Un solo signo = guarda un valor, no compara.' },
    { p: '¿Cuánto vale not (True and False)?', o: ['True', 'False', 'Un error'], c: 0, e: 'True and False es False, y not lo invierte.' }
  ]
},
{
  titulo: 'Bucles',
  resumen: 'Repetir instrucciones con while y for sin escribirlas una y otra vez.',
  objetivos: ['Repetir mientras se cumpla una condición', 'Recorrer rangos y textos con for', 'Acumular, contar y buscar el mayor', 'Anidar bucles'],
  secciones: [
    { titulo: 'while', html: '<p><code>while</code> repite su bloque mientras la condición sea verdadera. Algo dentro del bloque debe acercarte al final. Si no, el bucle nunca termina.</p>', codigo: py`ahorro = 0
semanas = 0
while ahorro < 50000:
    ahorro = ahorro + 8000
    semanas = semanas + 1
print("Lo logras en", semanas, "semanas, con", ahorro)` },
    { titulo: 'for y range', html: '<p>Usa <code>for</code> cuando sabes cuántas veces repetir. <code>range(inicio, fin, paso)</code> llega hasta <strong>antes</strong> del fin.</p>', codigo: py`for i in range(5):
    print(i, end=" ")
print()
for i in range(10, 0, -2):
    print(i, end=" ")
print()
for letra in "sol":
    print(letra)` },
    { titulo: 'Acumular, contar y encontrar el mayor', html: '<p>Tres recetas que usarás siempre: prepara la variable <em>antes</em> del bucle y actualízala <em>dentro</em>.</p>', codigo: py`suma = 0
pares = 0
mayor = None
for texto in "7 12 3 20 9".split():
    n = int(texto)
    suma += n
    if n % 2 == 0:
        pares += 1
    if mayor is None or n > mayor:
        mayor = n
print("Suma:", suma, "| Pares:", pares, "| Mayor:", mayor)` },
    { titulo: 'Leer hasta una señal', html: '<p>Si no sabes cuántos datos vendrán, acuerda un valor especial que marque el final. Aquí es <code>fin</code>.</p>', codigo: py`total = 0
dato = input("Precio (o fin): ")
while dato != "fin":
    total += int(dato)
    dato = input("Precio (o fin): ")
print("Total:", total)`, entradas: '1500\n990\n2300\nfin' },
    { titulo: 'Bucles anidados', html: '<p>Por cada vuelta del bucle externo, el interno se ejecuta completo. Es la forma natural de recorrer filas y columnas.</p>', codigo: py`for fila in range(1, 5):
    for columna in range(1, 5):
        print(f"{fila * columna:4}", end="")
    print()` }
  ],
  errores: ['Olvidar actualizar la variable del <code>while</code>. Aquí puedes frenarlo con el botón Detener y en tu computador con Ctrl + C.', 'Equivocarse por uno: <code>range(1, 10)</code> llega hasta 9.', 'Poner <code>suma = 0</code> dentro del bucle. La suma se reinicia en cada vuelta.'],
  ejercicios: [
    { enunciado: 'Muestra una cuenta regresiva de 10 a 1 y luego la palabra Despegue.', pista: 'range acepta un paso negativo.', solucion: py`for i in range(10, 0, -1):
    print(i)
print("¡Despegue!")` },
    { enunciado: 'Pide una palabra y cuenta cuántas vocales tiene.', pista: 'Usa letra in "aeiouáéíóú".', entradas: 'Murciélago', solucion: py`palabra = input("Palabra: ").lower()
vocales = 0
for letra in palabra:
    if letra in "aeiouáéíóú":
        vocales += 1
print("Vocales:", vocales)` },
    { enunciado: 'Pide un número y muestra cuántos pasos tarda en llegar a 1: si es par, divídelo por 2; si es impar, multiplícalo por 3 y suma 1.', pista: 'No sabes cuántas vueltas dará, así que usa while.', entradas: '27', solucion: py`n = int(input("Número: "))
pasos = 0
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    pasos += 1
print("Pasos:", pasos)` }
  ],
  preguntas: [
    { p: '¿Cuántas vueltas da for i in range(3, 8)?', o: ['5', '6', '8'], c: 0, e: 'Recorre 3, 4, 5, 6 y 7.' },
    { p: 'i = 1; while i < 20: i *= 3. ¿Cuánto vale i al final?', o: ['18', '20', '27'], c: 2, e: 'Pasa por 3, 9 y 27. Recién 27 rompe la condición.' },
    { p: '¿Cuándo conviene while en vez de for?', o: ['Cuando no sabes cuántas vueltas dará', 'Siempre', 'Para recorrer un texto'], c: 0, e: 'Para recorrer algo o repetir un número conocido de veces, for es más claro.' }
  ]
},
{
  titulo: 'Funciones',
  resumen: 'Ponerle nombre a un trozo de código para reutilizarlo y entenderlo mejor.',
  objetivos: ['Definir funciones con parámetros', 'Devolver resultados con return', 'Entender el alcance de las variables', 'Dividir un problema en partes'],
  secciones: [
    { titulo: 'Definir y llamar', html: '<p><code>def</code> crea la función, pero no la ejecuta. Se ejecuta cuando la llamas. Los <strong>parámetros</strong> reciben los valores que le entregas.</p>', codigo: py`def area_rectangulo(ancho, alto):
    return ancho * alto

print(area_rectangulo(3, 4))
print(area_rectangulo(10, 2.5))` },
    { titulo: 'return no es print', html: '<p><code>print</code> muestra algo en pantalla. <code>return</code> entrega un valor para seguir usándolo, y además termina la función. Una función sin <code>return</code> entrega <code>None</code>.</p>', codigo: py`def con_iva(neto):
    return round(neto * 1.19)

def saludar(nombre):
    print("Hola,", nombre)

total = con_iva(1000) + con_iva(2500)
print("Total:", total)
resultado = saludar("Pedro")
print(resultado)` },
    { titulo: 'Valores por defecto', html: '<p>Un parámetro puede traer un valor listo, que se usa si no entregas otro. También puedes nombrar los argumentos al llamar.</p>', codigo: py`def linea(largo=10, simbolo="-"):
    return simbolo * largo

print(linea())
print(linea(5))
print(linea(simbolo="*", largo=20))` },
    { titulo: 'Variables locales', html: '<p>Lo que creas dentro de una función existe solo ahí. Así, dos funciones pueden usar el mismo nombre sin molestarse.</p>', codigo: py`x = 100

def prueba():
    x = 5
    print("Dentro:", x)

prueba()
print("Fuera:", x)` },
    { titulo: 'Dividir el problema', html: '<p>Cada función debería hacer una sola cosa. El programa principal queda corto y se lee casi como un texto.</p>', codigo: py`def promedio(a, b, c):
    return (a + b + c) / 3

def situacion(nota):
    if nota >= 4.0:
        return "aprobado"
    return "reprobado"

def main():
    final = promedio(5.5, 3.8, 6.1)
    print(f"Promedio {final:.1f}: {situacion(final)}")

main()` }
  ],
  errores: ['Llamar a la función antes de definirla.', 'Usar <code>print</code> dentro de la función cuando necesitas el valor después.', 'Olvidar los paréntesis: <code>prueba</code> es la función y <code>prueba()</code> la ejecuta.'],
  ejercicios: [
    { enunciado: 'Escribe mayor_de_tres(a, b, c), que devuelva el mayor sin usar max.', pista: 'Supón que es a y corrige si encuentras algo más grande.', solucion: py`def mayor_de_tres(a, b, c):
    mayor = a
    if b > mayor:
        mayor = b
    if c > mayor:
        mayor = c
    return mayor

print(mayor_de_tres(4, 9, 2))
print(mayor_de_tres(-5, -1, -8))` },
    { enunciado: 'Escribe es_palindromo(texto), que diga si se lee igual al revés, sin contar espacios ni mayúsculas.', pista: 'texto[::-1] entrega el texto invertido.', solucion: py`def es_palindromo(texto):
    limpio = texto.lower().replace(" ", "")
    return limpio == limpio[::-1]

print(es_palindromo("Anita lava la tina"))
print(es_palindromo("Python"))` },
    { enunciado: 'Escribe hora_texto(minutos), que convierta 135 en "2 h 15 min" y 45 en "45 min".', pista: 'Usa // y %, y trata aparte el caso de cero horas.', solucion: py`def hora_texto(minutos):
    horas = minutos // 60
    resto = minutos % 60
    if horas == 0:
        return f"{resto} min"
    return f"{horas} h {resto} min"

print(hora_texto(135))
print(hora_texto(45))` }
  ],
  preguntas: [
    { p: '¿Qué entrega una función sin return?', o: ['0', 'None', 'Un error'], c: 1, e: 'None representa la ausencia de valor.' },
    { p: '¿Qué pasa con las líneas que siguen a un return ya ejecutado?', o: ['Se ejecutan igual', 'No se ejecutan', 'Dan error'], c: 1, e: 'return termina la función de inmediato.' },
    { p: 'Una variable creada dentro de una función…', o: ['Se puede usar en todo el programa', 'Existe solo en esa función', 'Reemplaza a la de afuera'], c: 1, e: 'Es una variable local.' }
  ]
},
{
  titulo: 'Listas',
  resumen: 'Guardar muchos valores en orden y recorrerlos.',
  objetivos: ['Crear, leer y modificar listas', 'Agregar y quitar elementos', 'Filtrar y transformar', 'Trabajar con tablas'],
  secciones: [
    { titulo: 'Crear y modificar', html: '<p>Una lista guarda valores en orden, con posiciones desde 0. A diferencia de los textos, puedes cambiar sus elementos.</p>', codigo: py`compras = ["pan", "leche", "palta"]
print(compras[0], compras[-1], len(compras))
compras[1] = "yogur"
compras.append("té")
compras.insert(0, "huevos")
compras.remove("pan")
print(compras)
print("palta" in compras)` },
    { titulo: 'Recorrer', html: '<p>Recorre directamente los elementos. Si también necesitas la posición, usa <code>enumerate</code>.</p>', codigo: py`ciudades = ["Arica", "Talca", "Osorno"]
for ciudad in ciudades:
    print(ciudad)
for i, ciudad in enumerate(ciudades, start=1):
    print(f"{i}. {ciudad}")` },
    { titulo: 'Filtrar y transformar', html: '<p>El patrón básico parte de una lista vacía y va agregando. La <strong>comprensión de listas</strong> hace lo mismo en una línea.</p>', codigo: py`notas = [3.5, 6.2, 5.0, 2.8, 4.0]
aprobadas = []
for nota in notas:
    if nota >= 4.0:
        aprobadas.append(nota)
print(aprobadas)
print([nota for nota in notas if nota >= 4.0])
print([nota * 10 for nota in notas])
print(min(notas), max(notas), round(sum(notas) / len(notas), 2))` },
    { titulo: 'Dos nombres, una misma lista', html: '<p>Asignar una lista no la copia: ambos nombres apuntan a la misma. Para una copia real, usa <code>list(...)</code>.</p>', codigo: py`a = [1, 2, 3]
b = a
c = list(a)
b.append(99)
print("a:", a)
print("c:", c)` },
    { titulo: 'Tablas', html: '<p>Una lista de listas funciona como una tabla. El primer índice es la fila y el segundo, la columna.</p>', codigo: py`ventas = [
    [12, 15, 9],
    [20, 18, 22],
]
print("Fila 1, columna 2:", ventas[1][2])
for fila in ventas:
    print(fila, "suma", sum(fila))` }
  ],
  errores: ['Pedir <code>lista[len(lista)]</code>. La última posición es <code>len(lista) - 1</code>.', 'Escribir <code>lista = lista.append(x)</code>. <code>append</code> devuelve None y pierdes la lista.', 'Quitar elementos mientras recorres la misma lista. Crea una nueva.'],
  ejercicios: [
    { enunciado: 'Dada una lista de temperaturas, muestra cuántas superan el promedio.', pista: 'Calcula primero el promedio y después recorre.', solucion: py`temperaturas = [14, 18, 21, 16, 25, 19]
promedio = sum(temperaturas) / len(temperaturas)
sobre = 0
for t in temperaturas:
    if t > promedio:
        sobre += 1
print(f"Promedio {promedio:.1f}, {sobre} días lo superan")` },
    { enunciado: 'Escribe sin_repetidos(lista), que conserve el orden y quite los valores repetidos.', pista: 'Agrega un valor solo si todavía no está en el resultado.', solucion: py`def sin_repetidos(lista):
    resultado = []
    for valor in lista:
        if valor not in resultado:
            resultado.append(valor)
    return resultado

print(sin_repetidos([3, 1, 3, 2, 1, 5]))` },
    { enunciado: 'Escribe transponer(tabla), que convierta las filas en columnas.', pista: 'La fila j del resultado reúne el elemento j de cada fila.', solucion: py`def transponer(tabla):
    resultado = []
    for j in range(len(tabla[0])):
        nueva = []
        for fila in tabla:
            nueva.append(fila[j])
        resultado.append(nueva)
    return resultado

print(transponer([[1, 2, 3], [4, 5, 6]]))` }
  ],
  preguntas: [
    { p: 'Si a = [1, 2] y b = a, ¿qué pasa con a tras b.append(3)?', o: ['No cambia', 'Queda [1, 2, 3]', 'Da error'], c: 1, e: 'a y b son la misma lista.' },
    { p: '¿Cuál es el último elemento de la lista v?', o: ['v[len(v)]', 'v[-1]', 'v[0]'], c: 1, e: 'Los índices negativos cuentan desde el final.' },
    { p: '¿Qué produce [x * 2 for x in [1, 2, 3]]?', o: ['[2, 4, 6]', '[1, 2, 3, 1, 2, 3]', '12'], c: 0, e: 'Transforma cada elemento.' }
  ]
},
{
  titulo: 'Archivos y excepciones',
  resumen: 'Guardar y leer datos, y reaccionar bien cuando algo falla.',
  objetivos: ['Escribir y leer archivos de texto', 'Separar los datos de una línea', 'Leer un CSV', 'Capturar errores con try y except'],
  secciones: [
    { titulo: 'Escribir un archivo', html: '<p><code>with open(...)</code> abre el archivo y lo cierra solo al terminar el bloque. El modo <code>"w"</code> crea el archivo o <strong>reemplaza</strong> lo que tenía. El modo <code>"a"</code> agrega al final. En esta página los archivos son temporales.</p>', codigo: py`with open("lista.txt", "w", encoding="utf-8") as archivo:
    archivo.write("pan\n")
    archivo.write("leche\n")

with open("lista.txt", encoding="utf-8") as archivo:
    print(archivo.read())` },
    { titulo: 'Leer línea por línea', html: '<p>Cada línea termina con un salto <code>\\n</code>. <code>strip()</code> lo quita y <code>split</code> separa la línea en partes.</p>', codigo: py`with open("notas.txt", "w", encoding="utf-8") as f:
    f.write("Ana;5.5\nLuis;6.0\nSofía;4.8\n")

suma = 0
cuantas = 0
with open("notas.txt", encoding="utf-8") as f:
    for linea in f:
        nombre, nota = linea.strip().split(";")
        print(nombre, "obtuvo", nota)
        suma += float(nota)
        cuantas += 1
print(f"Promedio: {suma / cuantas:.2f}")` },
    { titulo: 'Archivos CSV', html: '<p>Una planilla exportada como CSV se lee mejor con el módulo <code>csv</code>, que entiende comillas y comas dentro de los datos.</p>', codigo: py`import csv

with open("productos.csv", "w", newline="", encoding="utf-8") as f:
    escritor = csv.writer(f)
    escritor.writerow(["producto", "precio"])
    escritor.writerow(["Queso, laminado", 3200])
    escritor.writerow(["Jugo", 1100])

with open("productos.csv", newline="", encoding="utf-8") as f:
    for fila in csv.DictReader(f):
        print(fila["producto"], "cuesta", fila["precio"])` },
    { titulo: 'try y except', html: '<p>Pon en <code>try</code> lo que puede fallar y en <code>except</code> qué hacer si falla. Nombra siempre el error que esperas, para no esconder otros problemas.</p>', codigo: py`try:
    with open("no_existe.txt", encoding="utf-8") as f:
        print(f.read())
except FileNotFoundError:
    print("No encontré el archivo")

try:
    numero = int("doce")
except ValueError as error:
    print("Dato inválido:", error)` },
    { titulo: 'Lanzar tus propios errores', html: '<p>Con <code>raise</code> tu función avisa que recibió algo sin sentido, en vez de seguir con datos malos.</p>', codigo: py`def dividir_cuenta(total, personas):
    if personas <= 0:
        raise ValueError("Debe haber al menos una persona")
    return total / personas

try:
    print(dividir_cuenta(30000, 4))
    print(dividir_cuenta(30000, 0))
except ValueError as error:
    print("Error:", error)` }
  ],
  errores: ['Abrir con <code>"w"</code> un archivo que querías conservar. Se borra su contenido al instante.', 'Usar <code>except:</code> sin nombrar el error. Oculta fallas que deberías ver.', 'Olvidar <code>encoding="utf-8"</code>. En Windows pueden aparecer mal las tildes.'],
  ejercicios: [
    { enunciado: 'Crea un archivo con tres frases y cuenta cuántas líneas y cuántas palabras tiene.', pista: 'len(linea.split()) cuenta las palabras de una línea.', solucion: py`with open("frases.txt", "w", encoding="utf-8") as f:
    f.write("Hoy es un buen día\nMe gusta programar\nPython es claro\n")

lineas = 0
palabras = 0
with open("frases.txt", encoding="utf-8") as f:
    for linea in f:
        lineas += 1
        palabras += len(linea.split())
print("Líneas:", lineas, "Palabras:", palabras)` },
    { enunciado: 'Escribe pedir_entero(mensaje), que insista hasta que la persona escriba un número entero.', pista: 'Combina while True, try y return.', entradas: 'hola\n3.5\n42', solucion: py`def pedir_entero(mensaje):
    while True:
        try:
            return int(input(mensaje))
        except ValueError:
            print("Eso no es un entero, intenta de nuevo")

print("Recibido:", pedir_entero("Número: "))` },
    { enunciado: 'Suma los números de un archivo que también tiene líneas inválidas, e informa cuántas se ignoraron.', pista: 'El try va dentro del bucle.', solucion: py`with open("datos.txt", "w", encoding="utf-8") as f:
    f.write("10\nveinte\n30\n\n5\n")

suma = 0
ignoradas = 0
with open("datos.txt", encoding="utf-8") as f:
    for linea in f:
        try:
            suma += int(linea)
        except ValueError:
            ignoradas += 1
print("Suma:", suma, "Ignoradas:", ignoradas)` }
  ],
  preguntas: [
    { p: '¿Qué hace open("x.txt", "w") si el archivo ya existe?', o: ['Agrega al final', 'Borra su contenido', 'Da error'], c: 1, e: 'Para agregar se usa el modo "a".' },
    { p: '¿Qué error lanza int("hola")?', o: ['ValueError', 'TypeError', 'FileNotFoundError'], c: 0, e: 'El tipo es correcto, pero el valor no se puede convertir.' },
    { p: '¿Para qué sirve with al abrir un archivo?', o: ['Lo abre más rápido', 'Lo cierra siempre, incluso si hay un error', 'Lo protege con clave'], c: 1, e: 'Así no quedan archivos abiertos.' }
  ]
},
{
  titulo: 'Conjuntos y diccionarios',
  resumen: 'Colecciones para evitar repetidos y para buscar por nombre.',
  objetivos: ['Usar conjuntos para valores únicos', 'Guardar pares de clave y valor', 'Contar y agrupar', 'Elegir la colección adecuada'],
  secciones: [
    { titulo: 'Conjuntos', html: '<p>Un conjunto (<code>set</code>) no guarda repetidos ni un orden. Permite comparar grupos: <code>&amp;</code> da lo común, <code>|</code> todo y <code>-</code> lo que está solo en el primero. Usamos <code>sorted</code> para mostrarlo ordenado.</p>', codigo: py`lunes = {"Ana", "Luis", "Eva"}
martes = {"Eva", "Tomás", "Ana"}
print("Ambos días:", sorted(lunes & martes))
print("Algún día:", sorted(lunes | martes))
print("Solo el lunes:", sorted(lunes - martes))
print(len(set([1, 1, 2, 3, 3])))` },
    { titulo: 'Diccionarios', html: '<p>Un diccionario asocia una <strong>clave</strong> con un <strong>valor</strong>, como una agenda. <code>get</code> evita el error cuando la clave no existe.</p>', codigo: py`precios = {"pan": 1800, "leche": 1100}
print(precios["pan"])
precios["queso"] = 3200
precios["leche"] = 1150
print(precios.get("café", "sin precio"))
del precios["pan"]
print(precios)` },
    { titulo: 'Recorrer un diccionario', html: '<p><code>items()</code> entrega la clave y el valor en cada vuelta.</p>', codigo: py`poblacion = {"Iquique": 191, "Talca": 220, "Osorno": 161}
for ciudad, miles in poblacion.items():
    print(f"{ciudad:10}{miles:5} mil")
print("La mayor:", max(poblacion, key=poblacion.get))` },
    { titulo: 'Contar con un diccionario', html: '<p>Uno de los usos más comunes: cada clave es lo que cuentas y su valor es cuántas veces apareció.</p>', codigo: py`texto = "el sol sale y el sol se pone"
conteo = {}
for palabra in texto.split():
    conteo[palabra] = conteo.get(palabra, 0) + 1
print(conteo)` },
    { titulo: 'Estructuras combinadas', html: '<p>El valor puede ser una lista u otro diccionario. Así se representan datos reales.</p><p><strong>¿Cuál elegir?</strong> Lista si importa el orden, conjunto si importa que no se repitan, diccionario si buscas por nombre.</p>', codigo: py`curso = {
    "Ana": [5.5, 6.0],
    "Luis": [4.2, 3.9, 5.0],
}
curso["Ana"].append(6.5)
for nombre, notas in curso.items():
    print(nombre, round(sum(notas) / len(notas), 1))` }
  ],
  errores: ['Escribir <code>{}</code> para un conjunto vacío. Eso crea un diccionario. Usa <code>set()</code>.', 'Leer una clave que no existe con corchetes. Lanza KeyError.', 'Usar una lista como clave. Las claves deben ser valores que no cambian, como textos, números o tuplas.'],
  ejercicios: [
    { enunciado: 'Pide una frase y muestra qué letras distintas usa, en orden alfabético y sin espacios.', pista: 'set y sorted hacen casi todo.', entradas: 'mi mama me mima', solucion: py`frase = input("Frase: ").lower().replace(" ", "")
print("".join(sorted(set(frase))))` },
    { enunciado: 'Con un diccionario de stock, escribe vender(stock, producto, cantidad), que descuente solo si alcanza.', pista: 'Usa get con 0 para productos desconocidos.', solucion: py`def vender(stock, producto, cantidad):
    if stock.get(producto, 0) < cantidad:
        return False
    stock[producto] -= cantidad
    return True

stock = {"lápiz": 10, "goma": 2}
print(vender(stock, "lápiz", 4), stock)
print(vender(stock, "goma", 5), stock)
print(vender(stock, "regla", 1), stock)` },
    { enunciado: 'Agrupa una lista de palabras según su cantidad de letras.', pista: 'La clave es len(palabra) y el valor es una lista.', solucion: py`palabras = ["sol", "mar", "luna", "río", "nube", "cerro"]
grupos = {}
for palabra in palabras:
    largo = len(palabra)
    if largo not in grupos:
        grupos[largo] = []
    grupos[largo].append(palabra)
print(grupos)` }
  ],
  preguntas: [
    { p: '¿Cuántos elementos tiene {4, 4, 7, 7, 7}?', o: ['5', '2', '3'], c: 1, e: 'Los repetidos se guardan una sola vez.' },
    { p: '¿Qué entrega d.get("x", 0) si "x" no está?', o: ['KeyError', 'None', '0'], c: 2, e: 'El segundo argumento es el valor de reserva.' },
    { p: 'Debes buscar el teléfono de alguien por su nombre. ¿Qué usas?', o: ['Un diccionario', 'Un conjunto', 'Una lista'], c: 0, e: 'El nombre es la clave y el teléfono, el valor.' }
  ]
},
{
  titulo: 'Objetos y clases',
  resumen: 'Juntar datos y acciones en un mismo tipo creado por ti.',
  objetivos: ['Definir una clase con su constructor', 'Crear objetos y llamar métodos', 'Proteger los datos internos', 'Mostrar objetos con __str__'],
  secciones: [
    { titulo: 'Clase y objeto', html: '<p>La <strong>clase</strong> es el molde y el <strong>objeto</strong> es cada pieza hecha con él. <code>__init__</code> prepara el objeto al crearlo y <code>self</code> es el objeto con el que estás trabajando.</p>', codigo: py`class Mascota:
    def __init__(self, nombre, especie):
        self.nombre = nombre
        self.especie = especie

    def presentarse(self):
        print(f"Soy {self.nombre} y soy un {self.especie}")

a = Mascota("Copito", "conejo")
b = Mascota("Rayo", "perro")
a.presentarse()
b.presentarse()` },
    { titulo: 'Métodos que cambian el estado', html: '<p>Cada objeto guarda sus propios datos. Un método puede leerlos o modificarlos.</p>', codigo: py`class Contador:
    def __init__(self):
        self.valor = 0

    def sumar(self):
        self.valor += 1

entradas = Contador()
salidas = Contador()
entradas.sumar()
entradas.sumar()
salidas.sumar()
print(entradas.valor, salidas.valor)` },
    { titulo: 'Proteger los datos', html: '<p>Un guion bajo al inicio, como <code>_saldo</code>, avisa que ese dato es interno. Desde afuera se usa a través de métodos, que pueden validar.</p>', codigo: py`class Cuenta:
    def __init__(self, saldo_inicial=0):
        self._saldo = saldo_inicial

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("El monto debe ser positivo")
        self._saldo += monto

    def girar(self, monto):
        if monto > self._saldo:
            return False
        self._saldo -= monto
        return True

    def saldo(self):
        return self._saldo

cuenta = Cuenta(10000)
cuenta.depositar(5000)
print(cuenta.girar(50000))
print(cuenta.girar(3000))
print(cuenta.saldo())` },
    { titulo: 'Métodos especiales', html: '<p><code>__str__</code> define cómo se muestra el objeto y <code>__eq__</code> cuándo dos objetos son iguales.</p>', codigo: py`class Punto:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __str__(self):
        return f"({self.x}, {self.y})"

    def __eq__(self, otro):
        return self.x == otro.x and self.y == otro.y

p = Punto(2, 3)
print(p)
print(p == Punto(2, 3))` }
  ],
  errores: ['Olvidar <code>self</code> como primer parámetro del método.', 'Escribir <code>saldo = 0</code> en vez de <code>self.saldo = 0</code>. Crea una variable local que desaparece.', 'Escribir <code>_init_</code> con un solo guion bajo por lado. Son dos: <code>__init__</code>.'],
  ejercicios: [
    { enunciado: 'Crea la clase Rectangulo con métodos area, perimetro y es_cuadrado.', pista: 'Guarda ancho y alto en el constructor.', solucion: py`class Rectangulo:
    def __init__(self, ancho, alto):
        self.ancho = ancho
        self.alto = alto

    def area(self):
        return self.ancho * self.alto

    def perimetro(self):
        return 2 * (self.ancho + self.alto)

    def es_cuadrado(self):
        return self.ancho == self.alto

r = Rectangulo(4, 6)
print(r.area(), r.perimetro(), r.es_cuadrado())` },
    { enunciado: 'Crea la clase TarjetaTransporte con saldo, un método cargar y otro pagar_pasaje que diga si alcanzó.', pista: 'pagar_pasaje devuelve True o False.', solucion: py`class TarjetaTransporte:
    PASAJE = 800

    def __init__(self):
        self._saldo = 0

    def cargar(self, monto):
        self._saldo += monto

    def pagar_pasaje(self):
        if self._saldo < self.PASAJE:
            return False
        self._saldo -= self.PASAJE
        return True

tarjeta = TarjetaTransporte()
tarjeta.cargar(2000)
for viaje in range(1, 4):
    print("Viaje", viaje, tarjeta.pagar_pasaje())` },
    { enunciado: 'Crea la clase Carrito, que agregue productos con precio y cantidad, calcule el total y se muestre con print.', pista: 'Guarda los productos en una lista de tuplas.', solucion: py`class Carrito:
    def __init__(self):
        self._productos = []

    def agregar(self, nombre, precio, cantidad=1):
        self._productos.append((nombre, precio, cantidad))

    def total(self):
        return sum(precio * cantidad for _, precio, cantidad in self._productos)

    def __str__(self):
        lineas = [f"{cantidad} x {nombre}" for nombre, _, cantidad in self._productos]
        return "\n".join(lineas) + f"\nTotal: {self.total()}"

carrito = Carrito()
carrito.agregar("Cuaderno", 1990, 2)
carrito.agregar("Lápiz", 450)
print(carrito)` }
  ],
  preguntas: [
    { p: '¿Cuándo se ejecuta __init__?', o: ['Al definir la clase', 'Al crear un objeto', 'Al mostrarlo'], c: 1, e: 'Prepara cada objeto nuevo.' },
    { p: '¿Qué es self?', o: ['La clase', 'El objeto que recibe la llamada', 'Una palabra reservada sin uso'], c: 1, e: 'En a.presentarse(), self es a.' },
    { p: '¿Qué indica el guion bajo en _saldo?', o: ['Que es un dato interno', 'Que es constante', 'Que está vacío'], c: 0, e: 'Es una convención: Python no impide el acceso.' }
  ]
},
{
  titulo: 'Herencia',
  resumen: 'Crear clases nuevas a partir de otras, sin repetir código.',
  objetivos: ['Crear una subclase', 'Usar super()', 'Reemplazar métodos', 'Aprovechar el polimorfismo'],
  secciones: [
    { titulo: 'Heredar', html: '<p>Una subclase recibe todo lo de su clase base y agrega lo propio. Sirve cuando puedes decir «es un»: una bicicleta <em>es un</em> vehículo.</p>', codigo: py`class Vehiculo:
    def __init__(self, ruedas):
        self.ruedas = ruedas

    def describir(self):
        return f"Tiene {self.ruedas} ruedas"

class Bicicleta(Vehiculo):
    def tocar_timbre(self):
        return "¡Ring ring!"

b = Bicicleta(2)
print(b.describir())
print(b.tocar_timbre())
print(isinstance(b, Vehiculo))` },
    { titulo: 'super()', html: '<p>Si la subclase tiene su propio constructor, debe llamar al de la clase base con <code>super().__init__(...)</code>.</p>', codigo: py`class Persona:
    def __init__(self, nombre):
        self.nombre = nombre

class Estudiante(Persona):
    def __init__(self, nombre, carrera):
        super().__init__(nombre)
        self.carrera = carrera

e = Estudiante("Javiera", "Enfermería")
print(e.nombre, "estudia", e.carrera)` },
    { titulo: 'Reemplazar un método', html: '<p>La subclase puede redefinir un método y, si le conviene, apoyarse en la versión original.</p>', codigo: py`class Empleado:
    def __init__(self, sueldo):
        self.sueldo = sueldo

    def pago(self):
        return self.sueldo

class Vendedor(Empleado):
    def __init__(self, sueldo, ventas):
        super().__init__(sueldo)
        self.ventas = ventas

    def pago(self):
        return super().pago() + self.ventas * 5 // 100

print(Empleado(600000).pago())
print(Vendedor(600000, 2000000).pago())` },
    { titulo: 'Polimorfismo', html: '<p>El mismo código funciona con objetos distintos, porque cada uno responde a su manera. Para agregar otra figura, no hay que tocar el bucle.</p>', codigo: py`class Figura:
    def area(self):
        raise NotImplementedError("Cada figura define su área")

class Cuadrado(Figura):
    def __init__(self, lado):
        self.lado = lado

    def area(self):
        return self.lado ** 2

class Circulo(Figura):
    def __init__(self, radio):
        self.radio = radio

    def area(self):
        return 3.14159 * self.radio ** 2

for figura in [Cuadrado(3), Circulo(1), Cuadrado(5)]:
    print(type(figura).__name__, round(figura.area(), 2))` }
  ],
  errores: ['Olvidar <code>super().__init__</code>. Los datos de la clase base no se crean.', 'Usar herencia cuando la relación es «tiene un». Un auto <em>tiene</em> un motor, no <em>es</em> un motor.', 'Cambiar los parámetros de un método al reemplazarlo. El código común deja de funcionar.'],
  ejercicios: [
    { enunciado: 'Crea Animal con un método hablar y las subclases Perro y Gato. Recorre una lista y haz hablar a todos.', pista: 'Cada subclase reemplaza hablar.', solucion: py`class Animal:
    def __init__(self, nombre):
        self.nombre = nombre

    def hablar(self):
        return "..."

class Perro(Animal):
    def hablar(self):
        return "¡Guau!"

class Gato(Animal):
    def hablar(self):
        return "¡Miau!"

for animal in [Perro("Toby"), Gato("Michi")]:
    print(animal.nombre, "dice", animal.hablar())` },
    { enunciado: 'A partir de Producto (nombre y precio), crea ProductoEnOferta, que aplique un porcentaje de descuento.', pista: 'Reemplaza precio_final y usa super().', solucion: py`class Producto:
    def __init__(self, nombre, precio):
        self.nombre = nombre
        self.precio = precio

    def precio_final(self):
        return self.precio

class ProductoEnOferta(Producto):
    def __init__(self, nombre, precio, descuento):
        super().__init__(nombre, precio)
        self.descuento = descuento

    def precio_final(self):
        return super().precio_final() * (100 - self.descuento) // 100

for p in [Producto("Taza", 4000), ProductoEnOferta("Plato", 5000, 30)]:
    print(p.nombre, p.precio_final())` },
    { enunciado: 'Crea las preguntas de un cuestionario: Pregunta compara el texto exacto y PreguntaNumerica acepta un margen de error.', pista: 'Ambas tienen el método es_correcta(respuesta).', solucion: py`class Pregunta:
    def __init__(self, texto, respuesta):
        self.texto = texto
        self.respuesta = respuesta

    def es_correcta(self, intento):
        return intento.strip().lower() == self.respuesta.lower()

class PreguntaNumerica(Pregunta):
    def __init__(self, texto, respuesta, margen):
        super().__init__(texto, respuesta)
        self.margen = margen

    def es_correcta(self, intento):
        return abs(float(intento) - self.respuesta) <= self.margen

p1 = Pregunta("Capital de Chile", "Santiago")
p2 = PreguntaNumerica("Valor de pi", 3.1416, 0.01)
print(p1.es_correcta(" santiago "))
print(p2.es_correcta("3.14"), p2.es_correcta("3"))` }
  ],
  preguntas: [
    { p: '¿Cuál relación conviene modelar con herencia?', o: ['Un auto tiene un motor', 'Un gato es un animal', 'Un curso tiene estudiantes'], c: 1, e: 'La herencia expresa «es un».' },
    { p: '¿Qué hace super().pago()?', o: ['Llama la versión de la clase base', 'Crea otro objeto', 'Borra el método'], c: 0, e: 'Permite ampliar el método sin reescribirlo.' },
    { p: 'Si la subclase no define un método, Python…', o: ['Da error siempre', 'Usa el de la clase base', 'Devuelve None'], c: 1, e: 'Lo busca subiendo por la jerarquía.' }
  ]
},
{
  titulo: 'Recursión',
  resumen: 'Resolver un problema usando una versión más pequeña de sí mismo.',
  objetivos: ['Reconocer el caso base y el caso recursivo', 'Seguir una llamada recursiva a mano', 'Saber cuándo conviene y cuándo no'],
  secciones: [
    { titulo: 'La idea', html: '<p>Una función recursiva se llama a sí misma. Necesita dos partes: un <strong>caso base</strong>, que se resuelve directo, y un <strong>caso recursivo</strong>, que se acerca al base.</p>', codigo: py`def cuenta_regresiva(n):
    if n == 0:
        print("¡Ya!")
    else:
        print(n)
        cuenta_regresiva(n - 1)

cuenta_regresiva(3)` },
    { titulo: 'Seguir las llamadas', html: '<p>Cada llamada queda en pausa hasta que termina la siguiente. La sangría de la salida muestra ese ir y volver.</p>', codigo: py`def factorial(n, nivel=0):
    margen = "  " * nivel
    print(f"{margen}factorial({n})")
    if n <= 1:
        return 1
    resultado = n * factorial(n - 1, nivel + 1)
    print(f"{margen}devuelve {resultado}")
    return resultado

print(factorial(4))` },
    { titulo: 'Recursión sobre texto y listas', html: '<p>Un patrón útil: separa el primer elemento y deja que la recursión resuelva el resto.</p>', codigo: py`def invertir(texto):
    if len(texto) <= 1:
        return texto
    return invertir(texto[1:]) + texto[0]

def sumar(anidada):
    total = 0
    for x in anidada:
        if isinstance(x, list):
            total += sumar(x)
        else:
            total += x
    return total

print(invertir("Python"))
print(sumar([1, [2, 3], [4, [5]]]))` },
    { titulo: 'Cuidado con el costo', html: '<p>Fibonacci escrito de forma directa repite cálculos una y otra vez. Guardar los resultados ya obtenidos lo resuelve.</p>', codigo: py`llamadas = 0

def fib(n):
    global llamadas
    llamadas += 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(20), "con", llamadas, "llamadas")

memoria = {}
def fib_rapido(n):
    if n < 2:
        return n
    if n not in memoria:
        memoria[n] = fib_rapido(n - 1) + fib_rapido(n - 2)
    return memoria[n]

print(fib_rapido(80))` }
  ],
  errores: ['Olvidar el caso base. Python se detiene con RecursionError.', 'Llamar con el mismo valor, por ejemplo <code>f(n)</code> dentro de <code>f(n)</code>. Nunca avanza.', 'Olvidar <code>return</code> en la llamada recursiva. El resultado se pierde y llega None.'],
  ejercicios: [
    { enunciado: 'Escribe potencia(base, exponente) con recursión, para exponentes enteros desde 0.', pista: 'Cualquier número elevado a 0 es 1.', solucion: py`def potencia(base, exponente):
    if exponente == 0:
        return 1
    return base * potencia(base, exponente - 1)

print(potencia(2, 8))
print(potencia(5, 0))` },
    { enunciado: 'Escribe suma_digitos(n) con recursión. Para 4823 debe dar 17.', pista: 'n % 10 es el último dígito y n // 10 es el resto del número.', solucion: py`def suma_digitos(n):
    if n < 10:
        return n
    return n % 10 + suma_digitos(n // 10)

print(suma_digitos(4823))` },
    { enunciado: 'Escribe permutaciones(texto), que devuelva todas las formas de ordenar sus letras.', pista: 'Elige cada letra como primera y ordena recursivamente las demás.', solucion: py`def permutaciones(texto):
    if len(texto) <= 1:
        return [texto]
    resultado = []
    for i in range(len(texto)):
        resto = texto[:i] + texto[i + 1:]
        for p in permutaciones(resto):
            resultado.append(texto[i] + p)
    return resultado

print(permutaciones("sol"))` }
  ],
  preguntas: [
    { p: '¿Qué pasa si falta el caso base?', o: ['Devuelve 0', 'RecursionError', 'Se ejecuta una vez'], c: 1, e: 'Las llamadas se acumulan hasta el límite de Python.' },
    { p: 'def f(n): return 0 if n == 0 else n + f(n - 1). ¿Cuánto es f(4)?', o: ['4', '10', '24'], c: 1, e: '4 + 3 + 2 + 1 + 0 = 10.' },
    { p: '¿Cuándo conviene la recursión?', o: ['Siempre es más rápida', 'Cuando el problema contiene versiones más pequeñas de sí mismo', 'Para cualquier bucle'], c: 1, e: 'Por ejemplo, listas dentro de listas o carpetas dentro de carpetas.' }
  ]
},
{
  titulo: 'Ordenamiento y búsqueda',
  resumen: 'Cómo se ordena y se busca, y por qué unos métodos son mucho más rápidos.',
  objetivos: ['Entender el ordenamiento por selección y por mezcla', 'Aplicar la búsqueda binaria', 'Comparar costos con la notación O grande', 'Usar sorted con key'],
  secciones: [
    { titulo: 'Ordenar por selección', html: '<p>Busca el menor, ponlo al inicio y repite con lo que queda. Es fácil de entender, pero si duplicas los datos, el trabajo se multiplica por cuatro: es <strong>O(n²)</strong>.</p>', codigo: py`def ordenar_seleccion(v):
    for i in range(len(v) - 1):
        menor = i
        for j in range(i + 1, len(v)):
            if v[j] < v[menor]:
                menor = j
        v[i], v[menor] = v[menor], v[i]
        print(v)

ordenar_seleccion([29, 10, 14, 37, 5])` },
    { titulo: 'Ordenar por mezcla', html: '<p>Divide la lista en mitades, ordena cada una y únelas. Su costo es <strong>O(n log n)</strong>, muchísimo menor con listas grandes.</p>', codigo: py`def ordenar_mezcla(v):
    if len(v) <= 1:
        return v
    medio = len(v) // 2
    a = ordenar_mezcla(v[:medio])
    b = ordenar_mezcla(v[medio:])
    resultado = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            resultado.append(a[i])
            i += 1
        else:
            resultado.append(b[j])
            j += 1
    return resultado + a[i:] + b[j:]

print(ordenar_mezcla([29, 10, 14, 37, 5, 21]))` },
    { titulo: 'Búsqueda lineal y binaria', html: '<p>La lineal revisa uno por uno. La binaria mira el centro y descarta la mitad en cada paso, pero <strong>exige una lista ordenada</strong>.</p>', codigo: py`def buscar_binaria(v, objetivo):
    inicio, fin = 0, len(v) - 1
    pasos = 0
    while inicio <= fin:
        pasos += 1
        medio = (inicio + fin) // 2
        if v[medio] == objetivo:
            return medio, pasos
        if v[medio] < objetivo:
            inicio = medio + 1
        else:
            fin = medio - 1
    return -1, pasos

numeros = list(range(0, 2000000, 2))
posicion, pasos = buscar_binaria(numeros, 1234568)
print("Posición", posicion, "en", pasos, "pasos")
print("La lineal necesitaría", posicion + 1)` },
    { titulo: 'En la práctica, usa sorted', html: '<p>El ordenamiento de Python es excelente. <code>sorted</code> crea una lista nueva y <code>.sort()</code> modifica la que tienes. Con <code>key</code> indicas según qué ordenar.</p>', codigo: py`personas = [("Ana", 31), ("Luis", 25), ("Eva", 42)]

def edad(persona):
    return persona[1]

print(sorted(personas, key=edad))
print(sorted(personas, key=edad, reverse=True))
print(sorted(["kiwi", "uva", "frutilla"], key=len))` }
  ],
  errores: ['Usar búsqueda binaria en una lista sin ordenar. Puede no encontrar algo que sí está.', 'Escribir <code>v = v.sort()</code>. <code>sort</code> devuelve None.', 'Comparar la rapidez con listas muy pequeñas. La diferencia se nota cuando los datos crecen.'],
  ejercicios: [
    { enunciado: 'Ordena una lista de palabras por largo y, si empatan, alfabéticamente.', pista: 'key puede devolver una tupla.', solucion: py`palabras = ["pera", "uva", "kiwi", "sandía", "mora", "té"]

def criterio(palabra):
    return (len(palabra), palabra)

print(sorted(palabras, key=criterio))` },
    { enunciado: 'Escribe esta_ordenada(v), que diga si una lista va de menor a mayor.', pista: 'Compara cada elemento con el siguiente.', solucion: py`def esta_ordenada(v):
    for i in range(len(v) - 1):
        if v[i] > v[i + 1]:
            return False
    return True

print(esta_ordenada([1, 2, 2, 9]))
print(esta_ordenada([3, 1, 2]))` },
    { enunciado: 'Programa el ordenamiento por inserción: toma cada elemento y muévelo a la izquierda hasta su lugar.', pista: 'Desplaza los mayores con un while.', solucion: py`def ordenar_insercion(v):
    for i in range(1, len(v)):
        actual = v[i]
        j = i
        while j > 0 and v[j - 1] > actual:
            v[j] = v[j - 1]
            j -= 1
        v[j] = actual
    return v

print(ordenar_insercion([8, 3, 5, 1, 9, 2]))` }
  ],
  preguntas: [
    { p: '¿Qué necesita la búsqueda binaria?', o: ['Una lista ordenada', 'Una lista de números', 'Una lista corta'], c: 0, e: 'Sin orden no se puede descartar una mitad.' },
    { p: 'Un algoritmo O(n²) tarda 1 segundo con 1.000 datos. ¿Cuánto tardará, aproximadamente, con 10.000?', o: ['10 segundos', '100 segundos', '1.000 segundos'], c: 1, e: 'Diez veces más datos son 10² = 100 veces más trabajo.' },
    { p: '¿Qué diferencia hay entre sorted(v) y v.sort()?', o: ['Ninguna', 'sorted crea una lista nueva', 'sort es solo para textos'], c: 1, e: 'sort modifica v y devuelve None.' }
  ]
}
];
