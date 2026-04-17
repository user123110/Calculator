import React from 'react';
import './App.css';

function Calculator() {
  const [display, setDisplay] = React.useState('0');
  const [current, setCurrent] = React.useState('0');
  const [operator, setOperator] = React.useState(null);
  const [waitingForOperand, setWaitingForOperand] = React.useState(false);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setCurrent(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(current === '0' || current === 'Error' ? digit : current + digit);
      setCurrent(current === '0' || current === 'Error' ? digit : current + digit);
    }
  };

  const inputDot = () => {
    if (waitingForOperand || current === '0') {
      setDisplay('0.');
      setCurrent('0.');
      setWaitingForOperand(false);
    } else if (current.indexOf('.') === -1) {
      setDisplay(current + '.');
      setCurrent(current + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setCurrent('0');
    setOperator(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperator) => {
    const inputValue = parseFloat(current);

    if (operator === null) {
      setCurrent(inputValue);
    } else if (operator === '+') {
      setCurrent(current + inputValue);
    } else if (operator === '-') {
      setCurrent(current - inputValue);
    } else if (operator === '*') {
      setCurrent(current * inputValue);
    } else if (operator === '/') {
      setCurrent(current / inputValue === Infinity ? 'Error' : current / inputValue);
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };

  const equals = () => {
    performOperation(operator);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const inputPercent = () => {
    const value = parseFloat(current) / 100;
    setDisplay(isFinite(value) ? value.toString() : 'Error');
    setCurrent(isFinite(value) ? value.toString() : 'Error');
  };

  const inputOperator = (nextOperator) => {
    const inputValue = parseFloat(current);

    if (operator === null) {
      setCurrent(inputValue);
    } else {
      performOperation(nextOperator);
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
    setDisplay(nextOperator);
  };

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="buttons">
        <button className="btn-clear" onClick={clear}>C</button>
        <button className="btn-clear" onClick={inputPercent}>±</button>
        <button className="btn-clear" onClick={inputPercent}>%</button>
        <button className="btn-operator" onClick={() => inputOperator('/')}>÷</button>
        
        <button className="btn-digit" onClick={() => inputDigit('7')}>7</button>
        <button className="btn-digit" onClick={() => inputDigit('8')}>8</button>
        <button className="btn-digit" onClick={() => inputDigit('9')}>9</button>
        <button className="btn-operator" onClick={() => inputOperator('*')}>×</button>
        
        <button className="btn-digit" onClick={() => inputDigit('4')}>4</button>
        <button className="btn-digit" onClick={() => inputDigit('5')}>5</button>
        <button className="btn-digit" onClick={() => inputDigit('6')}>6</button>
        <button className="btn-operator" onClick={() => inputOperator('-')}>−</button>
        
        <button className="btn-digit" onClick={() => inputDigit('1')}>1</button>
        <button className="btn-digit" onClick={() => inputDigit('2')}>2</button>
        <button className="btn-digit" onClick={() => inputDigit('3')}>3</button>
        <button className="btn-operator" onClick={() => inputOperator('+')}>+</button>
        
        <button className="btn-zero" onClick={() => inputDigit('0')}>0</button>
        <button className="btn-digit" onClick={inputDot}>.</button>
        <button className="btn-equals" onClick={equals}>=</button>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <Calculator />
    </div>
  );
}

export default App;

