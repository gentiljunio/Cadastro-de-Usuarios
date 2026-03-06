const api = "http://localhost:3000/usuarios"

const form = document.getElementById("form")
const lista = document.getElementById("lista")

function carregarUsuarios() {

    fetch(api)
        .then(res => res.json())
        .then(dados => {

            lista.innerHTML = ""

            dados.forEach(usuario => {

                const li = document.createElement("li")

                li.innerHTML = `
${usuario.nome} - ${usuario.email}

<div class="button-acoes">
<button onclick="editar(${usuario.id},'${usuario.nome}','${usuario.email}')">Editar</button>
<button onclick="excluir(${usuario.id})">Excluir</button>
</div>
`

                lista.appendChild(li)

            })

        })

}

function editar(id, nome, email) {

    document.getElementById("id").value = id
    document.getElementById("nome").value = nome
    document.getElementById("email").value = email

}

function excluir(id) {

    fetch(api + "/" + id, {
        method: "DELETE"
    })

    carregarUsuarios()

}

carregarUsuarios()

//se nome e e-mail já estiver cadastrado

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const id = document.getElementById("id").value;
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    const res = await fetch(api);
    const usuarios = await res.json();

    const nomeExiste = usuarios.some(u => u.nome.toLowerCase() === nome.toLowerCase() && u.id != id);
    const emailExiste = usuarios.some(u => u.email.toLowerCase() === email.toLowerCase() && u.id != id);

    if (nomeExiste && emailExiste) {
        alert("⚠️ Este nome e este e-mail já estão cadastrados!");
        return;
    }

    if (nomeExiste) {
        alert("⚠️ Este nome já está cadastrado!");
        return;
    }

    if (emailExiste) {
        alert("⚠️ Este e-mail já está cadastrado!");
        return;
    }

    if (id) {

        await fetch(api + "/" + id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome, email })
        });

    } else {

        await fetch(api, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome, email })
        });

    }

    form.reset();
    carregarUsuarios();

});

//modo escuro

const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

function atualizarIcone(tema) {
    if (tema === 'dark') {
        themeToggle.innerHTML = `<span>☀️</span><small>Modo Claro</small>`;
    } else {
        themeToggle.innerHTML = `<span>🌙</span><small>Modo Escuro</small>`;
    }
}

const temaSalvo = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', temaSalvo);
atualizarIcone(temaSalvo);

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    atualizarIcone(newTheme);

});