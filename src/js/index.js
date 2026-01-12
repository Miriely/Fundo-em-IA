// Objetivo:
// Enviar um texto de um formulário para uma API do n8n e exibir o resultado o código html, css e colocar a animação no fundo da tela do site.

// Passos:
// 1. No JavaScript, pegar o evento de submit do formulário para evitar o recarregamento da página.
// 2. Obter o valor digitado pelo usuário no campo de texto.
// 3. Exibir um indicador de carregamento enquanto a requisição está sendo processada.
// 4. Fazer uma requisição HTTP (POST) para a API do n8n, enviando o texto do formulário no corpo da requisição em formato JSON.
// 5. Receber a resposta da API do n8n (esperando um JSON com o código HTML/CSS do background).
// 6. Se a resposta for válida, exibir o código HTML/CSS retornado na tela:
//    - Mostrar o HTML gerado em uma área de preview.
//    - Inserir o CSS retornado dinamicamente na página para aplicar o background.
// 7. Remover o indicador de carregamento após o recebimento da resposta.

document.addEventListener("DOMContentLoaded", function () {
	const form = document.querySelector(".form-group");
	const input = document.getElementById("description");
	const htmlCode = document.getElementById("html-code");
	const cssCode = document.getElementById("css-code");
	const preview = document.querySelector(".preview-card");

	function setLoading(isLoading) {
		const btnSpan = document.querySelector(".btn-magic span");
		btnSpan.innerHTML = isLoading ? `Gerando Background...` : "Gerar Background Mágico";
	}

	form.addEventListener("submit", async function (e) {
		e.preventDefault();
		const description = input.value.trim();
		if (!description) {
			return;
		}
		setLoading(true);

		try {
			const response = await fetch("https://n8n.srv830193.hstgr.cloud/webhook/4096b767-f3fb-4244-bb3c-2df7994c2262", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ description }),
			});

			const data = await response.json();

			htmlCode.textContent = data.code || "";
			cssCode.textContent = data.style || "";

			preview.style.display = "block";
			preview.innerHTML = data.code || "";

			// Remove estilos antigos
			let styleTag = document.getElementById("dynamic-style");
			if (styleTag) styleTag.remove();
			if (data.style) {
				styleTag = document.createElement("style");
				styleTag.id = "dynamic-style";
				styleTag.textContent = data.style;
				document.head.appendChild(styleTag);
			}
		} catch (err) {
			console.error("Erro ao gerar o fundo:", err);
			htmlCode.textContent = "Não consegui gerar o fundo. Tente novamente.";
			cssCode.textContent = "/* CSS gerado aparece aqui */";
			preview.innerHTML = "";
		} finally {
			setLoading(false);
		}
	});
});
