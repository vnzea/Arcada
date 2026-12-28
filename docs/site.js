// Site do Arcada: a língua (o inglês, que vem na página, ou uma das outras seis línguas do Arcada), os temas e o botão de
// descarregar (a última versão do GitHub).
//
// (20/12, à noite) O site abre em inglês para toda a gente; a escolha de outra língua fica guardada neste browser. Um
// endereço com ?lang=pt (ou es, fr, de, zh, ja) abre já nessa língua. Os nomes dos temas também se traduzem.
(() => {
  'use strict';

  // as línguas, pela ordem da lista: o código, o lang da página e o título da página
  const LANGS = {
    en: { tag: 'en', title: 'Arcada — the ultimate suite for PC gaming' },
    pt: { tag: 'pt-PT', title: 'Arcada — a suite definitiva para PC gaming' },
    es: { tag: 'es', title: 'Arcada — la suite definitiva para jugar en PC' },
    fr: { tag: 'fr', title: 'Arcada — la suite ultime pour jouer sur PC' },
    de: { tag: 'de', title: 'Arcada — die ultimative Suite für PC-Gaming' },
    zh: { tag: 'zh-Hans', title: 'Arcada — PC 游戏的终极套件' },
    ja: { tag: 'ja', title: 'Arcada — PC ゲームのための究極のスイート' },
  };

  // os textos das outras línguas (o inglês é o que vem na página e fica guardado para voltar a ele)
  const T = {
    pt: {
      'skip': 'Saltar para o conteúdo',
      'navLabel': 'Secções',
      'nav.features': 'Funcionalidades',
      'nav.themes': 'Temas',
      'nav.privacy': 'Privacidade',
      'nav.download': 'Descarregar',
      'langLabel': 'Língua',
      'hero.title': 'A suite definitiva para PC gaming',
      'hero.lead': 'O Arcada junta numa biblioteca os jogos de todas as tuas plataformas, launchers e emuladores. Completamente grátis e sem anúncios.',
      'cta.download': 'Descarregar para Windows',
      'cta.meta': 'Windows 10 e 11, 64 bits',
      'stores.title': 'Uma biblioteca, todos os jogos',
      'stores.p1': 'Liga as tuas contas e o Arcada trata do resto.',
      'stores.list': 'Steam, Epic Games, GOG, Xbox e PC Game Pass, Ubisoft Connect, EA app, Battle.net, Riot, Rockstar, Emuladores.',
      'stores.p2': 'Instala os jogos diretamente pelo Arcada e deixa os launchers de lado.',
      'alt.library': 'A Biblioteca do Arcada, com as capas dos jogos em grelha',
      'game.title': 'Cada jogo com a sua página',
      'game.p': 'Descrição, conquistas, integração do HowLongToBeat, DLCs, críticas, guias e notícias. Integração do IGDB, SteamGridDB e LaunchBox Games Database.',
      'alt.game': 'A página de um jogo, com as horas jogadas, as conquistas e a descrição',
      'themes.title': 'Personaliza à tua medida',
      'themes.p': 'O Arcada conta com 9 temas diferentes e 11 estilos que são intercambiáveis entre si, disponibilizando 99 maneiras diferentes de usufruíres da aplicação ao teu gosto.',
      'themes.tabs': 'Temas',
      'trio.title': 'Notícias, Lançamentos e Loja',
      'trio.news.t': 'Notícias',
      'trio.news.p': 'As últimas notícias, novidades e análises do mundo dos videojogos, tecnologia e entretenimento.',
      'trio.releases.t': 'Lançamentos',
      'trio.releases.p': 'O calendário com os próximos lançamentos, com a tua lista de desejos e os jogos grátis por tempo limitado em destaque.',
      'trio.shop.t': 'Loja',
      'trio.shop.p': 'Procura e compara os preços dos jogos.',
      'alt.news': 'A página Notícias',
      'alt.releases': 'O calendário dos Lançamentos',
      'alt.shop': 'A Loja, com os preços de várias lojas lado a lado',
      'tv.title': 'Modo TV',
      'tv.p': 'Para afastar o teclado e rato, pegar no comando e relaxar. Ecrã inteiro com navegação focada para uso de comando no sofá.',
      'alt.tv': 'O modo TV, com botões do comando no rodapé',
      'more.title': 'Mais funcionalidades do Arcada',
      'more.time.t': 'Conta o tempo',
      'more.time.p': 'Em cada sessão e em cada jogo, o tempo de jogo é contabilizado e incorporado nas estatísticas.',
      'more.order.t': 'Organiza à tua medida',
      'more.order.p': 'Favoritos, coleções, progresso do jogo, notas e jogos ocultos, com filtros e pesquisa.',
      'more.free.t': 'Jogos grátis e demos',
      'more.free.p': 'Procura demos e jogos grátis que ainda não tens na biblioteca e adiciona-os diretamente pelo Arcada.',
      'more.lang.t': 'Sete idiomas',
      'more.lang.p': 'Português, Inglês, Espanhol, Francês, Alemão, Chinês simplificado e Japonês.',
      'privacy.title': 'Seguro e privado',
      'privacy.p1': 'O Arcada não tem contas próprias, anúncios nem estatísticas de utilização.',
      'privacy.p2': 'A biblioteca, as sessões, as definições e as imagens ficam guardadas localmente no teu computador.',
      'privacy.p3': 'São usadas cópias de segurança para levar os dados do teu Arcada para outro computador: são ficheiros teus, nada é partilhado online.',
      'privacy.more': 'O que sai do teu computador, e para onde',
      'foot.privacy': 'Privacidade',
      'pp.title': 'Privacidade — Arcada',
      'pp.h1': 'Privacidade',
      'pp.back': 'Voltar ao site do Arcada',
      'pp.intro': 'O Arcada não tem contas próprias, anúncios nem estatísticas de utilização. Esta página diz o que fica no teu computador, o que sai dele, para onde vai e porquê.',
      'pp.local.h': 'O que fica no teu computador',
      'pp.local.p1': 'A biblioteca, os tempos de jogo, as coleções, as notas, as definições, as imagens e o registo de atividade ficam na tua pasta de utilizador do Windows (%APPDATA%\\Arcada). As cópias de segurança são ficheiros teus, em Documentos\\Arcada\\Backups.',
      'pp.local.p2': 'Quando inicias sessão numa loja dentro do Arcada, fazes isso na página da própria loja. O Arcada guarda a sessão que essa página cria, não a tua palavra-passe; fica no teu computador, cifrada pelo Windows, e só serve para falar com essa loja.',
      'pp.local.p3': 'Ao desinstalar, o Arcada pergunta se também queres apagar estes dados. As cópias de segurança e os teus jogos nunca são apagados.',
      'pp.service.h': 'O que passa pelo serviço do Arcada',
      'pp.service.p1': 'Para as capas, as descrições e os preços funcionarem sem te pedir chaves de API, alguns pedidos passam por um pequeno serviço que o autor do Arcada mantém na Cloudflare, e que os encaminha:',
      'pp.service.l1': 'os nomes dos jogos da tua biblioteca, e dos que abres na Loja, vão para o IGDB e o SteamGridDB (capas, descrições, géneros) e para a IsThereAnyDeal (preços noutras lojas);',
      'pp.service.l2': 'as descrições de jogos que precisam de tradução vão para um modelo de tradução da Cloudflare;',
      'pp.service.l3': 'os relatórios de problemas, só quando envias um: o que escreveste, as imagens que juntaste (até três), um resumo técnico curto (versões do Arcada e do Windows, tema, língua, número de jogos, tamanho do ecrã) e, se não desmarcares, as últimas linhas do registo de atividade, sem o teu nome de utilizador do Windows. Os relatórios são entregues num canal privado do Discord do autor.',
      'pp.service.p2': 'O serviço não tem base de dados e não guarda registo de quem pediu o quê. Como qualquer servidor, recebe o teu endereço IP em cada pedido. Uma descrição traduzida pode ficar em cache até 30 dias (só o texto), e um contador por endereço IP fica guardado 10 minutos para limitar quantos relatórios se podem enviar. A Cloudflare, o IGDB, o SteamGridDB, a IsThereAnyDeal e o Discord tratam o que recebem segundo as políticas de privacidade deles.',
      'pp.direct.h': 'O que o Arcada pede diretamente a outros sites',
      'pp.direct.p1': 'Tudo o resto vem diretamente da origem, como um browser o pediria. Cada um destes recebe o teu endereço IP e aplica a política de privacidade dele:',
      'pp.direct.l1': 'as lojas e os lançadores que usas (Steam, Epic Games, GOG, Xbox, Ubisoft, Battle.net e os outros): os catálogos e os preços públicos e, nas contas que ligares, a tua biblioteca, os tempos de jogo e as conquistas;',
      'pp.direct.l2': 'os sites de notícias, o YouTube e o Vimeo: as listas de notícias, os artigos que abres e os vídeos que vês;',
      'pp.direct.l3': 'os sites de informação sobre jogos (Wikipédia, HowLongToBeat, LaunchBox, GamerPower) e de comparação de preços (DLCompare): datas de lançamento, duração dos jogos, detalhes, jogos grátis e os preços do jogo que abres;',
      'pp.direct.l4': 'o GitHub: para procurar e descarregar as atualizações do Arcada.',
      'pp.none.h': 'O que o Arcada não faz',
      'pp.none.p': 'Não tem publicidade, estatísticas de utilização nem relatórios de erros automáticos. O Arcada não vende os teus dados, e o que envia serve só para o que esta página descreve.',
      'pp.contact.h': 'Quem faz o Arcada e como entrar em contacto',
      'pp.contact.p': 'O Arcada é um projeto pessoal, publicado no GitHub. Para perguntas sobre privacidade, ou para pedir que um relatório que enviaste seja apagado, abre um pedido (issue) na página do projeto no GitHub. Os pedidos são públicos: não escrevas lá dados pessoais.',
      'pp.contact.link': 'Abrir a página do projeto no GitHub',
      'pp.updated': 'Última atualização: 28 de dezembro de 2026.',
      'alt.stats': 'As Estatísticas, com as horas por semana e os dias de jogo do último ano',
      'dl.title': 'Descarrega o Arcada',
      'dl.beta': 'O Arcada está em versão beta: ainda está em testes e vai mudando.',
      'dl.smartscreen': 'O instalador ainda não tem assinatura digital, por isso o Windows pode mostrar «O Windows protegeu o seu PC». Carrega em Mais informações e depois em Executar mesmo assim.',
      'dl.updates': 'Depois de instalado, atualiza-se sozinho.',
      'dl.all': 'Todas as versões no GitHub',
      'foot.trademarks': 'O Arcada não tem ligação a nenhuma das lojas. Steam, Epic Games, GOG, Xbox, Ubisoft Connect, EA app, Battle.net, Riot e Rockstar são marcas dos respetivos donos.',
      'foot.art': 'As capas e as imagens dos jogos pertencem aos respetivos donos.',
    },
    es: {
      'skip': 'Saltar al contenido',
      'navLabel': 'Secciones',
      'nav.features': 'Funciones',
      'nav.themes': 'Temas',
      'nav.privacy': 'Privacidad',
      'nav.download': 'Descargar',
      'langLabel': 'Idioma',
      'hero.title': 'La suite definitiva para jugar en PC',
      'hero.lead': 'Arcada reúne en una biblioteca los juegos de todas tus plataformas, launchers y emuladores. Totalmente gratis y sin anuncios.',
      'cta.download': 'Descargar para Windows',
      'cta.meta': 'Windows 10 y 11, 64 bits',
      'stores.title': 'Una biblioteca, todos los juegos',
      'stores.p1': 'Conecta tus cuentas y Arcada se encarga del resto.',
      'stores.list': 'Steam, Epic Games, GOG, Xbox y PC Game Pass, Ubisoft Connect, EA app, Battle.net, Riot, Rockstar, emuladores.',
      'stores.p2': 'Instala los juegos directamente desde Arcada y deja los launchers a un lado.',
      'alt.library': 'La biblioteca de Arcada, con las portadas de los juegos en cuadrícula',
      'game.title': 'Una página para cada juego',
      'game.p': 'Descripción, logros, integración con HowLongToBeat, DLC, críticas, guías y noticias. Integración con IGDB, SteamGridDB y LaunchBox Games Database.',
      'alt.game': 'La página de un juego, con las horas jugadas, los logros y la descripción',
      'themes.title': 'A tu medida',
      'themes.p': 'Arcada incluye 9 temas diferentes y 11 estilos que se combinan libremente: 99 maneras distintas de disfrutar de la aplicación a tu gusto.',
      'themes.tabs': 'Temas',
      'trio.title': 'Noticias, Lanzamientos y Tienda',
      'trio.news.t': 'Noticias',
      'trio.news.p': 'Las últimas noticias, novedades y reseñas del mundo de los videojuegos, la tecnología y el entretenimiento.',
      'trio.releases.t': 'Lanzamientos',
      'trio.releases.p': 'El calendario de los próximos lanzamientos, con tu lista de deseos y los juegos gratis por tiempo limitado destacados.',
      'trio.shop.t': 'Tienda',
      'trio.shop.p': 'Busca y compara los precios de los juegos.',
      'alt.news': 'La página de Noticias',
      'alt.releases': 'El calendario de Lanzamientos',
      'alt.shop': 'La Tienda, con los precios de varias tiendas lado a lado',
      'tv.title': 'Modo TV',
      'tv.p': 'Para dejar el teclado y el ratón, coger el mando y relajarte. Pantalla completa, con una navegación pensada para usar el mando desde el sofá.',
      'alt.tv': 'El modo TV, con los botones del mando en la parte inferior',
      'more.title': 'Más funciones de Arcada',
      'more.time.t': 'Cuenta tu tiempo',
      'more.time.p': 'En cada sesión y en cada juego, el tiempo de juego se cuenta y se suma a las estadísticas.',
      'more.order.t': 'Organízalo a tu manera',
      'more.order.p': 'Favoritos, colecciones, progreso del juego, notas y juegos ocultos, con filtros y búsqueda.',
      'more.free.t': 'Juegos free-to-play y demos',
      'more.free.p': 'Encuentra demos y juegos free-to-play que aún no tienes en tu biblioteca y añádelos directamente desde Arcada.',
      'more.lang.t': 'Siete idiomas',
      'more.lang.p': 'Portugués, inglés, español, francés, alemán, chino simplificado y japonés.',
      'privacy.title': 'Seguro y privado',
      'privacy.p1': 'Arcada no tiene cuentas propias, anuncios ni estadísticas de uso.',
      'privacy.p2': 'Tu biblioteca, tus sesiones, tus ajustes y tus imágenes se guardan localmente en tu ordenador.',
      'privacy.p3': 'Las copias de seguridad sirven para llevar los datos de tu Arcada a otro ordenador: son archivos tuyos y nada se comparte en internet.',
      'privacy.more': 'Qué sale de tu ordenador y adónde va',
      'foot.privacy': 'Privacidad',
      'pp.title': 'Privacidad — Arcada',
      'pp.h1': 'Privacidad',
      'pp.back': 'Volver al sitio de Arcada',
      'pp.intro': 'Arcada no tiene cuentas propias, anuncios ni estadísticas de uso. Esta página explica qué se queda en tu ordenador, qué sale de él, adónde va y por qué.',
      'pp.local.h': 'Qué se queda en tu ordenador',
      'pp.local.p1': 'Tu biblioteca, el tiempo de juego, las colecciones, las notas, los ajustes, las imágenes y el registro de actividad se guardan en tu carpeta de usuario de Windows (%APPDATA%\\Arcada). Las copias de seguridad son archivos tuyos, en Documentos\\Arcada\\Backups.',
      'pp.local.p2': 'Cuando inicias sesión en una tienda dentro de Arcada, lo haces en la página de la propia tienda. Arcada guarda la sesión que crea esa página, no tu contraseña; se queda en tu ordenador, cifrada por Windows, y solo se usa para hablar con esa tienda.',
      'pp.local.p3': 'Al desinstalar, Arcada pregunta si también quieres borrar estos datos. Tus copias de seguridad y tus juegos nunca se borran.',
      'pp.service.h': 'Qué pasa por el servicio de Arcada',
      'pp.service.p1': 'Para que las carátulas, las descripciones y los precios funcionen sin pedirte claves de API, algunas peticiones pasan por un pequeño servicio que el autor de Arcada mantiene en Cloudflare, y que las reenvía:',
      'pp.service.l1': 'los nombres de los juegos de tu biblioteca, y de los que abres en la Tienda, van a IGDB y SteamGridDB (carátulas, descripciones, géneros) y a IsThereAnyDeal (precios en otras tiendas);',
      'pp.service.l2': 'las descripciones de juegos que hay que traducir van a un modelo de traducción de Cloudflare;',
      'pp.service.l3': 'los informes de problemas, solo cuando envías uno: lo que escribiste, las imágenes que adjuntaste (hasta tres), un breve resumen técnico (versiones de Arcada y de Windows, tema, idioma, número de juegos, tamaño de pantalla) y, si no lo desmarcas, las últimas líneas del registro de actividad, sin tu nombre de usuario de Windows. Los informes llegan a un canal privado de Discord del autor.',
      'pp.service.p2': 'El servicio no tiene base de datos y no guarda registro de quién pidió qué. Como cualquier servidor, recibe tu dirección IP con cada petición. Una descripción traducida puede quedar en caché hasta 30 días (solo el texto), y se guarda un contador por dirección IP durante 10 minutos para limitar cuántos informes se pueden enviar. Cloudflare, IGDB, SteamGridDB, IsThereAnyDeal y Discord tratan lo que reciben según sus propias políticas de privacidad.',
      'pp.direct.h': 'Qué pide Arcada directamente a otros sitios',
      'pp.direct.p1': 'Todo lo demás viene directamente de su origen, como lo pediría un navegador. Cada uno de ellos recibe tu dirección IP y aplica su propia política de privacidad:',
      'pp.direct.l1': 'las tiendas y los lanzadores que usas (Steam, Epic Games, GOG, Xbox, Ubisoft, Battle.net y los demás): sus catálogos y precios públicos y, en las cuentas que conectes, tu biblioteca, tu tiempo de juego y tus logros;',
      'pp.direct.l2': 'los sitios de noticias, YouTube y Vimeo: las listas de noticias, los artículos que abres y los vídeos que reproduces;',
      'pp.direct.l3': 'los sitios de información sobre juegos (Wikipedia, HowLongToBeat, LaunchBox, GamerPower) y de comparación de precios (DLCompare): fechas de lanzamiento, duración de los juegos, detalles, juegos gratis y los precios del juego que abres;',
      'pp.direct.l4': 'GitHub: para buscar y descargar las actualizaciones de Arcada.',
      'pp.none.h': 'Lo que Arcada no hace',
      'pp.none.p': 'Sin publicidad, sin estadísticas de uso y sin informes de errores automáticos. Arcada no vende tus datos, y lo que envía solo sirve para lo que describe esta página.',
      'pp.contact.h': 'Quién hace Arcada y cómo contactar',
      'pp.contact.p': 'Arcada es un proyecto personal, publicado en GitHub. Para preguntas sobre privacidad, o para pedir que se borre un informe que enviaste, abre una incidencia (issue) en la página del proyecto en GitHub. Las incidencias son públicas: no pongas datos personales en ellas.',
      'pp.contact.link': 'Abrir la página del proyecto en GitHub',
      'pp.updated': 'Última actualización: 28 de diciembre de 2026.',
      'alt.stats': 'Las Estadísticas, con las horas por semana y los días de juego del último año',
      'dl.title': 'Descarga Arcada',
      'dl.beta': 'Arcada está en fase beta: todavía se está probando y sigue cambiando.',
      'dl.smartscreen': 'El instalador aún no tiene firma digital, así que Windows puede mostrar «Windows protegió su PC». Haz clic en Más información y después en Ejecutar de todas formas.',
      'dl.updates': 'Una vez instalado, se actualiza solo.',
      'dl.all': 'Todas las versiones en GitHub',
      'foot.trademarks': 'Arcada no está afiliado a ninguna de las tiendas. Steam, Epic Games, GOG, Xbox, Ubisoft Connect, EA app, Battle.net, Riot y Rockstar son marcas de sus respectivos propietarios.',
      'foot.art': 'Las portadas y las imágenes de los juegos pertenecen a sus respectivos propietarios.',
    },
    fr: {
      'skip': 'Aller au contenu',
      'navLabel': 'Sections',
      'nav.features': 'Fonctionnalités',
      'nav.themes': 'Thèmes',
      'nav.privacy': 'Confidentialité',
      'nav.download': 'Télécharger',
      'langLabel': 'Langue',
      'hero.title': 'La suite ultime pour jouer sur PC',
      'hero.lead': 'Arcada réunit dans une seule bibliothèque les jeux de toutes vos plateformes, launchers et émulateurs. Entièrement gratuit et sans publicité.',
      'cta.download': 'Télécharger pour Windows',
      'cta.meta': 'Windows 10 et 11, 64 bits',
      'stores.title': 'Une bibliothèque, tous les jeux',
      'stores.p1': 'Connectez vos comptes et Arcada s’occupe du reste.',
      'stores.list': 'Steam, Epic Games, GOG, Xbox et PC Game Pass, Ubisoft Connect, EA app, Battle.net, Riot, Rockstar, émulateurs.',
      'stores.p2': 'Installez les jeux directement depuis Arcada et laissez les launchers de côté.',
      'alt.library': 'La bibliothèque d’Arcada, avec les jaquettes des jeux en grille',
      'game.title': 'Une page pour chaque jeu',
      'game.p': 'Description, succès, intégration de HowLongToBeat, DLC, critiques, guides et actualités. Intégration d’IGDB, SteamGridDB et LaunchBox Games Database.',
      'alt.game': 'La page d’un jeu, avec les heures jouées, les succès et la description',
      'themes.title': 'À votre image',
      'themes.p': 'Arcada propose 9 thèmes différents et 11 styles à combiner librement, soit 99 façons de profiter de l’application comme vous l’aimez.',
      'themes.tabs': 'Thèmes',
      'trio.title': 'Actualités, Sorties et Boutique',
      'trio.news.t': 'Actualités',
      'trio.news.p': 'Les dernières actualités, nouveautés et critiques du monde du jeu vidéo, de la technologie et du divertissement.',
      'trio.releases.t': 'Sorties',
      'trio.releases.p': 'Le calendrier des prochaines sorties, avec votre liste de souhaits et les jeux gratuits pour une durée limitée mis en avant.',
      'trio.shop.t': 'Boutique',
      'trio.shop.p': 'Cherchez et comparez les prix des jeux.',
      'alt.news': 'La page Actualités',
      'alt.releases': 'Le calendrier des Sorties',
      'alt.shop': 'La Boutique, avec les prix de plusieurs boutiques côte à côte',
      'tv.title': 'Mode TV',
      'tv.p': 'Pour laisser le clavier et la souris, prendre la manette et se détendre. Plein écran, avec une navigation pensée pour la manette, depuis le canapé.',
      'alt.tv': 'Le mode TV, avec les boutons de la manette en bas',
      'more.title': 'Plus de fonctionnalités d’Arcada',
      'more.time.t': 'Compte votre temps',
      'more.time.p': 'À chaque session et dans chaque jeu, votre temps de jeu est compté et ajouté aux statistiques.',
      'more.order.t': 'Organisez à votre façon',
      'more.order.p': 'Favoris, collections, progression, notes et jeux masqués, avec des filtres et la recherche.',
      'more.free.t': 'Jeux free-to-play et démos',
      'more.free.p': 'Trouvez des démos et des jeux free-to-play que vous n’avez pas encore dans votre bibliothèque et ajoutez-les directement depuis Arcada.',
      'more.lang.t': 'Sept langues',
      'more.lang.p': 'Portugais, anglais, espagnol, français, allemand, chinois simplifié et japonais.',
      'privacy.title': 'Sûr et privé',
      'privacy.p1': 'Arcada n’a ni comptes propres, ni publicités, ni statistiques d’utilisation.',
      'privacy.p2': 'Votre bibliothèque, vos sessions, vos paramètres et vos images restent enregistrés localement sur votre ordinateur.',
      'privacy.p3': 'Les sauvegardes servent à emporter les données de votre Arcada sur un autre ordinateur\u00a0: ce sont vos fichiers, rien n’est partagé en ligne.',
      'privacy.more': 'Ce qui quitte votre ordinateur, et vers où',
      'foot.privacy': 'Confidentialité',
      'pp.title': 'Confidentialité — Arcada',
      'pp.h1': 'Confidentialité',
      'pp.back': 'Retour au site d’Arcada',
      'pp.intro': 'Arcada n’a ni comptes propres, ni publicités, ni statistiques d’utilisation. Cette page indique ce qui reste sur votre ordinateur, ce qui le quitte, où cela va et pourquoi.',
      'pp.local.h': 'Ce qui reste sur votre ordinateur',
      'pp.local.p1': 'Votre bibliothèque, vos temps de jeu, vos collections, vos notes, vos paramètres, vos images et le journal d’activité sont enregistrés dans votre dossier utilisateur Windows (%APPDATA%\\Arcada). Les sauvegardes sont vos fichiers, dans Documents\\Arcada\\Backups.',
      'pp.local.p2': 'Quand vous vous connectez à une boutique dans Arcada, vous le faites sur la page de la boutique elle-même. Arcada conserve la session créée par cette page, pas votre mot de passe\u00a0; elle reste sur votre ordinateur, chiffrée par Windows, et ne sert qu’à communiquer avec cette boutique.',
      'pp.local.p3': 'À la désinstallation, Arcada demande si vous voulez aussi supprimer ces données. Vos sauvegardes et vos jeux ne sont jamais supprimés.',
      'pp.service.h': 'Ce qui passe par le service d’Arcada',
      'pp.service.p1': 'Pour que les jaquettes, les descriptions et les prix fonctionnent sans vous demander de clés d’API, certaines requêtes passent par un petit service que l’auteur d’Arcada exploite chez Cloudflare, et qui les transmet\u00a0:',
      'pp.service.l1': 'les noms des jeux de votre bibliothèque, et de ceux que vous ouvrez dans la Boutique, sont envoyés à IGDB et SteamGridDB (jaquettes, descriptions, genres) et à IsThereAnyDeal (prix dans les autres boutiques)\u00a0;',
      'pp.service.l2': 'les descriptions de jeux à traduire sont envoyées à un modèle de traduction de Cloudflare\u00a0;',
      'pp.service.l3': 'les rapports de problème, uniquement quand vous en envoyez un\u00a0: ce que vous avez écrit, les images jointes (trois au plus), un court résumé technique (versions d’Arcada et de Windows, thème, langue, nombre de jeux, taille de l’écran) et, sauf si vous décochez la case, les dernières lignes du journal d’activité, sans votre nom d’utilisateur Windows. Les rapports arrivent dans un salon Discord privé de l’auteur.',
      'pp.service.p2': 'Le service n’a pas de base de données et ne garde aucune trace de qui a demandé quoi. Comme tout serveur, il reçoit votre adresse IP à chaque requête. Une description traduite peut rester en cache jusqu’à 30 jours (son texte seulement), et un compteur par adresse IP est conservé 10 minutes pour limiter le nombre de rapports envoyés. Cloudflare, IGDB, SteamGridDB, IsThereAnyDeal et Discord traitent ce qu’ils reçoivent selon leurs propres politiques de confidentialité.',
      'pp.direct.h': 'Ce qu’Arcada demande directement à d’autres sites',
      'pp.direct.p1': 'Tout le reste vient directement de sa source, comme le demanderait un navigateur. Chacun de ces services reçoit votre adresse IP et applique sa propre politique de confidentialité\u00a0:',
      'pp.direct.l1': 'les boutiques et les lanceurs que vous utilisez (Steam, Epic Games, GOG, Xbox, Ubisoft, Battle.net et les autres)\u00a0: leurs catalogues et leurs prix publics et, pour les comptes que vous connectez, votre bibliothèque, vos temps de jeu et vos succès\u00a0;',
      'pp.direct.l2': 'les sites d’actualité, YouTube et Vimeo\u00a0: les listes d’actualités, les articles que vous ouvrez et les vidéos que vous lisez\u00a0;',
      'pp.direct.l3': 'les sites d’information sur les jeux (Wikipédia, HowLongToBeat, LaunchBox, GamerPower) et de comparaison de prix (DLCompare)\u00a0: dates de sortie, durée des jeux, détails, jeux gratuits et prix du jeu que vous ouvrez\u00a0;',
      'pp.direct.l4': 'GitHub\u00a0: pour rechercher et télécharger les mises à jour d’Arcada.',
      'pp.none.h': 'Ce qu’Arcada ne fait pas',
      'pp.none.p': 'Pas de publicité, pas de statistiques d’utilisation, pas de rapports d’erreur automatiques. Arcada ne vend pas vos données, et ce qu’il envoie ne sert qu’à ce que décrit cette page.',
      'pp.contact.h': 'Qui fait Arcada, et comment prendre contact',
      'pp.contact.p': 'Arcada est un projet personnel, publié sur GitHub. Pour toute question sur la confidentialité, ou pour demander la suppression d’un rapport que vous avez envoyé, ouvrez un ticket (issue) sur la page GitHub du projet. Les tickets sont publics\u00a0: n’y mettez pas de données personnelles.',
      'pp.contact.link': 'Ouvrir la page GitHub du projet',
      'pp.updated': 'Dernière mise à jour\u00a0: 28 décembre 2026.',
      'alt.stats': 'Les Statistiques, avec les heures par semaine et les jours de jeu de la dernière année',
      'dl.title': 'Télécharger Arcada',
      'dl.beta': 'Arcada est en version bêta\u00a0: il est encore en test et continue d’évoluer.',
      'dl.smartscreen': 'L’installateur n’a pas encore de signature numérique, Windows peut donc afficher «\u00a0Windows a protégé votre ordinateur\u00a0». Cliquez sur Informations complémentaires, puis sur Exécuter quand même.',
      'dl.updates': 'Une fois installé, il se met à jour tout seul.',
      'dl.all': 'Toutes les versions sur GitHub',
      'foot.trademarks': 'Arcada n’est affilié à aucune des boutiques. Steam, Epic Games, GOG, Xbox, Ubisoft Connect, EA app, Battle.net, Riot et Rockstar sont des marques de leurs propriétaires respectifs.',
      'foot.art': 'Les jaquettes et les images des jeux appartiennent à leurs propriétaires respectifs.',
    },
    de: {
      'skip': 'Zum Inhalt springen',
      'navLabel': 'Bereiche',
      'nav.features': 'Funktionen',
      'nav.themes': 'Designs',
      'nav.privacy': 'Datenschutz',
      'nav.download': 'Herunterladen',
      'langLabel': 'Sprache',
      'hero.title': 'Die ultimative Suite für PC-Gaming',
      'hero.lead': 'Arcada bringt die Spiele all deiner Plattformen, Launcher und Emulatoren in einer Bibliothek zusammen. Völlig kostenlos und ohne Werbung.',
      'cta.download': 'Für Windows herunterladen',
      'cta.meta': 'Windows 10 und 11, 64 Bit',
      'stores.title': 'Eine Bibliothek, alle Spiele',
      'stores.p1': 'Verbinde deine Konten und Arcada erledigt den Rest.',
      'stores.list': 'Steam, Epic Games, GOG, Xbox und PC Game Pass, Ubisoft Connect, EA app, Battle.net, Riot, Rockstar, Emulatoren.',
      'stores.p2': 'Installiere Spiele direkt über Arcada und lass die Launcher beiseite.',
      'alt.library': 'Die Bibliothek von Arcada mit den Spielcovern im Raster',
      'game.title': 'Eine Seite für jedes Spiel',
      'game.p': 'Beschreibung, Erfolge, HowLongToBeat-Integration, DLCs, Kritiken, Guides und News. Integration von IGDB, SteamGridDB und der LaunchBox Games Database.',
      'alt.game': 'Die Seite eines Spiels mit Spielstunden, Erfolgen und Beschreibung',
      'themes.title': 'Ganz nach deinem Geschmack',
      'themes.p': 'Arcada bietet 9 verschiedene Designs und 11 Stile, die sich frei kombinieren lassen: 99 Möglichkeiten, die App so zu nutzen, wie es dir gefällt.',
      'themes.tabs': 'Designs',
      'trio.title': 'News, Neuerscheinungen und Shop',
      'trio.news.t': 'News',
      'trio.news.p': 'Die neuesten Nachrichten, Neuheiten und Tests aus der Welt der Videospiele, Technik und Unterhaltung.',
      'trio.releases.t': 'Neuerscheinungen',
      'trio.releases.p': 'Der Kalender der kommenden Veröffentlichungen, mit deiner Wunschliste und zeitlich begrenzt kostenlosen Spielen hervorgehoben.',
      'trio.shop.t': 'Shop',
      'trio.shop.p': 'Spielpreise suchen und vergleichen.',
      'alt.news': 'Die News-Seite',
      'alt.releases': 'Der Kalender der Neuerscheinungen',
      'alt.shop': 'Der Shop mit den Preisen mehrerer Shops nebeneinander',
      'tv.title': 'TV-Modus',
      'tv.p': 'Tastatur und Maus weg, Controller in die Hand und entspannen. Vollbild, mit einer Navigation für den Controller auf dem Sofa.',
      'alt.tv': 'Der TV-Modus mit Controller-Tasten am unteren Rand',
      'more.title': 'Weitere Funktionen von Arcada',
      'more.time.t': 'Zählt deine Zeit',
      'more.time.p': 'In jeder Sitzung und bei jedem Spiel wird deine Spielzeit gezählt und in die Statistiken übernommen.',
      'more.order.t': 'Organisiere alles nach deinen Wünschen',
      'more.order.p': 'Favoriten, Sammlungen, Spielfortschritt, Notizen und ausgeblendete Spiele, mit Filtern und Suche.',
      'more.free.t': 'Free-to-Play-Spiele und Demos',
      'more.free.p': 'Finde Demos und Free-to-Play-Spiele, die noch nicht in deiner Bibliothek sind, und füge sie direkt über Arcada hinzu.',
      'more.lang.t': 'Sieben Sprachen',
      'more.lang.p': 'Portugiesisch, Englisch, Spanisch, Französisch, Deutsch, vereinfachtes Chinesisch und Japanisch.',
      'privacy.title': 'Sicher und privat',
      'privacy.p1': 'Arcada hat keine eigenen Konten, keine Werbung und keine Nutzungsstatistiken.',
      'privacy.p2': 'Deine Bibliothek, Sitzungen, Einstellungen und Bilder werden lokal auf deinem Computer gespeichert.',
      'privacy.p3': 'Mit Sicherungskopien nimmst du die Daten deines Arcada auf einen anderen Computer mit: Es sind deine eigenen Dateien, nichts wird online geteilt.',
      'privacy.more': 'Was deinen Computer verlässt und wohin es geht',
      'foot.privacy': 'Datenschutz',
      'pp.title': 'Datenschutz — Arcada',
      'pp.h1': 'Datenschutz',
      'pp.back': 'Zurück zur Arcada-Website',
      'pp.intro': 'Arcada hat keine eigenen Konten, keine Werbung und keine Nutzungsstatistiken. Diese Seite erklärt, was auf deinem Computer bleibt, was ihn verlässt, wohin es geht und warum.',
      'pp.local.h': 'Was auf deinem Computer bleibt',
      'pp.local.p1': 'Deine Bibliothek, Spielzeiten, Sammlungen, Notizen, Einstellungen, Bilder und das Aktivitätsprotokoll liegen in deinem Windows-Benutzerordner (%APPDATA%\\Arcada). Sicherungskopien sind deine eigenen Dateien, unter Dokumente\\Arcada\\Backups.',
      'pp.local.p2': 'Wenn du dich in Arcada bei einem Shop anmeldest, tust du das auf der Seite des Shops selbst. Arcada behält die Sitzung, die diese Seite anlegt, nicht dein Passwort; sie bleibt auf deinem Computer, von Windows verschlüsselt, und dient nur dazu, mit diesem Shop zu sprechen.',
      'pp.local.p3': 'Beim Deinstallieren fragt Arcada, ob auch diese Daten gelöscht werden sollen. Deine Sicherungskopien und deine Spiele werden nie gelöscht.',
      'pp.service.h': 'Was über den Arcada-Dienst läuft',
      'pp.service.p1': 'Damit Cover, Beschreibungen und Preise funktionieren, ohne dich nach API-Schlüsseln zu fragen, laufen einige Anfragen über einen kleinen Dienst, den der Autor von Arcada bei Cloudflare betreibt und der sie weiterleitet:',
      'pp.service.l1': 'die Namen der Spiele in deiner Bibliothek und der Spiele, die du im Shop öffnest, gehen an IGDB und SteamGridDB (Cover, Beschreibungen, Genres) und an IsThereAnyDeal (Preise in anderen Shops);',
      'pp.service.l2': 'Spielbeschreibungen, die übersetzt werden müssen, gehen an ein Übersetzungsmodell von Cloudflare;',
      'pp.service.l3': 'Problemberichte, nur wenn du einen sendest: dein Text, die angehängten Bilder (höchstens drei), eine kurze technische Zusammenfassung (Arcada- und Windows-Version, Design, Sprache, Anzahl der Spiele, Bildschirmgröße) und, sofern du es nicht abwählst, die letzten Zeilen des Aktivitätsprotokolls ohne deinen Windows-Benutzernamen. Berichte landen in einem privaten Discord-Kanal des Autors.',
      'pp.service.p2': 'Der Dienst hat keine Datenbank und zeichnet nicht auf, wer was angefragt hat. Wie jeder Server erhält er bei jeder Anfrage deine IP-Adresse. Eine übersetzte Beschreibung kann bis zu 30 Tage im Cache bleiben (nur ihr Text), und ein Zähler pro IP-Adresse wird 10 Minuten lang gespeichert, um die Zahl der Berichte zu begrenzen. Cloudflare, IGDB, SteamGridDB, IsThereAnyDeal und Discord verarbeiten, was sie erhalten, nach ihren eigenen Datenschutzrichtlinien.',
      'pp.direct.h': 'Was Arcada direkt bei anderen Websites abfragt',
      'pp.direct.p1': 'Alles andere kommt direkt von der Quelle, so wie ein Browser es abrufen würde. Jede dieser Stellen erhält deine IP-Adresse und wendet ihre eigene Datenschutzrichtlinie an:',
      'pp.direct.l1': 'die Shops und Launcher, die du nutzt (Steam, Epic Games, GOG, Xbox, Ubisoft, Battle.net und die anderen): ihre öffentlichen Kataloge und Preise und, bei den Konten, die du verbindest, deine Bibliothek, Spielzeiten und Erfolge;',
      'pp.direct.l2': 'Nachrichtenseiten, YouTube und Vimeo: die Nachrichtenlisten, die Artikel, die du öffnest, und die Videos, die du abspielst;',
      'pp.direct.l3': 'Spieleinformationsseiten (Wikipedia, HowLongToBeat, LaunchBox, GamerPower) und Preisvergleich (DLCompare): Erscheinungstermine, Spieldauer, Details, Gratisspiele und die Preise des Spiels, das du öffnest;',
      'pp.direct.l4': 'GitHub: um nach Arcada-Updates zu suchen und sie herunterzuladen.',
      'pp.none.h': 'Was Arcada nicht tut',
      'pp.none.p': 'Keine Werbung, keine Nutzungsstatistiken und keine automatischen Absturzberichte. Arcada verkauft deine Daten nicht, und was es sendet, dient nur dem, was diese Seite beschreibt.',
      'pp.contact.h': 'Wer Arcada macht und wie du Kontakt aufnimmst',
      'pp.contact.p': 'Arcada ist ein persönliches Projekt, veröffentlicht auf GitHub. Bei Fragen zum Datenschutz oder wenn ein von dir gesendeter Bericht gelöscht werden soll, eröffne ein Issue auf der GitHub-Seite des Projekts. Issues sind öffentlich: Schreibe keine persönlichen Daten hinein.',
      'pp.contact.link': 'GitHub-Seite des Projekts öffnen',
      'pp.updated': 'Zuletzt aktualisiert: 28. Dezember 2026.',
      'alt.stats': 'Die Statistiken mit Stunden pro Woche und Spieltagen im letzten Jahr',
      'dl.title': 'Arcada herunterladen',
      'dl.beta': 'Arcada ist eine Beta-Version: Es wird noch getestet und ändert sich weiter.',
      'dl.smartscreen': 'Das Installationsprogramm ist noch nicht digital signiert, daher zeigt Windows eventuell „Der Computer wurde durch Windows geschützt“. Klicke auf Weitere Informationen und dann auf Trotzdem ausführen.',
      'dl.updates': 'Einmal installiert, aktualisiert es sich selbst.',
      'dl.all': 'Alle Versionen auf GitHub',
      'foot.trademarks': 'Arcada ist mit keinem der Shops verbunden. Steam, Epic Games, GOG, Xbox, Ubisoft Connect, EA app, Battle.net, Riot und Rockstar sind Marken ihrer jeweiligen Inhaber.',
      'foot.art': 'Spielcover und -bilder gehören ihren jeweiligen Inhabern.',
    },
    zh: {
      'skip': '跳到正文',
      'navLabel': '栏目',
      'nav.features': '功能',
      'nav.themes': '主题',
      'nav.privacy': '隐私',
      'nav.download': '下载',
      'langLabel': '语言',
      'hero.title': 'PC 游戏的终极套件',
      'hero.lead': 'Arcada 把你所有平台、启动器和模拟器上的游戏汇集到一个游戏库中。完全免费，没有广告。',
      'cta.download': '下载 Windows 版',
      'cta.meta': 'Windows 10 和 11，64 位',
      'stores.title': '一个游戏库，所有游戏',
      'stores.p1': '连接你的账户，其余的交给 Arcada。',
      'stores.list': 'Steam、Epic Games、GOG、Xbox 和 PC Game Pass、Ubisoft Connect、EA app、Battle.net、Riot、Rockstar、模拟器。',
      'stores.p2': '直接在 Arcada 中安装游戏，不必再打开各个启动器。',
      'alt.library': 'Arcada 的游戏库，游戏封面以网格排列',
      'game.title': '每个游戏都有自己的页面',
      'game.p': '简介、成就、HowLongToBeat 集成、DLC、评测、攻略和新闻。集成 IGDB、SteamGridDB 和 LaunchBox Games Database。',
      'alt.game': '游戏页面，显示游戏时长、成就和简介',
      'themes.title': '随心定制',
      'themes.p': 'Arcada 提供 9 种主题和 11 种风格，可以自由搭配，共有 99 种方式让你按自己的喜好使用。',
      'themes.tabs': '主题',
      'trio.title': '新闻、发售与商店',
      'trio.news.t': '新闻',
      'trio.news.p': '电子游戏、科技和娱乐领域的最新新闻、动态和评测。',
      'trio.releases.t': '发售',
      'trio.releases.p': '即将发售游戏的日历，突出显示你的愿望单和限时免费游戏。',
      'trio.shop.t': '商店',
      'trio.shop.p': '搜索并比较游戏价格。',
      'alt.news': '新闻页面',
      'alt.releases': '发售日历',
      'alt.shop': '商店页面，并排显示多家商店的价格',
      'tv.title': '电视模式',
      'tv.p': '放下键盘和鼠标，拿起手柄放松一下。全屏显示，导航专为在沙发上使用手柄而设计。',
      'alt.tv': '电视模式，底部显示手柄按键',
      'more.title': 'Arcada 的更多功能',
      'more.time.t': '记录游戏时间',
      'more.time.p': '每次游戏、每款游戏的时长都会被记录，并计入统计数据。',
      'more.order.t': '按你的方式整理',
      'more.order.p': '收藏、合集、游戏进度、笔记和隐藏的游戏，支持筛选和搜索。',
      'more.free.t': '免费游戏和试玩版',
      'more.free.p': '查找游戏库中还没有的试玩版和免费游戏，并直接通过 Arcada 添加。',
      'more.lang.t': '七种语言',
      'more.lang.p': '葡萄牙语、英语、西班牙语、法语、德语、简体中文和日语。',
      'privacy.title': '安全且私密',
      'privacy.p1': 'Arcada 没有自己的账号系统，没有广告，也不做使用统计。',
      'privacy.p2': '你的游戏库、游玩记录、设置和图片都保存在你的电脑本地。',
      'privacy.p3': '备份用于把 Arcada 的数据带到另一台电脑：它们是你自己的文件，不会在网上共享任何内容。',
      'privacy.more': '哪些内容会离开你的电脑，发往何处',
      'foot.privacy': '隐私',
      'pp.title': '隐私 — Arcada',
      'pp.h1': '隐私',
      'pp.back': '返回 Arcada 网站',
      'pp.intro': 'Arcada 没有自己的账号系统，没有广告，也不做使用统计。本页说明哪些内容留在你的电脑上，哪些会离开、发往何处以及原因。',
      'pp.local.h': '留在你电脑上的内容',
      'pp.local.p1': '你的游戏库、游玩时间、合集、笔记、设置、图片和活动日志都保存在你的 Windows 用户文件夹中（%APPDATA%\\Arcada）。备份是你自己的文件，位于 文档\\Arcada\\Backups。',
      'pp.local.p2': '在 Arcada 中登录商店时，你是在商店自己的页面上登录。Arcada 保存的是该页面创建的会话，而不是你的密码；会话留在你的电脑上，由 Windows 加密，只用于与该商店通信。',
      'pp.local.p3': '卸载时，Arcada 会询问是否同时删除这些数据。你的备份和游戏永远不会被删除。',
      'pp.service.h': '经由 Arcada 服务的内容',
      'pp.service.p1': '为了让封面、简介和价格无需你提供 API 密钥就能使用，部分请求会经过 Arcada 作者在 Cloudflare 上运行的一个小型服务，由它转发：',
      'pp.service.l1': '你游戏库中的游戏名称，以及你在商店中打开的游戏名称，会发送给 IGDB 和 SteamGridDB（封面、简介、类型）以及 IsThereAnyDeal（其他商店的价格）；',
      'pp.service.l2': '需要翻译的游戏简介会发送给 Cloudflare 的翻译模型；',
      'pp.service.l3': '问题报告，仅在你发送时：你填写的内容、你附加的图片（最多三张）、一份简短的技术摘要（Arcada 和 Windows 版本、主题、语言、游戏数量、屏幕尺寸），以及活动日志的最后几行（除非你取消勾选），其中的 Windows 用户名会被去除。报告会送达作者的一个私有 Discord 频道。',
      'pp.service.p2': '该服务没有数据库，也不记录谁请求了什么。和任何服务器一样，它会在每次请求时收到你的 IP 地址。翻译后的简介最多可缓存 30 天（仅文本），并会按 IP 地址保留一个 10 分钟的计数器，用来限制可发送的报告数量。Cloudflare、IGDB、SteamGridDB、IsThereAnyDeal 和 Discord 会按各自的隐私政策处理收到的内容。',
      'pp.direct.h': 'Arcada 直接向其他网站请求的内容',
      'pp.direct.p1': '其余内容都直接来自其来源，就像浏览器请求时一样。以下每一方都会收到你的 IP 地址，并适用各自的隐私政策：',
      'pp.direct.l1': '你使用的商店和启动器（Steam、Epic Games、GOG、Xbox、Ubisoft、Battle.net 等）：它们公开的目录和价格，以及你所连接账号的游戏库、游玩时间和成就；',
      'pp.direct.l2': '新闻网站、YouTube 和 Vimeo：新闻列表、你打开的文章和你播放的视频；',
      'pp.direct.l3': '游戏信息网站（维基百科、HowLongToBeat、LaunchBox、GamerPower）和比价网站（DLCompare）：发售日期、游戏时长、详情、免费游戏，以及你打开的游戏的价格；',
      'pp.direct.l4': 'GitHub：用于检查和下载 Arcada 的更新。',
      'pp.none.h': 'Arcada 不做的事',
      'pp.none.p': '没有广告，没有使用统计，也没有自动的崩溃报告。Arcada 不出售你的数据，它发送的内容只用于本页所述的用途。',
      'pp.contact.h': 'Arcada 由谁制作，如何联系',
      'pp.contact.p': 'Arcada 是一个个人项目，发布在 GitHub 上。如有隐私方面的问题，或想要求删除你发送过的报告，请在项目的 GitHub 页面上提交 issue。issue 是公开的：请不要在其中填写个人信息。',
      'pp.contact.link': '打开项目的 GitHub 页面',
      'pp.updated': '最后更新：2026 年 12 月 28 日。',
      'alt.stats': '统计页面，显示每周时长和过去一年的游戏天数',
      'dl.title': '下载 Arcada',
      'dl.beta': 'Arcada 目前处于 Beta 阶段：仍在测试中，还会不断变化。',
      'dl.smartscreen': '安装程序还没有数字签名，所以 Windows 可能会显示“Windows 已保护你的电脑”。请点击“更多信息”，然后点击“仍要运行”。',
      'dl.updates': '安装后会自动更新。',
      'dl.all': 'GitHub 上的所有版本',
      'foot.trademarks': 'Arcada 与任何商店均无关联。Steam、Epic Games、GOG、Xbox、Ubisoft Connect、EA app、Battle.net、Riot 和 Rockstar 是其各自所有者的商标。',
      'foot.art': '游戏封面和图片归其各自所有者所有。',
    },
    ja: {
      'skip': '本文へスキップ',
      'navLabel': 'セクション',
      'nav.features': '機能',
      'nav.themes': 'テーマ',
      'nav.privacy': 'プライバシー',
      'nav.download': 'ダウンロード',
      'langLabel': '言語',
      'hero.title': 'PC ゲームのための究極のスイート',
      'hero.lead': 'Arcada は、すべてのプラットフォーム、ランチャー、エミュレーターのゲームをひとつのライブラリにまとめます。完全無料で、広告もありません。',
      'cta.download': 'Windows 版をダウンロード',
      'cta.meta': 'Windows 10 / 11（64 ビット）',
      'stores.title': 'ひとつのライブラリに、すべてのゲーム',
      'stores.p1': 'アカウントを接続すれば、あとは Arcada におまかせ。',
      'stores.list': 'Steam、Epic Games、GOG、Xbox と PC Game Pass、Ubisoft Connect、EA app、Battle.net、Riot、Rockstar、エミュレーター。',
      'stores.p2': 'Arcada から直接ゲームをインストールでき、ランチャーを開く必要はありません。',
      'alt.library': 'Arcada のライブラリ。ゲームのカバーがグリッドで並んでいる',
      'game.title': 'ゲームごとの専用ページ',
      'game.p': '説明、実績、HowLongToBeat 連携、DLC、レビュー、攻略、ニュース。IGDB、SteamGridDB、LaunchBox Games Database と連携。',
      'alt.game': 'ゲームのページ。プレイ時間、実績、説明が表示されている',
      'themes.title': '自分好みにカスタマイズ',
      'themes.p': 'Arcada には 9 種類のテーマと 11 種類のスタイルがあり、自由に組み合わせられます。好みに合わせて 99 通りの使い方ができます。',
      'themes.tabs': 'テーマ',
      'trio.title': 'ニュース、リリース、ストア',
      'trio.news.t': 'ニュース',
      'trio.news.p': 'ビデオゲーム、テクノロジー、エンターテインメントの最新ニュース、新着情報、レビュー。',
      'trio.releases.t': 'リリース',
      'trio.releases.p': '今後のリリースのカレンダー。ウィッシュリストと期間限定の無料ゲームが目立つように表示されます。',
      'trio.shop.t': 'ストア',
      'trio.shop.p': 'ゲームの価格を検索して比較できます。',
      'alt.news': 'ニュースのページ',
      'alt.releases': 'リリースのカレンダー',
      'alt.shop': 'ストア。複数のストアの価格が並んでいる',
      'tv.title': 'TV モード',
      'tv.p': 'キーボードとマウスを置いて、コントローラーを手にくつろぎましょう。全画面で、ソファでのコントローラー操作に合わせたナビゲーションです。',
      'alt.tv': 'TV モード。画面下にコントローラーのボタンが表示されている',
      'more.title': 'Arcada のその他の機能',
      'more.time.t': 'プレイ時間を記録',
      'more.time.p': 'セッションごと、ゲームごとにプレイ時間を記録し、統計に反映します。',
      'more.order.t': '自分流に整理',
      'more.order.p': 'お気に入り、コレクション、進行状況、メモ、非表示のゲーム。フィルターと検索付き。',
      'more.free.t': '基本プレイ無料のゲームと体験版',
      'more.free.p': 'まだライブラリにない体験版や基本プレイ無料のゲームを見つけて、Arcada から直接追加できます。',
      'more.lang.t': '7 つの言語',
      'more.lang.p': 'ポルトガル語、英語、スペイン語、フランス語、ドイツ語、簡体字中国語、日本語。',
      'privacy.title': '安全でプライベート',
      'privacy.p1': 'Arcada には独自のアカウントも、広告も、利用状況の統計もありません。',
      'privacy.p2': 'ライブラリ、セッション、設定、画像はすべてあなたのコンピューターにローカル保存されます。',
      'privacy.p3': 'バックアップは Arcada のデータを別のコンピューターに移すためのものです。ファイルはあなたのもので、オンラインで共有されるものはありません。',
      'privacy.more': 'コンピューターの外に送られるものと、その送り先',
      'foot.privacy': 'プライバシー',
      'pp.title': 'プライバシー — Arcada',
      'pp.h1': 'プライバシー',
      'pp.back': 'Arcada のサイトに戻る',
      'pp.intro': 'Arcada には独自のアカウントも、広告も、利用状況の統計もありません。このページでは、コンピューターに残るもの、外に送られるもの、その送り先と理由を説明します。',
      'pp.local.h': 'コンピューターに残るもの',
      'pp.local.p1': 'ライブラリ、プレイ時間、コレクション、メモ、設定、画像、アクティビティログは、Windows のユーザーフォルダー（%APPDATA%\\Arcada）に保存されます。バックアップはあなた自身のファイルで、ドキュメント\\Arcada\\Backups にあります。',
      'pp.local.p2': 'Arcada の中でストアにサインインするときは、ストア自身のページで行います。Arcada が保持するのはそのページが作成したセッションで、パスワードではありません。セッションは Windows によって暗号化されてコンピューターに残り、そのストアとの通信にのみ使われます。',
      'pp.local.p3': 'アンインストール時に、これらのデータも削除するかどうかを Arcada が確認します。バックアップとゲームが削除されることはありません。',
      'pp.service.h': 'Arcada のサービスを経由するもの',
      'pp.service.p1': 'API キーを求めずにカバー、説明、価格を表示できるよう、一部のリクエストは Arcada の作者が Cloudflare 上で運用している小さなサービスを経由し、そこから転送されます。',
      'pp.service.l1': 'ライブラリ内のゲーム名と、ストアで開いたゲーム名は、IGDB と SteamGridDB（カバー、説明、ジャンル）および IsThereAnyDeal（他のストアの価格）に送られます。',
      'pp.service.l2': '翻訳が必要なゲームの説明は、Cloudflare の翻訳モデルに送られます。',
      'pp.service.l3': '問題の報告（送信したときのみ）：入力した内容、添付した画像（最大 3 枚）、簡単な技術情報（Arcada と Windows のバージョン、テーマ、言語、ゲーム数、画面サイズ）、そしてチェックを外さないかぎり、アクティビティログの最後の数行（Windows のユーザー名は取り除かれます）。報告は作者の非公開の Discord チャンネルに届きます。',
      'pp.service.p2': 'このサービスにはデータベースがなく、誰が何をリクエストしたかの記録も残しません。どのサーバーとも同じく、リクエストのたびにあなたの IP アドレスを受け取ります。翻訳された説明は最大 30 日間キャッシュされることがあり（テキストのみ）、送信できる報告の数を制限するために、IP アドレスごとのカウンターが 10 分間保持されます。Cloudflare、IGDB、SteamGridDB、IsThereAnyDeal、Discord は、受け取った内容をそれぞれのプライバシーポリシーに従って扱います。',
      'pp.direct.h': 'Arcada が他のサイトに直接リクエストするもの',
      'pp.direct.p1': 'それ以外はすべて、ブラウザーがリクエストするのと同じように、提供元から直接取得します。次のそれぞれがあなたの IP アドレスを受け取り、独自のプライバシーポリシーを適用します。',
      'pp.direct.l1': '利用しているストアとランチャー（Steam、Epic Games、GOG、Xbox、Ubisoft、Battle.net など）：公開されているカタログと価格、そして接続したアカウントのライブラリ、プレイ時間、実績。',
      'pp.direct.l2': 'ニュースサイト、YouTube、Vimeo：ニュースの一覧、開いた記事、再生した動画。',
      'pp.direct.l3': 'ゲーム情報サイト（Wikipedia、HowLongToBeat、LaunchBox、GamerPower）と価格比較サイト（DLCompare）：発売日、クリア時間、詳細、無料ゲーム、開いたゲームの価格。',
      'pp.direct.l4': 'GitHub：Arcada のアップデートの確認とダウンロードのため。',
      'pp.none.h': 'Arcada が行わないこと',
      'pp.none.p': '広告、利用状況の統計、自動のクラッシュレポートはありません。Arcada があなたのデータを販売することはなく、送信する内容はこのページで説明した目的にのみ使われます。',
      'pp.contact.h': 'Arcada の作者と連絡方法',
      'pp.contact.p': 'Arcada は個人のプロジェクトで、GitHub で公開されています。プライバシーについての質問や、送信した報告の削除依頼は、プロジェクトの GitHub ページで Issue を作成してください。Issue は公開されます。個人情報は書かないでください。',
      'pp.contact.link': 'プロジェクトの GitHub ページを開く',
      'pp.updated': '最終更新：2026 年 12 月 28 日。',
      'alt.stats': '統計。週ごとのプレイ時間と過去 1 年間のプレイ日が表示されている',
      'dl.title': 'Arcada をダウンロード',
      'dl.beta': 'Arcada は現在ベータ版です。まだテスト中で、これからも変わっていきます。',
      'dl.smartscreen': 'インストーラーにはまだデジタル署名がないため、Windows に「Windows によって PC が保護されました」と表示されることがあります。「詳細情報」をクリックしてから「実行」をクリックしてください。',
      'dl.updates': 'インストール後は自動で更新されます。',
      'dl.all': 'GitHub のすべてのバージョン',
      'foot.trademarks': 'Arcada はいずれのストアとも提携していません。Steam、Epic Games、GOG、Xbox、Ubisoft Connect、EA app、Battle.net、Riot、Rockstar は各所有者の商標です。',
      'foot.art': 'ゲームのカバーと画像は各所有者に帰属します。',
    },
  };

  // os temas: o nome e o que se vê, em cada língua (o inglês também, para voltar a ele)
  const THEMES = {
    original: {
      en: ['Original', 'The sidebar and a Home page with the featured game, recently played and favourites.'],
      pt: ['Original', 'A barra ao lado e a página Início com o jogo em destaque, os jogados há pouco e os favoritos.'],
      es: ['Original', 'La barra lateral y una página de Inicio con el juego destacado, los jugados recientemente y los favoritos.'],
      fr: ['Original', 'La barre latérale et une page d’accueil avec le jeu à la une, les jeux récents et les favoris.'],
      de: ['Original', 'Die Seitenleiste und eine Startseite mit dem hervorgehobenen Spiel, zuletzt gespielten Spielen und Favoriten.'],
      zh: ['原版', '侧边栏，以及显示推荐游戏、最近玩过和收藏的首页。'],
      ja: ['オリジナル', 'サイドバーと、注目のゲーム、最近プレイしたゲーム、お気に入りを表示するホーム。'],
    },
    selecao: {
      en: ['Selection', 'Selection: the arcade cabinet, with the marquee, the grid of games and the buttons.'],
      pt: ['Seleção', 'Seleção: a máquina de arcada, com o letreiro, a grelha de jogos e os botões.'],
      es: ['Selección', 'Selección: la máquina recreativa, con la marquesina, la cuadrícula de juegos y los botones.'],
      fr: ['Sélection', 'Sélection\u00a0: la borne d’arcade, avec le fronton, la grille de jeux et les boutons.'],
      de: ['Auswahl', 'Auswahl: der Spielautomat, mit dem Leuchtschild, dem Spieleraster und den Knöpfen.'],
      zh: ['选择', '选择：街机机台，有招牌、游戏网格和按钮。'],
      ja: ['セレクト', 'セレクト：アーケード筐体。マーキー、ゲームのグリッド、ボタン付き。'],
    },
    consola: {
      en: ['Console', 'Console: the living-room dashboard, with a row of covers and the chosen game large.'],
      pt: ['Consola', 'Consola: o painel de sala, com uma fila de capas e o jogo escolhido em grande.'],
      es: ['Consola', 'Consola: el panel del salón, con una fila de portadas y el juego elegido en grande.'],
      fr: ['Console', 'Console\u00a0: le tableau de bord du salon, avec une rangée de jaquettes et le jeu choisi en grand.'],
      de: ['Konsole', 'Konsole: das Wohnzimmer-Dashboard, mit einer Reihe von Covern und dem gewählten Spiel groß.'],
      zh: ['主机', '主机：客厅仪表板，一排封面，选中的游戏放大显示。'],
      ja: ['コンソール', 'コンソール：リビングのダッシュボード。カバーの列と、選んだゲームを大きく表示。'],
    },
    cinema: {
      en: ['Cinema', 'Cinema: the game full screen, with the row of covers below.'],
      pt: ['Cinema', 'Cinema: o jogo em ecrã inteiro, com a fila de capas por baixo.'],
      es: ['Cine', 'Cine: el juego a pantalla completa, con la fila de portadas debajo.'],
      fr: ['Cinéma', 'Cinéma\u00a0: le jeu en plein écran, avec la rangée de jaquettes en dessous.'],
      de: ['Kino', 'Kino: das Spiel im Vollbild, mit der Cover-Reihe darunter.'],
      zh: ['影院', '影院：游戏全屏显示，下方是一排封面。'],
      ja: ['シネマ', 'シネマ：ゲームを全画面で表示し、下にカバーの列。'],
    },
    classica: {
      en: ['Classic', 'Classic: three panels, with the list of games, the chosen game and its details.'],
      pt: ['Clássica', 'Clássica: três painéis, com a lista dos jogos, o jogo escolhido e os pormenores.'],
      es: ['Clásica', 'Clásica: tres paneles, con la lista de juegos, el juego elegido y sus detalles.'],
      fr: ['Classique', 'Classique\u00a0: trois panneaux, avec la liste des jeux, le jeu choisi et ses détails.'],
      de: ['Klassisch', 'Klassisch: drei Bereiche, mit der Spieleliste, dem gewählten Spiel und den Details.'],
      zh: ['经典', '经典：三个面板，分别是游戏列表、选中的游戏和详细信息。'],
      ja: ['クラシック', 'クラシック：ゲームの一覧、選んだゲーム、詳細の 3 つのパネル。'],
    },
    prateleiras: {
      en: ['Shelves', 'Shelves: a rotating spotlight and shelves of covers.'],
      pt: ['Prateleiras', 'Prateleiras: o destaque que roda e as prateleiras de capas.'],
      es: ['Estanterías', 'Estanterías: un destacado que va rotando y estanterías de portadas.'],
      fr: ['Étagères', 'Étagères\u00a0: une vedette qui tourne et des étagères de jaquettes.'],
      de: ['Regale', 'Regale: ein wechselndes Highlight und Regale voller Cover.'],
      zh: ['陈列架', '陈列架：轮换的推荐和一排排封面。'],
      ja: ['シェルフ', 'シェルフ：切り替わる注目のゲームと、カバーの棚。'],
    },
    mosaico: {
      en: ['Mosaic', 'Mosaic: a board of tiles that you arrange as you like.'],
      pt: ['Mosaico', 'Mosaico: o painel de blocos, que arrumas como quiseres.'],
      es: ['Mosaico', 'Mosaico: un panel de bloques que organizas como quieras.'],
      fr: ['Mosaïque', 'Mosaïque\u00a0: un tableau de blocs que vous organisez comme vous voulez.'],
      de: ['Mosaik', 'Mosaik: ein Board aus Blöcken, das du nach Belieben anordnest.'],
      zh: ['拼贴', '拼贴：由区块组成的面板，随你排列。'],
      ja: ['タイル', 'タイル：好きなように並べられるブロックのボード。'],
    },
    vitrine: {
      en: ['Showcase', 'Showcase: a display of covers, with the chosen game in the middle.'],
      pt: ['Vitrine', 'Vitrine: a montra de capas, com o jogo escolhido ao centro.'],
      es: ['Vitrina', 'Vitrina: un escaparate de portadas, con el juego elegido en el centro.'],
      fr: ['Vitrine', 'Vitrine\u00a0: les jaquettes en présentoir, avec le jeu choisi au centre.'],
      de: ['Vitrine', 'Vitrine: eine Auslage aus Covern, mit dem gewählten Spiel in der Mitte.'],
      zh: ['橱窗', '橱窗：封面陈列，选中的游戏位于中央。'],
      ja: ['ショーケース', 'ショーケース：カバーを並べ、選んだゲームを中央に表示。'],
    },
    foco: {
      en: ['Focus', 'Focus: one game at a time, large.'],
      pt: ['Foco', 'Foco: um jogo de cada vez, em grande.'],
      es: ['Foco', 'Foco: un juego cada vez, en grande.'],
      fr: ['Focus', 'Focus\u00a0: un jeu à la fois, en grand.'],
      de: ['Fokus', 'Fokus: ein Spiel nach dem anderen, groß.'],
      zh: ['聚焦', '聚焦：一次一个游戏，大尺寸显示。'],
      ja: ['フォーカス', 'フォーカス：一度にひとつのゲームを大きく表示。'],
    },
  };
  // o texto alternativo da imagem de cada tema e a linha da versão, em cada língua
  const THEME_ALT = {
    en: 'The Home page of the {name} theme',
    pt: 'A página Início do tema {name}',
    es: 'La página de Inicio del tema {name}',
    fr: 'La page d’accueil du thème {name}',
    de: 'Die Startseite des Designs {name}',
    zh: '“{name}”主题的首页',
    ja: '「{name}」テーマのホーム画面',
  };
  const CHANNEL = {
    en: { alpha: 'alpha', beta: 'beta', stable: 'stable' },
    pt: { alpha: 'alfa', beta: 'beta', stable: 'estável' },
    es: { alpha: 'alfa', beta: 'beta', stable: 'estable' },
    fr: { alpha: 'alpha', beta: 'bêta', stable: 'stable' },
    de: { alpha: 'Alpha', beta: 'Beta', stable: 'stabil' },
    zh: { alpha: 'Alpha', beta: 'Beta', stable: '稳定版' },
    ja: { alpha: 'アルファ', beta: 'ベータ', stable: '安定版' },
  };
  const VERSION = {
    en: (v, ch, mb) => `Version ${v} (${ch})${mb ? `, ${mb} MB` : ''}, for Windows 10 and 11, 64-bit`,
    pt: (v, ch, mb) => `Versão ${v} (${ch})${mb ? `, ${mb} MB` : ''}, para Windows 10 e 11 de 64 bits`,
    es: (v, ch, mb) => `Versión ${v} (${ch})${mb ? `, ${mb} MB` : ''}, para Windows 10 y 11 de 64 bits`,
    fr: (v, ch, mb) => `Version ${v} (${ch})${mb ? `, ${mb}\u00a0Mo` : ''}, pour Windows 10 et 11, 64 bits`,
    de: (v, ch, mb) => `Version ${v} (${ch})${mb ? `, ${mb} MB` : ''}, für Windows 10 und 11, 64 Bit`,
    zh: (v, ch, mb) => `版本 ${v}（${ch}）${mb ? `，${mb} MB` : ''}，适用于 64 位 Windows 10 和 11`,
    ja: (v, ch, mb) => `バージョン ${v}（${ch}）${mb ? `、${mb} MB` : ''}、Windows 10 / 11（64 ビット）用`,
  };

  // as chaves cujo texto leva HTML (do próprio site, nunca de fora)
  const HTML_KEYS = new Set([]);

  const root = document.documentElement;
  const BASE = {};
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* sem armazenamento */ } },
  };
  // (a chave nova: quem tinha o português guardado pela escolha de antes, que só tinha PT e EN, também abre em inglês)
  const LANG_KEY = 'arcada-site-language';
  let lang = 'en';
  let release = null;
  let theme = 'original';

  // ------------------------------------------------------------------ a língua
  function remember() {
    // o texto em inglês é o que vem na página: fica guardado para voltar a ele
    for (const el of document.querySelectorAll('[data-i18n]')) BASE[el.dataset.i18n] = el.innerHTML;
    for (const el of document.querySelectorAll('[data-i18n-alt]')) BASE[`alt:${el.dataset.i18nAlt}`] = el.getAttribute('alt');
    for (const el of document.querySelectorAll('[data-i18n-aria-label]')) BASE[`aria:${el.dataset.i18nAriaLabel}`] = el.getAttribute('aria-label');    // (28/12) uma página com título próprio (privacy.html) diz no <html data-title="…"> a chave do título dela
    if (root.dataset.title) BASE[`title:${root.dataset.title}`] = document.title;
  }

  const known = (l) => Object.prototype.hasOwnProperty.call(LANGS, l);

  function setLang(next) {
    lang = known(next) ? next : 'en';
    const dict = T[lang] || null;
    root.lang = LANGS[lang].tag;
    for (const el of document.querySelectorAll('[data-i18n]')) {
      const k = el.dataset.i18n;
      if (!dict) { if (BASE[k] != null) el.innerHTML = BASE[k]; continue; }
      const v = dict[k];
      if (v == null) continue;
      if (HTML_KEYS.has(k)) el.innerHTML = v; else el.textContent = v;
    }
    for (const el of document.querySelectorAll('[data-i18n-alt]')) {
      const k = el.dataset.i18nAlt;
      const v = dict ? dict[k] : BASE[`alt:${k}`];
      if (v != null) el.setAttribute('alt', v);
    }
    for (const el of document.querySelectorAll('[data-i18n-aria-label]')) {
      const k = el.dataset.i18nAriaLabel;
      const v = dict ? dict[k] : BASE[`aria:${k}`];
      if (v != null) el.setAttribute('aria-label', v);
    }
    const tk = root.dataset.title;
    document.title = tk ? ((dict ? dict[tk] : BASE[`title:${tk}`]) || document.title) : LANGS[lang].title;
    for (const sel of document.querySelectorAll('[data-lang-select]')) if (sel.value !== lang) sel.value = lang;
    for (const b of document.querySelectorAll('[data-theme]')) {
      const t = THEMES[b.dataset.theme];
      if (t) b.textContent = (t[lang] || t.en)[0];
    }
    showTheme(theme, false);
    showRelease();
  }

  // ------------------------------------------------------------------ os temas
  function showTheme(id, animate = true) {
    const t = THEMES[id];
    if (!t) return;
    theme = id;
    const [name, caption] = t[lang] || t.en;
    const stage = document.querySelector('.stage');
    const img = document.querySelector('[data-theme-img]');
    const cap = document.querySelector('[data-theme-cap]');
    for (const b of document.querySelectorAll('[data-theme]')) {
      const on = b.dataset.theme === id;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    }
    if (cap) cap.textContent = caption;
    if (!img) return;
    const alt = (THEME_ALT[lang] || THEME_ALT.en).replace('{name}', name);
    const src = `img/home-${id}.jpg`;
    if (img.getAttribute('src') === src) { img.alt = alt; return; }
    if (animate && stage) stage.classList.add('swap');
    const next = new Image();
    next.onload = next.onerror = () => {
      img.src = src;
      img.alt = alt;
      if (stage) requestAnimationFrame(() => stage.classList.remove('swap'));
    };
    next.src = src;
  }

  function wireThemes() {
    const tabs = [...document.querySelectorAll('[data-theme]')];
    for (const b of tabs) b.addEventListener('click', () => showTheme(b.dataset.theme));
    const list = document.querySelector('.tabs');
    if (!list) return;
    list.addEventListener('keydown', (e) => {
      const i = tabs.findIndex((b) => b.dataset.theme === theme);
      let j = -1;
      if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = tabs.length - 1;
      if (j < 0) return;
      e.preventDefault();
      showTheme(tabs[j].dataset.theme);
      tabs[j].focus();
    });
  }

  // ------------------------------------------------------------------ descarregar
  /** O repositório das versões: o que o publicar-site.bat escreveu na página, ou o do endereço (dono.github.io/repo). */
  function repoOf() {
    const d = root.dataset.repo || '';
    if (/^[\w.-]+\/[\w.-]+$/.test(d)) return d;
    const h = /^([a-z0-9-]+)\.github\.io$/i.exec(location.hostname);
    const seg = location.pathname.split('/').filter(Boolean)[0];
    return h && seg ? `${h[1]}/${seg}` : null;
  }

  const channelOf = (v) => {
    const m = /^(\d+)\.(\d+)\./.exec(v || '');
    if (!m) return 'alpha';
    if (Number(m[1]) >= 1) return 'stable';
    return Number(m[2]) >= 1 ? 'beta' : 'alpha';
  };

  function showRelease() {
    const repo = repoOf();
    const all = repo ? `https://github.com/${repo}/releases` : null;
    for (const a of document.querySelectorAll('[data-releases]')) { if (all) a.href = all; else a.hidden = true; }
    // (28/12) o contacto da página de privacidade: os pedidos (issues) do repositório
    for (const a of document.querySelectorAll('[data-issues]')) { if (repo) a.href = `https://github.com/${repo}/issues`; else a.hidden = true; }
    const r = release;
    for (const a of document.querySelectorAll('[data-download]')) {
      if (r && r.url) a.href = r.url;
      else if (all) a.href = all;
    }
    for (const el of document.querySelectorAll('[data-version]')) {
      if (!r) continue;
      const ch = (CHANNEL[lang] || CHANNEL.en)[channelOf(r.version)];
      el.textContent = (VERSION[lang] || VERSION.en)(r.version, ch, r.mb);
    }
  }

  async function loadRelease() {
    const repo = repoOf();
    if (!repo) return;
    const key = `arcada-site-release:${repo}`;
    try {
      const c = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (c && Date.now() - c.at < 10 * 60 * 1000) { release = c.r; showRelease(); return; }
    } catch { /* sem cache */ }
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=10`, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) return;
      const list = await res.json();
      const rel = (Array.isArray(list) ? list : []).find((x) => x && !x.draft && (x.assets || []).some((a) => /^Arcada-Setup-.+\.exe$/i.test(a.name)));
      if (!rel) return;
      const asset = rel.assets.find((a) => /^Arcada-Setup-.+\.exe$/i.test(a.name));
      release = { version: String(rel.tag_name || '').replace(/^v/i, ''), url: asset.browser_download_url, mb: Math.round((asset.size || 0) / 1048576) };
      try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), r: release })); } catch { /* sem cache */ }
      showRelease();
    } catch { /* fica a ligação para a página das versões */ }
  }

  // ------------------------------------------------------------------ as capturas largas
  // (20/12) as capturas são da janela maximizada: num ecrã largo ficam largas, e aí a imagem fica com a largura toda
  // (o texto passa para cima dela). A forma vem das medidas do <img> (o publicar-site põe lá as da imagem) ou, sem
  // elas, da própria imagem quando acaba de carregar.
  const WIDE = 2.05;
  function markWide(img) {
    const fig = img.closest('figure');
    if (!fig) return;
    const w = img.naturalWidth || Number(img.getAttribute('width')) || 0;
    const h = img.naturalHeight || Number(img.getAttribute('height')) || 0;
    fig.classList.toggle('wide', !!(w && h && w / h >= WIDE));
  }
  function watchShots() {
    for (const img of document.querySelectorAll('figure img')) {
      markWide(img);
      img.addEventListener('load', () => markWide(img));
    }
  }

  // ------------------------------------------------------------------ arranque
  /** A língua para abrir: a do endereço (?lang=…), a escolhida antes neste browser, ou o inglês. */
  function firstLang() {
    let asked = null;
    try { asked = new URLSearchParams(location.search).get('lang'); } catch { asked = null; }
    if (asked && known(asked)) { store.set(LANG_KEY, asked); return asked; }
    const saved = store.get(LANG_KEY);
    return saved && known(saved) ? saved : 'en';
  }

  function start() {
    remember();
    watchShots();
    for (const sel of document.querySelectorAll('[data-lang-select]')) {
      sel.addEventListener('change', () => { store.set(LANG_KEY, sel.value); setLang(sel.value); });
    }
    wireThemes();
    setLang(firstLang());
    loadRelease();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
