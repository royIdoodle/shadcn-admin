import React, { useState, useRef } from 'react';

interface VerificationCodeInputProps {
  onComplete: (code: string) => void;
  length?: number;
}

export const VerificationCodeInput: React.FC<VerificationCodeInputProps> = ({
  onComplete,
  length = 6,
}) => {
  const [codes, setCodes] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<HTMLInputElement[]>([]);

  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newCodes = [...codes];
    newCodes[index] = value.slice(-1); // Ensure only one character
    setCodes(newCodes);

    // Move focus to next input if current is filled
    if (newCodes[index] && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Check if all codes are filled
    if (newCodes.every(code => code)) {
      onComplete(newCodes.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault();

      const newCodes = [...codes];
      if (newCodes[index]) {
        // Clear current input if it has a value
        newCodes[index] = '';
        setCodes(newCodes);
      } else if (index > 0) {
        // Clear previous input and move focus
        newCodes[index - 1] = '';
        setCodes(newCodes);
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      // Move focus to next input if current has a value
      if (codes[index] && index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    const pastedData = e.clipboardData.getData('text/plain');
    const digits = pastedData.match(/\d/g) || []; // Extract all digits

    const newCodes = [...codes];
    digits.forEach((digit, i) => {
      if (i < length) {
        newCodes[i] = digit;
      }
    });

    setCodes(newCodes);

    // Focus the next empty input or last input
    const nextEmptyIndex = newCodes.findIndex(code => !code);
    if (nextEmptyIndex !== -1) {
      inputRefs.current[nextEmptyIndex]?.focus();
    } else {
      inputRefs.current[length - 1]?.focus();
    }

    // Check if all codes are filled after paste
    if (newCodes.every(code => code)) {
      onComplete(newCodes.join(''));
    }
  };

  return (
    <div className="flex gap-2">
      {codes.map((code, index) => (
        <input
          key={index}
          ref={el => (inputRefs.current[index] = el)}
          type="text"
          maxLength={1}
          value={code}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          className="w-10 h-10 md:w-12 md:h-12 border border-gray-300 rounded-lg text-center text-lg font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          aria-label={`Verification code digit ${index + 1}`}
        />
      ))}
    </div>
  );
};