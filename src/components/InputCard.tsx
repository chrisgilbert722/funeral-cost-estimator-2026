import { FuneralCostInput } from '../logic/funeralCostCalculations';

interface InputCardProps { inputs: FuneralCostInput; setInputs: React.Dispatch<React.SetStateAction<FuneralCostInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Service Type</label>
                    <select value={inputs.serviceType} onChange={e => setInputs(prev => ({ ...prev, serviceType: e.target.value }))}>
                        <option value="direct-cremation">Direct Cremation</option>
                        <option value="cremation-memorial">Cremation with Memorial</option>
                        <option value="traditional-burial">Traditional Burial</option>
                        <option value="full-service-burial">Full-Service Burial</option>
                        <option value="green-burial">Green / Natural Burial</option>
                    </select>
                </div>
                <div className="input-group"><label>Ceremony Size</label>
                    <select value={inputs.ceremonySize} onChange={e => setInputs(prev => ({ ...prev, ceremonySize: e.target.value }))}>
                        <option value="intimate">Intimate (under 25)</option>
                        <option value="small">Small (25–50)</option>
                        <option value="medium">Medium (50–100)</option>
                        <option value="large">Large (100–200)</option>
                        <option value="very-large">Very Large (200+)</option>
                    </select>
                </div>
                <div className="input-group"><label>Casket or Urn Selection</label>
                    <select value={inputs.casketUrnSelection} onChange={e => setInputs(prev => ({ ...prev, casketUrnSelection: e.target.value }))}>
                        <option value="basic-urn">Basic Urn</option>
                        <option value="decorative-urn">Decorative Urn</option>
                        <option value="basic-casket">Basic Casket</option>
                        <option value="mid-range-casket">Mid-Range Casket</option>
                        <option value="premium-casket">Premium Casket</option>
                    </select>
                </div>
                <div className="input-group"><label>Location Tier</label>
                    <select value={inputs.locationTier} onChange={e => setInputs(prev => ({ ...prev, locationTier: e.target.value }))}>
                        <option value="rural">Rural</option>
                        <option value="suburban">Suburban</option>
                        <option value="urban">Urban</option>
                        <option value="major-metro">Major Metro</option>
                    </select>
                </div>
                <div className="input-group"><label>Optional Services</label>
                    <select value={inputs.optionalServices} onChange={e => setInputs(prev => ({ ...prev, optionalServices: e.target.value }))}>
                        <option value="none">None</option>
                        <option value="basic">Basic (flowers, obituary)</option>
                        <option value="standard">Standard (flowers, music, programs)</option>
                        <option value="full">Full (catering, transportation, video)</option>
                        <option value="premium">Premium (all extras, memorial keepsakes)</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
