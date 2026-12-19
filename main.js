// Alterna a língua da página (pt/en) e guarda a escolha feita pelo utilizador.
(function () {
	var root = document.documentElement;
	var button = document.getElementById('lang-toggle');

	function applyLang(lang, persist) {
		root.dataset.lang = lang;
		root.lang = lang === 'pt' ? 'pt-PT' : 'en';
		button.setAttribute('aria-label', lang === 'pt' ? 'Switch to English' : 'Mudar para português');
		if (!persist) return;
		try {
			localStorage.setItem('lang', lang);
		} catch (e) {
			// localStorage pode não estar disponível (modo privado); a escolha vale só para esta visita
		}
	}

	// A língua inicial já foi escolhida no <head>; aqui só se acerta o rótulo do botão
	applyLang(root.dataset.lang, false);

	button.addEventListener('click', function () {
		applyLang(root.dataset.lang === 'pt' ? 'en' : 'pt', true);
	});
})();
