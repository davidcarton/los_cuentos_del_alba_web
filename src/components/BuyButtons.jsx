import { LIBRO } from "../data/libro";

function BuyButtons() {
  const [blanda, dura] = LIBRO.formatos;

  return (
    <div className="compra">
      <a
        className="btn btn--principal"
        href={blanda.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Comprar tapa blanda
      </a>
      <a
        className="btn btn--secundario"
        href={dura.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Comprar tapa dura
      </a>
    </div>
  );
}

export default BuyButtons;
