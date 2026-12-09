import { useState } from 'react'
import { crc32 } from '../utils/crc32';

function CrcComponent() {
    const [text, setText] = useState('');

    const value = text ? crc32(text) : null;
    const hex = value === null ? '' : value.toString(16).padStart(8, '0');
    const decimal = value === null ? '' : String(value);

    const copyToClipboard = () => {
        if (hex) navigator.clipboard.writeText(hex);
    }

    return (
        <div className="card tool-card">
            <div className="card-header d-flex align-items-center gap-2">
                <i className="bi bi-check2-square fs-5 text-primary"></i>
                <h5 className="mb-0 fw-semibold">CRC32 Checksum</h5>
            </div>
            <div className="card-body p-4">
                <div className="mb-3">
                    <label className="section-label" htmlFor="crc32-input">Input Text</label>
                    <textarea
                        id="crc32-input"
                        className="form-control"
                        rows="6"
                        placeholder="Enter text..."
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                        <label className="section-label mb-0" htmlFor="crc32-hex">CRC32 (hexadecimal)</label>
                        {hex && (
                            <button className="btn btn-sm btn-outline-secondary py-0" onClick={copyToClipboard}>
                                <i className="bi bi-clipboard me-1"></i>Copy
                            </button>
                        )}
                    </div>
                    <input id="crc32-hex" className="form-control output-area" readOnly value={hex} />
                </div>

                <div>
                    <label className="section-label" htmlFor="crc32-dec">CRC32 (unsigned decimal)</label>
                    <input id="crc32-dec" className="form-control output-area" readOnly value={decimal} />
                </div>
            </div>
        </div>
    )
}

export default CrcComponent;
