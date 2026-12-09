import type { RelationshipFieldServerComponent } from 'payload';
import React from 'react';

// Renders a relationship to a user as plain text (display name, falling back to the email)
// instead of a disabled select.
export const UserAsTextField: RelationshipFieldServerComponent = async ({ field, siblingData, payload }) => {
    const label = typeof field.label === 'string' ? field.label : field.name;
    const raw = (siblingData as Record<string, unknown> | undefined)?.[field.name];
    const id = typeof raw === 'object' && raw !== null ? (raw as { id?: string }).id : (raw as string | null | undefined);

    let value = '-';

    if (id) {
        const user = await payload.findByID({ collection: 'users', id, depth: 0, overrideAccess: true }).catch(() => null);
        const name = user ? [user.firstName, user.lastName].filter((part) => part && part.trim().length > 1).join(' ') : '';
        value = user ? name || user.email : 'Unbekannter Benutzer';
    }

    return (
        <div className="field-type" style={{ marginBottom: 'var(--base)' }}>
            <div className="field-label" style={{ marginBottom: 'calc(var(--base) / 4)' }}>
                {label}
            </div>
            <div>{value}</div>
        </div>
    );
};

export default UserAsTextField;
