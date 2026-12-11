export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  description: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  toc: Array<{ id: string; label: string }>;
  sections: Array<{
    id: string;
    heading: string;
    content: string[];
  }>;
  sources?: Array<{ title: string; publisher: string; url: string }>;
  relatedSlugs: string[];
  cta?: { label: string; href: string };
};

export const posts: Post[] = [
  {
    slug: "por-que-el-interes-compuesto-es-importante-y-por-que-deberias-empezar-joven",
    title: "Por qué el interés compuesto es tan importante y por qué deberías empezar joven",
    seoTitle: "Interés Compuesto: Cómo Hacer Crecer tus Ahorros",
    seoDescription:
      "Descubre cómo el interés compuesto multiplica tus ahorros con el tiempo y aprende a empezar con aportaciones pequeñas y constantes.",
    excerpt:
      "Descubre cómo el tiempo, la constancia y la rentabilidad pueden convertir pequeñas cantidades en un ahorro mucho más grande si empiezas desde joven.",
    description:
      "Explicación detallada del interés compuesto, por qué funciona, cómo mejora con el tiempo y por qué empezar joven puede marcar una gran diferencia en tu futuro financiero.",
    category: "Inversión",
    publishedAt: "2026-09-09",
    readingTime: "10 min de lectura",
    toc: [
      { id: "que-es", label: "Qué es el interés compuesto" },
      { id: "por-que-importa", label: "Por qué importa tanto" },
      { id: "empezar-joven", label: "Por qué empezar joven cambia todo" },
      { id: "ejemplo-practico", label: "Ejemplo práctico con números" },
      { id: "como-empezar", label: "Cómo empezar aunque sea con poco" },
    ],
    sections: [
      {
        id: "que-es",
        heading: "Qué es el interés compuesto y por qué sorprende tanto",
        content: [
          "El interés compuesto es un concepto financiero muy sencillo en teoría, pero con un efecto enorme en la práctica: no solo ganas intereses sobre el dinero que inviertes, sino también sobre los intereses que ese dinero ya ha generado antes.",
          "Es decir, el dinero empieza a trabajar para ti y, con el tiempo, el crecimiento no es lineal. Al principio puede parecer lento, pero a medida que pasan los años el efecto se acelera. Esa es la razón por la que el interés compuesto se considera una de las fuerzas más poderosas para construir patrimonio a largo plazo.",
          "La clave está en entender una idea muy simple: no se trata de ganar mucho de golpe, sino de dejar que el tiempo haga el trabajo pesado. En finanzas, el tiempo suele ser más importante que la cantidad exacta que empieces a ahorrar. La constancia y la paciencia cuentan muchísimo más que intentar encontrar una gran rentabilidad de un día para otro."
        ],
      },
      {
        id: "por-que-importa",
        heading: "Por qué el interés compuesto importa tanto en la vida real",
        content: [
          "La mayoría de la gente se centra en el ingreso mensual o en el sueldo. Eso es importante, pero el verdadero crecimiento patrimonial suele venir de la combinación de tres cosas: ahorrar, evitar gastar demasiado y dejar que el dinero crezca durante años.",
          "El interés compuesto ayuda a convertir pequeñas decisiones diarias en grandes resultados a largo plazo. Por ejemplo, si cada mes apartas una cantidad aunque sea pequeña, no solo estarás aumentando tu saldo, sino que ese saldo también empezará a generar más saldo en el futuro.",
          "Esto es especialmente útil para objetivos como la jubilación, una vivienda, la autonomía financiera o simplemente crear un colchón para imprevistos. Cuando el horizonte es amplio, el interés compuesto te da una ventaja enorme porque no necesita que el dinero sea enorme al inicio, sino que tenga tiempo y continuidad.",
          "Una de las ideas más importantes es que el ahorro no tiene que ser espectacular para ser potente. Si se hace de forma constante, incluso una cuota modesta puede convertirse en una cantidad considerable años después. La clave es empezar antes y seguir sin interrupciones."
        ],
      },
      {
        id: "empezar-joven",
        heading: "Por qué empezar joven cambia todo el resultado",
        content: [
          "Empezar joven no significa que tengas que invertir grandes cantidades o entender todo del mercado desde el principio. Significa que tienes más tiempo para que el efecto del interés compuesto se multiplique. Y ese tiempo es un recurso muy valioso, quizá incluso más valioso que el dinero inicial.",
          "Imagínate dos personas. Una empieza a los 20 años aportando 100 euros al mes. La otra empieza a los 40. Ambas intentan llegar a un mismo objetivo. Aunque la que empiece más tarde podría aportar cantidades mucho mayores, normalmente tendrá que hacer un esfuerzo mucho más grande para alcanzar un resultado parecido, porque el tiempo disponible es mucho menor.",
          "Esto no quiere decir que empezar tarde sea imposible. De hecho, no es imposible en absoluto. Pero sí significa que el coste de esperar es alto. Cuanto más tarde empieces, más sacrificio tendrás que hacer después para compensar la pérdida de años de crecimiento.",
          "Por eso, una de las mejores decisiones financieras que puedes tomar cuando eres joven es crear el hábito del ahorro o la inversión. No hace falta cargar con complejidad ni buscar un producto perfecto desde el inicio. Basta con empezar con una cantidad razonable y revisar la estrategia con calma a lo largo del tiempo."
        ],
      },
      {
        id: "ejemplo-practico",
        heading: "Un ejemplo sencillo para entenderlo bien",
        content: [
          "Vamos a poner un ejemplo práctico. Si una persona invierte 1.000 euros y además aporta 100 euros al mes durante 30 años con una rentabilidad anual media del 6%, el crecimiento no es simplemente 100 euros mensuales durante 30 años. El efecto compuesto hace que cada año esos intereses generen más intereses, y que las aportaciones periódicas también se conviertan en una base cada vez más grande.",
          "Con el paso del tiempo, la diferencia entre ahorrar 100 euros al mes y 300 euros al mes puede parecer grande, pero la diferencia más destacada no viene solo de la cantidad, sino de que el dinero lleva años compuestos. Cuanto más tiempo esté invertido, más impacto tendrá ese crecimiento acumulativo.",
          "Esto también explica por qué muchos ahorros de largo plazo no se sostienen solo en el capital inicial, sino en la repetición constante, la rentabilidad y la paciencia. La fórmula más efectiva no es intentar ganar más de golpe, sino dejar que el tiempo haga su trabajo con disciplina.",
          "Si quieres probarlo tú mismo, puedes usar la calculadora de interés compuesto de Números claritos para simular cómo cambia el resultado según la aportación inicial, la rentabilidad anual y el número de años. Es una forma muy útil de visualizar cómo el tiempo y la constancia pueden transformar cantidades pequeñas en cifras mucho más interesantes.",
          "En términos simples: el interés compuesto premia la continuidad. Si inviertes de forma periódica y mantienes el enfoque a largo plazo, el crecimiento se vuelve cada vez más visible. El secreto no está en la suerte, sino en la regularidad y en no retirar el dinero prematuramente."
        ],
      },
      {
        id: "como-empezar",
        heading: "Cómo empezar aunque sea con poco dinero",
        content: [
          "El primer paso no es llegar a un gran capital, sino construir un hábito. Puedes empezar con una cantidad pequeña y aumentarla con el tiempo. La clave es la regularidad y la consistencia, no la perfección. Muchos pequeños aportes durante años pueden generar mucho más que una gran cantidad que no se mantiene.",
          "Una buena estrategia suele ser automatizar el ahorro. Si cada mes transfieres una cantidad fija a una cuenta de ahorro o a un producto de inversión, la disciplina se vuelve mucho más fácil. Así evitas depender de la motivación del momento y conviertes la decisión en un hábito.",
          "También es importante separar dos ideas: ahorrar para imprevistos y ahorrar para objetivos a medio y largo plazo. El interés compuesto funciona mejor cuando el dinero puede quedarse invertido durante años, y no se retira a la mínima señal de inestabilidad.",
          "No hace falta obsesionarse con la perfección. Lo más útil es empezar con un plan realista, revisarlo periódicamente y dejar que el tiempo haga el resto. Cuando se entiende bien el interés compuesto, la decisión de empezar joven deja de parecer una opción apenas recomendable y pasa a ser una decisión muy inteligente.",
          "En resumen, el interés compuesto no es magia, pero sí es una herramienta muy poderosa. Te recompensa por la paciencia, la disciplina y el tiempo. Y precisamente por eso, el mejor momento para empezar no es el futuro, sino ahora mismo."
        ],
      },
    ],
    relatedSlugs: [
      "como-leer-una-nomina-en-espana-guia-explicativa-paso-a-paso",
      "diferencia-entre-12-y-14-pagas-cual-te-conviene-mas",
      "retenciones-de-irpf-en-2026-tabla-de-tramos-y-como-te-afectan",
    ],
  },
  {
    slug: "como-leer-una-nomina-en-espana-guia-explicativa-paso-a-paso",
    title: "¿Cómo leer una nómina en España? Guía explicativa paso a paso",
    seoTitle: "¿Cómo Leer tu Nómina en 2026? Guía Fácil y Pasos",
    seoDescription:
      "Aprende a leer tu nómina paso a paso: sueldo bruto, neto, cotizaciones e IRPF. Entiende cada descuento y revisa si está correcto.",
    excerpt:
      "Entiende cada concepto de tu nómina, desde el bruto hasta el neto, y descubre qué se retiene por IRPF y Seguridad Social en España.",
    description:
      "Guía paso a paso para interpretar tu nómina en España, entender el bruto, el neto, las cotizaciones y la retención del IRPF.",
    category: "Nóminas",
    publishedAt: "2026-09-08",
    readingTime: "7 min de lectura",
    toc: [
      { id: "resumen", label: "Resumen rápido" },
      { id: "bruto-y-neto", label: "Bruto y neto" },
      { id: "cotizaciones", label: "Cotizaciones a la Seguridad Social" },
      { id: "irpf", label: "IRPF y retenciones" },
      { id: "como-comprobarlo", label: "Cómo revisarlo cada mes" },
    ],
    sections: [
      {
        id: "resumen",
        heading: "Resumen rápido: qué te está diciendo tu nómina",
        content: [
          "Una nómina no es solo un número: es una explicación de la retribución que te corresponde por tu trabajo, su reparto a lo largo del año y las deducciones que se aplican antes del cobro.",
          "En España, lo más importante es separar tres conceptos: salario bruto, cotizaciones y salario neto. El bruto es lo pactado antes de deducciones; el neto es lo que realmente llega a tu cuenta; las cotizaciones y la retención del IRPF son las principales causas de esa diferencia.",
          "Si entiendes estos tres bloques, ya tendrás una base muy sólida para leer cualquier nómina y detectar si algo no encaja."
        ],
      },
      {
        id: "bruto-y-neto",
        heading: "Bruto, neto y el valor real de la nómina",
        content: [
          "El salario bruto es la base sobre la que se calculan las cotizaciones y el IRPF. Puede venir expresado como mensual, anual o como suma de pagas ordinarias y extras, según el contrato y el convenio colectivo.",
          "El sueldo neto es la cantidad que te abona la empresa tras descontar todas las cargas obligatorias. Es el importe que verás en tu cuenta bancaria y la cifra más útil para saber cuánto dinero tienes disponible para gastos, ahorro e inversión.",
          "En la práctica, el sueldo neto no es un dato mágico ni estático: cambia si variamos el salario bruto, la base imponible, el número de pagas o la situación personal del trabajador."
        ],
      },
      {
        id: "cotizaciones",
        heading: "Cotizaciones a la Seguridad Social: qué se descuenta y por qué",
        content: [
          "Las cotizaciones a la Seguridad Social son deducciones obligatorias que financian la protección social: contingencias comunes, desempleo, formación profesional y otros conceptos. Se calculan sobre la base de cotización y no se pagan por capricho, sino porque forman parte del marco jurídico del empleo en España.",
          "Dentro de la nómina suelen aparecer varios importes asociados a la Seguridad Social: contingencias comunes, desempleo, formación profesional, y, en algunos casos, conceptos adicionales según el tipo de contrato o colectivo profesional.",
          "Lo importante es entender que estas cantidades son una parte del coste de la relación laboral, no un impuesto arbitrario. Se aplican a todos los trabajadores con un cálculo reglado y pueden variar según el convenio o la base de cotización."
        ],
      },
      {
        id: "irpf",
        heading: "IRPF: la retención que te afecta cada mes",
        content: [
          "El IRPF es el impuesto sobre la renta. En la nómina, la empresa aplica una retención a cuenta del impuesto anual. Es decir, el trabajador va adelantando parte del que debería pagar en la declaración de la renta.",
          "La retención no depende solo del sueldo bruto, sino también de la base imponible, la situación personal o familiar, las deducciones y la base por tramos. Por eso dos personas con el mismo salario pueden percibir nóminas distintas si tienen situaciones fiscales distintas.",
          "Cuando revises tu nómina, busca la base imponible, la cuota tributaria y la retención aplicada. Si esa retención es muy alta o muy baja respecto a tu perfil, puede ser síntoma de que algo no está bien ajustado en la información fiscal comunicada a la empresa."
        ],
      },
      {
        id: "como-comprobarlo",
        heading: "Cómo revisar tu nómina cada mes sin errores",
        content: [
          "Lo más útil es comparar cada mes el salario bruto, las bases de cotización, las deducciones y el neto final. Si la nómina es estable, no suele haber grandes sorpresas, pero sí conviene revisar si hay cambios en la base, antigüedad, pagas extra, jornada o reducciones de jornada.",
          "También es recomendable mirar el último certificado de retenciones, la documentación de tu contrato y, si procede, el convenio colectivo. La nómina no sustituye la comprensión global de tu situación fiscal y laboral, pero sí es un documento clave para detectar errores o previsiones antes de la declaración de la renta.",
          "Si quieres estimar tu situación antes de que llegue la nómina, una calculadora de salario neto puede ayudarte a hacer un cálculo orientativo que te permita entender el efecto del IRPF, la Seguridad Social y el número de pagas."
        ],
      },
    ],
    relatedSlugs: [
      "diferencia-entre-12-y-14-pagas-cual-te-conviene-mas",
      "retenciones-de-irpf-en-2026-tabla-de-tramos-y-como-te-afectan",
      "contingencias-comunes-y-desempleo-que-te-descuentan-de-la-nomina",
    ],
  },
  {
    slug: "diferencia-entre-12-y-14-pagas-cual-te-conviene-mas",
    title: "Diferencia entre 12 y 14 pagas: ¿Cuál te conviene más?",
    seoTitle: "12 o 14 Pagas: ¿Cuál es Mejor para tu Sueldo?",
    seoDescription:
      "Compara 12 y 14 pagas, descubre cómo cambia tu nómina mensual y elige la opción que mejor encaja con tus gastos y ahorro.",
    excerpt:
      "Descubre cómo cambia tu nómina mensual si cobras 12 o 14 pagas y qué impacto tiene en el salario neto y la planificación financiera.",
    description:
      "Explicación clara de la diferencia entre 12 y 14 pagas, cómo afecta a la nómina y qué conviene según tu perfil y contrato.",
    category: "Nóminas",
    publishedAt: "2026-09-08",
    readingTime: "6 min de lectura",
    toc: [
      { id: "concepto", label: "Qué significa 12 o 14 pagas" },
      { id: "mensualidad", label: "Efecto sobre el sueldo mensual" },
      { id: "extras", label: "Pagas extraordinarias" },
      { id: "ejemplo", label: "Ejemplo práctico" },
      { id: "conclusion", label: "Conclusión" },
    ],
    sections: [
      {
        id: "concepto",
        heading: "Qué significa tener 12 o 14 pagas",
        content: [
          "En España, la mayoría de los contratos se pagan en 12 mensualidades, aunque algunos convenios y empleos incluyen dos pagas extraordinarias, es decir, 14 pagas anuales. El salario bruto total anual puede ser el mismo, pero el calendario de cobro no lo es.",
          "Esto cambia la forma de percibir el dinero: con 14 pagas, el trabajador suele recibir 14 pagos al año frente a 12, y cada mensualidad ordinaria suele ser más baja. Con 12 pagas, cada cobro mensual es ligeramente más alto, pero las pagas extra no están separadas en fechas específicas.",
          "Es fundamental comprender que no siempre «más pagas» significa «más dinero» en bruto. No existe un criterio universal para decidir qué es mejor; depende del flujo de caja, del calendario personal y del convenio aplicable."
        ],
      },
      {
        id: "mensualidad",
        heading: "Efecto sobre el sueldo mensual",
        content: [
          "La diferencia más visible es la nómina habitual: cuando el salario bruto anual se reparte en 12 pagas, la cantidad mensual suele ser mayor que si se reparte en 14. Esto es importante para quienes tienen gastos fijos y quieren prever mejor su flujo mensual.",
          "En cambio, con 14 pagas el ingreso se distribuye en 14 partes, por lo que la cantidad de cada mensualidad puede ser menor. Sin embargo, el trabajador puede recibir dos pagas extra al año, normalmente en junio y diciembre, que aportan liquidez y permiten planificar gastos extraordinarios.",
          "La clave está en el equilibrio entre recibir más cada mes o contar con ingresos extra puntuales."
        ],
      },
      {
        id: "extras",
        heading: "Las pagas extraordinarias y su impacto real",
        content: [
          "Las pagas extras se consideran parte del salario anual, aunque se abonen en fechas concretas del año. No siempre se calculan igual en todos los convenios, y en algunos casos dependen del calendario de la empresa o las condiciones pactadas.",
          "Cuando se cobra en 14 pagas, la suma anual no cambia en términos de retribución total bruta; lo que cambia es cuándo se recibe. Si la empresa paga dos extras, la suma a percibir se reparte en 14 fracciones, no en 12, y eso puede ajustar el resultado neto anual y la disponibilidad mensual.",
          "Si tu prioridad es amortiguar la presión de gastos mensuales, 12 pagas suele aportar más estabilidad; si buscas un mayor nivel de ahorro o cobros puntuales, 14 pagas puede ser más ventajosa."
        ],
      },
      {
        id: "ejemplo",
        heading: "Ejemplo práctico para entenderlo",
        content: [
          "Supón un salario bruto anual de 30.000 euros. Con 12 pagas, la base mensual sería de 2.500 euros antes de retenciones. Con 14 pagas, el cálculo se reparte en 14 fracciones, así que cada paga mensual sería algo menor, pero la empresa también entregará dos pagas extras en momentos concretos del año.",
          "El resultado neto total puede ser muy parecido si no cambian otras variables. En la práctica, la diferencia real viene de la gestión del flujo de caja y de cómo encaja la nómina con tus gastos, ahorro e inversiones personales."
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusión: qué conviene según tu situación",
        content: [
          "No existe una fórmula mágica para decidir si 12 o 14 pagas es mejor. Si necesitas más dinero cada mes y vas a gastar más a lo largo del año, 12 pagas suele ser más cómodo. Si prefieres planificar con dos grandes ingresos puntuales, 14 pagas puede resultar interesante.",
          "Lo ideal es evaluar la nómina real, revisar el convenio colectivo y comprobar la diferencia neta al final del año. Eso te permitirá comparar los dos escenarios con datos y no con suposiciones."
        ],
      },
    ],
    relatedSlugs: [
      "como-leer-una-nomina-en-espana-guia-explicativa-paso-a-paso",
      "retenciones-de-irpf-en-2026-tabla-de-tramos-y-como-te-afectan",
      "el-mito-del-salto-de-tramo-del-irpf",
    ],
  },
  {
    slug: "retenciones-de-irpf-en-2026-tabla-de-tramos-y-como-te-afectan",
    title: "Retenciones de IRPF en 2026: Tabla de tramos y cómo te afectan",
    seoTitle: "Tramos del IRPF 2026: ¿Cuánto te Retienen?",
    seoDescription:
      "Consulta cómo funcionan los tramos del IRPF en 2026 y descubre cuánto pueden retenerte del sueldo según tu salario y situación.",
    excerpt:
      "Consulta la lógica de los tramos del IRPF en 2026 y aprende a interpretar la retención que aparece en tu nómina.",
    description:
      "Guía completa sobre los tramos del IRPF en 2026, la retención en nómina y cómo afecta al salario neto en España.",
    category: "IRPF",
    publishedAt: "2026-09-08",
    readingTime: "8 min de lectura",
    toc: [
      { id: "base", label: "Qué es la retención" },
      { id: "tramos", label: "Tramos del IRPF" },
      { id: "no-significa", label: "Qué no significa" },
      { id: "ejemplo", label: "Ejemplo de cálculo" },
      { id: "recomendacion", label: "Cómo revisar tu caso" },
    ],
    sections: [
      {
        id: "base",
        heading: "Qué es la retención por IRPF en la nómina",
        content: [
          "La retención del IRPF es un pago anticipado del impuesto sobre la renta que realiza la empresa cada mes. Es decir, el trabajador avanza parte de lo que deberá pagar al final del ejercicio en su declaración de la renta.",
          "La retención es un mecanismo de reparto anual: se toma una estimación de la cuota tributaria según la renta y se va liquidando de forma fraccionada en cada nómina. La cifra final puede variar respecto al cálculo anual definitivo, por eso es muy importante entender que es un adelanto y no un dato final.",
          "Cuando el sueldo aumenta, la retención suele ser mayor, pero no siempre en la misma proporción. El importe no se determina solo por el bruto; también influyen la situación personal, las bases retenidas, las deducciones, el tipo de contrato y la información que se comunica al empleador."
        ],
      },
      {
        id: "tramos",
        heading: "Los tramos del IRPF y su lógica",
        content: [
          "El IRPF se calcula por tramos. Cada tramo tiene un tipo impositivo aplicable a la parte de la base imponible que cae dentro de ese rango. Por eso, un aumento de salario no siempre implica que todo el ingreso se gravará con el mismo porcentaje.",
          "El tramo más alto se aplica solo a la parte de la renta que supera el umbral correspondiente. En otras palabras, la parte que cae por debajo del tramo se grava con un porcentaje más bajo. Esto es clave para entender por qué no siempre hay un salto lineal de impuestos al ganar más dinero.",
          "Los tramos pueden variar según la normativa del ejercicio y la situación personal. Lo que sí es constante es que la retención se calcula sobre la base imponible y puede verse influida por las reducciones y deducciones aplicables."
        ],
      },
      {
        id: "no-significa",
        heading: "Qué no significa una retención alta",
        content: [
          "Una retención elevada no significa necesariamente que vayas a pagar más impuesto al final del año. Puede ser solo un adelanto mayor, y la diferencia se regulariza en la declaración. Del mismo modo, una retención baja no siempre significa que te vayas a quedar con más renta final si luego te toca liquidar más en la declaración.",
          "La finalidad del IRPF en la nómina es que el trabajador vaya saldando su deuda tributaria de manera gradual, sin que haya que pagar de golpe al final del año. Por eso algunas personas reciben más neto en la nómina pero luego pagan más en la declaración, y viceversa."
        ],
      },
      {
        id: "ejemplo",
        heading: "Ejemplo simplificado",
        content: [
          "Si tu base imponible anual está en un tramo bajo, tu retención será menor. Si la base imponible crece y entra en un tramo superior, la parte adicional puede tributar más, pero no todo el salario se grava al máximo. Ese sistema hace que la relación entre ingreso bruto y cuota final no sea lineal.",
          "Por eso es útil revisar la nómina y comparar la base imponible, la cuota a pagar y la retención aplicada. Ver esos datos con claridad te permite anticiparte y detectar si realmente estás pagando según tu perfil fiscal."
        ],
      },
      {
        id: "recomendacion",
        heading: "Cómo comprobar si tu retención está bien",
        content: [
          "El primer paso es mirar la base imponible y la situación personal declarada a la empresa. Si cambias de empleo, te separas, tienes hijos o cambias de contrato, la retención puede ajustarse. También influye que el certificado de retenciones muestre un residuo anual positivo o negativo respecto a tu situación real.",
          "Si quieres calcular tu caso con rigor, usa una estimación orientativa de nómina y compara la retención aplicable con la renta anual esperada. Es una forma útil de detectar exageraciones y entender qué porcentaje te están dejando en la cuenta cada mes."
        ],
      },
    ],
    relatedSlugs: [
      "como-leer-una-nomina-en-espana-guia-explicativa-paso-a-paso",
      "contingencias-comunes-y-desempleo-que-te-descuentan-de-la-nomina",
      "el-mito-del-salto-de-tramo-del-irpf",
    ],
  },
  {
    slug: "contingencias-comunes-y-desempleo-que-te-descuentan-de-la-nomina",
    title: "Contingencias comunes y desempleo: ¿Qué te descuentan de la nómina?",
    seoTitle: "Descuentos en Nómina: Contingencias y Desempleo",
    seoDescription:
      "Entiende los descuentos por contingencias comunes, desempleo y formación profesional que aparecen en tu nómina en España.",
    excerpt:
      "Conoce qué conceptos se descuentan por contingencias comunes, desempleo y formación profesional, y qué protección te brinda cada uno.",
    description:
      "Desglose de las cotizaciones por contingencias comunes y desempleo en la nómina y qué conceptos se descuentan cada mes en España.",
    category: "Seguridad Social",
    publishedAt: "2026-09-08",
    readingTime: "7 min de lectura",
    toc: [
      { id: "que-son", label: "Qué son estas cotizaciones" },
      { id: "contingencias", label: "Contingencias comunes" },
      { id: "desempleo", label: "Desempleo" },
      { id: "formacion", label: "Formación profesional" },
      { id: "recomendacion", label: "Cómo revisarlas" },
    ],
    sections: [
      {
        id: "que-son",
        heading: "Qué son estas cotizaciones y por qué aparecen en la nómina",
        content: [
          "La Seguridad Social recoge una serie de cotizaciones que se descuentan de la nómina para financiar la protección social del trabajador. Estas cuotas están reguladas y forman parte del sistema público de protección laboral en España.",
          "En la práctica, cada nómina incluye conceptos asociados a contingencias comunes, desempleo y formación profesional, entre otros. Aunque no todas las personas ven exactamente los mismos importes, la lógica es similar para la mayoría de los contratos por cuenta ajena."
        ],
      },
      {
        id: "contingencias",
        heading: "Contingencias comunes",
        content: [
          "Las contingencias comunes cubren situaciones de enfermedad, baja por accidente, protección sanitaria y otros riesgos generales. Es uno de los conceptos más habituales dentro de la cotización de la Seguridad Social.",
          "En una nómina, este apartado suele aparecer como un porcentaje de la base de cotización. Su finalidad es garantizar la protección del trabajador frente a situaciones que puedan afectar a su salud o a su capacidad de trabajo."
        ],
      },
      {
        id: "desempleo",
        heading: "Desempleo",
        content: [
          "La cuota por desempleo también se descuenta del salario para financiar la prestación por desempleo y otros mecanismos de protección ante la pérdida del empleo. Aunque se suele considerar un tipo de cotización general, su cuantía depende de la base de cotización y del tipo aplicable.",
          "Esto es importante porque, aunque no te da de inmediato un beneficio económico, te permite acceder a protección si te quedas sin empleo por circunstancias cubiertas por la normativa."
        ],
      },
      {
        id: "formacion",
        heading: "Formación profesional",
        content: [
          "El apartado de formación profesional es otra cotización de la Seguridad Social. Su objetivo es financiar la formación y la mejora de competencias del trabajador dentro del sistema de empleo y protección social.",
          "En algunos casos, este concepto va junto con otras cotizaciones y, aunque su afectación al sueldo neto suele ser menor, sí forma parte del total que te se descuenta cada mes."
        ],
      },
      {
        id: "recomendacion",
        heading: "Cómo revisar este descuento sin asustarte",
        content: [
          "Lo más importante es entender que estas cotizaciones no son un recargo arbitrario, sino una parte del sistema de protección social español. La forma más útil de revisarlo cada mes es comparar la base de cotización y las cantidades parciales dentro de la nómina.",
          "Si detectas cambios inesperados en estas cuotas, es recomendable revisar si hubo una modificación de contrato, salario base, convenio o situación laboral. Un análisis de la nómina te permitirá detectar si la diferencia es razonable o si hay un error de cálculo."
        ],
      },
    ],
    relatedSlugs: [
      "como-leer-una-nomina-en-espana-guia-explicativa-paso-a-paso",
      "retenciones-de-irpf-en-2026-tabla-de-tramos-y-como-te-afectan",
      "diferencia-entre-12-y-14-pagas-cual-te-conviene-mas",
    ],
  },
  {
    slug: "el-mito-del-salto-de-tramo-del-irpf",
    title: "El mito del salto de tramo del IRPF: Por qué no cobras menos si ganas más",
    seoTitle: "Salto de Tramo IRPF: ¿Cobras Menos al Ganar Más?",
    seoDescription:
      "Desmontamos el mito del salto de tramo del IRPF: descubre por qué ganar más no hace que cobres menos y cómo se calcula por tramos.",
    excerpt:
      "Explicamos por qué el IRPF se aplica por tramos y por qué un aumento de sueldo no siempre significa que te queden menos euros netos en la nómina.",
    description:
      "Entiende cómo funciona el IRPF por tramos y por qué un aumento de sueldo no equivale automáticamente a cobrar menos neto.",
    category: "IRPF",
    publishedAt: "2026-09-08",
    readingTime: "6 min de lectura",
    toc: [
      { id: "mito", label: "El mito del salto de tramo" },
      { id: "tramos", label: "Cómo funciona por tramos" },
      { id: "porque-ganas-mas", label: "Por qué puedes ganar más neto" },
      { id: "ejemplo", label: "Ejemplo visual" },
      { id: "conclusion", label: "Conclusión" },
    ],
    sections: [
      {
        id: "mito",
        heading: "El mito del salto de tramo del IRPF",
        content: [
          "Una idea muy extendida es que, si ganas más, te quedas peor porque pasas a un tramo del IRPF más alto. Esto es parcialmente cierto en términos de tributación marginal, pero no es una regla que signifique que el salario neto baje al ganar más.",
          "El IRPF se aplica por tramos en la base imponible. Eso significa que solo la parte de la renta que supera cada umbral tributa al tipo correspondiente. La parte inferior sigue gravando con un porcentaje menor. No todo el salario se grava a «tipo máximo».",
          "Por eso, un aumento de sueldo puede suponer una renta neta mayor, pese a que una parte adicional se quede retenida en cada nómina."
        ],
      },
      {
        id: "tramos",
        heading: "La clave: se tribut a bandas, no a toda la cuantía igual",
        content: [
          "Cuando hablamos de IRPF por tramos, casi siempre se hace referencia a una regla de progresividad. La base imponible se divide en porciones y cada porción tributa de forma distinta. Es una lógica muy distinta a sumar todo el salario y aplicar un único porcentaje a la totalidad.",
          "Esta estructura es la que permite que un aumento de ingresos pueda implicar más neto, incluso si se aplica una retención superior en la parte extra. El sistema progresa de manera gradual, y no es una penalización automática por subir de nivel salarial."
        ],
      },
      {
        id: "porque-ganas-mas",
        heading: "Por qué puedes ganar más neto aunque suba la retención",
        content: [
          "Imagina que aumentas tu sueldo en 500 euros al mes. Aunque una parte de ese incremento pueda quedar sujeta a un tipo impositivo más alto, el resto de la base sigue gravándose a porcentajes más bajos. Así, el incremento bruto puede reflejarse en un aumento neto del salario disponible.",
          "La retención es útil para evitar que el trabajador tenga que afrontar un gran pago al final del año, pero no siempre se interpreta como un castigo por ganar más. Lo importante es distinguir entre el tipo medio, el tipo marginal y la renta total disponible."
        ],
      },
      {
        id: "ejemplo",
        heading: "Ejemplo para entender la diferencia",
        content: [
          "Si subes desde 1.800 a 2.200 euros mensuales brutos, es posible que la base imponible aumente y la retención del IRPF también. Pero el salario neto final puede seguir creciendo, ya que cada tramo se grava de forma distinta y la base total del ingreso cambia.",
          "En este tipo de escenarios, resulta muy útil comparar el neto mensual y el neto anual, no solo la retención aplicada. Eso permite dejar de lado el mito y concentrarse en la realidad económica del caso."
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusión",
        content: [
          "El salto de tramo del IRPF no es un castigo automático. Es un sistema progresivo que te permite ganar más y, en términos de renta disponible, seguir mejorando tu situación financiera si la base imponible aumenta de forma sostenida.",
          "La mejor estrategia es entender los tramos, consultar la nómina y usar una calculadora de sueldo neto para observar el efecto real del incremento antes de asumir que “si ganas más, cobras menos”."
        ],
      },
    ],
    relatedSlugs: [
      "retenciones-de-irpf-en-2026-tabla-de-tramos-y-como-te-afectan",
      "como-leer-una-nomina-en-espana-guia-explicativa-paso-a-paso",
      "diferencia-entre-12-y-14-pagas-cual-te-conviene-mas",
    ],
  },
  {
    slug: "cuanto-se-cobra-en-una-baja-medica-porcentajes-calculo",
    title: "¿Cuánto se cobra en una baja médica en 2026? Porcentajes y cálculo del sueldo",
    seoTitle: "Baja Médica 2026: Cuánto Cobras y Cómo se Calcula",
    seoDescription:
      "Descubre cuánto se cobra durante una baja médica, los porcentajes aplicables y cómo revisar el complemento y el IRPF en tu nómina.",
    excerpt:
      "Te explicamos qué parte del sueldo se cobra durante una incapacidad temporal, cómo se calcula la base reguladora y qué puede mejorar tu convenio.",
    description:
      "Guía práctica sobre el cobro de una baja médica, las diferencias entre contingencias comunes y profesionales, y su efecto en la nómina.",
    category: "Nóminas",
    publishedAt: "2026-09-15",
    readingTime: "9 min de lectura",
    toc: [
      { id: "que-es-it", label: "Qué es una baja médica" },
      { id: "comun-profesional", label: "Enfermedad común o accidente laboral" },
      { id: "porcentajes", label: "Porcentajes por día de baja" },
      { id: "base-reguladora", label: "Cómo se calcula el importe" },
      { id: "convenio-irpf", label: "Convenio, nómina e IRPF" },
      { id: "revisar", label: "Qué revisar en tu nómina" },
    ],
    sections: [
      {
        id: "que-es-it",
        heading: "Qué significa estar de baja médica",
        content: [
          "Una baja médica es una situación de incapacidad temporal: durante un tiempo no puedes realizar tu trabajo y recibes asistencia sanitaria. No equivale automáticamente a cobrar el salario íntegro. La cantidad que aparece en la nómina depende del origen de la baja, de tu base reguladora, de los días de ausencia y de lo que mejore tu convenio colectivo.",
          "Conviene separar dos preguntas. La primera es qué prestación reconoce la Seguridad Social; la segunda, si tu empresa debe completar esa cuantía. La nómina puede mezclar salario de días trabajados, prestación de incapacidad temporal, complementos y deducciones. Por eso comparar solo el neto de un mes con el anterior no siempre explica qué ha ocurrido.",
        ],
      },
      {
        id: "comun-profesional",
        heading: "Enfermedad común, accidente no laboral y accidente de trabajo",
        content: [
          "La contingencia común incluye una enfermedad ordinaria, como una gripe o una intervención no vinculada al empleo, y el accidente no laboral. En estos casos hay, con carácter general, un periodo inicial sin subsidio de incapacidad temporal. Para una enfermedad común también se exige normalmente un periodo previo de cotización; el accidente, laboral o no, y la enfermedad profesional tienen reglas distintas sobre este requisito.",
          "Un accidente de trabajo o una enfermedad profesional se consideran contingencias profesionales. El día de la baja suele ser retribuido por la empresa y el subsidio nace al día siguiente. Esta diferencia importa mucho: la protección mínima empieza antes y el porcentaje general es mayor. La calificación concreta debe constar en el parte y puede requerir la intervención de la mutua o del INSS.",
        ],
      },
      {
        id: "porcentajes",
        heading: "Del día 1 al 3, del 4 al 20 y desde el día 21",
        content: [
          "En enfermedad común o accidente no laboral, la regla general es clara: los días 1 a 3 no generan subsidio de incapacidad temporal; del día 4 al 20, ambos incluidos, se cobra el 60% de la base reguladora; desde el día 21, el 75%. Esos porcentajes no se aplican directamente a tu sueldo neto ni necesariamente al bruto mensual completo.",
          "En accidente laboral o enfermedad profesional, la prestación general es del 75% de la base reguladora desde el día siguiente al de la baja. No confundas esta pauta con casos especiales —por ejemplo, determinadas situaciones de embarazo o donación de órganos— que tienen reglas propias. Consulta siempre el parte y tu convenio antes de trasladar un ejemplo general a tu caso.",
        ],
      },
      {
        id: "base-reguladora",
        heading: "Cómo se calcula lo que cobrarás",
        content: [
          "El punto de partida es la base reguladora, que en muchas bajas de trabajadores por cuenta ajena se obtiene a partir de la base de cotización del mes anterior dividida entre los días a los que corresponde esa cotización. Por eso dos personas con el mismo salario pactado pueden recibir importes distintos si tienen complementos, variables, cambios de jornada o bases de cotización diferentes.",
          "Imagina una base reguladora diaria de 60 euros en una contingencia común. Del día 4 al 20, la referencia sería el 60%, es decir, 36 euros diarios de subsidio; desde el día 21, 45 euros. Es solo un ejemplo de mecánica: la nómina final puede incluir días trabajados, pagas extra prorrateadas y mejoras empresariales, además de cotizaciones y retenciones.",
        ],
      },
      {
        id: "convenio-irpf",
        heading: "El complemento al 100% y el efecto del IRPF",
        content: [
          "Muchos convenios colectivos, contratos o políticas internas mejoran el mínimo legal y complementan la baja hasta el 100% del salario, de la base de cotización o de determinados conceptos. No todas las mejoras son iguales: pueden operar desde el primer día, solo tras cierta antigüedad, durante un número limitado de días o únicamente en contingencias profesionales. Busca el artículo de incapacidad temporal de tu convenio.",
          "El IRPF no desaparece por estar de baja. La prestación y los complementos pueden estar sujetos a retención, y la retención de la nómina puede ajustarse cuando cambia la previsión de ingresos anual. Cobrar menos neto un mes no demuestra por sí solo que el tipo de IRPF haya aumentado: revisa por separado el bruto, la base, la prestación, las deducciones y el porcentaje retenido. Usa la [Calculadora de Sueldo Neto](/) para comprobar cuánto se reduce tu nómina mensual en distintos escenarios.",
        ],
      },
      {
        id: "revisar",
        heading: "Qué comprobar antes de reclamar",
        content: [
          "Revisa estos datos: la fecha de baja y alta, la contingencia indicada, los días trabajados, la base de cotización del mes anterior, el porcentaje aplicado y el complemento de convenio. Guarda partes médicos, nóminas y cualquier comunicación de la empresa o mutua. Si ves una diferencia, pide primero un desglose por escrito a nóminas o a recursos humanos.",
          "Esta guía sirve para entender la estructura del cobro, no sustituye el cálculo de tu empresa, mutua o asesoría laboral. Una baja larga, una jornada parcial, un contrato temporal o un cambio de salario introducen matices. Con una nómina desglosada y tu convenio delante podrás hacer una consulta mucho más precisa y detectar mejor un posible error.",
          "También conviene anotar el importe habitual de tus gastos fijos mientras dure la baja. Si prevés una reducción temporal de ingresos, prioriza vivienda, suministros, alimentación y cuotas esenciales antes de comprometer ahorro o amortizaciones extraordinarias. Planificar este ajuste con antelación reduce el estrés y evita interpretar una nómina puntual como si fuera el resultado definitivo de todo el proceso de incapacidad temporal.",
          "Si la baja coincide con una paga extra, vacaciones, incentivos o una revisión salarial, pregunta expresamente cómo lo regula el convenio. Esos conceptos pueden alterar el recibo sin que cambien los porcentajes básicos de la prestación.",
        ],
      },
    ],
    relatedSlugs: [
      "como-leer-una-nomina-en-espana-guia-explicativa-paso-a-paso",
      "contingencias-comunes-y-desempleo-que-te-descuentan-de-la-nomina",
      "retenciones-de-irpf-en-2026-tabla-de-tramos-y-como-te-afectan",
    ],
    cta: { label: "Calcular mi sueldo neto", href: "/" },
  },
  {
    slug: "deducciones-irpf-gastos-desgravar-renta",
    title: "Deducciones en el IRPF: Gastos que puedes desgravar para pagar menos impuestos",
    seoTitle: "Deducciones IRPF: Cómo Pagar Menos en la Renta",
    seoDescription:
      "Revisa las deducciones de IRPF por alquiler, planes de empleo, familia y comunidad autónoma antes de confirmar el borrador de la renta.",
    excerpt:
      "Aprende qué deducciones conviene revisar en el borrador de la renta y por qué la situación familiar y tu comunidad autónoma cambian el resultado.",
    description:
      "Guía divulgativa para identificar deducciones estatales y autonómicas habituales en el IRPF sin confundirlas con gastos deducibles.",
    category: "IRPF",
    publishedAt: "2026-09-15",
    readingTime: "10 min de lectura",
    toc: [
      { id: "deducir", label: "Qué significa desgravar" },
      { id: "alquiler", label: "Alquiler de vivienda" },
      { id: "empleo", label: "Planes de empleo" },
      { id: "autonomicas", label: "Deducciones autonómicas" },
      { id: "familia", label: "Hijos y discapacidad" },
      { id: "borrador", label: "Cómo revisar el borrador" },
    ],
    sections: [
      {
        id: "deducir",
        heading: "Desgravar no es restar cualquier gasto",
        content: [
          "En una conversación cotidiana se usa " + '"desgravar"' + " para casi todo, pero en la renta conviene distinguir conceptos. Una reducción disminuye la base sobre la que se calcula el impuesto; una deducción reduce directamente la cuota resultante; y un gasto deducible depende del tipo de rendimiento declarado. El efecto final de cada figura no es idéntico, aunque todas puedan rebajar el resultado.",
          "La regla práctica es no dar por deducible un pago solo porque esté relacionado con tu vivienda, familia o ahorro. La normativa fija requisitos, límites y documentación. Además, algunas ventajas pertenecen al tramo estatal y otras al autonómico. El borrador ayuda, pero es una propuesta elaborada con datos disponibles; confirmarlo sin revisarlo puede dejar fuera información que la Agencia Tributaria no conoce por completo.",
        ],
      },
      {
        id: "alquiler",
        heading: "Alquiler de vivienda: revisa fecha, comunidad y requisitos",
        content: [
          "La deducción estatal por alquiler de vivienda habitual quedó limitada a contratos celebrados antes de 2015 y sujetos a condiciones de renta, por lo que no es una ventaja general para nuevos contratos. Sin embargo, muchas comunidades autónomas mantienen deducciones propias para arrendatarios, a menudo ligadas a edad, ingresos, familia numerosa, discapacidad, municipio o importe del alquiler.",
          "Guarda contrato, recibos o transferencias identificables, referencia catastral cuando proceda y el NIF del arrendador. No basta con pagar en efectivo ni con asumir que cualquier habitación alquilada cumple los requisitos de vivienda habitual. Revisa la normativa de tu comunidad para el ejercicio declarado, porque porcentajes, topes y condiciones pueden variar cada año.",
        ],
      },
      {
        id: "empleo",
        heading: "Aportaciones a planes de empleo y ahorro para jubilación",
        content: [
          "Las aportaciones a sistemas de previsión social pueden reducir la base imponible dentro de los límites legales. En la práctica, los planes de pensiones de empleo y las contribuciones empresariales tienen un tratamiento que conviene revisar en el certificado anual de la empresa. No confundas la aportación realizada con el ahorro fiscal: el beneficio depende de tu tipo marginal y de los límites aplicables.",
          "Antes de aportar solo por la deducción, valora el horizonte de jubilación, la liquidez del producto, las comisiones y la tributación futura al rescatarlo. La fiscalidad es una pieza de la decisión, no la única. Conserva los certificados y comprueba que las cantidades figuran correctamente en los datos fiscales; si hay una diferencia, solicita la corrección antes de presentar la declaración.",
        ],
      },
      {
        id: "autonomicas",
        heading: "Deducciones autonómicas habituales",
        content: [
          "Las comunidades autónomas pueden aprobar deducciones por circunstancias muy variadas. Son habituales las relacionadas con nacimiento o adopción, gastos educativos, cuidado de menores o dependientes, vivienda habitual, donativos, inversión en empresas nuevas, compra de material escolar o residencia en zonas rurales. Que una deducción exista en otra comunidad no significa que puedas aplicarla donde resides fiscalmente.",
          "Busca el apartado autonómico del manual de renta y verifica tres datos: residencia a 31 de diciembre, nivel de renta y justificantes. Algunos beneficios se prorratean entre declarantes, exigen declaración individual o tienen incompatibilidades. Haz una lista de posibles deducciones antes de abrir el borrador: así podrás comprobarlas una a una, en lugar de confiar en que aparezcan automáticamente.",
        ],
      },
      {
        id: "familia",
        heading: "Hijos, discapacidad y situación familiar",
        content: [
          "Tener hijos o familiares con discapacidad no funciona siempre como una deducción estándar. Los mínimos personales y familiares reducen la parte de renta sometida a gravamen, mientras que las deducciones por maternidad, familia numerosa, ascendiente o descendiente con discapacidad tienen requisitos y, en ciertos casos, abono anticipado. La convivencia, custodia, edad, rentas propias y grado de discapacidad son datos relevantes.",
          "Revisa que el estado civil, los descendientes, las fechas de nacimiento, la custodia y los grados de discapacidad estén actualizados. Si ambos progenitores pueden aplicar un mínimo, hay reglas de reparto; si existe declaración conjunta, también cambian los cálculos. El borrador no sustituye la comprobación de certificados, títulos y datos familiares, especialmente después de un nacimiento, separación o cambio de domicilio.",
        ],
      },
      {
        id: "borrador",
        heading: "Una rutina útil para revisar el borrador",
        content: [
          "Empieza por descargar los datos fiscales y contrástalos con tus certificados de empresa, banco, alquiler, donativos y planes de empleo. Después revisa domicilio fiscal y comunidad autónoma, datos de hijos y discapacidad, inmuebles, rendimientos del trabajo y retenciones. No confirmes la propuesta hasta entender por qué sale a pagar o devolver; una devolución elevada tampoco prueba que todo esté correcto.",
          "Evita enviar documentación sensible por canales no oficiales y consulta a un profesional si tienes actividades económicas, varias viviendas, herencias, rentas del extranjero o una situación familiar compleja. Planificar durante el año suele ser más útil que buscar deducciones a última hora: organiza justificantes y comunica los cambios que afecten a tus retenciones en cuanto se produzcan.",
          "Una buena práctica es conservar los justificantes en una carpeta por ejercicio y nombrarlos de forma clara: alquiler, donativos, guardería, aportaciones y certificados bancarios. Así podrás responder a cualquier comprobación y comparar la declaración con años anteriores. Si una deducción no aparece, no la añadas por intuición: confirma primero el requisito, el límite y la casilla correspondiente en la información oficial del ejercicio. Para entender cómo funciona la progresividad, lee [el mito del salto de tramo del IRPF](/blog/el-mito-del-salto-de-tramo-del-irpf).",
          "Si presentas la renta con otra persona, acordad antes quién aplica cada mínimo o deducción compartida. Una revisión conjunta de los datos evita duplicidades, omisiones y decisiones tomadas solo por el resultado provisional de una pantalla.",
        ],
      },
    ],
    relatedSlugs: [
      "retenciones-de-irpf-en-2026-tabla-de-tramos-y-como-te-afectan",
      "el-mito-del-salto-de-tramo-del-irpf",
      "como-leer-una-nomina-en-espana-guia-explicativa-paso-a-paso",
    ],
    cta: { label: "Estimar mi sueldo neto", href: "/" },
  },
  {
    slug: "cuentas-remuneradas-vs-fondos-monetarios-fondo-emergencia",
    title: "Cuentas Remuneradas vs. Fondos Monetarios: Dónde rentabilizar tu dinero ahorrado",
    seoTitle: "Cuentas o Fondos Monetarios: Fondo de Emergencia",
    seoDescription:
      "Compara cuentas remuneradas y fondos monetarios para tu fondo de emergencia: liquidez, riesgo, fiscalidad y rentabilidad esperada.",
    excerpt:
      "Comparamos cuentas remuneradas y fondos monetarios para decidir dónde guardar el colchón de seguridad sin perder de vista la liquidez y el riesgo.",
    description:
      "Guía para crear un fondo de emergencia de 3 a 6 meses y elegir entre una cuenta remunerada y un fondo monetario con criterio.",
    category: "Inversión",
    publishedAt: "2026-09-15",
    readingTime: "9 min de lectura",
    toc: [
      { id: "fondo", label: "Qué es el fondo de emergencia" },
      { id: "cuenta", label: "Cómo funciona una cuenta remunerada" },
      { id: "monetario", label: "Qué es un fondo monetario" },
      { id: "liquidez", label: "Liquidez y riesgo" },
      { id: "fiscalidad", label: "Fiscalidad de intereses y fondos" },
      { id: "eleccion", label: "Cómo elegir" },
    ],
    sections: [
      {
        id: "fondo",
        heading: "El fondo de emergencia va antes que la inversión a largo plazo",
        content: [
          "Un fondo de emergencia es dinero reservado para gastos inesperados: una reparación urgente, una avería, una baja de ingresos o una factura médica. Como orientación frecuente, se plantea reunir entre tres y seis meses de gastos esenciales. La cifra adecuada depende de la estabilidad de tus ingresos, personas a cargo, deudas, vivienda y facilidad para encontrar empleo.",
          "Su objetivo principal no es batir la inflación ni maximizar la rentabilidad. Es evitar que un imprevisto te obligue a endeudarte caro o vender inversiones de largo plazo en mal momento. Separa este colchón de las vacaciones, la entrada de una vivienda o la cartera de inversión. Cuando cada euro tiene una función, resulta más sencillo decidir qué nivel de riesgo y disponibilidad aceptar.",
        ],
      },
      {
        id: "cuenta",
        heading: "Cuenta remunerada: interés visible y disponibilidad inmediata",
        content: [
          "Una cuenta remunerada paga intereses por el saldo mantenido, normalmente con liquidación mensual o trimestral. Su principal ventaja para el fondo de emergencia es la operativa: puedes consultar el saldo, recibir una transferencia o pagar un recibo sin vender participaciones. En las entidades adheridas, los depósitos y saldos cubiertos cuentan con la protección del fondo de garantía dentro de los límites legales.",
          "Lee la letra pequeña antes de comparar tipos. Algunas ofertas tienen un saldo máximo remunerado, exigen nómina, tarjeta, recibos o permanencia, y otras reducen el interés pasado un periodo promocional. El tipo anunciado suele ser bruto; calcula el resultado neto y revisa si hay comisiones. Una cuenta sencilla y accesible puede ser preferible a una oferta alta que te obligue a cumplir condiciones poco útiles.",
        ],
      },
      {
        id: "monetario",
        heading: "Fondo monetario: alternativa de bajo riesgo, no una cuenta",
        content: [
          "Un fondo monetario invierte en instrumentos del mercado monetario de corta duración y alta calidad, sin exposición a renta variable, materias primas ni divisa según su categoría regulatoria. Busca preservar el capital y obtener una rentabilidad vinculada a los tipos de corto plazo. Aun así, no es un depósito: su valor liquidativo puede variar y no existe una garantía de rentabilidad ni de capital.",
          "Su interés aparece incorporado en el valor de las participaciones, no como un abono fijo en cuenta. Antes de contratarlo, revisa el documento de datos fundamentales, comisiones, política de inversión, divisa, plazo de reembolso y riesgos. Dos fondos llamados monetarios pueden tener costes y carteras distintas. La comparación correcta no se hace solo con la rentabilidad reciente, sino con el producto completo.",
        ],
      },
      {
        id: "liquidez",
        heading: "Liquidez: inmediato no significa lo mismo que diario",
        content: [
          "Para una urgencia que debes pagar hoy, la cuenta remunerada suele ganar: el dinero está disponible de inmediato mediante tarjeta o transferencia, salvo incidencias operativas. Un fondo monetario acostumbra a permitir reembolsos diarios, pero debes solicitar la venta, esperar al valor liquidativo aplicable y recibir el efectivo según el plazo de la gestora y la comercializadora. No es la misma experiencia de liquidez.",
          "Una solución razonable puede ser escalonada. Mantén una primera capa para uno o dos meses de gastos en cuenta y valora una segunda capa en un producto monetario si entiendes sus plazos y riesgos. Evita destinar al fondo de emergencia dinero que podrías necesitar mañana para una cuota esencial. La mejor asignación es la que puedes usar sin fricción cuando el imprevisto ya ha ocurrido.",
        ],
      },
      {
        id: "fiscalidad",
        heading: "Fiscalidad: intereses, retención y traspasos",
        content: [
          "Los intereses de una cuenta remunerada son rendimientos del capital mobiliario. La entidad suele practicar una retención del 19% al abonarlos, aunque la tributación final depende de la base del ahorro y de tu declaración. La retención no es un regalo fiscal: es un pago a cuenta. Guarda el certificado bancario para comprobar los datos fiscales de la renta.",
          "En los fondos de inversión, por regla general, la ganancia o pérdida se declara al reembolsar. Los traspasos entre fondos que cumplan los requisitos pueden permitir diferir la tributación, pero esa ventaja no convierte al fondo en equivalente a una cuenta ni elimina el riesgo. Consulta las condiciones del producto y tu situación fiscal; si tienes dudas, no tomes la decisión solo por el tratamiento tributario.",
        ],
      },
      {
        id: "eleccion",
        heading: "Cómo tomar la decisión sin perseguir el último tipo",
        content: [
          "Hazte cuatro preguntas: ¿cuánto dinero necesito disponible hoy?, ¿qué plazo de reembolso tolero?, ¿acepto pequeñas variaciones de valor?, ¿qué condiciones y comisiones estoy asumiendo? Para el núcleo del colchón, la simplicidad y la disponibilidad pesan mucho. Para el dinero que no prevés usar de inmediato, un monetario puede tener sentido si comprendes que no ofrece garantía de capital.",
          "La rentabilidad cambia con los tipos de interés y nunca debe analizarse aislada. Calcula escenarios prudentes, actualiza tus gastos esenciales y revisa el fondo de emergencia tras un cambio de empleo, vivienda o familia. Esta información es educativa y no una recomendación personalizada de inversión. Prioriza una estrategia que te permita dormir tranquilo, no solo un porcentaje atractivo en una comparativa.",
          "Por ejemplo, si tus gastos básicos son 1.500 euros al mes y eliges un objetivo de cuatro meses, tu referencia inicial sería 6.000 euros. Puedes construirla con aportaciones automáticas, sin necesidad de invertir todo de golpe. Cuando alcances el objetivo, revisa si el incremento de alquiler, hipoteca o responsabilidades familiares exige actualizarlo. La disciplina de mantener el colchón separado vale tanto como la rentabilidad que obtengas.",
        ],
      },
    ],
    relatedSlugs: [
      "por-que-el-interes-compuesto-es-importante-y-por-que-deberias-empezar-joven",
      "diferencia-entre-12-y-14-pagas-cual-te-conviene-mas",
      "el-mito-del-salto-de-tramo-del-irpf",
    ],
    cta: {
      label: "Calcula cuánto crecerá tu fondo de emergencia a 5 años",
      href: "/interes-compuesto",
    },
  },
  {
    slug: "vivienda-2026-hipoteca-precio-presupuesto-espana",
    title: "Vivienda en España en 2026: cómo saber si comprar te sale a cuenta",
    seoTitle: "Vivienda 2026: precio, hipoteca y gastos reales en España",
    seoDescription:
      "El precio de la vivienda subió un 12,2% interanual en el segundo trimestre de 2026. Aprende a calcular entrada, cuota y gastos antes de comprar.",
    excerpt:
      "El INE registró una subida anual del 12,2% en vivienda. Qué significa para tu bolsillo y cómo comparar una hipoteca sin quedarte sin colchón.",
    description:
      "Guía práctica para valorar la compra de vivienda en España: precio, ahorros iniciales, cuota hipotecaria, gastos de propiedad y escenarios de tipos.",
    category: "Vivienda e hipotecas",
    publishedAt: "2026-10-14",
    readingTime: "8 min de lectura",
    toc: [
      { id: "dato-vivienda", label: "Qué dice el último dato del INE" },
      { id: "coste-total", label: "Calcula el coste completo" },
      { id: "comparar-hipotecas", label: "Compara hipotecas por coste" },
      { id: "decidir", label: "Decide sin prisa ni presión" },
    ],
    sections: [
      {
        id: "dato-vivienda",
        heading: "El precio de la vivienda sube, pero la cifra no decide por ti",
        content: [
          "El último Índice de Precios de Vivienda del INE disponible a 14 de octubre de 2026 corresponde al segundo trimestre: subió un 12,2% interanual y un 3,4% respecto al trimestre anterior. La vivienda nueva aumentó un 7,4% anual y la usada un 12,9%. Son medias nacionales de compraventas; tu barrio, tipo de inmueble y situación pueden ser muy distintos.",
          "Una subida del índice no significa que debas comprar deprisa ni que todos los inmuebles vayan a revalorizarse igual. Sirve para entender el contexto y hacer números con precios actuales, no para predecir el próximo año. La decisión debe encajar con tus ingresos, estabilidad laboral, ahorro disponible y horizonte de permanencia.",
        ],
      },
      {
        id: "coste-total",
        heading: "No mires solo la cuota: calcula el coste completo de ser propietario",
        content: [
          "Antes de reservar, suma el dinero que necesitarías al inicio: entrada, impuestos y gastos de compraventa aplicables, tasación, mudanza y posibles reparaciones. El importe depende de la comunidad autónoma, de si la vivienda es nueva o usada y de las condiciones de la operación. Pide un desglose por escrito y no des por hecho que el banco financiará todo el precio.",
          "Después calcula el coste mensual de vivienda: hipoteca, comunidad, suministros, seguro, impuestos y mantenimiento. Añade tus otros préstamos y conserva un fondo para imprevistos. Como prueba de resistencia, pregunta si podrías seguir pagando con una cuota más alta o con una bajada temporal de ingresos; no existe un porcentaje universal que sustituya a ese cálculo personal.",
        ],
      },
      {
        id: "comparar-hipotecas",
        heading: "Compara la hipoteca por su coste total, no solo por el tipo anunciado",
        content: [
          "Pide ofertas comparables y revisa TAE, comisiones, productos vinculados, plazo, cuota inicial y total a devolver. Comprueba qué seguros o servicios son opcionales, cuánto cuestan y qué ocurre si dejas de contratarlos. Un tipo nominal bajo puede no ser la oferta más barata cuando se añaden costes y condiciones.",
          "Con tipo variable, la cuota puede cambiar cuando se revise el índice de referencia; con tipo fijo, pagas una cuota pactada pero pueden existir otras condiciones y costes. No intentes adivinar la próxima decisión del BCE: simula escenarios y comprueba si tu presupuesto resistiría una subida. El Banco de España ofrece información y simuladores para comparar cuotas y TAE.",
        ],
      },
      {
        id: "decidir",
        heading: "Una lista breve antes de firmar",
        content: [
          "Confirma cuánto dinero te queda después de pagar la entrada y los gastos, compara al menos varias ofertas con la misma duración y solicita la documentación precontractual para revisarla con calma. Lee también [cómo construir un fondo de emergencia](/blog/cuentas-remuneradas-vs-fondos-monetarios-fondo-emergencia): comprar sin liquidez puede convertir una reparación normal en deuda cara.",
          "Si los números solo cuadran suponiendo que todo irá perfecto, esperar, buscar otra vivienda o seguir de alquiler también son opciones válidas. Compara la cuota con tu sueldo neto y tus deudas actuales; una calculadora puede orientar, pero no reemplaza la oferta vinculante ni el asesoramiento independiente.",
        ],
      },
    ],
    sources: [
      {
        title: "Índice de Precios de Vivienda, segundo trimestre de 2026",
        publisher: "Instituto Nacional de Estadística",
        url: "https://www.ine.es/dyngs/Prensa/IPV2T26.htm",
      },
      {
        title: "Guía del cliente bancario: hipotecas",
        publisher: "Banco de España",
        url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/",
      },
    ],
    relatedSlugs: [
      "cuentas-remuneradas-vs-fondos-monetarios-fondo-emergencia",
      "pago-aplazado-bnpl-tarjeta-coste-real",
      "como-leer-una-nomina-en-espana-guia-explicativa-paso-a-paso",
    ],
    cta: { label: "Calcula tu sueldo neto", href: "/" },
  },
  {
    slug: "ipc-inflacion-2026-presupuesto-ahorro-espana",
    title: "El IPC llega al 4,3%: cómo ajustar tu presupuesto y cuidar el ahorro",
    seoTitle: "IPC 2026: cómo afecta la inflación a tu ahorro en España",
    seoDescription:
      "El último IPC disponible a 14 de octubre fue del 4,3% interanual en agosto. Aprende a revisar gastos, presupuesto y ahorro sin asumir riesgos a ciegas.",
    excerpt:
      "La inflación no afecta igual a todos los hogares. Usa el dato del INE para localizar tus gastos sensibles y tomar medidas concretas.",
    description:
      "Qué significa el IPC de agosto de 2026 para la economía doméstica y cómo revisar gastos, ahorro líquido y objetivos financieros con criterio.",
    category: "Ahorro y coste de vida",
    publishedAt: "2026-10-14",
    readingTime: "7 min de lectura",
    toc: [
      { id: "ultimo-ipc", label: "Qué mide el IPC de agosto" },
      { id: "tu-inflacion", label: "Calcula el impacto en tu hogar" },
      { id: "ajustar-gastos", label: "Ajusta el presupuesto" },
      { id: "ahorro", label: "Cuida el ahorro sin perseguir rentabilidad" },
    ],
    sections: [
      {
        id: "ultimo-ipc",
        heading: "El dato más reciente: IPC anual del 4,3% en agosto de 2026",
        content: [
          "A 14 de octubre de 2026, el último dato definitivo del INE disponible es el de agosto: el IPC general aumentó un 4,3% respecto al mismo mes del año anterior. La inflación subyacente, que excluye energía y alimentos no elaborados, fue del 2,9%. El transporte registró una tasa anual del 9,5% y los alimentos y bebidas no alcohólicas del 2,3%.",
          "El 4,3% no significa que cada producto de tu cesta haya subido exactamente eso ni que tus precios hayan aumentado esa cantidad desde enero. Es una variación interanual de una cesta estadística; tu gasto personal depende de dónde vives, cómo te desplazas, qué compras y qué contratos tienes.",
        ],
      },
      {
        id: "tu-inflacion",
        heading: "Encuentra qué partidas están presionando tu economía",
        content: [
          "Revisa los movimientos bancarios de los últimos tres meses y agrúpalos en vivienda, transporte, alimentación, suministros, deudas y ocio. Compara importes y cantidades con el mismo periodo del año pasado cuando tengas datos. Así separas una subida de precio de un mayor consumo o de un gasto puntual.",
          "Prioriza los costes que se repiten: renovación de seguros, tarifas de luz y telecomunicaciones, comisiones y suscripciones. Antes de cambiar de proveedor, compara la factura completa, la permanencia, los descuentos temporales y el precio después de la promoción. Un cambio solo ayuda si el coste total realmente baja.",
        ],
      },
      {
        id: "ajustar-gastos",
        heading: "Ajusta el presupuesto con medidas que puedas mantener",
        content: [
          "Actualiza primero los gastos esenciales y las cuotas, y calcula cuánto queda para ahorro y gasto flexible. Si los ingresos no han seguido el ritmo de tus gastos, puedes renegociar servicios, planificar compras de alimentación, revisar desplazamientos y fijar un límite semanal realista. Evita recortar automáticamente partidas importantes como salud o mantenimiento que puedan generar un coste mayor después.",
          "Crea una previsión mensual con una categoría para gastos anuales —impuestos, seguros, reparaciones o matrículas— y divide esos importes por los meses que quedan hasta pagarlos. Una transferencia automática a una cuenta separada convierte el presupuesto en una rutina y reduce la tentación de financiar esos recibos con crédito caro.",
        ],
      },
      {
        id: "ahorro",
        heading: "Protege primero la liquidez; no persigas la inflación con cualquier producto",
        content: [
          "Un fondo de emergencia busca que puedas pagar un imprevisto, no garantizar una rentabilidad real positiva todos los años. Compara el interés neto después de impuestos, las comisiones, la disponibilidad y el riesgo. Una inversión que puede bajar de valor no sustituye al dinero que necesitas tener disponible.",
          "Para el dinero de largo plazo, define objetivo y horizonte antes de elegir un producto; diversificar y entender los costes importa más que reaccionar a un dato mensual. Consulta [cuentas remuneradas y fondos monetarios](/blog/cuentas-remuneradas-vs-fondos-monetarios-fondo-emergencia) para distinguir liquidez, garantía y riesgo. Esta guía es informativa, no una recomendación de inversión personalizada.",
        ],
      },
    ],
    sources: [
      {
        title: "IPC e IPCA, agosto de 2026",
        publisher: "Instituto Nacional de Estadística",
        url: "https://www.ine.es/dyngs/Prensa/IPC0826.htm",
      },
    ],
    relatedSlugs: [
      "cuentas-remuneradas-vs-fondos-monetarios-fondo-emergencia",
      "vivienda-2026-hipoteca-precio-presupuesto-espana",
      "pago-aplazado-bnpl-tarjeta-coste-real",
    ],
    cta: {
      label: "Simula una aportación a largo plazo",
      href: "/interes-compuesto",
    },
  },
  {
    slug: "pago-aplazado-bnpl-tarjeta-coste-real",
    title: "Compra aplazada: cómo descubrir cuánto cuesta realmente pagar después",
    seoTitle: "Pago aplazado y BNPL: calcula el coste real antes de comprar",
    seoDescription:
      "Comprueba TAE, comisiones, recargos y cuotas acumuladas antes de usar BNPL, tarjeta revolving o crédito rápido en España.",
    excerpt:
      "Dividir una compra puede parecer gratis, pero el contrato puede incluir intereses, comisiones o recargos. Aprende qué revisar antes de aceptar.",
    description:
      "Guía para comparar pagos aplazados, préstamos rápidos y tarjetas revolving con el coste total, el calendario de cuotas y tu presupuesto mensual.",
    category: "Crédito y consumo",
    publishedAt: "2026-10-14",
    readingTime: "7 min de lectura",
    toc: [
      { id: "contrato", label: "Qué estás contratando" },
      { id: "coste-total", label: "Calcula el coste total" },
      { id: "cuotas", label: "Suma todas las cuotas" },
      { id: "alternativas", label: "Qué hacer antes de financiar" },
    ],
    sections: [
      {
        id: "contrato",
        heading: "Pagar después también puede ser pedir crédito",
        content: [
          "Las opciones de compra aplazada no son todas iguales: algunas permiten fraccionar sin intereses si cumples fechas y condiciones, mientras que otras pueden cobrar intereses, comisiones o recargos por demora. Lee el contrato concreto; el nombre comercial de la opción no te dice por sí solo cuánto pagarás.",
          "El Banco de España recuerda que un préstamo personal establece el importe recibido y las cuotas, que pueden incorporar intereses, comisiones y otros gastos. Los créditos al consumo suelen resultar más caros que un préstamo hipotecario. Antes de aceptar, confirma quién presta, cuál es el calendario y qué pasa si devuelves tarde.",
        ],
      },
      {
        id: "coste-total",
        heading: "Compara TAE, comisiones y euros que saldrán de tu cuenta",
        content: [
          "Anota el precio al contado, el importe financiado, cada cuota, cualquier comisión, el coste de apertura y el total que habrás pagado al final. La TAE ayuda a comparar ofertas porque incorpora determinados costes anuales, pero en un aplazamiento corto conviene mirar también el importe total en euros y las condiciones de retraso.",
          "Comprueba si la cuota promocional cambia después de unos meses, si el pago mínimo alarga la deuda y si hay penalizaciones por impago. En una tarjeta revolving, devolver una cantidad mensual muy baja puede mantener la deuda viva durante mucho tiempo. Usa el simulador del Banco de España y pide las condiciones por escrito antes de firmar.",
        ],
      },
      {
        id: "cuotas",
        heading: "Varias compras pequeñas pueden convertirse en una cuota grande",
        content: [
          "Haz una lista de todas las cuotas activas, incluidas tarjetas, compras a plazos, préstamos del coche y pagos automáticos. Suma lo que vence cada mes y compáralo con tus ingresos netos después de gastos esenciales. Una compra que parece asumible de forma aislada puede dejar poco margen al acumularse con otras.",
          "Guarda cada fecha de cargo en el calendario y evita aceptar nuevos aplazamientos para cubrir cuotas anteriores. Si tu presupuesto ya no llega, contacta con la entidad antes del vencimiento para consultar opciones y no encadenes créditos rápidos sin entender su coste total.",
        ],
      },
      {
        id: "alternativas",
        heading: "Tres preguntas antes de pulsar «pagar a plazos»",
        content: [
          "¿Compraría el producto si tuviera que pagar el precio completo hoy? ¿Tengo ingresos previsibles para todas las fechas de cargo? ¿Conozco el coste total incluso si me retraso? Si alguna respuesta es no, espera, compara una alternativa más barata o crea un ahorro específico antes de asumir la obligación.",
          "Para gastos necesarios e imprevistos, revisa primero si puedes usar tu fondo de emergencia y cómo reponerlo. Para compras opcionales, esperar unos días suele aclarar si la necesidad es real. Esta información no sustituye la lectura del contrato ni el asesoramiento ante una deuda que ya no puedes atender.",
        ],
      },
    ],
    sources: [
      {
        title: "Préstamo personal y crédito al consumo",
        publisher: "Banco de España",
        url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/prestamopersonal/",
      },
      {
        title: "Tarjetas: formas de pago e intereses",
        publisher: "Banco de España",
        url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/serviciospago/tarjetas/",
      },
      {
        title: "Simulador de TAE de un préstamo personal",
        publisher: "Banco de España",
        url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/calculo_tae_prestamo_personal.html",
      },
    ],
    relatedSlugs: [
      "vivienda-2026-hipoteca-precio-presupuesto-espana",
      "ipc-inflacion-2026-presupuesto-ahorro-espana",
      "cuentas-remuneradas-vs-fondos-monetarios-fondo-emergencia",
    ],
  },
  {
    slug: "estafas-inversion-online-comprobar-entidad-cnmv",
    title: "¿Te prometen ganancias seguras? Cómo detectar una estafa de inversión",
    seoTitle: "Estafas de inversión: comprueba la entidad antes de invertir",
    seoDescription:
      "Señales de alarma, registros oficiales y pasos para protegerte de entidades no autorizadas y fraudes de inversión online en España.",
    excerpt:
      "Antes de transferir dinero, comprueba quién lo recibe. La CNMV publica advertencias sobre entidades no autorizadas y un registro para verificar firmas.",
    description:
      "Guía práctica para reconocer ofertas de inversión sospechosas, consultar los registros de la CNMV y reaccionar si ya has enviado dinero o datos.",
    category: "Seguridad financiera",
    publishedAt: "2026-10-14",
    readingTime: "6 min de lectura",
    toc: [
      { id: "senales", label: "Señales de alerta" },
      { id: "comprobar", label: "Comprueba quién ofrece la inversión" },
      { id: "protegerte", label: "Protege tus datos y tu dinero" },
      { id: "ya-pague", label: "Qué hacer si ya has pagado" },
    ],
    sections: [
      {
        id: "senales",
        heading: "Una promesa de rentabilidad segura merece una pausa",
        content: [
          "Desconfía de beneficios altos garantizados, presión para transferir hoy, ofertas «exclusivas» que solo llegan por redes o mensajería y explicaciones que no puedes verificar. También es una señal de alerta que te pidan pagar más dinero para liberar una supuesta ganancia o recuperar el capital.",
          "Una web cuidada, testimonios, capturas de una cuenta o el uso del nombre de un banco conocido no prueban que la oferta sea legítima. Los estafadores pueden copiar la identidad de entidades autorizadas; comprueba la dirección web, el teléfono y la razón social por separado usando los canales oficiales.",
        ],
      },
      {
        id: "comprobar",
        heading: "Verifica la entidad en los registros antes de enviar fondos",
        content: [
          "Busca la razón social exacta en el registro oficial de entidades autorizadas de la CNMV y revisa su buscador de advertencias. Comprueba que el dominio y los datos de contacto coincidan exactamente con los de la entidad registrada; un nombre parecido puede ser una firma clonada.",
          "La CNMV explica que sus advertencias informan sobre entidades que podrían operar sin autorización y que la lista de otras entidades no es exhaustiva. Por eso, no encontrar un nombre en la lista de advertidos no confirma que esté autorizado: verifica también el registro y consulta a la CNMV si no puedes aclararlo.",
        ],
      },
      {
        id: "protegerte",
        heading: "No compartas claves ni permitas que controlen tu dispositivo",
        content: [
          "No comuniques contraseñas, códigos de un solo uso ni datos completos de tarjeta por teléfono, correo o chat. No instales programas de acceso remoto porque alguien que dice ser asesor te lo pida. Nunca uses un enlace recibido para entrar en tu banco o cambiar datos de pago: abre tú mismo la aplicación o escribe la dirección conocida.",
          "Desconfía también de quien te aconseje pedir un préstamo o usar una tarjeta para invertir. No transfieras a una cuenta de otra persona ni aceptes recibir y reenviar dinero por cuenta de un supuesto intermediario. Conserva mensajes y documentos sin continuar la conversación ni enviar más fondos.",
        ],
      },
      {
        id: "ya-pague",
        heading: "Si ya has pagado, actúa cuanto antes",
        content: [
          "Llama inmediatamente a tu banco usando el teléfono oficial, explica que sospechas un fraude y pregunta si puede bloquear la operación, tarjeta o acceso comprometido. Cambia las claves desde un dispositivo seguro, conserva justificantes, números de cuenta, direcciones web y conversaciones, y denuncia los hechos ante Policía Nacional o Guardia Civil.",
          "Si se trata de una oferta de inversión, informa también a la CNMV. Para orientación sobre un incidente de ciberseguridad, INCIBE ofrece ayuda gratuita y confidencial en el 017. Ninguno de estos pasos garantiza recuperar el dinero, pero actuar pronto puede limitar daños y aportar pruebas útiles.",
        ],
      },
    ],
    sources: [
      {
        title: "Advertencias sobre entidades no autorizadas",
        publisher: "Comisión Nacional del Mercado de Valores",
        url: "https://www.cnmv.es/Portal/Advertencias.aspx?lang=es",
      },
      {
        title: "Buscador de entidades autorizadas",
        publisher: "Comisión Nacional del Mercado de Valores",
        url: "https://www.cnmv.es/Portal/Consultas/BusquedaPorEntidad.aspx?tipoBusqueda=ESI",
      },
      {
        title: "Tu Ayuda en Ciberseguridad: línea 017",
        publisher: "INCIBE",
        url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad",
      },
    ],
    relatedSlugs: [
      "cuentas-remuneradas-vs-fondos-monetarios-fondo-emergencia",
      "por-que-el-interes-compuesto-es-importante-y-por-que-deberias-empezar-joven",
      "pago-aplazado-bnpl-tarjeta-coste-real",
    ],
  },
  {
    slug: "elecciones-29n-2026-vivienda-que-puede-cambiar",
    title: "Elecciones del 29N: qué puede cambiar en vivienda en España",
    seoTitle: "29N y vivienda: propuestas del PP y qué falta por decidir",
    seoDescription:
      "Repasamos las propuestas de vivienda del PP tras el 29N y qué depende aún de pactos, leyes y su aplicación en cada comunidad autónoma.",
    excerpt:
      "El PP ganó las elecciones del 29N y negocia con Vox. Estas son sus principales propuestas de vivienda y lo que todavía no puede darse por hecho.",
    description:
      "Guía informativa sobre el resultado electoral, la negociación para formar Gobierno y las medidas de vivienda anunciadas por PP y Vox.",
    category: "Vivienda y actualidad",
    publishedAt: "2026-12-11",
    readingTime: "5 min de lectura",
    toc: [
      { id: "situacion", label: "Qué ha pasado tras el 29N" },
      { id: "propuestas", label: "Qué propone el PP en vivienda" },
      { id: "impacto", label: "Qué podría notar quien alquila o compra" },
      { id: "pendiente", label: "Qué falta para que cambie" },
    ],
    sections: [
      {
        id: "situacion",
        heading: "El resultado abre una negociación, no cambia las reglas de un día para otro",
        content: [
          "En las elecciones generales del 29 de noviembre de 2026, el PP obtuvo 132 escaños y Vox 52. La suma supera la mayoría absoluta del Congreso, pero el resultado por sí solo no convierte las propuestas electorales en leyes.",
          "A 11 de diciembre, PP y Vox han mantenido contactos y negocian la formación del Gobierno. Todavía deben acordar un programa y completar la investidura. Por eso conviene hablar de medidas anunciadas y posibles, no de cambios ya vigentes.",
        ],
      },
      {
        id: "propuestas",
        heading: "Las medidas de vivienda que ha planteado el PP",
        content: [
          "El programa del PP incluye construir un millón de viviendas, acelerar la disponibilidad de suelo y los permisos, y derogar la Ley de Vivienda de 2023. También plantea reducir del 10 % al 4 % el IVA de la primera vivienda nueva para menores de 40 años. Son compromisos programáticos: el resultado dependería de cómo se redacten y aprueben las normas, de los presupuestos y de la ejecución por las distintas administraciones.",
          "Vox también prioriza aumentar la oferta y modificar la normativa de vivienda. La negociación entre ambos partidos determinará qué medidas entran en un eventual acuerdo y con qué calendario. Sus posiciones no son automáticamente un programa de Gobierno compartido.",
        ],
      },
      {
        id: "impacto",
        heading: "Qué podría significar para inquilinos y compradores",
        content: [
          "Si se aprobara la rebaja del IVA anunciada, podría reducir el impuesto de compra para el grupo definido en la medida; no reduciría por sí sola el precio de todas las viviendas ni se aplicaría a los alquileres. El efecto final dependería de los requisitos, el tipo de inmueble y de cómo evolucionen los precios.",
          "Construir más viviendas puede ampliar la oferta con el tiempo, pero no garantiza una bajada inmediata de los alquileres. Importan la ubicación, el ritmo de construcción, el tipo de vivienda y el acceso a servicios y transporte. La derogación de la Ley de Vivienda también requeriría una decisión legislativa y podría afectar de manera distinta a cada zona.",
        ],
      },
      {
        id: "pendiente",
        heading: "Qué conviene vigilar ahora",
        content: [
          "Las señales concretas serán el acuerdo de investidura, la composición del Gobierno, los proyectos de ley y sus votaciones, y las partidas presupuestarias para vivienda. Hasta que se publiquen textos aprobados, no es posible calcular con seguridad el efecto sobre un alquiler, una hipoteca o una compraventa concreta.",
          "Para una decisión de vivienda, comprueba siempre la normativa vigente en tu comunidad y municipio. Este resumen explica propuestas políticas y no sustituye una revisión legal o financiera de una operación concreta.",
        ],
      },
    ],
    sources: [
      {
        title: "Resultados del 29N: PP, PSOE y Vox",
        publisher: "RTVE Noticias",
        url: "https://www.rtve.es/noticias/20261129/elecciones-2026-ultimo-escano-resultados/17321471.shtml",
      },
      {
        title: "Qué une y qué separa a PP y Vox para formar Gobierno",
        publisher: "RTVE Noticias",
        url: "https://www.rtve.es/noticias/20261207/vivienda-inmigracion-cambio-climatico-une-separa-a-pp-vox-para-formar-gobierno/17344405.shtml",
      },
      {
        title: "Propuestas de vivienda de los partidos para el 29N",
        publisher: "RTVE Noticias",
        url: "https://www.rtve.es/noticias/20261123/29n-vivienda-centro-campana-electoral-propuestas-partidos/17324085.shtml",
      },
    ],
    relatedSlugs: [
      "vivienda-2026-hipoteca-precio-presupuesto-espana",
      "pago-aplazado-bnpl-tarjeta-coste-real",
      "como-leer-una-nomina-en-espana-guia-explicativa-paso-a-paso",
    ],
  },
  {
    slug: "elecciones-29n-2026-sueldo-neto-irpf-que-puede-cambiar",
    title: "Elecciones del 29N: qué puede cambiar en tu sueldo neto e IRPF",
    seoTitle: "29N y nómina: propuestas del PP sobre IRPF y salarios",
    seoDescription:
      "Qué propone el PP para el IRPF, el salario mínimo y los trabajadores jóvenes, y por qué todavía no se puede traducir en una nómina nueva.",
    excerpt:
      "Una rebaja fiscal puede cambiar el neto, pero no equivale a una subida salarial. Repasamos las propuestas del PP y los pasos pendientes tras el 29N.",
    description:
      "Resumen de las propuestas electorales del PP que podrían afectar a la nómina, con atención a lo que está anunciado y lo que aún requiere acuerdos y aprobación.",
    category: "Nóminas y actualidad",
    publishedAt: "2026-12-11",
    readingTime: "5 min de lectura",
    toc: [
      { id: "resultado", label: "Resultado y formación de Gobierno" },
      { id: "irpf", label: "Propuestas sobre IRPF" },
      { id: "salarios", label: "Salario mínimo y sueldos" },
      { id: "cuando", label: "Cuándo podría notarse" },
    ],
    sections: [
      {
        id: "resultado",
        heading: "El cambio político aún no es un cambio en la nómina",
        content: [
          "El PP fue la lista más votada en las elecciones generales del 29N y obtuvo 132 diputados. Vox consiguió 52 escaños; ambos partidos negocian la formación del Gobierno. El resultado parlamentario abre la posibilidad de un cambio de políticas, pero las medidas del programa aún no son normas en vigor.",
          "La nómina depende de reglas estatales, cotizaciones, circunstancias personales y normativa autonómica. Una propuesta electoral no permite afirmar hoy que una persona cobrará una cantidad concreta más el próximo mes.",
        ],
      },
      {
        id: "irpf",
        heading: "Qué ha propuesto el PP sobre el IRPF",
        content: [
          "El programa del PP plantea reducir el IRPF de rentas medias y bajas, elevar mínimos personales y familiares y establecer que quien cobre el salario mínimo no pague IRPF. También propone una rebaja progresiva durante los primeros años de tributación para jóvenes de 18 a 35 años.",
          "Una menor retención puede aumentar el neto mensual, pero la retención es un anticipo del impuesto anual: el resultado final depende de la declaración y de la situación fiscal. Para estimar el efecto real harían falta los tramos, límites y fechas concretos de una ley aprobada.",
        ],
      },
      {
        id: "salarios",
        heading: "Una rebaja fiscal no es lo mismo que una subida de sueldo",
        content: [
          "El programa popular propone que el salario mínimo se actualice mediante diálogo social y que quienes lo perciban queden exentos de IRPF. Eso afecta a la tributación prevista, pero no fija por sí mismo una subida general del salario bruto ni determina cuánto acordarán empresas y trabajadores en convenios.",
          "La evolución del salario bruto también depende del SMI que se apruebe, de los convenios colectivos, de la productividad y de los acuerdos de cada sector. Por eso, para comparar ofertas de trabajo conviene mirar el bruto anual, el número de pagas y los conceptos salariales, además del neto estimado.",
        ],
      },
      {
        id: "cuando",
        heading: "Qué tiene que ocurrir antes de ver un cambio",
        content: [
          "Primero debe cerrarse la investidura y conocerse el acuerdo de Gobierno. Después, una reforma fiscal tendría que aprobarse y publicarse, con sus umbrales, calendario y reglas transitorias. Los cambios del SMI siguen además su propio proceso de diálogo y aprobación.",
          "Hasta entonces, usa la calculadora como una estimación con los parámetros actuales y consulta una nómina real cuando se publiquen cambios oficiales. No conviene ajustar un presupuesto familiar contando de antemano con una rebaja fiscal que aún no está aprobada.",
        ],
      },
    ],
    sources: [
      {
        title: "Programa electoral del PP: resultados y propuestas para el 29N",
        publisher: "RTVE Noticias",
        url: "https://www.rtve.es/noticias/20261110/programa-pp-elecciones-generales-2026/17307361.shtml",
      },
      {
        title: "Propuestas económicas del 29N: empleo, SMI e impuestos",
        publisher: "Europa Press",
        url: "https://www.europapress.es/economia/macroeconomia-00338/noticia-propuestas-economicas-29n-propone-cada-partido-vivienda-impuestos-pensiones-empleo-energia-turismo-20261128085954.html",
      },
      {
        title: "PP y Vox reconocen contactos para negociar la investidura",
        publisher: "RTVE Noticias",
        url: "https://www.rtve.es/noticias/20261202/pp-vox-reconocen-contactos-apelan-discrecion-negociacion-tenemos-buscar-formula/17340446.shtml",
      },
    ],
    relatedSlugs: [
      "como-leer-una-nomina-en-espana-guia-explicativa-paso-a-paso",
      "retenciones-de-irpf-en-2026-tabla-de-tramos-y-como-te-afectan",
      "diferencia-entre-12-y-14-pagas-cual-te-conviene-mas",
    ],
    cta: { label: "Calcular mi sueldo neto", href: "/" },
  },
];
