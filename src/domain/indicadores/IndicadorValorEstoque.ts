import type Produto from "../entidades/Produto";
import Indicador from "./Indicador";

export default class IndicadorValorEstoque extends Indicador<Produto> {
  calcular(itens: readonly Produto[]): number {
    return itens.reduce((total, produto) => total + produto.valorEmEstoque(), 0);
  }
}
