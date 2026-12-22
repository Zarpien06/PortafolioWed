import { translator } from './content.js'

export function notes(lang) {
  const t = translator(lang)
  return [
    {
      id: 'note-flutter-sqlite',
      title: t(
        'Cómo sincronizar traspasos con Flutter y SQLite',
        'Syncing transfers with Flutter and SQLite',
      ),
      tag: 'Flutter · SQLite',
      intro: t(
        'En la FILBo, perder la señal no debería detener el traslado de libros entre stands. La clave es distinguir lo guardado de lo sincronizado.',
        'At the Bogotá International Book Fair, losing signal should not stop book transfers between stands. What matters is distinguishing saved records from synced ones.',
      ),
      parts: [
        [
          t('Una confirmación, dos momentos', 'One confirmation, two stages'),
          t(
            'Imagina que envío tres libros del stand A al B. Al confirmar, el dispositivo guarda el movimiento en SQLite. Puedo entregar un comprobante aunque la red siga caída. La pantalla indica que el envío está pendiente.',
            'Imagine sending three books from stand A to B. After confirmation, the device saves the transfer in SQLite. I can issue a receipt while the network is down. The screen shows that the transfer is pending.',
          ),
        ],
        [
          t('¿Y si se pierde la respuesta?', 'What if the reply gets lost?'),
          t(
            'Que el dispositivo no reciba una respuesta no significa que el servidor haya rechazado el envío. Para poder reintentar, conviene asignar una referencia estable a cada movimiento y comprobarla al recibirlo. El estado cambia a sincronizado solo después de la confirmación.',
            'A missing reply does not mean the server rejected the transfer. To make retries safe, give the transfer a stable reference and check that reference on arrival. Mark it as synced only after confirmation.',
          ),
        ],
        [
          t('La prueba que me interesa', 'The test that matters to me'),
          t(
            'Registro un traspaso sin señal, cierro la aplicación y la abro otra vez. El movimiento debe seguir pendiente. Cuando vuelve la red, compruebo que quede un solo registro y que reimprimir el comprobante no genere otro.',
            'I record a transfer offline, close the app and reopen it. The transfer should still be pending. Once I reconnect, I check for a single record and make sure reprinting a receipt does not create another one.',
          ),
        ],
      ],
      project: 'traspasos',
    },
    {
      id: 'note-ollama-qwen',
      title: t(
        'Cómo reviso documentación generada con IA local',
        'How I review documentation written with local AI',
      ),
      tag: 'Ollama · Qwen',
      intro: t(
        'Uso Qwen con Ollama para preparar un borrador. Una regla de descuento muestra por qué compruebo los ejemplos antes de aceptar el texto.',
        'I use Qwen with Ollama to draft documentation. A discount rule illustrates why I check examples before accepting the text.',
      ),
      parts: [
        [
          t('Primero delimito la regla', 'First, define the rule'),
          t(
            'En la demo del portafolio hay tres títulos. El descuento solo se activa al elegir los tres. Describirlo como «un libro gratis por cada tres» sugeriría que se pueden combinar cantidades arbitrarias, algo que este ejemplo no permite.',
            'My portfolio demo offers three titles. The discount only applies when all three are selected. Saying “one free book for every three” would imply arbitrary quantities, which the example does not support.',
          ),
        ],
        [
          t('Qué le pido al modelo', 'What I ask the model'),
          t(
            'Le doy un ejemplo pequeño y ficticio. Le pido que describa las entradas, la salida, los casos límite y lo que el código no permite determinar. Si propone una regla que no aparece en el ejemplo, la dejo fuera.',
            'I provide a small fictional example. I ask for inputs, outputs, edge cases and anything the code cannot establish. If the model proposes a rule the example does not contain, I leave it out.',
          ),
        ],
        [
          t('La comprobación manual', 'The manual check'),
          t(
            'Órbita y Marea suman $97.000 COP. Al añadir Cumbre, el subtotal sube a $133.000 y el descuento es de $36.000. El total sigue en $97.000. Compruebo también qué pasa al quitar un título. Así la documentación explica por qué el valor final puede quedarse igual.',
            'Órbita and Marea cost COP 97,000 together. Adding Cumbre raises the subtotal to COP 133,000 and applies a COP 36,000 discount. The total stays at COP 97,000. I also check what happens when a title is removed, so the documentation can explain why a total sometimes stays the same.',
          ),
        ],
      ],
      project: 'pos',
    },
    {
      id: 'note-qa',
      title: t('Qué reviso antes de publicar una demo', 'What I check before publishing a demo'),
      tag: t('Calidad · Privacidad', 'Quality · Privacy'),
      intro: t(
        'Una demo de un sistema interno debe explicar una decisión técnica sin revelar datos de clientes, equipos ni operaciones.',
        'A demo inspired by internal software should explain a technical decision without exposing customer, equipment or operational data.',
      ),
      parts: [
        [
          t('Separar el ejemplo del sistema', 'Separate the example from the system'),
          t(
            'Para este portafolio recreé una caja con tres libros ficticios. El interruptor solo cambia una variable del simulador. La cola y el destino viven en la misma pestaña, así que se puede explorar el flujo sin credenciales ni conexiones a servicios de la empresa.',
            'For this portfolio I recreated a register with three fictional books. The switch only changes a variable in the simulator. Both the queue and the destination live in the same tab, so the flow needs no credentials or company services.',
          ),
        ],
        [
          t('Revisar lo que recibe el visitante', 'Review what visitors receive'),
          t(
            'Uso Gitleaks como apoyo en la revisión de código. También leo los documentos, los textos de las imágenes, los enlaces y los metadatos que acabarán en la web. El archivo que más me interesa revisar es el que realmente se descarga.',
            'I use Gitleaks to support code review. I also read the documents, image text, links and metadata that will reach the website. The file I care most about checking is the one a visitor actually downloads.',
          ),
        ],
        [
          t('Probar un fallo concreto', 'Test a specific failure'),
          t(
            'En la demo registro dos ventas sin conexión. Espero dos pendientes y cero sincronizadas. Al reconectar, las cantidades se invierten. Al reenviar el último recibo, el contador debe permanecer en dos. Un resultado que se pueda repetir hace más útil la demostración.',
            'In the demo I record two offline sales. I expect two pending and zero synced. Reconnecting should reverse those counts. After resending the last receipt, the count must stay at two. A repeatable result makes the demonstration more useful.',
          ),
        ],
      ],
      project: 'pos',
    },
  ]
}
