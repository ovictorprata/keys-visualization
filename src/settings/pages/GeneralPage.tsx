import { Group, Page, Row } from '../components/Page';
import { Switch } from '../components/controls';
import { useAutostart } from '../useAutostart';

export function GeneralPage({ onReset }: { onReset: () => void }) {
  const autostart = useAutostart();
  return (
    <Page title="Geral" description="Fechar esta janela não encerra o app: ele continua na bandeja do sistema, ao lado do relógio.">
      <Group>
        {autostart.available && (
          <Row title="Abrir junto com o Windows" hint="Começa só na bandeja, sem abrir esta janela.">
            <Switch label="Abrir junto com o Windows" checked={autostart.enabled} onChange={autostart.set} />
          </Row>
        )}
        <Row title="Restaurar padrões" hint="Volta todas as opções ao original. A posição também.">
          <button type="button" className="btn btn-quiet" onClick={onReset}>
            Restaurar
          </button>
        </Row>
      </Group>
    </Page>
  );
}
