import { Ahorcado } from "../domain/Ahorcado";

export function mountApp(container: HTMLElement, juego: Ahorcado) {
  function render() {
    container.innerHTML = `
      <main class="game-container">
        <header>
          <h1>El Ahorcado</h1>
        </header>

        <section class="word-section">
          <div class="word-display" data-testid="word">${juego.palabraEnmascarada()}</div>
        </section>

        <section class="stats-section">
          <div class="lives-display">
            Vidas restantes: <span id="lives-count" data-testid="lives">${juego.vidas()}</span>
          </div>
        </section>

        <section class="input-section">
          <form id="guess-form" autocomplete="off">
            <label for="letter-input">Ingresa una letra:</label>
            <input 
              type="text" 
              id="letter-input" 
              maxlength="1" 
              required 
              autofocus
            />
            <button type="submit" id="guess-btn">Intentar</button>
          </form>
        </section>
      </main>
    `;

    const form = container.querySelector("#guess-form") as HTMLFormElement;
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = container.querySelector("#letter-input") as HTMLInputElement;
      const letra = input.value.trim();
      if (letra) {
        input.value = "";
        render();
      }
    });
  }

  render();
}
