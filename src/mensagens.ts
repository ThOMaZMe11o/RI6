export default class Mensagens {

    public listarOpcoes = () => {
        console.log(`Aqui você pode:`)
        console.log(`Somar, Subtrair, Multiplicar, Dividir, Potenciar, Radiciar números ou calcular Bhaskara\n`)
    }

    public comoUsar = () => {
        console.log(`Para usar digite os números e a opção de cálculo separados por espaço como: "1.5 2.5 Soma"`)
        console.log(`O resultado será a soma dos números: 4`)
        console.log(`Para usar Bhaskara digite os coeficientes a, b e c separados por espaço como: "1 -3 2 Bhaskara"`)
        console.log(`Para encerrar digite "Sair"\n`)
    }

    public boasVindas = () => {
        console.log('\nBem-vindo a calculadora polimórfica\n')
    }

}