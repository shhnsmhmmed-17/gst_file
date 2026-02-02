import React, { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
  const [current, setCurrent] = useState('');
  const [previous, setPrevious] = useState('');
  const [operation, setOperation] = useState(null);

  const appendNumber = (number) => {
    if (current === 'Error') {
      setCurrent(number.toString());
      return;
    }
    if (number === '.' && current.includes('.')) return;
    setCurrent(current.toString() + number.toString());
  };

  const chooseOperation = (op) => {
    if (current === '') return;
    if (previous !== '') {
      compute();
    }
    setOperation(op);
    setPrevious(current);
    setCurrent('');
  };

  const compute = () => {
    let computation;
    const prev = parseFloat(previous);
    const curr = parseFloat(current);
    if (isNaN(prev) || isNaN(curr)) return;
    switch (operation) {
      case '+':
        computation = prev + curr;
        break;
      case '-':
        computation = prev - curr;
        break;
      case '×':
        computation = prev * curr;
        break;
      case '÷':
        if (curr === 0) {
          setCurrent('Error');
          setOperation(undefined);
          setPrevious('');
          return;
        }
        computation = prev / curr;
        break;
      default:
        return;
    }
    setCurrent(computation);
    setOperation(undefined);
    setPrevious('');
  };

  const getDisplayNumber = (number) => {
    const stringNumber = number.toString();
    const integerDigits = parseFloat(stringNumber.split('.')[0]);
    const decimalDigits = stringNumber.split('.')[1];
    let integerDisplay;
    if (isNaN(integerDigits)) {
      integerDisplay = '';
    } else {
      integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
    }
    if (decimalDigits != null) {
      return `${integerDisplay}.${decimalDigits}`;
    } else {
      return integerDisplay;
    }
  };

  const updateDisplay = () => {
    // This logic is handled by React's render
  };

  const clear = () => {
    setCurrent('');
    setPrevious('');
    setOperation(null);
  }

  const deleteNumber = () => {
    setCurrent(current.toString().slice(0, -1));
  }

  return (
    <div className="calculator-grid">
      <div className="output">
        <div className="previous-operand">{getDisplayNumber(previous)} {operation}</div>
        <div className="current-operand">{getDisplayNumber(current) || '0'}</div>
      </div>
      <button className="span-two" onClick={clear}>AC</button>
      <button onClick={deleteNumber}>DEL</button>
      <button onClick={() => chooseOperation('÷')}>÷</button>
      <button onClick={() => appendNumber('1')}>1</button>
      <button onClick={() => appendNumber('2')}>2</button>
      <button onClick={() => appendNumber('3')}>3</button>
      <button onClick={() => chooseOperation('×')}>×</button>
      <button onClick={() => appendNumber('4')}>4</button>
      <button onClick={() => appendNumber('5')}>5</button>
      <button onClick={() => appendNumber('6')}>6</button>
      <button onClick={() => chooseOperation('+')}>+</button>
      <button onClick={() => appendNumber('7')}>7</button>
      <button onClick={() => appendNumber('8')}>8</button>
      <button onClick={() => appendNumber('9')}>9</button>
      <button onClick={() => chooseOperation('-')}>-</button>
      <button onClick={() => appendNumber('.')}>.</button>
      <button onClick={() => appendNumber('0')}>0</button>
      <button className="span-two" onClick={compute}>=</button>
    </div>
  );
};

export default Calculator;
