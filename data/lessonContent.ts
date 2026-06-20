import { Lesson } from '../types';

export const LESSON: Lesson = {
  id: 'fin-educacion-ch7',
  title: 'Clase 7: El Fin de la Educación Teológica',
  subtitle: '“Y él mismo constituyó a unos… maestros, a fin de perfeccionar a los santos para la obra del ministerio, para la edificación del cuerpo de Cristo.” – Efesios 4:11-12',
  totalSlides: 17,
  slides: [
    {
      id: 'slide-1',
      type: 'intro',
      title: 'Clase 7: El Fin de la Educación Teológica',
      subtitle: 'Efesios 4:11-12',
      content: '“Y él mismo constituyó a unos… maestros, a fin de perfeccionar a los santos para la obra del ministerio, para la edificación del cuerpo de Cristo.”',
      visual: { type: 'image', source: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop', position: 'background' }
    },
    {
       id: 'slide-2',
       type: 'hotspot-v2',
       title: 'Una Lección en MINTS',
       subtitle: 'El impacto de la formación: El fin colectivo de la educación teológica',
       content: 'En junio de 2016, participé en una de las graduaciones más numerosas del Seminario Internacional de Miami (MINTS) en El Salvador. Allí comprendí que el fin de la educación teológica es colectivo.',
       hotspots: [
         {
           title: 'El Desafío: El testimonio que impactó',
           text: 'Un pastor local agradeció por la formación de dos de sus miembros.',
           longContent: 'Un pastor local se acercó tras la graduación para agradecer profundamente por la capacitación de dos líderes de su congregación. Su gratitud reveló el impacto potencial del ministerio educativo, incluso en momentos de crisis personal severa.',
           image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600&auto=format&fit=crop'
         },
         {
           title: 'El Alcance: El impacto colectivo',
           text: 'La formación de dos hombres resultó beneficiando a toda la congregación.',
           longContent: 'El pastor explicó: "la formación de estos dos hombres ha impactado a toda nuestra congregación", confirmando que habiendo perfeccionado la vida y el ministerio de estos líderes, todos recibieron el beneficio. Confirmé que el ministerio de la enseñanza debe tener aspiraciones claras y colectivas.',
           image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop'
         }
       ],
       visual: { type: 'image', source: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600&auto=format&fit=crop', position: 'background' }
    },
    {
       id: 'slide-3',
       type: 'image-comparison-slider',
       title: 'La Aspiración Correcta',
       subtitle: 'Discipulado vs Academia',
       question: '¿Qué diferencia visual observas entre el proceso de construcción y el resultado final, y qué nos dice esto sobre nuestro propio desarrollo espiritual?',
       comparisonImages: {
         beforeImage: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/15369baf-3581-4a2a-a625-59aa5fdf80a6_rw_1920.jpeg?h=3f370ac686b6328fb71a06eadec82b50',
         afterImage: 'https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/f126555b-3929-4d9d-a542-b6d86f4b3e5f_rw_1920.jpeg?h=6612e1e9ac1bd8695e842042a60a7aba'
       },
       visual: { type: 'image', source: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop', position: 'background' }
    },
    {
       id: 'slide-4',
       type: 'interactive-reveal',
       title: 'Definiendo Perfeccionar',
       subtitle: 'KATARTISMON (Efesios 4:12)',
       interaction: {
         type: 'grid-cards',
         revealItems: [
           { title: 'Excelencia', text: 'Acabar enteramente una obra, dándole el mayor grado posible de acabados.', icon: 'CheckCircle', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH5rFCgvKeXWwD2gEndumUD922WEnFw-Sz7Q&s' },
           { title: 'Equipar', text: 'Proveer el equipo necesario para todos los santos.', icon: 'Shield', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTWMvgCY2JfjvGjWlU4LbG939X7ivkSrRwmg&s' },
           { title: 'Capacitar', text: 'Hacer que se esté listo para el propósito asignado.', icon: 'UserPlus', image: 'https://staffadvantix.com/wp-content/uploads/2024/11/Capture_2_1200x635-4.jpg' }
         ]
       },
       visual: { type: 'image', source: 'https://ceas.cl/wp-content/uploads/2023/07/excelencia.png', position: 'background' }
    },
    {
       id: 'slide-5',
       type: 'keynote-grid',
       title: 'Argumento del Perfeccionamiento',
       subtitle: 'Las Tres C explicativas (y una meta)',
       keynoteItems: [
         { title: 'Conducta', text: 'Elegidos para una vida distinta (andar como digno).', longContent: 'El apóstol Pablo exhorta a andar como es digno de la vocación. Implica vivir de manera congruente con el llamado divino, tomando el nombre de Cristo y viviendo bajo los valores del Reino.', icon: 'Footprints' },
         { title: 'Confesión', text: 'Bases inamovibles de la fe cristiana.', longContent: 'La fe cristiana es confesional. Se basa en una armonía de creencia y práctica, donde confesar a Cristo implica que Él gobierna todo lo que somos, sabemos y hacemos.', icon: 'BookOpenText' },
         { title: 'Concesión', text: 'Gracia recibida (dones) para edificar al cuerpo.', icon: 'Gift', longContent: 'Cada creyente ha recibido gracia (dones, talentos, capacidades) para edificar a los demás. Esta gracia requiere perfeccionamiento para la eficaz edificación del cuerpo de Cristo.' },
         { title: 'La Meta', text: 'Perfeccionar a los santos.', icon: 'CheckCircle', longContent: 'El fin último de toda la labor docente y la educación teológica bíblica es equipar y capacitar a los santos para ejercer su propósito asignado por Dios, llegando a la madurez espiritual.' }
       ],
       visual: { type: 'image', source: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop', position: 'background' }
    },
    {
       id: 'slide-6',
       type: 'visual-info',
       title: 'La Conducta del Creyente',
       subtitle: 'Práctica de la Fe',
       content: 'El apóstol Pablo nos enseña que los santos deben ser perfeccionados porque la fe cristiana no es retórica.',
       bullets: [
        'La enseñanza no acaba en el aula.',
        'El sermón se completa al vivirlo.',
        'Nadie puede imitar a Cristo sin ser perfeccionado en el conocimiento de Dios.'
       ],
       visual: { type: 'image', source: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=600&auto=format&fit=crop', position: 'background' }
    },
    {
       id: 'slide-7',
       type: 'image-carousel',
       title: 'Confesión de Fe (Pistis)',
       subtitle: 'Saber y Creer',
       carouselItems: [
        { title: 'Conocer', text: 'La base del saber cristiano. El conocimiento no es un fin en sí mismo, sino la piedra angular que permite una comunión más profunda con nuestro Creador, permitiendo que la Verdad guíe cada aspecto de nuestra existencia.', image: 'https://www.ecommercenews.pe/wp-content/uploads/2017/09/conocer-al-cliente.png' },
        { title: 'Creer', text: 'La respuesta de confianza en Dios. Más que una aceptación intelectual, creer es un compromiso total del corazón, donde nuestra voluntad se rinde a la soberanía de Dios, actuando con convicción incluso en la incertidumbre.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHS5XdrZNlwHG33Mxg3HhevZd5IaYPRgz2aQ&s' },
        { title: 'Saber que es Creer', text: 'Conocer a Dios es creer en Dios. Esta es la síntesis de la vida cristiana: un saber que transforma y una fe que se fundamenta en la realidad revelada, donde la práctica de la piedad es el resultado inevitable.', image: 'https://i.ytimg.com/vi/mJA1W7-_AKg/maxresdefault.jpg' }
       ],
       visual: { type: 'image', source: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=600&auto=format&fit=crop', position: 'background' }
    },
    {
       id: 'slide-8',
       type: 'interactive-reveal',
       title: 'Concesión de Dones',
       subtitle: 'Servicio al Cuerpo',
       interaction: {
         type: 'grid-cards',
         revealItems: [
           { title: 'Es Gracia', text: 'No es opción, es para edificar.',  image: 'https://matrimoniosnazaret.com/wp-content/uploads/2021/04/fiesta_misericordia.jpg' },
           { title: 'El Llamado', text: 'Requiere preparación teológica formal.',  image: 'https://www.ambatonews.com/wp-content/uploads/2026/02/El-llamado-de-Dios-nuestra-respuesta.jpg' }
         ]
       },
       visual: { type: 'image', source: 'https://images.unsplash.com/photo-1555597673-b21d5c9d4693?q=80&w=600&auto=format&fit=crop', position: 'background' }
    },
    {
       id: 'slide-9',
       type: 'chapter-layout',
       chapterLayout: {
          title: 'EL ENFOQUE: "PROCESO"',
          headerImage: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=600&auto=format&fit=crop',
          icon: 'Network',
          bodyText: 'Bíblicamente, entendemos el proceso como una labor colectiva y sagrada. No es un método humanista individualista, sino que está enfocado hacia los demás (edificio: cuerpo de Cristo), desplazando el beneficio propio por la edificación común.'
        },
        visual: { type: 'image', source: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=600&auto=format&fit=crop', position: 'background' }
     },
    {
       id: 'slide-10',
       type: 'visual-info',
       title: '¿Qué es Enseñar?',
       subtitle: 'Ayudar a otros a aprender',
       content: 'El énfasis está en el alumno, no en el maestro. De corazón a corazón, para transformar vidas.',
       visual: { type: 'image', source: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlYRf1V4M0pa9q2hM2zCnd6_NUebWmFrS-iA&s', position: 'background' }
    },
    {
       id: 'slide-11',
       type: 'interactive-reveal',
       title: 'Las 3 A del Aprendizaje',
       subtitle: 'Proceso Cognitivo',
       interaction: {
         type: 'grid-cards',
         revealItems: [
           { title: 'Análisis', text: 'Procesar y organizar la información.', longContent: 'La información recibida es procesada por nuestro cerebro, minuciosamente organizada y finalmente relacionada con la información que previamente poseemos para construir un conocimiento fundamentado.',  image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR13G18r7sykmN-gUbUxEzJlbdPAY3YE_NTLA&s' },
           { title: 'Asimilación', text: 'Evaluar importancia y retener.', longContent: 'La información analizada es evaluada con base a su importancia. Lo que no es útil se desecha; lo relevante queda en la memoria, sirviendo como criterio para tomar decisiones sabias basadas en la verdad.',  image: 'https://chvmpionmind.com/wp-content/uploads/2024/05/Analisis-de-datos.jpeg' },
           { title: 'Aplicación', text: 'Aplicar diariamente y actuar.', longContent: 'El aprendizaje se consuma en la acción. La asimilación nos conduce a la aplicación diaria. Todo el proceso es dirigido en la vida del creyente por el Espíritu Santo (I Corintios 2:10-14), quien nos ayuda a enseñar y recordar (Juan 14:26).',  image: 'https://cdn.hinative.com/attached_images/81956/b8b9ab040eeaf718689408193864b40af1487ae4/large.jpg?1490395156' }
         ]
       },
       visual: { type: 'image', source: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=600&auto=format&fit=crop', position: 'background' }
    },
    {
       id: 'slide-12',
       type: 'interactive-reveal',
       title: 'Las 3 R del Aprendizaje',
       subtitle: 'Continuidad',
       interaction: {
         type: 'grid-cards',
         revealItems: [
           { title: 'Repasar', text: 'Prevenir el olvido.', longContent: 'Este ejercicio nos protege de uno de los más graves peligros humanos y es el olvido. La Biblia informa que Dios previno a su pueblo del olvido (Deuteronomio 4:23; 6:12; 8:11) y demandó utilizar el repaso (Deuteronomio 6:7) para el aprendizaje. Cuando repasamos proveemos condiciones para que la Palabra de Dios se perpetúe en nosotros.', image: 'https://www.educalive.com/blog/wp-content/uploads/2022/10/Repasar_No_Olvidar_Estudiado-1.webp' },
           { title: 'Retener', text: 'Fruto permanente.', longContent: 'Este ejercicio garantiza que el repaso deje un fruto permanente. Muchas cosas requieren la retención; por ejemplo: la instrucción (I Corintios 11:2), la predicación (I Corintios 15:2), la doctrina (II Tesalonicenses 2:15), lo bueno (I Tesalonicenses 5:21), la confianza (Hebreos 3:14). Además, en el ámbito práctico ministerial hemos recibido el gran compromiso de ser “retenedores” de la Palabra (Tito 1:9) para exhortar y convencer.', image: 'https://media.licdn.com/dms/image/v2/C4E12AQEMydrgcjUzdQ/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1594573748483?e=2147483647&v=beta&t=UEWbddGTX1dDBf8nDhTao5578SL5oTmvyZ_7w6oqpx4'},
           { title: 'Reproducir', text: 'Dar de gracia lo recibido.', longContent: 'Este ejercicio permite que todo aquello que hemos retenido pueda ser compartido, y al hacerlo, el cerebro es forzado a procesar los datos que ha recibido. No debemos olvidar que el perfeccionamiento es una obra de gracia, y por tanto, se nos demanda dar de gracia también (Mateo 10:8). Debemos ir y reproducir lo aprendido.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFGHA1xNsiE-cl6MAlKsuHGyo0kiLIFD5pMQ&s' }
         ]
       },
       visual: { type: 'image', source: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=600&auto=format&fit=crop', position: 'background' }
    },
    {
        id: 'slide-14',
        type: 'quiz',
        title: 'Repaso 1',
        subtitle: 'Sobre el perfeccionamiento',
        content: '¿Bíblicamente, qué significa perfeccionar (katartismon)?',
        interaction: {
            type: 'multiple-choice',
            options: [
                { id: '1', label: 'Terminar una obra básica.', feedback: 'Incorrecto.', isCorrect: false },
                { id: '2', label: 'Equipar y capacitar para el propósito asignado.', feedback: '¡Correcto!', isCorrect: true },
                { id: '3', label: 'Solo dar información.', feedback: 'Incorrecto.', isCorrect: false }
            ]
        }
    },
    {
        id: 'slide-15',
        type: 'quiz',
        title: 'Repaso 2',
        subtitle: 'Sobre el fin de la educación',
        content: '¿Cuál es el fin de la educación teológica?',
        interaction: {
            type: 'multiple-choice',
            options: [
                { id: '1', label: 'El beneficio personal.', feedback: 'Incorrecto.', isCorrect: false },
                { id: '2', label: 'La edificación del cuerpo de Cristo.', feedback: '¡Correcto!', isCorrect: true },
                { id: '3', label: 'Obtener un título académico.', feedback: 'Incorrecto.', isCorrect: false }
            ]
        }
    },
    {
        id: 'slide-16',
        type: 'quiz',
        title: 'Repaso 3',
        subtitle: 'Sobre el aprendizaje',
        content: '¿Cuáles son las 3 A del aprendizaje?',
        interaction: {
            type: 'multiple-choice',
            options: [
                { id: '1', label: 'Análisis, Asimilación, Aplicación.', feedback: '¡Correcto!', isCorrect: true },
                { id: '2', label: 'Amor, Amistad, Ayuda.', feedback: 'Incorrecto.', isCorrect: false },
                { id: '3', label: 'Aprender, Actuar, Avanzar.', feedback: 'Incorrecto.', isCorrect: false }
            ]
        }
    },
    {
        id: 'slide-17',
        type: 'quiz',
        title: 'Repaso 4',
        subtitle: 'Sobre la conducta',
        content: '¿Por qué la fe cristiana exige conducta?',
        interaction: {
            type: 'multiple-choice',
            options: [
                { id: '1', label: 'Para parecer buenos.', feedback: 'Incorrecto.', isCorrect: false },
                { id: '2', label: 'Porque la fe no es retórica, sino práctica.', feedback: '¡Correcto!', isCorrect: true },
                { id: '3', label: 'Para cumplir reglas.', feedback: 'Incorrecto.', isCorrect: false }
            ]
        }
    },
    {
      id: 'slide-18',
      type: 'intro',
      title: '¡Felicidades!',
      subtitle: 'Completaste la Clase 7',
      content: 'Has concluido con éxito el estudio sobre "El Fin de la Educación Teológica". Que este conocimiento impacte tu vida y ministerio.',
      visual: { type: 'image', source: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop', position: 'background' }
    }
  ]
};
