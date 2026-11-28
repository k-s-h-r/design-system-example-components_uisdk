'use client';

import { Field } from '@ui-sdk/react/field';
import { type ComponentProps, createContext, type ReactNode, useContext } from 'react';
import { Description } from './Description';
import {
  type FieldErrorContent,
  filterFieldChildren,
  type RequirementOption,
  renderFieldErrorMessage,
  renderFieldLabel,
} from './fieldHelpers';

interface TextControlProps {
  required?: boolean;
  readOnly?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

const TextControlContext = createContext<TextControlProps>({});

export function useTextControl() {
  return useContext(TextControlContext);
}

export interface TextFieldProps extends Omit<ComponentProps<typeof Field>, 'onChange'> {
  description?: ReactNode;
  errorMessage?: FieldErrorContent;
  label?: ReactNode;
  requirement?: RequirementOption;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  isReadOnly?: boolean;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function TextField({
  children,
  description,
  errorMessage,
  label,
  requirement,
  isDisabled,
  isInvalid,
  isRequired,
  isReadOnly,
  value,
  defaultValue,
  onChange,
  ...props
}: TextFieldProps) {
  return (
    <Field {...props} disabled={props.disabled ?? isDisabled} invalid={props.invalid ?? isInvalid}>
      {(state) => (
        <TextControlContext.Provider
          value={{
            required: isRequired,
            readOnly: isReadOnly,
            value,
            defaultValue,
            onValueChange: onChange,
          }}
        >
          {renderFieldLabel(label, requirement, isRequired)}
          {description != null ? <Description>{description}</Description> : null}
          {filterFieldChildren(typeof children === 'function' ? children(state) : children, {
            label: label != null,
            description: description != null,
            errorMessage: errorMessage != null,
          })}
          {renderFieldErrorMessage(errorMessage)}
        </TextControlContext.Provider>
      )}
    </Field>
  );
}
