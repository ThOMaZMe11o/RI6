export default class Bhaskara {
    public calcular(a: number, b: number, c: number): number[] {
        let delta = b ** 2 - 4 * a * c
        let raiz1 = (-b + Math.sqrt(delta)) / (2 * a)
        let raiz2 = (-b - Math.sqrt(delta)) / (2 * a)
        return [raiz1, raiz2]
    }
}
