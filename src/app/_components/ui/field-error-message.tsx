import type { HTMLAttributes } from 'react';

type FieldErrorMessageProps = HTMLAttributes<HTMLSpanElement> & {
  showError: boolean;
  messages?: string[];
};

const FieldErrorMessage = ({ showError, messages, ...props }: FieldErrorMessageProps) => {
  const message = messages?.[0] ?? ''; // Display only the first error message if multiple are present

  return <span {...props}>{showError ? message : <>&nbsp;</>}</span>;
};

export default FieldErrorMessage;
