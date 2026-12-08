import type { Block, DateFieldValidation, TextFieldSingleValidation } from 'payload';
import richText from '@/fields/richText';

const isLinkTarget = (value: string): boolean => /^(https?:\/\/|\/|mailto:)\S+$/.test(value);

const validateLinkTarget: TextFieldSingleValidation = (value) => {
    if (typeof value !== 'string' || !isLinkTarget(value.trim())) {
        return 'Bitte eine gültige Adresse eingeben.';
    }

    return true;
};

const validateDateTo: DateFieldValidation = (value, { siblingData }) => {
    const dateFrom = (siblingData as { dateFrom?: string | null }).dateFrom;

    if (value && dateFrom && new Date(value).getTime() < new Date(dateFrom).getTime()) {
        return 'Das Ende darf nicht vor dem Beginn liegen.';
    }

    return true;
};

export const Exhibition: Block = {
    slug: 'exhibition',
    labels: {
        singular: 'Ausstellung',
        plural: 'Ausstellungen',
    },

    fields: [
        {
            name: 'title',
            label: 'Künstler:in oder Gruppe',
            type: 'text',
            required: true,
        },
        {
            name: 'subtitle',
            label: 'Titel der Ausstellung',
            type: 'text',
            required: false,
        },
        {
            type: 'row',
            fields: [
                {
                    name: 'dateFrom',
                    label: 'Beginn',
                    type: 'date',
                    required: false,
                    admin: {
                        width: '50%',
                        date: {
                            pickerAppearance: 'dayOnly',
                            displayFormat: 'dd.MM.yyyy',
                        },
                        description: 'Leer lassen, wenn noch nicht bekannt.',
                    },
                },
                {
                    name: 'dateTo',
                    label: 'Ende',
                    type: 'date',
                    required: false,
                    validate: validateDateTo,
                    admin: {
                        width: '50%',
                        date: {
                            pickerAppearance: 'dayOnly',
                            displayFormat: 'dd.MM.yyyy',
                        },
                        description: 'Leer lassen, wenn dauerhaft oder noch nicht bekannt.',
                    },
                },
            ],
        },
        {
            name: 'location',
            label: 'Ort im Haus',
            type: 'text',
            required: false,
            admin: {
                description: 'z. B. Café-Wand, Gruppenraum 1',
            },
        },
        {
            name: 'images',
            label: 'Bilder',
            labels: {
                singular: 'Bild',
                plural: 'Bilder',
            },
            type: 'array',
            required: true,
            minRows: 1,
            admin: {
                description: 'Die Bilder erscheinen in dieser Reihenfolge nebeneinander',
            },
            fields: [
                {
                    name: 'image',
                    label: 'Bild',
                    type: 'upload',
                    relationTo: 'media',
                    required: true,
                },
                {
                    name: 'caption',
                    label: 'Bildunterschrift',
                    type: 'text',
                    required: false,
                },
            ],
        },
        richText(
            {
                label: 'Text',
            },
            {
                elements: ['ol', 'ul', 'indent'],
            },
        ),
        {
            name: 'links',
            label: 'Links',
            labels: {
                singular: 'Link',
                plural: 'Links',
            },
            type: 'array',
            required: false,
            admin: {
                description: 'z. B. Instagram oder Webseite der Künstler:in',
            },
            fields: [
                {
                    type: 'row',
                    fields: [
                        {
                            name: 'label',
                            label: 'Beschriftung',
                            type: 'text',
                            required: true,
                            admin: {
                                width: '40%',
                            },
                        },
                        {
                            name: 'url',
                            label: 'Adresse',
                            type: 'text',
                            required: true,
                            validate: validateLinkTarget,
                            admin: {
                                width: '60%',
                            },
                        },
                    ],
                },
            ],
        },
    ],
};
