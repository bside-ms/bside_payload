import type { TextFieldServerComponent } from 'payload';
import React from 'react';

// Renders an automatically managed field as plain text instead of a disabled input.
export const ReadOnlyTextField: TextFieldServerComponent = ({ field, siblingData }) => {
    const label = typeof field.label === 'string' ? field.label : field.name;
    const value = (siblingData as Record<string, unknown> | undefined)?.[field.name];

    return (
        <div className="field-type" style={{ marginBottom: 'var(--base)' }}>
            <div className="field-label" style={{ marginBottom: 'calc(var(--base) / 4)' }}>
                {label}
            </div>
            <div>{typeof value === 'string' && value.length > 0 ? value : '-'}</div>
        </div>
    );
};

export default ReadOnlyTextField;
