import type { Block } from 'payload';

export const ImageRow: Block = {
    slug: 'imageRow',
    labels: {
        singular: 'Bildreihe',
        plural: 'Bildreihen',
    },

    fields: [
        {
            name: 'headline',
            label: 'Überschrift',
            type: 'text',
            required: false,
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
            minRows: 2,
            admin: {
                description: 'Die Bilder erscheinen in dieser Reihenfolge nebeneinander. Ein Klick öffnet sie groß.',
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
        {
            name: 'appearance',
            label: 'Darstellung',
            type: 'radio',
            required: true,
            defaultValue: 'original',
            options: [
                {
                    label: 'Originalformat',
                    value: 'original',
                },
                {
                    label: 'Quadratisch',
                    value: 'square',
                },
            ],
            admin: {
                layout: 'horizontal',
                description: 'Originalformat zeigt die Bilder vollständig, Quadratisch schneidet sie für ein ruhiges Raster zu.',
            },
        },
        {
            name: 'width',
            label: 'Breite',
            type: 'radio',
            required: true,
            defaultValue: 'normal',
            options: [
                {
                    label: 'Standard',
                    value: 'normal',
                },
                {
                    label: 'Volle Breite',
                    value: 'full',
                },
            ],
            admin: {
                layout: 'horizontal',
            },
        },
    ],
};
