const formulario = document.getElementById("formulario");
 //dados do formulário
  const nome = document.getElementById("nome");
  const numero = document.getElementById("numero");
  const disciplina = document.getElementById("disciplina");
  const nota1 = document.getElementById("nota1");
  const nota2 = document.getElementById("nota2");
  const nota3 = document.getElementById("nota3");
  const media = document.getElementById("media");

  //resultados
  const resulNome = document.getElementById("resulNome");
  const resulNumero = document.getElementById("resulNumero");
  const resulDisciplina = document.getElementById("resulDisciplina");
  const resultNota1 = document.getElementById("resultNota1");
  const resultNota2 = document.getElementById("resultNota2");
  const resultNota3 = document.getElementById("resultNota3");
 

//evento de submit do formulário
formulario.addEventListener("submit", function (e) {
  e.preventDefault();


  resulNome.innerHTML = `Nome: ${nome.value}`;
  resulNumero.innerHTML = `Número: ${numero.value}`;
  resulDisciplina.innerHTML = `Disciplina: ${disciplina.value}`;

  resultNota1.innerHTML = `Nota 1: ${Math.round(nota1.value)}`;
  resultNota2.innerHTML = `Nota 2: ${Math.round(nota2.value)}`;
  resultNota3.innerHTML = `Nota 3: ${Math.round(nota3.value)}`;
  
  media.innerHTML= `Média: ${Math.round((parseFloat(nota1.value) + parseFloat(nota2.value) + parseFloat(nota3.value)) / 3)} `

  const list= [];

  list.push(nome.value);

  console.log(list);


});
