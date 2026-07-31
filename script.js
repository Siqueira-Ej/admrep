function calcular(){

let nome=document.getElementById("nome").value;

let salario=parseFloat(document.getElementById("salario").value)||0;

let he25=parseFloat(document.getElementById("he25").value)||0;
let he50=parseFloat(document.getElementById("he50").value)||0;
let he100=parseFloat(document.getElementById("he100").value)||0;

let insalubridade=parseFloat(document.getElementById("insalubridade").value)||0;
let bonus=parseFloat(document.getElementById("bonus").value)||0;
let familia=parseFloat(document.getElementById("familia").value)||0;

let faltas=parseFloat(document.getElementById("faltas").value)||0;
let adiantamento=parseFloat(document.getElementById("adiantamento").value)||0;
let vr=parseFloat(document.getElementById("vr").value)||0;
let vt=parseFloat(document.getElementById("vt").value)||0;

let valorHora=salario/220;

let extra25=he25*(valorHora*1.25);
let extra50=he50*(valorHora*1.50);
let extra100=he100*(valorHora*2);

let totalProventos=salario+extra25+extra50+extra100+
insalubridade+bonus+familia;

// Descontos

let inss=totalProventos*0.08;
let ir=totalProventos*0.075;
let sindicato=totalProventos*0.01;

let totalDescontos=inss+ir+sindicato+
faltas+adiantamento+vr+vt;

let liquido=totalProventos-totalDescontos;

document.getElementById("resultado").innerHTML=`

<h3>${nome}</h3>

<table>

<tr>
<th>PROVENTOS</th>
<th>Valor</th>
</tr>

<tr><td>Salário Base</td><td>R$ ${salario.toFixed(2)}</td></tr>

<tr><td>Hora Extra 25%</td><td>R$ ${extra25.toFixed(2)}</td></tr>

<tr><td>Hora Extra 50%</td><td>R$ ${extra50.toFixed(2)}</td></tr>

<tr><td>Hora Extra 100%</td><td>R$ ${extra100.toFixed(2)}</td></tr>

<tr><td>Insalubridade</td><td>R$ ${insalubridade.toFixed(2)}</td></tr>

<tr><td>Bônus</td><td>R$ ${bonus.toFixed(2)}</td></tr>

<tr><td>Salário Família</td><td>R$ ${familia.toFixed(2)}</td></tr>

<tr><th>Total Proventos</th><th>R$ ${totalProventos.toFixed(2)}</th></tr>

<tr>
<th>DESCONTOS</th>
<th>Valor</th>
</tr>

<tr><td>INSS</td><td>R$ ${inss.toFixed(2)}</td></tr>

<tr><td>IR</td><td>R$ ${ir.toFixed(2)}</td></tr>

<tr><td>Sindicato</td><td>R$ ${sindicato.toFixed(2)}</td></tr>

<tr><td>Faltas</td><td>R$ ${faltas.toFixed(2)}</td></tr>

<tr><td>Adiantamento</td><td>R$ ${adiantamento.toFixed(2)}</td></tr>

<tr><td>Vale Refeição</td><td>R$ ${vr.toFixed(2)}</td></tr>

<tr><td>Vale Transporte</td><td>R$ ${vt.toFixed(2)}</td></tr>

<tr><th>Total Descontos</th><th>R$ ${totalDescontos.toFixed(2)}</th></tr>

<tr>

<th>Salário Líquido</th>

<th>R$ ${liquido.toFixed(2)}</th>

</tr>

</table>

`;

}
