/** Área de trabalho de mentira, só para dar noção de escala atrás das teclas. */
export function FauxDesktop() {
  return (
    <div className="faux" aria-hidden>
      <div className="faux-window">
        <div className="faux-titlebar">
          <i />
          <i />
          <i />
        </div>
        <div className="faux-body">
          <div className="faux-side" />
          <div className="faux-lines">
            <b style={{ width: '62%' }} />
            <b style={{ width: '88%' }} />
            <b style={{ width: '74%' }} />
            <b style={{ width: '40%' }} />
          </div>
        </div>
      </div>
      <div className="faux-taskbar">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
