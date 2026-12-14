import type { CollectionConfig } from 'payload';
import { isAdmin, isAdminFieldLevel } from '@/access/isAdmin';
import { isAdminOrSelfFieldLevel } from '@/access/isAdminOrSelf';
import Users from '@/collections/Users/Users';

const ApiUsers: CollectionConfig = {
    slug: 'api-users',

    labels: {
        singular: 'API-User',
        plural: 'API-User',
    },

    admin: {
        useAsTitle: 'name',
        group: 'Benutzer:innen-Verwaltung',
    },

    auth: {
        useAPIKey: true,
        disableLocalStrategy: true,
    },

    access: {
        create: isAdmin,
        read: isAdmin,
        update: isAdmin,
        delete: isAdmin,
    },

    fields: [
        {
            name: 'name',
            type: 'text',
            label: 'Bezeichnung',
            required: false,
        },
        {
            name: 'actAsUser',
            type: 'relationship',
            relationTo: Users.slug,
            label: 'Handelt im Namen von',
            required: false,
            admin: {
                description: 'Optional: wird bei Änderungen über diesen API-Key als „Erstellt von“ / „Aktualisiert von“ eingetragen.',
            },
            access: {
                read: isAdminOrSelfFieldLevel,
                create: isAdminFieldLevel,
                update: isAdminFieldLevel,
            },
        },
        {
            name: 'roles',
            type: 'select',
            label: 'Rollen',
            hasMany: true,
            defaultValue: ['public'],
            required: true,
            access: {
                read: isAdminOrSelfFieldLevel,
                create: isAdminFieldLevel,
                update: isAdminFieldLevel,
            },
            options: [
                {
                    value: 'public',
                    label: 'Benutzer*in',
                },
                {
                    value: 'editor',
                    label: 'Editor*in',
                },
                {
                    value: 'organisator',
                    label: 'Organisator*in',
                },
                {
                    value: 'admin',
                    label: 'Administrator*in',
                },
            ],
        },
    ],
};

export default ApiUsers;
