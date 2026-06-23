export class Ahorcado {
  private letrasAdivinadas: Set<string> = new Set();
  private vidasRestantes: number = 6;

  constructor(private palabra: string) {}

  palabraEnmascarada(): string {
    return Array.from(this.palabra)
      .map(() => "_")
      .join(" ");
  }

  vidas(): number {
    return this.vidasRestantes;
  }
}
