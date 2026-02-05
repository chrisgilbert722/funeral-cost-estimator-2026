import { FuneralCostResult } from '../logic/funeralCostCalculations';
interface ResultsPanelProps { result: FuneralCostResult; }
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Funeral Cost</h2>
            <div className="hero-number">{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</div>
            <div className="hero-label">Total estimated funeral cost range</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.serviceCostLow)} – {fmt(result.serviceCostHigh)}</div><div className="stat-label">Service Fees</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.merchandiseCostLow)} – {fmt(result.merchandiseCostHigh)}</div><div className="stat-label">Casket / Urn</div></div>
                <div className="secondary-stat"><div className="stat-value">{result.savingsIndicator}</div><div className="stat-label">Cost Category</div></div>
            </div>
        </div>
    );
}
