/*
* Primeiro Projeto JS
* Autor: Ricardo Leme
* Data: 12/08/2025
*/
//Exemplo1
var num = 1 //atribuir número inteiro
var num2 = 2
num = '3'
console.log('Valor da variável num é ' + num + ' e da num2 é ' + num2)
//string literal ${}
console.log(`Valor da variável num é ${num} e da num2 é ${num2}`)
console.log('Tipo da variável num:', typeof num) //define o tipo da variável

//Exemplo2
var pessoa = 'Deus'
var adjetivo = '❤️' //string unicode
console.log(`${pessoa} é ${adjetivo}`)
console.log('Tipo da variável adjetivo', typeof adjetivo)

//Exemplo3
var fumante = true
if (fumante){
    console.log('Risco de vida')
} else {
    console.log('Vida Saudável')
}
//Exemplo4
var fumanteVape = true
console.log(fumanteVape ? 'Vai morrer!' : 'Parabéns!') //operador ternário