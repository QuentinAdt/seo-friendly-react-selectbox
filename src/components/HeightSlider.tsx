import { useState, useEffect } from 'react';
import '../styles/heightSlider.css';

export const HeightSlider = () => {
  const [heightMultiplier, setHeightMultiplier] = useState(1);
  const [cssValues, setCssValues] = useState({
    padding: '0 0.375px',
    fontSize: '1.5px',
    lineHeight: '0.2',
    borderRadius: '1px',
    iconSize: '1.5px',
  });

  useEffect(() => {
    // Calculer les valeurs basées sur le multiplicateur
    const basePadding = 0.375;
    const baseFontSize = 1.5;
    const baseLineHeight = 0.2;
    const baseBorderRadius = 1;
    const baseIconSize = 1.5;

    const newValues = {
      padding: `0 ${(basePadding * heightMultiplier).toFixed(3)}px`,
      fontSize: `${(baseFontSize * heightMultiplier).toFixed(2)}px`,
      lineHeight: (baseLineHeight * heightMultiplier).toFixed(2),
      borderRadius: `${(baseBorderRadius * heightMultiplier).toFixed(2)}px`,
      iconSize: `${(baseIconSize * heightMultiplier).toFixed(2)}px`,
    };

    setCssValues(newValues);

    // Appliquer les styles dynamiquement
    const style = document.createElement('style');
    style.id = 'dynamic-height-styles';
    style.textContent = `
      .RN_nkDrPzfCWPYA3 {
        padding: ${newValues.padding} !important;
        font-size: ${newValues.fontSize} !important;
        line-height: ${newValues.lineHeight} !important;
        border-radius: ${newValues.borderRadius} !important;
      }
      ._StbYcJ5SBjzfcRG {
        font-size: ${newValues.fontSize} !important;
        line-height: ${newValues.lineHeight} !important;
      }
      .RrJD2LVCk2x2R_bl {
        width: ${newValues.iconSize} !important;
        height: ${newValues.iconSize} !important;
      }
      .RN_nkDrPzfCWPYA3 svg {
        width: ${newValues.iconSize} !important;
        height: ${newValues.iconSize} !important;
      }
      .page-container .selectbox-wrapper p,
      .page-container .RN_nkDrPzfCWPYA3 p {
        line-height: ${newValues.lineHeight} !important;
        font-size: ${newValues.fontSize} !important;
      }
    `;

    // Supprimer l'ancien style s'il existe
    const oldStyle = document.getElementById('dynamic-height-styles');
    if (oldStyle) {
      oldStyle.remove();
    }

    document.head.appendChild(style);

    return () => {
      const styleToRemove = document.getElementById('dynamic-height-styles');
      if (styleToRemove) {
        styleToRemove.remove();
      }
    };
  }, [heightMultiplier]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copié dans le presse-papiers !');
  };

  const cssOutput = `
.RN_nkDrPzfCWPYA3 {
  padding: ${cssValues.padding};
  font-size: ${cssValues.fontSize};
  line-height: ${cssValues.lineHeight};
  border-radius: ${cssValues.borderRadius};
}

._StbYcJ5SBjzfcRG {
  font-size: ${cssValues.fontSize};
  line-height: ${cssValues.lineHeight};
}

.RrJD2LVCk2x2R_bl {
  width: ${cssValues.iconSize};
  height: ${cssValues.iconSize};
}
`;

  return (
    <div className="height-slider-container">
      <div className="slider-header">
        <h3>Contrôle de hauteur</h3>
        <button onClick={() => copyToClipboard(cssOutput)} className="copy-button-top">
          📋 Copier le CSS
        </button>
      </div>
      <div className="slider-controls">
        <label htmlFor="height-slider">
          Multiplicateur de hauteur: <strong>{heightMultiplier.toFixed(2)}x</strong>
        </label>
        <input
          id="height-slider"
          type="range"
          min="0.1"
          max="100"
          step="0.01"
          value={heightMultiplier}
          onChange={(e) => setHeightMultiplier(parseFloat(e.target.value))}
          className="height-slider"
        />
        <div className="slider-buttons">
          <button onClick={() => setHeightMultiplier(0.5)}>0.5x</button>
          <button onClick={() => setHeightMultiplier(1)}>1x</button>
          <button onClick={() => setHeightMultiplier(5)}>5x</button>
          <button onClick={() => setHeightMultiplier(10)}>10x</button>
          <button onClick={() => setHeightMultiplier(50)}>50x</button>
          <button onClick={() => setHeightMultiplier(100)}>100x</button>
        </div>
      </div>

      <div className="css-output">
        <h3>Valeurs CSS actuelles :</h3>
        <div className="values-display">
          <div className="value-item">
            <strong>Padding:</strong> <code>{cssValues.padding}</code>
          </div>
          <div className="value-item">
            <strong>Font-size:</strong> <code>{cssValues.fontSize}</code>
          </div>
          <div className="value-item">
            <strong>Line-height:</strong> <code>{cssValues.lineHeight}</code>
          </div>
          <div className="value-item">
            <strong>Border-radius:</strong> <code>{cssValues.borderRadius}</code>
          </div>
          <div className="value-item">
            <strong>Icon size:</strong> <code>{cssValues.iconSize}</code>
          </div>
        </div>

        <div className="css-code">
          <h4>Code CSS complet :</h4>
          <pre>{cssOutput}</pre>
          <button onClick={() => copyToClipboard(cssOutput)} className="copy-button">
            Copier le CSS
          </button>
        </div>
      </div>
    </div>
  );
};

