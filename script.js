let mensagemFinal = "";

function gerarOrcamento() {

  const origem = document.getElementById("origem").value.trim();
  const destino = document.getElementById("destino").value.trim();
  const ida = document.getElementById("ida").value;
  const volta = document.getElementById("volta").value;

  const milhas = Number(document.getElementById("milhas").value);
  const milheiro = Number(document.getElementById("milheiro").value);
  const taxa = Number(document.getElementById("taxa").value);
  const margem = Number(document.getElementById("margem").value);
  const bonus = Number(document.getElementById("bonus").value) || 0;

  const adultos = Number(document.getElementById("adultos").value) || 0;
  const criancas = Number(document.getElementById("criancas").value) || 0;
  const malas = Number(document.getElementById("malas").value) || 0;
  const pets = Number(document.getElementById("pets").value) || 0;

  if (
    !origem || !destino || !ida || !volta ||
    milhas <= 0 || milheiro <= 0 ||
    taxa < 0 || margem < 0 ||
    adultos <= 0
  ) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  // 🧠 Cálculo com bônus
  const milhasReais = milhas / (1 + bonus / 100);
  const custoMilhas = (milhasReais / 1000) * milheiro;

  const custoBase = custoMilhas + taxa;

  // 👨 Passageiros
  const totalPassageiros =
    (adultos * custoBase) +
    (criancas * (custoBase * 0.75));

  // 🧳 Extras
  const valorMalas = malas * 120;
  const valorPets = pets * 200;

  const subtotal = totalPassageiros + valorMalas + valorPets;

  const lucro = subtotal * (margem / 100);
  const valorFinal = subtotal + lucro;

  const idaFormatada = new Date(ida).toLocaleDateString("pt-BR");
  const voltaFormatada = new Date(volta).toLocaleDateString("pt-BR");

  mensagemFinal =
    `✈️ ORÇAMENTO DE PASSAGEM

📍 ${origem} → ${destino}
📅 Ida: ${idaFormatada}
📅 Volta: ${voltaFormatada}

👨 Adultos: ${adultos}
👶 Crianças: ${criancas}
🧳 Malas: ${malas}
🐶 Pets: ${pets}

💰 Valor final: R$ ${valorFinal.toFixed(2)}

Pagamento via Pix ou cartão.
Emissão sujeita à disponibilidade.`;

  const resultado = document.getElementById("resultado");

  // remove animação antiga
  resultado.classList.remove("animar");

  // coloca o valor formatado
  resultado.innerHTML =
    `<span>Valor final</span>
   <strong>R$ ${valorFinal.toFixed(2)}</strong>`;

  // força reinício da animação
  void resultado.offsetWidth;

  // adiciona animação
  resultado.classList.add("animar");
}


// 📲 WhatsApp
function enviarWhatsApp() {
  if (!mensagemFinal) {
    alert("Gere o orçamento primeiro!");
    return;
  }

  const url = `https://wa.me/?text=${encodeURIComponent(mensagemFinal)}`;
  window.open(url, "_blank");
}


// 📋 Copiar
function copiarMensagem() {
  if (!mensagemFinal) {
    alert("Gere o orçamento primeiro!");
    return;
  }

  navigator.clipboard.writeText(mensagemFinal)
    .then(() => alert("Mensagem copiada com sucesso!"))
    .catch(() => alert("Erro ao copiar."));
}

function gerarPDF() {

  if (!mensagemFinal) {
    alert("Gere o orçamento primeiro!");
    return;
  }

  const area = document.getElementById("areaPDF");
  const conteudo = document.getElementById("pdfConteudo");
  const valor = document.getElementById("pdfValor");

  const valorMatch = mensagemFinal.match(/Valor final: R\$ (.*)/);
  const valorFinal = valorMatch ? valorMatch[1] : "";

  conteudo.innerHTML = mensagemFinal.replace(/\n/g, "<br>");
  valor.innerText = "VALOR FINAL: R$ " + valorFinal;

  // espera o navegador renderizar a div antes de gerar o PDF
  setTimeout(() => {

    const opt = {
      margin: 10,
      filename: "orcamento-abmilhas.pdf",
      image: { type: "jpeg", quality: 1 },
      html2canvas: { scale: 3, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
    };

    html2pdf().set(opt).from(area).save();

  }, 300); // 300ms resolve 100% dos casos
}