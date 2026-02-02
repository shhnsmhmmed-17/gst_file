import React, { useState } from 'react';
import './GSTCalculator.css';

const GSTCalculator = () => {
    const [baseAmount, setBaseAmount] = useState('');
    const [gstPercentage, setGstPercentage] = useState('');
    const [results, setResults] = useState(null);

    const calculateGST = (e) => {
        e.preventDefault();

        const base = parseFloat(baseAmount);
        const gstPercent = parseFloat(gstPercentage);

        // Validation
        if (isNaN(base) || isNaN(gstPercent) || base < 0 || gstPercent < 0) {
            setResults(null);
            return;
        }

        // Calculations
        const totalGST = (base * gstPercent) / 100;
        const cgst = totalGST / 2;
        const sgst = totalGST / 2;
        const finalPrice = base + totalGST;

        setResults({
            cgst: cgst.toFixed(2),
            sgst: sgst.toFixed(2),
            totalGST: totalGST.toFixed(2),
            finalPrice: finalPrice.toFixed(2)
        });
    };

    const formatCurrency = (value) => {
        return `₹${parseFloat(value).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };

    const handleReset = () => {
        setBaseAmount('');
        setGstPercentage('');
        setResults(null);
    };

    return (
        <div className="gst-calculator">
            <div className="gst-header">
                <h1>GST Split Calculator</h1>
                <p className="gst-subtitle">For Intra-State Sales in India</p>
            </div>

            <form onSubmit={calculateGST} className="gst-form">
                <div className="input-group">
                    <label htmlFor="baseAmount">Base Amount</label>
                    <div className="input-wrapper">
                        <span className="currency-symbol">₹</span>
                        <input
                            type="number"
                            id="baseAmount"
                            value={baseAmount}
                            onChange={(e) => setBaseAmount(e.target.value)}
                            placeholder="Enter base amount"
                            step="0.01"
                            min="0"
                            required
                        />
                    </div>
                </div>

                <div className="input-group">
                    <label htmlFor="gstPercentage">GST Percentage</label>
                    <div className="input-wrapper">
                        <input
                            type="number"
                            id="gstPercentage"
                            value={gstPercentage}
                            onChange={(e) => setGstPercentage(e.target.value)}
                            placeholder="Enter GST %"
                            step="0.01"
                            min="0"
                            max="100"
                            required
                        />
                        <span className="percentage-symbol">%</span>
                    </div>
                </div>

                <div className="button-group">
                    <button type="submit" className="calculate-btn">
                        Calculate GST
                    </button>
                    <button type="button" onClick={handleReset} className="reset-btn">
                        Reset
                    </button>
                </div>
            </form>

            {results && (
                <div className="results-container">
                    <div className="result-card cgst">
                        <div className="result-label">CGST</div>
                        <div className="result-value">{formatCurrency(results.cgst)}</div>
                        <div className="result-description">Central GST</div>
                    </div>

                    <div className="result-card sgst">
                        <div className="result-label">SGST</div>
                        <div className="result-value">{formatCurrency(results.sgst)}</div>
                        <div className="result-description">State GST</div>
                    </div>

                    <div className="result-card total-gst">
                        <div className="result-label">Total GST</div>
                        <div className="result-value">{formatCurrency(results.totalGST)}</div>
                        <div className="result-description">CGST + SGST</div>
                    </div>

                    <div className="result-card final-price">
                        <div className="result-label">Final Price</div>
                        <div className="result-value">{formatCurrency(results.finalPrice)}</div>
                        <div className="result-description">Base + Total GST</div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GSTCalculator;
