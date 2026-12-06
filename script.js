
// MENU RESPONSIVO

const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function () {

    const aberto = menu.classList.toggle("ativo");

    menuToggle.textContent = aberto ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", aberto);

});

// FECHAR MENU AO CLICAR EM UM LINK

document.querySelectorAll("#menu a").forEach(function (link) {

    link.addEventListener("click", function () {

        menu.classList.remove("ativo");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// IMPEDIR DATAS PASSADAS

const campoData = document.getElementById("data");

const hoje = new Date();

const ano = hoje.getFullYear();

const mes = String(hoje.getMonth() + 1).padStart(2, "0");

const dia = String(hoje.getDate()).padStart(2, "0");

campoData.min = `${ano}-${mes}-${dia}`;


// SELECIONAR SERVIÇO AUTOMATICAMENTE

document.querySelectorAll(".servico-card a").forEach(function (link) {

    link.addEventListener("click", function () {

        const servico = link.closest(".servico-card")
            .querySelector("h3").textContent.trim();

        document.getElementById("servico").value = servico;

    });

});


// AGENDAMENTO PELO WHATSAPP

const formulario = document.getElementById("form-agendamento");

// COLOQUE O NÚMERO REAL DO SALÃO AQUI

const telefone = "5511970328008";

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();

    const servico = document.getElementById("servico").value;

    const data = document.getElementById("data").value;

    const horario = document.getElementById("horario").value;

    if (!nome || !servico || !data || !horario) {

        alert("Por favor, preencha todos os campos.");

        return;

    }

    if (data < campoData.min) {

        alert("Selecione uma data válida.");

        return;

    }

    if (!telefone) {

        alert("O WhatsApp do salão ainda não foi configurado.");

        return;

    }

    const dataFormatada = data.split("-").reverse().join("/");

    const mensagem = `Olá, Studio MD VIPS!

Gostaria de solicitar um agendamento.

Nome: ${nome}
Serviço: ${servico}
Data: ${dataFormatada}
Horário: ${horario}

Aguardo a confirmação da disponibilidade.

Obrigado!`;

    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank", "noopener,noreferrer");

});


// PERGUNTAS FREQUENTES

const perguntas = document.querySelectorAll(".faq details");

perguntas.forEach(function (pergunta) {

    pergunta.addEventListener("toggle", function () {

        if (pergunta.open) {

            perguntas.forEach(function (outraPergunta) {

                if (outraPergunta !== pergunta) {

                    outraPergunta.open = false;

                }

            });

        }

    });

});


// ANIMAÇÕES DURANTE A ROLAGEM

const elementos = document.querySelectorAll(
    ".sobre-imagem, .sobre-conteudo, .servico-card, .galeria-container img, .contato-container"
);

const reduzirMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reduzirMovimento) {

    const observador = new IntersectionObserver(function (entradas) {

        entradas.forEach(function (entrada) {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visivel");

                observador.unobserve(entrada.target);

            }

        });

    }, {

        threshold: 0.1

    });

    elementos.forEach(function (elemento) {

        elemento.classList.add("revelar");

        observador.observe(elemento);

    });

}
