import React from 'react';
import { FormIdentity, FORM_FIELD_CONTRACTS } from '@/app/data/mock/ui/book-forms';

interface NetlifyFormFieldsProps {
  formId: FormIdentity;
  values: Record<string, string | string[]>;
}

/**
 * Renders hidden form fields for Netlify Forms submission.
 * Maps React form state to Netlify's expected POST data structure.
 */
export const NetlifyFormFields: React.FC<NetlifyFormFieldsProps> = ({
  formId,
  values,
}) => {
  const contract = FORM_FIELD_CONTRACTS[formId];

  if (!contract) {
    console.warn(`No field contract found for form: ${formId}`);
    return null;
  }

  // Combine required and optional fields from the contract
  const allFields = [...contract.requiredFields, ...contract.optionalFields];

  return (
    <>
      {allFields.map((fieldName) => {
        const value = values[fieldName];

        // Handle array values (e.g., multiple checkboxes)
        if (Array.isArray(value)) {
          return value.map((v, idx) => (
            <input
              key={`${fieldName}-${idx}`}
              type="hidden"
              name={fieldName}
              value={v}
            />
          ));
        }

        // Skip empty or undefined values
        if (value === undefined || value === '') {
          return null;
        }

        return (
          <input
            key={fieldName}
            type="hidden"
            name={fieldName}
            value={String(value)}
          />
        );
      })}
    </>
  );
};

NetlifyFormFields.displayName = 'NetlifyFormFields';
