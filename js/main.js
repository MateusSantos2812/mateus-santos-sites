document.documentElement.classList.add('js');

(function(){
  "use strict";
  /* Contato comercial — trocar aqui quando houver WhatsApp profissional */
  var WHATSAPP = "5532991946634";
  var EMAIL = "mateussantosjf28@gmail.com";

  document.getElementById("ano").textContent = new Date().getFullYear();

  /* Menu mobile */
  var btn = document.getElementById("menuBtn");
  var menu = document.getElementById("menu");
  btn.addEventListener("click", function(){
    var open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    btn.textContent = open ? "✕" : "☰";
  });
  menu.addEventListener("click", function(e){
    if(e.target.tagName === "A"){
      menu.classList.remove("open");
      btn.setAttribute("aria-expanded","false");
      btn.textContent = "☰";
    }
  });

  /* Revelação suave na rolagem */
  var els = document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, {threshold: 0.12, rootMargin: "0px 0px -40px 0px"});
    els.forEach(function(el){ io.observe(el); });
  } else {
    els.forEach(function(el){ el.classList.add("in"); });
  }

  /* Formulário de orçamento: monta a mensagem, sem salvar nada */
  var form = document.getElementById("formOrcamento");
  var status = document.getElementById("formStatus");

  function valor(id){ return document.getElementById(id).value.trim(); }
  function montarMensagem(){
    var nome = valor("f-nome"), negocio = valor("f-negocio"),
        cidade = valor("f-cidade"), servico = valor("f-servico"),
        mensagem = valor("f-mensagem");
    var linhas = [
      "Olá, Mateus! Quero um orçamento de site para meu negócio.",
      "",
      "Nome: " + nome,
      "Tipo de negócio: " + negocio,
      "Cidade: " + cidade,
      "Serviço desejado: " + servico
    ];
    if(mensagem){ linhas.push("Mensagem: " + mensagem); }
    return linhas.join("\n");
  }
  function validar(){
    var faltando = [];
    if(!valor("f-nome")) faltando.push("seu nome");
    if(!valor("f-negocio")) faltando.push("o tipo de negócio");
    if(!valor("f-cidade")) faltando.push("a cidade");
    if(faltando.length){
      status.className = "form-status err";
      status.textContent = "Falta preencher: " + faltando.join(", ") + ".";
      var primeiro = !valor("f-nome") ? "f-nome" : (!valor("f-negocio") ? "f-negocio" : "f-cidade");
      document.getElementById(primeiro).focus();
      return false;
    }
    return true;
  }

  form.addEventListener("submit", function(e){
    e.preventDefault();
    if(!validar()) return;
    status.className = "form-status ok";
    status.textContent = "Abrindo o WhatsApp com sua mensagem pronta…";
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(montarMensagem()), "_blank", "noopener");
  });

  document.getElementById("btnEmail").addEventListener("click", function(){
    if(!validar()) return;
    status.className = "form-status ok";
    status.textContent = "Abrindo seu e-mail com a mensagem pronta…";
    var a = document.createElement("a");
    a.href = "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent("Orçamento de site para meu negócio") +
      "&body=" + encodeURIComponent(montarMensagem());
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  });

  document.getElementById("btnCopiar").addEventListener("click", function(){
    if(!validar()) return;
    var texto = montarMensagem();
    function feito(){
      status.className = "form-status ok";
      status.textContent = "Mensagem copiada. É só colar onde quiser enviar.";
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(texto).then(feito, function(){ copiarManual(texto); feito(); });
    } else { copiarManual(texto); feito(); }
  });
  function copiarManual(texto){
    var ta = document.createElement("textarea");
    ta.value = texto;
    ta.setAttribute("readonly","");
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch(e){}
    document.body.removeChild(ta);
  }
})();
