"use client";
import { useState } from "react";
import { Badge, Card, SegmentedControl } from "./ui/primitives";
const samples = [
  12, 20, 16, 32, 24, 39, 30, 25, 52, 34, 48, 69, 55, 42, 51, 44, 63, 78, 60,
  48, 67, 74, 65, 89, 72, 83, 105, 98, 110, 124,
];
export function OperationChart() {
  const [period, setPeriod] = useState("30 dias"),
    [selected, setSelected] = useState<number | null>(null);
  const count = period === "7 dias" ? 7 : period === "30 dias" ? 30 : 90;
  const values = Array.from(
    { length: count },
    (_, i) => samples[i % samples.length],
  );
  return (
    <Card
      className="operation-chart"
      title="Atividade ilustrativa"
      action={
        <SegmentedControl
          values={["7 dias", "30 dias", "90 dias"]}
          value={period}
          onChange={(v) => {
            setPeriod(v);
            setSelected(null);
          }}
          label="Período da demonstração"
        />
      }
    >
      <div className="chart-summary">
        <div>
          <strong>
            {values.reduce((a, b) => a + b, 0).toLocaleString("pt-PT")}
          </strong>
          <span> operações de exemplo</span>
        </div>
        <Badge tone="demo">DEMO · dados sintéticos</Badge>
      </div>
      <div className="chart-area">
        <div className="chart-guides" aria-hidden="true">
          <span>150</span>
          <span>100</span>
          <span>50</span>
          <span>0</span>
        </div>
        <div
          className="chart-bars"
          role="group"
          aria-label="Operações ilustrativas por dia"
        >
          {values.map((value, i) => (
            <button
              key={i}
              style={{ height: `${(value / 150) * 100}%` }}
              aria-label={`Dia ${i + 1}: ${value} operações DEMO`}
              onFocus={() => setSelected(i)}
              onBlur={() => setSelected(null)}
              onMouseEnter={() => setSelected(i)}
              onMouseLeave={() => setSelected(null)}
              onClick={() => setSelected(selected === i ? null : i)}
            >
              <span />
            </button>
          ))}
        </div>
        {selected !== null && (
          <div className="chart-tooltip" role="status">
            Dia {selected + 1} · <strong>{values[selected]} operações</strong>
            <small>Exemplo DEMO</small>
          </div>
        )}
      </div>
      <div className="chart-axis">
        <span>Dia 1</span>
        <span>Dia {Math.round(count / 2)}</span>
        <span>Dia {count}</span>
      </div>
      <p className="chart-disclaimer">
        Demonstração interativa. Não representa processamento, saldo ou receita
        real.
      </p>
    </Card>
  );
}
