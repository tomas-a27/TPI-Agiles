import { mountApp } from "./main";
import { Ahorcado } from "../domain/Ahorcado";

const urlParams = new URLSearchParams(window.location.search);
const wordParam = urlParams.get("word") || "AHORCADO";

const juego = new Ahorcado(wordParam);
const appContainer = document.getElementById("app");
if (appContainer) {
  mountApp(appContainer, juego);
}
