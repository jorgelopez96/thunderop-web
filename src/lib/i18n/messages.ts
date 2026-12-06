import type { Locale } from './locales.js';

const en = {
	meta: { title: 'Thunderop — Good chats. Brighter connections.', description: 'Your people, one place. Discover Thunderop: voice, video, screen sharing and communities for the moments you share.' },
	nav: { label: 'Main navigation', home: 'Home', experience: 'The experience', windows: 'For Windows', menu: 'Open navigation', close: 'Close navigation', skip: 'Skip to content', login: 'Log in', account: 'My account', webApp: 'Web app', goWebApp: 'Go to web app' },
	language: { label: 'Choose your language', es: 'Español', en: 'English' },
	hero: {
		eyebrow: 'CONNECT · PLAY · TOGETHER',
		lineOne: 'Voice, video &',
		lineTwo: 'communities.',
		tagline: 'Good chats. Brighter connections.',
		description: 'The best moments happen together. Talk, share your screen and find your people — all in one place, before, during and after the game.',
		download: 'Download for Windows',
		explore: 'Discover Thunderop',
		mascot: 'Thunderop’s purple lightning mascot wearing headphones and giving a thumbs up',
		floatingTop: 'Your whole crew. One place.',
		floatingBottom: 'A little closer. A lot more fun.',
		preview: 'A glimpse of the Thunderop experience',
		scroll: 'Meet your next favorite hangout'
	},
	features: {
		"eyebrow": "Everything you need",
		"titleLineOne": "Powerful features.",
		"titleLineTwo": "Real connections.",
		"description": "From casual hangouts to your next gaming session, bring your people together with tools that keep the conversation going.",
		"cards": {
			"voice": {
				"title": "Voice chat",
				"description": "Keep your crew close with voice channels, in the game and beyond."
			},
			"video": {
				"title": "Video calls",
				"description": "Share the moment face to face, even when your friends are miles away."
			},
			"screen": {
				"title": "Screen sharing",
				"description": "Show your game, share an idea or watch something together."
			},
			"communities": {
				"title": "Communities",
				"description": "Make a place for your people, with servers and channels for every interest."
			},
			"resources": {
				"title": "Low resource usage",
				"description": "More room for your game, with an app designed to stay out of your way."
			},
			"connection": {
				"title": "Fast & stable",
				"description": "Stay connected from the first hello to the last round, with a smooth experience."
			}
		}
	},
	preview: {
		online: 'Online', server: 'The crew', general: 'general', gaming: 'gaming', music: 'music', voice: 'The hangout',
		members: 'YOUR PEOPLE', connected: 'Voice connected', now: 'now', messageOne: 'One more game? 🎮',
		messageTwo: 'Always. Let’s go!', messageThree: 'I’m sharing my screen ✨', input: 'Message #general',
		sharing: 'Sharing a screen', live: 'LIVE', you: 'You', call: 'In good company',
		voiceRooms: 'VOICE ROOMS', chats: 'CHATS', inVoice: 'in voice', empty: 'empty', participants: 'Participants', stop: 'Stop watching', watch: 'Watch', clips: 'clips'
	},
	download: {
		title: 'Thunderop for Windows.',
		body: 'For now Thunderop is shared by invitation. Enter the code you were given to download the installer; after that it keeps itself up to date.',
		status: 'Invitation only', close: 'Download installer', dismiss: 'Close download information',
		code: 'Invitation code', checking: 'Checking…', wrong: 'That code is not right. Ask whoever invited you.', failed: 'Could not check the code. Try again.', tooMany: 'Too many attempts, wait a minute.',
		stable: 'Download 0.18.1',
		betaTitle: 'If Windows warns you', betaNote: 'Thunderop is not digitally signed yet, so Windows may warn you:',
		betaStep1: 'If “Windows protected your PC” shows up, click “More info” and then “Run anyway”.',
		betaStep2: 'If Windows Defender deletes it, open Windows Security → Virus & threat protection → Protection history, pick Thunderop and click “Restore”.',
		androidTitle: 'Thunderop for Android.',
		androidBody: 'For now Thunderop is shared by invitation. Enter the code you were given to download the app for your phone (APK).',
		androidStable: 'Download APK 0.18.1',
		androidHelpTitle: 'How to install it',
		androidStep1: 'Open the downloaded file (thunderop.apk) from your notifications or the Downloads folder.',
		androidStep2: 'If Android asks, allow installing apps from your browser (“Install unknown apps”).',
		androidStep3: 'Open Thunderop and allow the microphone and the camera. New versions are installed the same way, on top of the old one.',
		linuxTitle: 'Thunderop for Linux.',
		linuxBody: 'For now Thunderop is shared by invitation. Enter the code you were given and pick how to install it.',
		linuxAppImage: 'Download AppImage 0.18.1',
		linuxDeb: 'Download .deb 0.18.1',
		linuxDebTitle: 'Ubuntu, Zorin, Mint or Debian: use the .deb',
		linuxDeb1: 'Tap “Download .deb” above.',
		linuxDeb2: 'Open the Downloads folder and double click thunderop.deb. The software installer opens (on Zorin, “Software”): tap “Install” and type your password.',
		linuxDeb3: 'If you prefer the terminal, open it in Downloads and run:',
		linuxDebCmd: 'sudo apt install ./thunderop.deb',
		linuxDeb4: 'Search for “Thunderop” in the applications menu and open it. If you had an older version, it gets replaced.',
		linuxAppTitle: 'Other distros: use the AppImage',
		linuxApp1: 'Tap “Download AppImage” above.',
		linuxApp2: 'Right click thunderop.AppImage → Properties → Permissions → check “Allow executing file as program”. Or in the terminal:',
		linuxAppCmd: 'chmod +x thunderop.AppImage',
		linuxApp3: 'Double click to open it. If it does not open, FUSE is missing:',
		linuxFuseCmd: 'sudo apt install libfuse2',
		linuxFuseNote: 'On Ubuntu 24.04 or newer the package is called libfuse2t64.',
		linuxUpdates: 'For now the Linux app does not update itself: download the new version from here when it comes out.'
	},
	footer: 'Good chats. Brighter connections.'
};

type TranslationShape<T> = { [K in keyof T]: T[K] extends string ? string : TranslationShape<T[K]> };
export type Messages = TranslationShape<typeof en>;

const es: Messages = {
	meta: { title: 'Thunderop — Buenas charlas. Mejores conexiones.', description: 'Tu gente, en un solo lugar. Descubrí Thunderop: voz, video, pantalla compartida y comunidades para compartir más momentos.' },
	nav: { label: 'Navegación principal', home: 'Inicio', experience: 'La experiencia', windows: 'Para Windows', menu: 'Abrir navegación', close: 'Cerrar navegación', skip: 'Ir al contenido', login: 'Iniciar sesión', account: 'Mi cuenta', webApp: 'Aplicación web', goWebApp: 'Ir a la app web' },
	language: { label: 'Elegí tu idioma', es: 'Español', en: 'English' },
	hero: {
		eyebrow: 'CONECTÁ · JUGÁ · COMPARTÍ',
		lineOne: 'Voz, video y',
		lineTwo: 'comunidades.',
		tagline: 'Buenas charlas. Mejores conexiones.',
		description: 'Los mejores momentos se viven juntos. Hablá, compartí tu pantalla y encontrá a tu gente: todo en un lugar, antes, durante y después de cada partida.',
		download: 'Descargar para Windows',
		explore: 'Descubrí Thunderop',
		mascot: 'La mascota de Thunderop, un rayo violeta con auriculares y el pulgar arriba',
		floatingTop: 'Todo tu equipo. Un solo lugar.',
		floatingBottom: 'Más cerca. Mucho más divertido.',
		preview: 'Un vistazo a la experiencia Thunderop',
		scroll: 'Tu próximo punto de encuentro'
	},
	features: {
		"eyebrow": "Todo lo que necesitás",
		"titleLineOne": "Grandes funciones.",
		"titleLineTwo": "Conexiones reales.",
		"description": "De una charla entre amigos a la próxima partida, reuní a tu gente con herramientas para seguir conectados.",
		"cards": {
			"voice": {
				"title": "Chat de voz",
				"description": "Charlá con tu equipo en canales de voz, durante la partida y después también."
			},
			"video": {
				"title": "Videollamadas",
				"description": "Compartí el momento cara a cara, aunque tus amigos estén lejos."
			},
			"screen": {
				"title": "Pantalla compartida",
				"description": "Mostrá tu partida, compartí una idea o miren algo juntos."
			},
			"communities": {
				"title": "Comunidades",
				"description": "Creá un lugar para tu gente, con servidores y canales para cada interés."
			},
			"resources": {
				"title": "Bajo consumo",
				"description": "Más espacio para tu juego, con una app pensada para acompañarte sin interponerse."
			},
			"connection": {
				"title": "Rápido y estable",
				"description": "Seguí conectado del primer saludo a la última ronda, con una experiencia fluida."
			}
		}
	},
	preview: {
		online: 'En línea', server: 'El equipo', general: 'general', gaming: 'juegos', music: 'música', voice: 'Punto de encuentro',
		members: 'TU GENTE', connected: 'Voz conectada', now: 'ahora', messageOne: '¿Una partida más? 🎮',
		messageTwo: 'Siempre. ¡Vamos!', messageThree: 'Comparto mi pantalla ✨', input: 'Mensaje en #general',
		sharing: 'Compartiendo pantalla', live: 'EN VIVO', you: 'Vos', call: 'En buena compañía',
		voiceRooms: 'SALAS DE VOZ', chats: 'CHATS', inVoice: 'en voz', empty: 'vacía', participants: 'Participantes', stop: 'Dejar de ver', watch: 'Ver', clips: 'clips'
	},
	download: {
		title: 'Thunderop para Windows.',
		body: 'Por ahora Thunderop se comparte por invitación. Ingresá el código que te pasaron para bajar el instalador; después se actualiza solo.',
		status: 'Solo con invitación', close: 'Descargar instalador', dismiss: 'Cerrar información de descarga',
		code: 'Código de invitación', checking: 'Revisando…', wrong: 'Ese código no es correcto. Pedíselo a quien te invitó.', failed: 'No se pudo revisar el código. Probá de nuevo.', tooMany: 'Demasiados intentos, esperá un minuto.',
		stable: 'Descargar 0.18.1',
		betaTitle: 'Si Windows te avisa', betaNote: 'Thunderop todavía no tiene firma digital, así que Windows puede avisarte:',
		betaStep1: 'Si aparece «Windows protegió su PC», tocá «Más información» y después «Ejecutar de todas formas».',
		betaStep2: 'Si Windows Defender la borra, abrí Seguridad de Windows → Protección contra virus y amenazas → Historial de protección, elegí Thunderop y tocá «Restaurar».',
		androidTitle: 'Thunderop para Android.',
		androidBody: 'Por ahora Thunderop se comparte por invitación. Ingresá el código que te pasaron para bajar la app del celular (APK).',
		androidStable: 'Descargar APK 0.18.1',
		androidHelpTitle: 'Cómo instalarla',
		androidStep1: 'Abrí el archivo que se bajó (thunderop.apk) desde las notificaciones o la carpeta Descargas.',
		androidStep2: 'Si Android te lo pide, permití instalar apps desde tu navegador («Instalar apps desconocidas»).',
		androidStep3: 'Abrí Thunderop y dale permiso al micrófono y a la cámara. Las versiones nuevas se instalan igual, encima de la anterior.',
		linuxTitle: 'Thunderop para Linux.',
		linuxBody: 'Por ahora Thunderop se comparte por invitación. Ingresá el código que te pasaron y elegí cómo instalarla.',
		linuxAppImage: 'Descargar AppImage 0.18.1',
		linuxDeb: 'Descargar .deb 0.18.1',
		linuxDebTitle: 'Ubuntu, Zorin, Mint o Debian: con el .deb',
		linuxDeb1: 'Tocá «Descargar .deb» de arriba.',
		linuxDeb2: 'Abrí la carpeta Descargas y hacé doble clic en thunderop.deb. Se abre el instalador de programas (en Zorin, «Software»): tocá «Instalar» y poné tu contraseña.',
		linuxDeb3: 'Si preferís la terminal, abrila en Descargas y corré:',
		linuxDebCmd: 'sudo apt install ./thunderop.deb',
		linuxDeb4: 'Buscá «Thunderop» en el menú de aplicaciones y abrila. Si tenías una versión anterior, se reemplaza sola.',
		linuxAppTitle: 'Otras distros: con el AppImage',
		linuxApp1: 'Tocá «Descargar AppImage» de arriba.',
		linuxApp2: 'Clic derecho en thunderop.AppImage → Propiedades → Permisos → marcá «Permitir ejecutar el archivo como un programa». O en la terminal:',
		linuxAppCmd: 'chmod +x thunderop.AppImage',
		linuxApp3: 'Abrila con doble clic. Si no abre, falta FUSE:',
		linuxFuseCmd: 'sudo apt install libfuse2',
		linuxFuseNote: 'En Ubuntu 24.04 o más nuevo el paquete se llama libfuse2t64.',
		linuxUpdates: 'Por ahora la app de Linux no se actualiza sola: cuando salga una versión nueva, bajala de nuevo desde acá.'
	},
	footer: 'Buenas charlas. Mejores conexiones.'
};

export const messages: Record<Locale, Messages> = { es, en };
