import type { HTMLAttributes } from 'react';
import { useFormStatus } from 'react-dom';

import Spinner from './spinner.component';

type SubmitButtonProps = HTMLAttributes<HTMLButtonElement> & {
  defaultText: string;
  disabled?: boolean;
};

const SubmitButton = ({ defaultText, disabled, ...props }: SubmitButtonProps) => {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending || disabled} {...props}>
      {pending ? <Spinner /> : defaultText}
    </button>
  );
};

export default SubmitButton;
