// Formaterar ett pris. Heltal visas utan decimaler ("35 kr"), andra med två decimaler och komma ("35,50 kr").
export function formateraPris(pris: number): string {
  if (pris === Math.floor(pris) ) {
    return `${pris} kr`
  }
  else {
    return `${pris.toFixed(2).toString().replace(".", ",")} kr`
  }
}
