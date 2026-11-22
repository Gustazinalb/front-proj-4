import type Entidade from "../entidades/Entidade";

export default abstract class Indicador<T extends Entidade> {
  abstract calcular(itens: readonly T[]): number;
}
