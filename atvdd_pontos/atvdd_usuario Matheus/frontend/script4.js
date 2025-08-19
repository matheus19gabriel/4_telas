const STORAGE = "livros";
    let livros = JSON.parse(localStorage.getItem(STORAGE)) || [];

    function renderLivros(){
      document.getElementById("listaLivros").innerHTML = livros.map(l =>
        `<tr><td>${l.id}</td><td>${l.titulo}</td><td>${l.autor}</td><td>${l.categoria}</td><td>${l.ano}</td></tr>`
      ).join("");
    }

    document.getElementById("formLivro").addEventListener("submit", e=>{
      e.preventDefault();
      const titulo = document.getElementById("titulo").value.trim();
      const autor = document.getElementById("autor").value.trim();
      const categoria = document.getElementById("categoria").value.trim();
      const ano = document.getElementById("ano").value;
      if(!titulo || !autor || !categoria || !ano) return alert("Preencha todos os campos");
      const id = livros.length ? livros[livros.length-1].id+1 : 1;
      livros.push({id, titulo, autor, categoria, ano});
      localStorage.setItem(STORAGE, JSON.stringify(livros));
      renderLivros();
      e.target.reset();
    });

    renderLivros();