const STORAGE = "usuarios";
    let usuarios = JSON.parse(localStorage.getItem(STORAGE)) || [];

        function renderUsuarios(){
            document.getElementById("listaUsuarios").innerHTML = usuarios.map(u =>
        `   <tr><td>${u.id}</td><td>${u.nome}</td><td>${u.email}</td></tr>`).join("");
        }

    document.getElementById("formUsuario").addEventListener("submit", e=>{
        e.preventDefault();
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        if(!nome || !email) return alert("Preencha todos os campos");
        const id = usuarios.length ? usuarios[usuarios.length-1].id+1 : 1;
        usuarios.push({id, nome, email});
        localStorage.setItem(STORAGE, JSON.stringify(usuarios));
        renderUsuarios();
        e.target.reset();
    });

    renderUsuarios();