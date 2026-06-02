export function validarCedula(cedula: string): boolean {
  if (!/^\d{10}$/.test(cedula)) return false

  const pesos = [2, 1, 2, 1, 2, 1, 2, 1, 2]
  let suma = 0

  for (let i = 0; i < 9; i++) {
    const producto = parseInt(cedula[i]) * pesos[i]
    suma += producto >= 10 ? producto - 9 : producto
  }

  const digitoVerificador = parseInt(cedula[9])
  const calculado = (10 - (suma % 10)) % 10

  return digitoVerificador === calculado
}
