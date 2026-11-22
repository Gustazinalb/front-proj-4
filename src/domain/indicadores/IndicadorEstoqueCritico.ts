import type Produto from "../entidades/Produto";
import Indicador from "./Indicador";

export default class IndicadorEstoqueCritico extends Indicador<Produto> {
  calcular(itens: readonly Produto[]): number {
    return itens.filter((produto) => produto.estaCritico()).length;
  }
}
