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
      'trio.news.p': 'As últimas notícias, novidades e reviews do mundo dos videojogos, tecnologia e entretenimento.',
      'trio.releases.t': 'Lançamentos',
      'trio.releases.p': 'O calendário com os próximos lançamentos, com a tua wishlist e os jogos grátis por tempo limitado em destaque.',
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
      'more.free.t': 'Jogos free-to-play e demos',
      'more.free.p': 'Procura demos e jogos free-to-play que ainda não tens na biblioteca e adiciona-os diretamente pelo Arcada.',
      'more.lang.t': 'Sete idiomas',
      'more.lang.p': 'Português, Inglês, Espanhol, Francês, Alemão, Chinês simplificado e Japonês.',
      'privacy.title': 'Seguro e privado',
      'privacy.p1': 'O Arcada não recolhe informações sobre ti.',
      'privacy.p2': 'A biblioteca, as sessões, as definições e as imagens ficam guardadas localmente no teu computador.',
      'privacy.p3': 'São usadas cópias de segurança para levar os dados do teu Arcada para outro computador: são ficheiros teus, nada é partilhado online.',
      'alt.stats': 'As Estatísticas, com as horas por semana e os dias de jogo do último ano',
      'dl.title': 'Descarrega o Arcada',
      'dl.alpha': 'O Arcada ainda está em versão alfa: está em testes e vai mudando depressa.',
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
      'trio.releases.p': 'El calendario de los próximos lanzamientos, con tu lista de deseados y los juegos gratis por tiempo limitado destacados.',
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
      'privacy.p1': 'Arcada no recopila información sobre ti.',
      'privacy.p2': 'Tu biblioteca, tus sesiones, tus ajustes y tus imágenes se guardan localmente en tu ordenador.',
      'privacy.p3': 'Las copias de seguridad sirven para llevar los datos de tu Arcada a otro ordenador: son archivos tuyos y nada se comparte en internet.',
      'alt.stats': 'Las Estadísticas, con las horas por semana y los días de juego del último año',
      'dl.title': 'Descarga Arcada',
      'dl.alpha': 'Arcada todavía está en fase alfa: se está probando y cambia rápido.',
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
      'privacy.p1': 'Arcada ne collecte aucune information sur vous.',
      'privacy.p2': 'Votre bibliothèque, vos sessions, vos réglages et vos images restent enregistrés localement sur votre ordinateur.',
      'privacy.p3': 'Les sauvegardes servent à emporter les données de votre Arcada sur un autre ordinateur\u00a0: ce sont vos fichiers, rien n’est partagé en ligne.',
      'alt.stats': 'Les Statistiques, avec les heures par semaine et les jours de jeu de la dernière année',
      'dl.title': 'Télécharger Arcada',
      'dl.alpha': 'Arcada est encore en version alpha\u00a0: il est en test et évolue vite.',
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
      'privacy.p1': 'Arcada sammelt keine Informationen über dich.',
      'privacy.p2': 'Deine Bibliothek, Sitzungen, Einstellungen und Bilder werden lokal auf deinem Computer gespeichert.',
      'privacy.p3': 'Mit Sicherungskopien nimmst du die Daten deines Arcada auf einen anderen Computer mit: Es sind deine eigenen Dateien, nichts wird online geteilt.',
      'alt.stats': 'Die Statistiken mit Stunden pro Woche und Spieltagen im letzten Jahr',
      'dl.title': 'Arcada herunterladen',
      'dl.alpha': 'Arcada ist noch eine Alpha-Version: Es wird getestet und ändert sich schnell.',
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
      'privacy.p1': 'Arcada 不会收集关于你的信息。',
      'privacy.p2': '你的游戏库、游戏记录、设置和图片都保存在你的电脑本地。',
      'privacy.p3': '备份用于把 Arcada 的数据带到另一台电脑：它们是你自己的文件，不会在网上共享任何内容。',
      'alt.stats': '统计页面，显示每周时长和过去一年的游戏天数',
      'dl.title': '下载 Arcada',
      'dl.alpha': 'Arcada 仍处于 Alpha 阶段：正在测试中，变化很快。',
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
      'privacy.p1': 'Arcada はあなたに関する情報を収集しません。',
      'privacy.p2': 'ライブラリ、セッション、設定、画像はすべてあなたのコンピューターにローカル保存されます。',
      'privacy.p3': 'バックアップは Arcada のデータを別のコンピューターに移すためのものです。ファイルはあなたのもので、オンラインで共有されるものはありません。',
      'alt.stats': '統計。週ごとのプレイ時間と過去 1 年間のプレイ日が表示されている',
      'dl.title': 'Arcada をダウンロード',
      'dl.alpha': 'Arcada はまだアルファ版です。テスト中で、どんどん変わっていきます。',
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
    for (const el of document.querySelectorAll('[data-i18n-aria-label]')) BASE[`aria:${el.dataset.i18nAriaLabel}`] = el.getAttribute('aria-label');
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
    document.title = LANGS[lang].title;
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
