import { useState } from 'react';
import './Calculator.css';

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const toggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(value * -1));
  };

  const inputPercent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const result = calculate(previousValue, inputValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstOperand, secondOperand, operation) => {
    switch (operation) {
      case '+':
        return firstOperand + secondOperand;
      case '-':
        return firstOperand - secondOperand;
      case '×':
        return firstOperand * secondOperand;
      case '÷':
        return firstOperand / secondOperand;
      default:
        return secondOperand;
    }
  };

  const equals = () => {
    if (!operation || previousValue === null) return;

    const inputValue = parseFloat(display);
    const result = calculate(previousValue, inputValue, operation);

    setDisplay(String(result));
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(true);
  };

  const Button = ({ onClick, className = '', children }) => (
    <button className={`button ${className}`} onClick={onClick}>
      {children}
    </button>
  );

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="keypad">
        <div className="button-row">
          <Button onClick={clear} className="function">AC</Button>
          <Button onClick={toggleSign} className="function">+/-</Button>
          <Button onClick={inputPercent} className="function">%</Button>
          <Button onClick={() => performOperation('÷')} className="operator">÷</Button>
        </div>
        <div className="button-row">
          <Button onClick={() => inputDigit('7')} className="number">7</Button>
          <Button onClick={() => inputDigit('8')} className="number">8</Button>
          <Button onClick={() => inputDigit('9')} className="number">9</Button>
          <Button onClick={() => performOperation('×')} className="operator">×</Button>
        </div>
        <div className="button-row">
          <Button onClick={() => inputDigit('4')} className="number">4</Button>
          <Button onClick={() => inputDigit('5')} className="number">5</Button>
          <Button onClick={() => inputDigit('6')} className="number">6</Button>
          <Button onClick={() => performOperation('-')} className="operator">-</Button>
        </div>
        <div className="button-row">
          <Button onClick={() => inputDigit('1')} className="number">1</Button>
          <Button onClick={() => inputDigit('2')} className="number">2</Button>
          <Button onClick={() => inputDigit('3')} className="number">3</Button>
          <Button onClick={() => performOperation('+')} className="operator">+</Button>
        </div>
        <div className="button-row">
          <Button onClick={() => inputDigit('0')} className="number zero">0</Button>
          <Button onClick={inputDecimal} className="number">.</Button>
          <Button onClick={equals} className="operator equals">=</Button>
        </div>
      </div>
    </div>
  );
}

export default Calculator;
