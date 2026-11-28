'use client';

import { CheckboxGroup as SdkCheckboxGroup } from '@ui-sdk/react/checkbox';
import { Field } from '@ui-sdk/react/field';
import type { ComponentProps, ReactNode } from 'react';
import type { VariantProps } from 'tailwind-variants';
import { Description } from '../FormControl';
import {
  type FieldErrorContent,
  type RequirementOption,
  renderFieldErrorMessage,
  renderFieldLabel,
  splitFieldChildren,
} from '../FormControl/fieldHelpers';
import { composeTailwindRenderProps, tv } from '../utils';

const checkboxGroupItemsStyles = tv({
  base: 'flex gap-3',
  variants: {
    orientation: {
      vertical: 'flex-col',
      horizontal: 'flex-row flex-wrap gap-x-6 gap-y-3',
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
});

export interface CheckboxGroupProps
  extends Omit<ComponentProps<typeof SdkCheckboxGroup>, 'children' | 'className'>,
    VariantProps<typeof checkboxGroupItemsStyles> {
  className?: string;
  label?: ReactNode;
  children?: ReactNode;
  description?: ReactNode;
  errorMessage?: FieldErrorContent;
  requirement?: RequirementOption;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  onChange?: (value: string[]) => void;
}

export function CheckboxGroup({
  label,
  children,
  description,
  errorMessage,
  orientation,
  requirement,
  className,
  isDisabled,
  isInvalid,
  isReadOnly,
  isRequired,
  onChange,
  onValueChange,
  disabled,
  readOnly,
  required,
  ...props
}: CheckboxGroupProps) {
  const { contentChildren, descriptionChild, errorMessageChild, labelChild } = splitFieldChildren(
    children,
    { label: label == null, description: description == null, errorMessage: errorMessage == null },
  );

  return (
    <Field
      invalid={isInvalid}
      className={composeTailwindRenderProps(className, 'group/choice-field flex flex-col gap-2')}
    >
      {renderFieldLabel(label, requirement, required ?? isRequired) ?? labelChild}
      {description != null ? <Description>{description}</Description> : descriptionChild}
      <SdkCheckboxGroup
        {...props}
        disabled={disabled ?? isDisabled}
        readOnly={readOnly ?? isReadOnly}
        required={required ?? isRequired}
        onValueChange={(value, details) => {
          onValueChange?.(value, details);
          if (!details.canceled) onChange?.(value);
        }}
        className={checkboxGroupItemsStyles({ orientation })}
      >
        {contentChildren}
      </SdkCheckboxGroup>
      {renderFieldErrorMessage(errorMessage) ?? errorMessageChild}
    </Field>
  );
}
