// Arquivo de script para candidatos — popula lista com cards conforme candidatos.css
document.addEventListener('DOMContentLoaded', function () {
	var placeholder = document.getElementById('placeholder');
	var lista = document.getElementById('listaCandidatos');

	// Exemplo de dados — substitua por fetch('/api/candidatos') quando tiver API
	// Usando as imagens existentes no diretório do projeto.
	// Atribuí imagens por gênero/nome: mulheres -> firstwoman/second woman, homens -> firstguy/second guy.
	var candidatos = [
		{ nome: 'Ana Silva', profissao: 'Desenvolvedora Front-end', cidade: 'São Paulo', desejado: '$3700', imagem: 'firstwoman.png' },
		{ nome: 'Bruno Costa', profissao: 'Designer UX', cidade: 'Porto Alegre', desejado: '$4000', imagem: 'firstguy.png' },
		{ nome: 'Carla Souza', profissao: 'Analista de Dados', cidade: 'Belo Horizonte', desejado: '$4500', imagem: 'secondwoman.png' },
		{ nome: 'Diego Fernandes', profissao: 'Engenheiro de Software', cidade: 'Rio de Janeiro', desejado: '$7800', imagem: 'secondguy.png' }
	];

	if (lista) {
		// Limpa placeholder
		if (placeholder) placeholder.style.display = 'none';

		// Cria um card para cada candidato (com avatar)
		candidatos.forEach(function (c) {
			var card = document.createElement('div');
			card.className = 'card';

			// Avatar
			var img = document.createElement('img');
			img.className = 'avatar';
			// Use caminho relativo; tratar espaços já codificados (ex.: 'second%20guy.png')
			img.src = c.imagem || 'https://via.placeholder.com/150?text=?';
			img.alt = c.nome + ' — foto';
			// Fallback se a imagem local não existir/der erro
			img.onerror = function () { this.onerror = null; this.src = 'https://via.placeholder.com/150?text=?'; };

			// Conteúdo de texto
			var info = document.createElement('div');
			info.className = 'info';

			var nome = document.createElement('h2');
			nome.textContent = c.nome;
			nome.style.margin = '0 0 4px 0';

			var profissao = document.createElement('p');
			profissao.textContent = c.profissao;
			profissao.style.margin = '0 0 4px 0';

			var meta = document.createElement('p');
			meta.textContent = c.cidade + (c.desejado ? ' • ' + c.desejado : '');
			meta.style.margin = '0';

			info.appendChild(nome);
			info.appendChild(profissao);
			info.appendChild(meta);

			card.appendChild(img);
			card.appendChild(info);

			lista.appendChild(card);
		});
	} else {
		if (placeholder) placeholder.textContent = 'Erro ao carregar lista.';
	}

	var btnVoltar = document.getElementById('btnVoltar');
	if (btnVoltar) {
		btnVoltar.addEventListener('click', function () {
			window.location.href = 'home.html';
		});
	}
});

