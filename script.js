
const inputCep = document.getElementById('cep');
const carregarDados = document.getElementById('botao-cadastro');

const formDataNodes = {
  cep: document.getElementById('cep'),
  rua: document.getElementById('rua'),
  bairro: document.getElementById('bairro'),
  cidade: document.getElementById('cidade'),
  estado: document.getElementById('estado'),
  numero: document.getElementById('numero'),
  complemento: document.getElementById('complemento')
}

inputCep.addEventListener('blur', () => {
  const cep = inputCep.value.replace(/[^0-9]+/g, '');
  if (cep.length === 8) {
    const url = `https://viacep.com.br/ws/${cep}/json/`;

    fetch(url)
      .then(response => {
        return response.json();
      })
      .then(data => {
        formDataNodes.rua.value = data.logradouro;
        formDataNodes.bairro.value = data.bairro;
        formDataNodes.cidade.value = data.localidade;
        formDataNodes.estado.value = data.uf;
      })
      .catch(error => {
        console.error('Erro ao buscar o CEP:', error);
        alert('Não foi possível buscar o endereço. Verifique o CEP.');
      });
  } else {
    alert('Por favor, insira um CEP válido com 8 dígitos.');
  }
})


carregarDados.addEventListener("click", (event) => {
  event.preventDefault();

  const submitFormData = {
    cep: formDataNodes.cep.value,
    rua: formDataNodes.rua.value,
    bairro: formDataNodes.bairro.value,
    estado: formDataNodes.estado.value,
    cidade: formDataNodes.cidade.value,
    numero: formDataNodes.numero.value,
    complemento: formDataNodes.complemento.value
  }

  localStorage.setItem("dadosEndereco", JSON.stringify(submitFormData))

  alert('Dados salvos localStorage!');
})


document.addEventListener('DOMContentLoaded', () => {
  const data = localStorage.getItem("dadosEndereco");

  console.log(formDataNodes.rua.value)

  if (data) {
    const parsedData = JSON.parse(data);

    formDataNodes.cep.value = parsedData.cep;
    formDataNodes.rua.value = parsedData.rua;
    formDataNodes.bairro.value = parsedData.bairro
    formDataNodes.cidade.value = parsedData.cidade
    formDataNodes.estado.value = parsedData.estado
    formDataNodes.numero.value = parsedData.numero
    formDataNodes.complemento.value = parsedData.complemento
  }
});
