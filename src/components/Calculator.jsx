import React, { useState, useEffect } from 'react';

const Calculator = () => {
  // State
  const [sellingPrice, setSellingPrice] = useState(2000); // JPY
  const [exchangeRate, setExchangeRate] = useState(900); // KRW per 100 JPY
  const [qoo10FeeRate, setQoo10FeeRate] = useState(10); // %
  const [purchaseCost, setPurchaseCost] = useState(10000); // KRW
  const [shippingCost, setShippingCost] = useState(3000); // KRW - Shipping to Qoo10 warehouse or direct
  const [adCost, setAdCost] = useState(0); // KRW - Optional ad spend

  // Results
  const [revenueJpy, setRevenueJpy] = useState(0);
  const [revenueKrw, setRevenueKrw] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [netProfit, setNetProfit] = useState(0);
  const [marginRate, setMarginRate] = useState(0);

  useEffect(() => {
    calculate();
  }, [sellingPrice, exchangeRate, qoo10FeeRate, purchaseCost, shippingCost, adCost]);

  const calculate = () => {
    // 1. Revenue in JPY (Selling Price - Qoo10 Fees)
    // Fee is calculated on the selling price.
    const feeAmountJpy = sellingPrice * (qoo10FeeRate / 100);
    const revJpy = sellingPrice - feeAmountJpy;
    setRevenueJpy(Math.round(revJpy));

    // 2. Convert Revenue to KRW
    // Exchange Rate is KRW per 100 JPY
    const revKrw = revJpy * (exchangeRate / 100);
    setRevenueKrw(Math.round(revKrw));

    // 3. Total Costs in KRW
    const cost = Number(purchaseCost) + Number(shippingCost) + Number(adCost);
    setTotalCost(cost);

    // 4. Net Profit
    const profit = Math.round(revKrw) - cost;
    setNetProfit(profit);

    // 5. Margin Rate (Profit / Selling Price in KRW)
    // Selling Price in KRW for margin calc
    const sellingPriceKrw = sellingPrice * (exchangeRate / 100);
    if (sellingPriceKrw > 0) {
      const margin = (profit / sellingPriceKrw) * 100;
      setMarginRate(margin.toFixed(2));
    } else {
      setMarginRate(0);
    }
  };

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div className="calculator-container">
      <div className="card input-section">
        <h3>💰 입력 정보</h3>
        <br />
        
        <div className="input-group">
          <label className="input-label">판매가 (JPY)</label>
          <input 
            type="number" 
            className="input-field"
            value={sellingPrice}
            onChange={(e) => setSellingPrice(Number(e.target.value))}
          />
        </div>

        <div className="input-group">
          <label className="input-label">환율 (100엔당 원화)</label>
          <input 
            type="number" 
            className="input-field"
            value={exchangeRate}
            onChange={(e) => setExchangeRate(Number(e.target.value))}
          />
          <small className="text-secondary" style={{fontSize: '0.8rem', color: 'var(--c-text-sub)'}}>* 현재 예상 환율을 입력하세요</small>
        </div>

        <div className="input-group">
          <label className="input-label">Qoo10 수수료 (%)</label>
          <input 
            type="number" 
            className="input-field"
            value={qoo10FeeRate}
            onChange={(e) => setQoo10FeeRate(Number(e.target.value))}
          />
        </div>

        <div className="input-group">
          <label className="input-label">매입 원가 (KRW)</label>
          <input 
            type="number" 
            className="input-field"
            value={purchaseCost}
            onChange={(e) => setPurchaseCost(Number(e.target.value))}
          />
        </div>

        <div className="input-group">
          <label className="input-label">배송비 (KRW)</label>
          <input 
            type="number" 
            className="input-field"
            value={shippingCost}
            onChange={(e) => setShippingCost(Number(e.target.value))}
          />
        </div>
        
        <div className="input-group">
          <label className="input-label">광고/기타비용 (KRW)</label>
          <input 
            type="number" 
            className="input-field"
            value={adCost}
            onChange={(e) => setAdCost(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="card result-card">
        <h3>📊 계산 결과</h3>
        <br />
        
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem'}}>
          <span>정산 금액 (KRW):</span>
          <strong>{formatNumber(revenueKrw)} 원</strong>
        </div>
        
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem'}}>
          <span>총 비용 (KRW):</span>
          <span>{formatNumber(totalCost)} 원</span>
        </div>
        
        <hr style={{margin: '1rem 0', borderColor: 'var(--c-success)'}} />
        
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '1.25rem'}}>
          <span>순이익:</span>
          <strong style={{color: netProfit >= 0 ? 'var(--c-success)' : 'var(--c-danger)'}}>
            {formatNumber(netProfit)} 원
          </strong>
        </div>
        
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span>마진율:</span>
          <span style={{
            fontSize: '1.5rem', 
            fontWeight: 'bold', 
            color: marginRate >= 20 ? 'var(--c-success)' : (marginRate >= 10 ? 'var(--c-primary)' : 'var(--c-danger)')
          }}>
            {marginRate}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
