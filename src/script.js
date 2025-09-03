document.addEventListener("DOMContentLoaded", function(){
	const cat = document.querySelector('.cat');
	const body = document.querySelector('.body');
	const head = document.querySelector('.head');
	const eyes = document.querySelectorAll('.eyes circle');
	const eyel = document.querySelectorAll('.eyes-l');
	const eyer = document.querySelectorAll('.eyes-r');
	const ears = document.querySelectorAll('.ears');
	const earsl = document.querySelector('.ears-l');
	const earsr = document.querySelector('.ears-r');
	const tail = document.querySelector('.tail'); 
	const backlegs = document.querySelector('.backlegs');
	const frontlegs = document.querySelector('.frontlegs');
	const frontlegs1 = document.querySelector('.frontlegs1');
	const backcircle = document.querySelector('.body-backcircle');
	const frontcircle = document.querySelector('.body-frontcircle');
	const bodybetween = document.querySelector('.body-between');
	const logo = document.querySelector('.logoani');
	const logofix = document.querySelector('.logo');
	const resetbutton = document.querySelector('.restart');
	const ani = document.querySelector('.animation-wrapper');
	const layout = document.querySelector('.layout');

	// New elements for effects
	const matrixRain = document.getElementById('matrixRain');
	const progressContainer = document.querySelector('.progress-container');
	const progressFill = document.getElementById('progressFill');
	const progressText = document.getElementById('progressText');
	
	// Store and Chat elements
	const storeButton = document.getElementById('storeButton');
	const storeModal = document.getElementById('storeModal');
	const closeStore = document.getElementById('closeStore');
	const storeBody = document.getElementById('storeBody');
	const chatToggle = document.getElementById('chatToggle');
	const chatBar = document.getElementById('chatBar');
	const chatBarContent = document.getElementById('chatBarContent');
	const chatMessages = document.getElementById('chatMessages');
	const chatInput = document.getElementById('chatInput');
	const sendMessage = document.getElementById('sendMessage');
	const referencesButton = document.getElementById('referencesButton');
	const viewCount = document.getElementById('viewCount');
	const centerButtons = document.querySelector('.center-buttons');
	
	// Matrix characters for rain effect
	const matrixChars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
	
	// Chat variables
	let userCounter = 1;
	let currentUser = 'Usuario ' + userCounter;
	let messageId = 1;
	
	// Initialize effects
	initMatrixRain();
	initSmokeEffect();
	initProgressBar();
	initStore();
	initChat();
	initViewCounter();
	loadMessagesFromDB();
	loadViewCountFromDB();

	//start-animation
	function initAni(){
		const tl = new TimelineMax({delay:0.5, onComplete:logoVisible});
		const tl_eye = new TimelineMax({delay:1.5, repeat:3, repeatDelay: 1});
		resetit();
		logonotVisible();
		tl.to([head, eyes, ears], 0.2, {y:45, x:30})
		  .addLabel("twink")
		  .to(eyel, 0.1, {scaleY:1, y:45}, "twink-=0.1")
		  .to(eyel, 0.1, {scaleY:0.1, y:55}, "twink")
		  .to(eyel, 0.1, {scaleY:1, y:45}, "twink +=0.1")
		  .to(eyer, 0.1, {scaleY:0.1, y:55}, "twink")
		  .to(eyer, 0.1, {scaleY:1, y:45}, "twink +=0.1")
		  .to(earsl, 0.1, {y:8, x:-5, rotation:-20}, "twink +=0.1")
		  .to(earsr, 0.1, {y:16, x:-15, rotation:-60}, "twink +=0.1")
		  .set(frontlegs, {opacity: 1},"+=0.5")
		  .to(frontlegs1, 0.1, {y:35, x:15, rotation:-60})
		  .to(logo, 0.1, {x:5})
		  .to(frontlegs1, 0.1, {y:35, x:5, rotation:-60})
		  .to(frontlegs1, 0.1, {y:35, x:15, rotation:-60})
		  .to(logo, 0.3, {x:10})
		  .to(frontlegs1, 0.1, {y:35, x:-5, rotation:-60})
		  .to(frontlegs1, 0.1, {y:35, x:25, rotation:-60},"+=0.5")
		  .to(logo, 0.1, {x:12})
		  .to(frontlegs1, 0.1, {y:35, x:5, rotation:-60})
		  .to(frontlegs1, 0.1, {y:35, x:25, rotation:-60})
		  .to(logo, 0.3, {x:17})
		  .to(frontlegs1, 0.1, {y:35, x:-5, rotation:-60})
		  .to(frontlegs1, 0.1, {y:35, x:35, rotation:-60})
		  .to(logo, 0.1, {x:20})
		  .to(frontlegs1, 0.1, {y:35, x:-5, rotation:-60})
		  .to(frontlegs1, 0.1, {y:30, x:30, rotation:-60, scaleY: 1.2})
		  .to(logo, 0.5, {x:30})
		  .to(logo, 0.1, {rotation:10})
		  .to(frontlegs1, 0.1, {y:35, x:-15, rotation:-60, scaleY: 1})
		  .addLabel("wiggle")
		  .to([head, eyes, ears], 0.1, {y:48}, "wiggle")
		  .to(earsl, 0.1, {y:10, x:-5, rotation:-20}, "wiggle")
		  .to(earsr, 0.1, {y:18, x:-15, rotation:-60}, "wiggle")
		  .to(backcircle, 0.1, {y:30, x:40}, "wiggle =-0.2")
		  .to(backcircle, 0.1, {y:30, x:37}, "wiggle =-0.1")
		  .to(backcircle, 0.1, {y:35, x:40}, "wiggle")
		  .to(backcircle, 0.1, {y:30, x:40})
		  .to(backcircle, 0.1, {y:30, x:37})
		  .to(backcircle, 0.1, {y:35, x:40})
		  .to(backcircle, 0.1, {y:30, x:40})
		  .to(backcircle, 0.1, {y:30, x:37})
		  .to(backcircle, 0.1, {y:35, x:40})
		  .addLabel("logowiggle")
		  .to(frontlegs1, 0.1, {y:35, x:30, rotation:-60, scaleY: 1.25}, "logowiggle-=0.1")
		  .to(logo, 0.1, {rotation:60, x:70}, "logowiggle")
		  .to(logo, 0.5, {y:50}, "logowiggle+=0.1")
		  .to(logo, 0.1, {rotation:120}, "logowiggle+=0.1")
		  .to(logo, 0.1, {rotation:270}, "logowiggle+=0.2")
		  .to(logo, 0.5, {y:550, x:90}, "logowiggle+=0.2")
		  .to(logo, 0.5, {opacity: 0}, "logowiggle")
		  .to(frontlegs1, 0.1, {y:35, x:-15, rotation:-60, scaleY: 1})
		  .addLabel("jump")
		  .to([head, eyes, ears], 0.1, {y:5}, "jump")
		  .to(frontcircle, 0.1, {y:15, x:5}, "jump")
		  .to(bodybetween, 0.1, {rotation:-25, x:25, y:38}, "jump")
		  .to(frontlegs1, 0.1, {y:0, x:0, rotation:0}, "jump")
		  .to(tail, 0.1, {y:115, x:20, rotation:-10}, "jump")
		  .to(frontlegs, 0.1, {y:-20}, "jump+=0.1")

		  .to([head, eyes, ears, frontcircle], 0.1, {x:75, y:5}, "jump+=0.2")
		  .to(frontcircle, 0.1, {x:55, y:5}, "jump+=0.2")
		  .to(bodybetween, 0.1, {scaleX: 1, x:45, y:25, rotation:-15}, "jump+=0.2")
		  .to(backcircle, 0.1, {x:50, y:25}, "jump+=0.2")
		  .to(backlegs, 0.1, {x:70}, "jump+=0.2")

		  .to(frontlegs, 0.1, {x:250, y:5, rotation:-45}, "jump+=0.3")
		  .to(frontcircle, 0.1, {x:250}, "jump+=0.3")
		  .to(backcircle, 0.1, {y:0, x:250}, "jump+=0.3")
		  .to(bodybetween, 0.1, {y:0, x:255, scaleX: 1, rotation:4}, "jump+=0.3")
		  .to([head, eyes, ears], 0.1, {x:275}, "jump+=0.3")
		  .to(tail, 0.1, {y:25, x:230, rotation:15}, "jump+=0.3")
		  .to(backlegs, 0.1, {rotation:45, x:250, y:-25}, "jump+=0.3")

		  .to(frontlegs, 0.1, {x:340, y:105, rotation:-15}, "jump+=0.4")
		  .to(frontcircle, 0.1, {x:340, y:105}, "jump+=0.4")
		  .to(backcircle, 0.1, {y:60, x:350}, "jump+=0.4")
		  .to(bodybetween, 0.1, {y:70, x:380, scaleX: 1, rotation:35}, "jump+=0.4")
		  .to([head, eyes, ears], 0.1, {x:385, y:125}, "jump+=0.4")
		  .to(tail, 0.1, {y:50, x:370, rotation:35}, "jump+=0.4")
		  .to(backlegs, 0.1, {rotation:95, x:350, y:5}, "jump+=0.4")

		  .to(frontlegs, 0.1, {x:420, y:205, rotation:-15}, "jump+=0.5")
		  .to(frontcircle, 0.1, {x:420, y:205}, "jump+=0.5")
		  .to(backcircle, 0.1, {y:160, x:430}, "jump+=0.5")
		  .to(bodybetween, 0.1, {y:170, x:460, scaleX: 1, rotation:35}, "jump+=0.5")
		  .to([head, eyes, ears], 0.1, {x:465, y:225}, "jump+=0.5")
		  .to(tail, 0.1, {y:150, x:450, rotation:35}, "jump+=0.5")
		  .to(backlegs, 0.1, {rotation:95, x:430, y:95}, "jump+=0.5")

		  .to(cat, 0.5, {opacity: 0}, "jump+=0.3");
		//cat blinking
		tl_eye.addLabel("twinkall")
			.to(eyel, 0.1, {scaleY:0.1, y:55}, "twinkall")
			.to(eyel, 0.1, {scaleY:1, y:45}, "twinkall +=0.1")
		    .to(eyer, 0.1, {scaleY:0.1, y:55}, "twinkall")
		    .to(eyer, 0.1, {scaleY:1, y:45}, "twinkall +=0.1");
	}
	function logoVisible() {
  		logofix.classList.add("visible");
  		resetbutton.classList.add('visible');
  		ani.classList.add("notvisible");
  		layout.classList.remove("notvisible");
  		
  		// Show buttons and chat after animation completes
  		setTimeout(() => {
  			centerButtons.classList.add('visible');
  			chatBar.classList.add('visible');
  		}, 1000);
	}
	function logonotVisible(){
		logofix.classList.remove("visible");
		resetbutton.classList.remove('visible');
		ani.classList.remove("notvisible");
		layout.classList.add("notvisible");
		
		// Hide buttons and chat when animation restarts
		centerButtons.classList.remove('visible');
		chatBar.classList.remove('visible');
	}
	function resetit(){
	  TweenMax.set([head, eyes, ears], {y:20, x:30});
	  TweenMax.set(backcircle, {y:35, x:40});
	  TweenMax.set(cat, {opacity: 1});
	  TweenMax.set(bodybetween, {scaleX: 0.5, y:35, x:45, rotation: 0});
	  TweenMax.set(frontcircle, {y:35, x:10});
	  TweenMax.set(head, {y:20});
	  TweenMax.set(eyel, {scaleY:1});
	  TweenMax.set(eyer, {scaleY:1});
	  TweenMax.set(ears, {y:20});
	  TweenMax.set(tail, {y:110, x:30, rotation:0});
	  TweenMax.set(backlegs, {rotation:-100, y:55, x:50});
	  TweenMax.set(frontlegs, {y:0, x:0, rotation:0});
	  TweenMax.set(logo, {opacity: 1, x:0, y:0, rotation: 0});
	  TweenMax.set(earsl, {x:0, y:0, rotation: 0});
	  TweenMax.set(earsr, {x:0, y:0, rotation: 0});
	}
	initAni();
	// El botón ahora es un enlace a Telegram, no necesita event listener
	
	// Matrix Rain Effect - Bucle continuo
	function initMatrixRain() {
		const columns = Math.floor(window.innerWidth / 15);
		
		// Crear columnas iniciales
		for (let i = 0; i < columns; i++) {
			createMatrixColumn(i);
		}
		
		// Crear nuevas columnas continuamente para evitar cortes
		setInterval(() => {
			createMatrixColumn(Math.floor(Math.random() * columns));
		}, 200);
	}
	
	function createMatrixColumn(index) {
		const column = document.createElement('div');
		column.className = 'matrix-column';
		column.style.left = (index * 15) + 'px';
		column.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
		column.style.animationDelay = '0s'; // Sin delay para bucle continuo
		
		// Generate random characters
		let text = '';
		for (let i = 0; i < 25; i++) {
			text += matrixChars[Math.floor(Math.random() * matrixChars.length)] + '<br>';
		}
		column.innerHTML = text;
		
		matrixRain.appendChild(column);
		
		// Remove column after animation completes
		setTimeout(() => {
			if (column.parentNode) {
				column.remove();
			}
		}, 4000);
	}
	
	// Smoke Effect
	function initSmokeEffect() {
		// Create smoke container
		const smokeContainer = document.createElement('div');
		smokeContainer.className = 'smoke-effect';
		smokeContainer.style.top = '50%';
		smokeContainer.style.left = '50%';
		smokeContainer.style.transform = 'translate(-50%, -50%)';
		document.body.appendChild(smokeContainer);
		
		// Generate smoke particles periodically
		setInterval(() => {
			createSmokeParticle(smokeContainer);
		}, 800); // Mucho más frecuente
	}
	
	function createSmokeParticle(container) {
		const particle = document.createElement('div');
		particle.className = 'smoke-particle';
		particle.style.left = (Math.random() * 80 - 40) + 'px'; // Área más concentrada
		particle.style.top = (Math.random() * 30 - 15) + 'px';
		
		container.appendChild(particle);
		
		// Remove particle after animation
		setTimeout(() => {
			particle.remove();
		}, 3000); // Duración más larga
	}
	
	// Progress Bar
	function initProgressBar() {
		progressContainer.classList.add('visible');
		updateProgress(0, 'Initializing...');
		
		// Simulate progress during animation
		let progress = 0;
		const progressInterval = setInterval(() => {
			progress += Math.random() * 15;
			if (progress >= 100) {
				progress = 100;
				updateProgress(progress, 'Complete!');
				clearInterval(progressInterval);
				setTimeout(() => {
					progressContainer.classList.remove('visible');
				}, 2000);
			} else {
				updateProgress(progress, 'Loading...');
			}
		}, 200);
	}
	
	function updateProgress(percent, text) {
		progressFill.style.width = percent + '%';
		progressText.textContent = text;
	}
	
	// Store functionality
	function initStore() {
		storeButton.addEventListener('click', () => {
			storeModal.classList.add('visible');
			loadStoreContent();
		});
		
		closeStore.addEventListener('click', () => {
			storeModal.classList.remove('visible');
		});
		
		// Close store when clicking outside
		storeModal.addEventListener('click', (e) => {
			if (e.target === storeModal) {
				storeModal.classList.remove('visible');
			}
		});
		
		referencesButton.addEventListener('click', () => {
			window.open('https://t.me/referenciaszgatoo', '_blank');
		});
	}
	
	function loadStoreContent() {
		const storeContent = `
			<div class="product-section">
				<div class="section-title">#GRUPOVIP</div>
				<div class="product-item">🔥Accede a contenido exclusivo y actualizado</div>
				<div class="product-item">🪙 Contenido Disponible actualmente:</div>
				<div class="product-item">☢️ CODES & MÉTODOS</div>
				<div class="product-item">➡️Code Selenium</div>
				<div class="product-item">➡️Método duplicado TIVE</div>
				<div class="product-item">➡️Método TEMU (Reembolso 100%)</div>
				<div class="product-item">➡️Método VPN</div>
				<div class="product-item">➡️Método Izipay</div>
				<div class="product-item">➡️Método IP</div>
				<div class="product-item">➡️Método ULP</div>
				<div class="product-item">➡️Método Gmail</div>
				<div class="product-item">➡️Y mas Métodos</div>
				<div class="product-item">🖥 PROGRAMAS & TOOLS</div>
				<div class="product-item">➡️Combo Tools</div>
				<div class="product-item">➡️Seeker</div>
				<div class="product-item">➡️Checker FullCarga Titan v2.0</div>
				<div class="product-item">➡️Guía de Termux</div>
				<div class="product-item">➡️Herramientas para BINS</div>
				<div class="product-item">➡️SBD</div>
				<div class="product-item">➡️CBD</div>
				<div class="product-item">💻 BASES DE DATOS</div>
				<div class="product-item">➡️RVE(Argentina)</div>
				<div class="product-item">➡️RENIEC</div>
				<div class="product-item">➡️IZIPAY</div>
				<div class="product-item">➡️SUNARP</div>
				<div class="product-item">➡️CHAMOS</div>
				<div class="product-item">➡️ENEL</div>
				<div class="product-item">➡️ESSALUD</div>
				<div class="product-item">➡️ARGENTINA</div>
				<div class="product-item">➡️INDONESIA</div>
				<div class="product-item">➡️JAPON</div>
				<div class="product-item">➡️INE</div>
				<div class="product-item">➡️EUU</div>
				<div class="product-item">➡️ Y MAS BASE DE DATOS</div>
				<div class="product-item">☢️APIS</div>
				<div class="product-item">➡️RENIEC+FOTO</div>
				<div class="product-item">➡️SUNEDU</div>
				<div class="product-item">➡️RUC</div>
				<div class="product-item">➡️RAZON SOCIAL</div>
				<div class="product-item">➡️OSIPTEL Y MAS</div>
				<div class="product-item">🛠 CONFIGS & SCRIPTS</div>
				<div class="product-item">➡️Configs SilverBullet</div>
				<div class="product-item">➡️OpenBullet + cursos</div>
				<div class="product-item">💝 CURSOS & MATERIAL</div>
				<div class="product-item">➡️Curso Python desde cero (Udemy)</div>
				<div class="product-item">➡️Manual de hacking de aplicaciones</div>
				<div class="product-item">➡️Extras y guías</div>
				<div class="product-item">➡️Cursos De Programación</div>
				<div class="product-item">♾ EXTRAS</div>
				<div class="product-item">♾PLANTILLAS</div>
				<div class="product-item">♾PANEL DE SEGUIDORES</div>
				<div class="product-item">♾USUARIOS</div>
				<div class="product-item">♾BOT SPAM</div>
				<div class="product-item">♾COMBOS INTELX SEMANALES</div>
				<div class="product-item">🤍Y MUCHO MAS</div>
			</div>
			
			<div class="product-section">
				<div class="section-title">💻 DOXEO</div>
				<div class="product-item">✔️ RESPUESTA INMEDIATA ✔️</div>
				<div class="product-item">-Solo se necesita: DNI,NOMBRE, PLACA DE AUTO O TELEFONO</div>
				<div class="product-item">--—--MINSA ✔️</div>
				<div class="product-item">➡️DNI Info + Foto</div>
				<div class="product-item">➡️DNI Virtual Azul-Amarillo</div>
				<div class="product-item">--—-RENIEC ✔️</div>
				<div class="product-item">➡️DNI Info + Foto</div>
				<div class="product-item">➡️DNI Virtual Azul-Amarillo</div>
				<div class="product-item">➡️DNI Virtual Azul-Amarillo con Firma</div>
				<div class="product-item">➡️DNI Virtual Azul-Amarillo con Huellas</div>
				<div class="product-item">--—TELEFONIA ✔️</div>
				<div class="product-item">➡️Teléfonos Generales</div>
				<div class="product-item">➡️Titular Teléfonos Osiptel</div>
				<div class="product-item">➡️Titular Con DNI Tiempo Real</div>
				<div class="product-item">--—SPAM✔️</div>
				<div class="product-item">➡️Spam Por WhatsApp Llamadas-Mensajes</div>
				<div class="product-item">--—FAMILIARES ✔️</div>
				<div class="product-item">➡️Familia + Fotos</div>
				<div class="product-item">➡️Árbol Genealógico</div>
				<div class="product-item">➡️Integrantes del Hogar</div>
				<div class="product-item">Consulta Familia Con Foto (Hogar)</div>
				<div class="product-item">--—-SUNAT ✔️</div>
				<div class="product-item">➡️Reporte Financiero Deudas PDF</div>
				<div class="product-item">➡️Trabajo - Sueldo</div>
				<div class="product-item">➡️Consulta RUC</div>
				<div class="product-item">➡️Multas Electorales</div>
				<div class="product-item">--—VEHICULOS ✔️</div>
				<div class="product-item">➡️Verifica Vehículos en Sunarp</div>
				<div class="product-item">➡️Datos de Placa</div>
				<div class="product-item">➡️Datos Detallados de Placa</div>
				<div class="product-item">➡️Revisión Técnica</div>
				<div class="product-item">➡️Boleta Informativa Vehicular PDF</div>
				<div class="product-item">➡️Historial SOAT</div>
				<div class="product-item">➡️Licencia Electrónica PDF</div>
				<div class="product-item">--—--DELITOS ✔️</div>
				<div class="product-item">➡️Certificado Denuncias Policiales</div>
				<div class="product-item">➡️Requisitorias - RQ (PDF)</div>
				<div class="product-item">➡️Carpetas Fiscales PDF</div>
				<div class="product-item">➡️Antecedentes Vigentes</div>
				<div class="product-item">--—--SUNARP ✔️</div>
				<div class="product-item">➡️Propiedades</div>
				<div class="product-item">➡️Partidas</div>
				<div class="product-item">--—--ACTAS ✔️</div>
				<div class="product-item">➡️Acta de Nacimiento</div>
				<div class="product-item">➡️Acta de Matrimonio</div>
				<div class="product-item">➡️Acta de Resurrecion</div>
				<div class="product-item">--—--SUNEDU ✔️</div>
				<div class="product-item">➡️Títulos Universitarios</div>
				<div class="product-item">--—-SIS/ESSALUD ✔️</div>
				<div class="product-item">➡️Verificación de SIS</div>
				<div class="product-item">➡️Verificación de Essalud</div>
				<div class="product-item">--—--Y MUCHO MAS</div>
			</div>
			
			<div class="product-section">
				<div class="section-title">🤖 BOT DE DOXEO</div>
				<div class="product-item">🙂¡Bienvenido a Olimpo Data, tu aliado perfecto en el mundo del doxeo!👺</div>
				<div class="product-item">¿Necesitas información rápida y precisa sobre cualquier persona?🎉</div>
				<div class="product-item">¡Olimpo Data es la solución! Con nuestra avanzada tecnología, puedes obtener datos detallados utilizando solo el DNI, nombre o número de celular....♾</div>
				<div class="product-item">❕ ¿Por qué elegir Olimpo Data?</div>
				<div class="product-item">➡️Resultados instantáneos y precisos.</div>
				<div class="product-item">➡️Interfaz intuitiva y fácil de usar.</div>
				<div class="product-item">➡️Información actualizada y confiable.✅</div>
				<div class="product-item">No dejes que la falta de información te limite. Con Olimpo Data, tendrás todas las herramientas necesarias para obtener la información que buscas. ¡Únete a la revolución del doxeo y descubre todo lo que Olimpo Data puede ofrecerte!💻</div>
				<div class="product-item">🐈PRECIOS EN PROMOCIÓN 🎁APROVECHA!</div>
			</div>
			
			<div class="product-section">
				<div class="section-title">🏆APIS & BASES DE DATOS</div>
				<div class="product-item">🏆API:</div>
				<div class="product-item"> —> RENIEC-FOTO</div>
				<div class="product-item"> —> SUNEDU</div>
				<div class="product-item"> —> RAZON SOCIAL</div>
				<div class="product-item"> —> OSIPTEL</div>
				<div class="product-item"> —> RUC</div>
				<div class="product-item"> —> ARGENTINA</div>
				<div class="product-item">👁BASE DE DATOS:</div>
				<div class="product-item">🗣🇵🇪RENIEC —> 6.207.924.047bytes</div>
				<div class="product-item">🗣🇵🇪ENEL —> 111.888.669bytes</div>
				<div class="product-item">🗣🇵🇪ESSALUD —> 1.108.758.399bytes</div>
				<div class="product-item">🗣🇻🇪SAIME(CHAMOS) —> 13.755.466.558bytes</div>
				<div class="product-item">🗣🇺🇸USA —> 21.123.687.127bytes</div>
				<div class="product-item">😀🇵🇪TELEFONOS —> 78.109.521bytes</div>
				<div class="product-item">🔘🇯🇵JAPON —> 3.646.127.305bytes</div>
				<div class="product-item">😀🇻🇪INTT —> 255.704.966bytes</div>
				<div class="product-item">🟡🇵🇪FIRMAS —> 8.844.041.816bytes</div>
				<div class="product-item">🟣🇮🇩INDONESIA —> 58.025.933bytes</div>
				<div class="product-item">🟢🇦🇷ARGENTINA —> 1.744.657.966bytes</div>
				<div class="product-item">💟🇵🇪IZIPAY —> 26.198.052.864Bytes</div>
				<div class="product-item">🆕🇦🇷RVE ARGENTINA —> 447.934.464Bytes</div>
				<div class="product-item">🟢🇵🇪SUNARP —> 878.669.824Bytes</div>
				<div class="product-item">🤍🇵🇪SISFO —> 9.120.544.000Bytes</div>
			</div>
			
			<div class="product-section">
				<div class="section-title">📺 CUENTAS/PERFILES STREAMING</div>
				<div class="product-item">💗 CON GARANTÍA Y SOPORTE✅</div>
				<div class="product-item">💗 CUENTAS SIN INTERRUPCIONES✅</div>
				<div class="product-item">💗 CUENTAS SEGURAS😀✅</div>
				<div class="product-item">🦢Netflix 📺</div>
				<div class="product-item">🦢Disney Premium📺</div>
				<div class="product-item">🦢Crunchyroll 📺</div>
				<div class="product-item">🦢Max📺</div>
				<div class="product-item">🦢Vix</div>
				<div class="product-item">🦢Paramount📺</div>
				<div class="product-item">🦢Youtube Premium📺</div>
				<div class="product-item">💔 GARANTÍA Y SOPORTE</div>
				<div class="product-item">❤️RENOVACIÓN</div>
				<div class="product-item">🐈 Pregunta con Confianza</div>
			</div>
			
			<div class="product-section">
				<div class="section-title">🏥 DESCANSO MEDICO</div>
				<div class="product-item">✨MINSA O CLINICA</div>
				<div class="product-item">✨BOLETA DE ATENCION</div>
				<div class="product-item">✨RECETA MEDICA</div>
				<div class="product-item">✨DESCANSO MEDICO</div>
				<div class="product-item">✨SUBIDO AL SISTEMA</div>
			</div>
			
			<div class="product-section">
				<div class="section-title">📱 SEGUIDORES LIKES COM</div>
				<div class="product-item">💗 OBTEN SEGUIDORES, LIKES, COMENTARIOS Y MUCHO MAS:</div>
				<div class="product-item">💥📱 INSTAGRAM</div>
				<div class="product-item">💥📱 FACEBOOK</div>
				<div class="product-item">💥📱 TIKTOK</div>
				<div class="product-item">💥📱 TELEGRAM</div>
				<div class="product-item">💥📱 TWITER</div>
				<div class="product-item">💥📱 YOUTUBE</div>
				<div class="product-item">📱AHORA TAMBIEN PUNTOS DE BATALLA EN TIKTOK!! ⬆️⬆️⚔️</div>
				<div class="product-item">📌TAMBIEN SE VENDE METODO CON ASESORIA✅</div>
				<div class="product-item">👄CRECE COMO LA ESPUMA A LOS MEJORES PRECIOS👄</div>
			</div>
			
			<div class="product-section">
				<div class="section-title">🔪 HACK PISHING</div>
				<div class="product-item">🔪TOXICO O TOXICA QUIERES SABER CON QUIEN HABLA O INTERACTUA EN LAS REDES??? 👁👁</div>
				<div class="product-item">🔴Ahora es posible con el metodo phishing, tiendele una trampa y descubre todo lo que quieras saber.</div>
				<div class="product-item">🔴Metodo garantizado y con asesoria gratis.</div>
				<div class="product-item">🔴Hackea FACEBOOK, INSTAGRAM, PAYPAL, HOTMAIL, ETC🫶📒📘📷</div>
				<div class="product-item">⚡️ CONTACTAME:</div>
			</div>
			
			<div class="product-section">
				<div class="section-title">📱 BLOQUEO IME+Linea</div>
				<div class="product-item">🫦 ODIAS A ALGUIEN Y QUIERES VENGANZA?</div>
				<div class="product-item">🦋SE BLOQUEA LINEA TELEFONICA</div>
				<div class="product-item">🦋SE BLOQUEA DISPOSITIVO</div>
				<div class="product-item">🦋CON TAN SOLO SU NUMERO DE CELULAR</div>
			</div>
		`;
		
		storeBody.innerHTML = storeContent;
	}
	
	// Chat functionality
	function initChat() {
		chatToggle.addEventListener('click', () => {
			chatBar.classList.toggle('collapsed');
		});
		
		// Also toggle when clicking on header
		document.querySelector('.chat-bar-header').addEventListener('click', () => {
			chatBar.classList.toggle('collapsed');
		});
		
		sendMessage.addEventListener('click', sendChatMessage);
		chatInput.addEventListener('keypress', (e) => {
			if (e.key === 'Enter') {
				sendChatMessage();
			}
		});
		
		// Load fake comments
		loadFakeComments();
	}
	
	function loadFakeComments() {
		// This function is now replaced by loadMessagesFromDB()
		// But we keep it as fallback
		const fakeComments = [
			{ user: 'Usuario 1', message: 'Gracias' },
			{ user: 'Usuario 2', message: 'informacion porfa' },
			{ user: 'Usuario 3', message: 'precio del doxeo' },
			{ user: 'Usuario 4', message: 'waaaa' },
			{ user: 'Usuario 5', message: 'oño' },
			{ user: 'Usuario 6', message: 'izibixi' },
			{ user: 'Usuario 7', message: ':v' },
			{ user: 'Usuario 8', message: 'buen servicio' },
			{ user: 'Usuario 9', message: 'recomendado' },
			{ user: 'Usuario 10', message: 'funciona perfecto' }
		];
		
		fakeComments.forEach(comment => {
			addMessageToChat(comment.user, comment.message, false);
		});
	}
	
	// Load messages from database
	function loadMessagesFromDB() {
		fetch('/api/messages')
			.then(response => response.json())
			.then(messages => {
				// Clear existing messages
				chatMessages.innerHTML = '';
				
				if (messages.length === 0) {
					// Load fake comments if no messages in DB
					loadFakeComments();
				} else {
					// Load real messages from DB
					messages.forEach(msg => {
						addMessageToChat(msg.username, msg.message, false);
					});
				}
			})
			.catch(error => {
				console.error('Error loading messages:', error);
				// Fallback to fake comments
				loadFakeComments();
			});
	}
	
	// Load view count from database
	function loadViewCountFromDB() {
		fetch('/api/views')
			.then(response => response.json())
			.then(data => {
				viewCount.textContent = data.count;
			})
			.catch(error => {
				console.error('Error loading view count:', error);
			});
	}
	
	function sendChatMessage() {
		const message = chatInput.value.trim();
		if (message) {
			// Send message to database
			fetch('/api/messages', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					username: currentUser,
					message: message
				})
			})
			.then(response => response.json())
			.then(data => {
				addMessageToChat(currentUser, message, true);
				chatInput.value = '';
				
				// Auto-reply after 2 seconds
				setTimeout(() => {
					const replies = ['Gracias por tu mensaje', 'Te contactaré pronto', 'Información enviada', 'Revisa tu Telegram'];
					const randomReply = replies[Math.floor(Math.random() * replies.length)];
					
					// Send auto-reply to database
					fetch('/api/messages', {
						method: 'POST',
						headers: {
							'Content-Type': 'application/json',
						},
						body: JSON.stringify({
							username: 'zGatoO',
							message: randomReply
						})
					})
					.then(() => {
						addMessageToChat('zGatoO', randomReply, false);
					});
				}, 2000);
			})
			.catch(error => {
				console.error('Error sending message:', error);
				// Fallback: show message locally
				addMessageToChat(currentUser, message, true);
				chatInput.value = '';
			});
		}
	}
	
	function addMessageToChat(username, message, isUser) {
		const messageDiv = document.createElement('div');
		messageDiv.className = `message ${isUser ? 'user-message' : 'other-message'}`;
		
		messageDiv.innerHTML = `
			<div class="username">${username}</div>
			<div class="message-text">${message}</div>
		`;
		
		chatMessages.appendChild(messageDiv);
		chatMessages.scrollTop = chatMessages.scrollHeight;
	}
	
	// View counter
	function initViewCounter() {
		// Increment view count on page load
		fetch('/api/views/increment', {
			method: 'POST'
		})
		.then(() => {
			loadViewCountFromDB();
		})
		.catch(error => {
			console.error('Error incrementing view count:', error);
		});
		
		// Update view count every 30 seconds
		setInterval(() => {
			loadViewCountFromDB();
		}, 30000);
	}
});