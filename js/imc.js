document.getElementById('btnCalcular').addEventListener('click', 
    function() {
    //obtendo os valores do formulário
    let peso = document.getElementById('peso').value
    if(peso<0 || peso>300 ){
        alert('Informe um peso válido! (entre 0 a 300)')
        return /* encerramos */
    }
    let altura = document.getElementById('altura').value
    if(altura<0 || altura>2.50){
        alert('Informe uma altura válida! (Entre 0 a 2.50)')
        return
    }
    let imc = peso / (altura*altura)
    //exibindo o cálculo na página
    document.getElementById('imc').value = imc.toFixed(2)
    })