export default abstract class Entidade {
  readonly #id: number | string;

  protected constructor(id: number | string) {
    this.#id = id;
  }

  get id(): number | string {
    return this.#id;
  }

  abstract descrever(): string;
}
