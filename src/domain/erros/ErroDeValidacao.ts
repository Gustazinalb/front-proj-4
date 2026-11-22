import ErroDeDominio from "./ErroDeDominio";

export default class ErroDeValidacao extends ErroDeDominio {
  readonly campo: string;

  constructor(campo: string, mensagem: string) {
    super(mensagem);
    this.campo = campo;
  }
}
