import type { TypeOf, inferFlattenedErrors } from 'zod/v3';
import { object, string } from 'zod/v3';

export const subscriptionSchema = object({
  email: string().trim().min(1, 'Email is required').email('Please enter a valid email address'),
});

export type SubscriptionInput = TypeOf<typeof subscriptionSchema>;
export type FieldErrors = inferFlattenedErrors<typeof subscriptionSchema>['fieldErrors'];

export type FieldBlurs = {
  [K in keyof FieldErrors]: boolean;
};

export type FormEventTarget = {
  [K in keyof SubscriptionInput]: {
    name: K;
    value: SubscriptionInput[K];
  };
}[keyof SubscriptionInput];

export type SubscriptionState = {
  status: 'initial' | 'field-error' | 'valid' | 'success' | 'error';
  message: string;
  form: {
    data: SubscriptionInput;
    fieldErrors: FieldErrors;
    fieldBlurs: FieldBlurs;
  };
};
