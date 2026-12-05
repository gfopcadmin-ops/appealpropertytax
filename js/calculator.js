// Property tax appeal savings calculator.
// Inputs: assessed value, effective tax rate, expected reduction %.
// Outputs: current tax, new tax, annual + 10-year savings.
(function () {
  'use strict';

  // Approximate effective property tax rates by state (percent).
  // These are averages — real rates vary a lot by county. Used only as a
  // starting preset, and clearly labeled as estimates.
  var STATE_RATES = {
    '': { label: 'Pick a state (or type your own rate)', rate: 1.1 },
    'al': { label: 'Alabama', rate: 0.41 },
    'ak': { label: 'Alaska', rate: 1.19 },
    'az': { label: 'Arizona', rate: 0.66 },
    'ar': { label: 'Arkansas', rate: 0.62 },
    'ca': { label: 'California', rate: 0.75 },
    'co': { label: 'Colorado', rate: 0.51 },
    'ct': { label: 'Connecticut', rate: 2.02 },
    'de': { label: 'Delaware', rate: 0.56 },
    'fl': { label: 'Florida', rate: 0.91 },
    'ga': { label: 'Georgia', rate: 0.92 },
    'hi': { label: 'Hawaii', rate: 0.28 },
    'id': { label: 'Idaho', rate: 0.69 },
    'il': { label: 'Illinois', rate: 2.08 },
    'in': { label: 'Indiana', rate: 0.85 },
    'ia': { label: 'Iowa', rate: 1.52 },
    'ks': { label: 'Kansas', rate: 1.34 },
    'ky': { label: 'Kentucky', rate: 0.86 },
    'la': { label: 'Louisiana', rate: 0.55 },
    'me': { label: 'Maine', rate: 1.30 },
    'md': { label: 'Maryland', rate: 1.07 },
    'ma': { label: 'Massachusetts', rate: 1.20 },
    'mi': { label: 'Michigan', rate: 1.54 },
    'mn': { label: 'Minnesota', rate: 1.11 },
    'ms': { label: 'Mississippi', rate: 0.81 },
    'mo': { label: 'Missouri', rate: 0.95 },
    'mt': { label: 'Montana', rate: 0.85 },
    'ne': { label: 'Nebraska', rate: 1.63 },
    'nv': { label: 'Nevada', rate: 0.60 },
    'nh': { label: 'New Hampshire', rate: 2.06 },
    'nj': { label: 'New Jersey', rate: 2.46 },
    'nm': { label: 'New Mexico', rate: 0.77 },
    'ny': { label: 'New York', rate: 1.72 },
    'nc': { label: 'North Carolina', rate: 0.84 },
    'nd': { label: 'North Dakota', rate: 0.98 },
    'oh': { label: 'Ohio', rate: 1.56 },
    'ok': { label: 'Oklahoma', rate: 0.89 },
    'or': { label: 'Oregon', rate: 1.04 },
    'pa': { label: 'Pennsylvania', rate: 1.58 },
    'ri': { label: 'Rhode Island', rate: 1.53 },
    'sc': { label: 'South Carolina', rate: 0.57 },
    'sd': { label: 'South Dakota', rate: 1.20 },
    'tn': { label: 'Tennessee', rate: 0.71 },
    'tx': { label: 'Texas', rate: 1.63 },
    'ut': { label: 'Utah', rate: 0.57 },
    'vt': { label: 'Vermont', rate: 1.87 },
    'va': { label: 'Virginia', rate: 0.82 },
    'wa': { label: 'Washington', rate: 0.94 },
    'wv': { label: 'West Virginia', rate: 0.57 },
    'wi': { label: 'Wisconsin', rate: 1.64 },
    'wy': { label: 'Wyoming', rate: 0.61 }
  };

  function money(n) {
    return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  }

  function buildStateOptions() {
    var select = document.getElementById('state');
    if (!select) return;
    var html = '';
    Object.keys(STATE_RATES).forEach(function (key) {
      var s = STATE_RATES[key];
      html += '<option value="' + key + '">' + s.label + '</option>';
    });
    select.innerHTML = html;
  }

  function onStateChange() {
    var select = document.getElementById('state');
    var rateInput = document.getElementById('rate');
    if (!select || !rateInput) return;
    var key = select.value;
    if (key && STATE_RATES[key]) {
      rateInput.value = STATE_RATES[key].rate;
    }
  }

  function calculate() {
    var value = parseFloat(document.getElementById('value').value);
    var rate = parseFloat(document.getElementById('rate').value);
    var reduction = parseFloat(document.getElementById('reduction').value);

    if (isNaN(value) || value <= 0 || isNaN(rate) || rate <= 0 || isNaN(reduction) || reduction <= 0) {
      alert('Fill in all three fields with numbers greater than zero.');
      return;
    }

    var rateDec = rate / 100;
    var redDec = reduction / 100;

    var currentTax = value * rateDec;
    var newValue = value * (1 - redDec);
    var newTax = newValue * rateDec;
    var annualSavings = currentTax - newTax;

    document.getElementById('curTax').textContent = money(currentTax);
    document.getElementById('newTax').textContent = money(newTax);
    document.getElementById('annualSavings').textContent = money(annualSavings);
    document.getElementById('tenYear').textContent = money(annualSavings * 10);

    var results = document.getElementById('results');
    if (results) results.classList.add('show');
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildStateOptions();
    var stateSelect = document.getElementById('state');
    var btn = document.getElementById('calcBtn');
    if (stateSelect) stateSelect.addEventListener('change', onStateChange);
    if (btn) btn.addEventListener('click', calculate);
  });
})();
