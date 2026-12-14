import type { Block } from 'payload';

export const RoomOverview: Block = {
    slug: 'roomOverview',
    labels: {
        singular: 'Raumübersicht',
        plural: 'Raumübersichten',
    },

    fields: [
        {
            name: 'publicSpacesHeadline',
            label: 'Überschrift für öffentliche Bereiche',
            type: 'text',
            required: false,
            defaultValue: 'Außerdem öffentlich nutzbar',
            admin: {
                description: 'Wird über öffentlich nutzbaren Bereichen (z. B. Café, Foyer) angezeigt, sofern vorhanden.',
            },
        },
        {
            name: 'rooms',
            label: 'Räume',
            labels: {
                singular: 'Raum',
                plural: 'Räume',
            },
            type: 'array',
            minRows: 1,
            admin: {
                initCollapsed: true,
            },
            fields: [
                {
                    name: 'name',
                    label: 'Raumname',
                    type: 'text',
                    required: true,
                },
                {
                    type: 'row',
                    fields: [
                        {
                            name: 'kind',
                            label: 'Kategorie',
                            type: 'select',
                            required: true,
                            defaultValue: 'bookable',
                            options: [
                                { label: 'Buchbarer Raum', value: 'bookable' },
                                { label: 'Öffentlich nutzbarer Bereich', value: 'publicSpace' },
                            ],
                            admin: {
                                width: '50%',
                            },
                        },
                        {
                            name: 'formRoomId',
                            label: 'Verknüpfung im Anfrageformular',
                            type: 'select',
                            required: false,
                            options: [
                                { label: 'Veranstaltungssaal', value: 'saal' },
                                { label: 'Wohnzimmer', value: 'wohnzimmer' },
                                { label: 'Gruppenraum 1', value: 'gruppenraum1' },
                                { label: 'Gruppenraum 2 oder 3', value: 'gruppenraum23' },
                                { label: 'Allmende-Küche', value: 'kueche' },
                                { label: 'Bewegungsraum', value: 'bewegung' },
                                { label: 'Foyer / Ausstellungswand', value: 'foyer' },
                            ],
                            admin: {
                                width: '50%',
                                description: 'Optional: wählt diesen Raum beim Klick auf "Anfragen" im Formular direkt aus.',
                            },
                        },
                    ],
                },
                {
                    name: 'image',
                    label: 'Foto',
                    type: 'upload',
                    relationTo: 'media',
                    required: false,
                    admin: {
                        description: 'Optional: wenn leer, wird ein Platzhalter angezeigt.',
                    },
                },
                {
                    name: 'shortDescription',
                    label: 'Kurzbeschreibung',
                    type: 'textarea',
                    required: true,
                },
                {
                    type: 'row',
                    fields: [
                        {
                            name: 'capacitySummary',
                            label: 'Kapazität (Kurzinfo)',
                            type: 'text',
                            required: false,
                            admin: {
                                width: '50%',
                                description: 'z. B. "bis 400 stehend · bis 185 sitzend"',
                            },
                        },
                        {
                            name: 'startingPriceLabel',
                            label: 'Preis-Hinweis (Karte)',
                            type: 'text',
                            required: false,
                            admin: {
                                width: '50%',
                                description: 'z. B. "ab 50 €/Std. (Soli)"',
                            },
                        },
                    ],
                },
                {
                    name: 'size',
                    label: 'Größe',
                    type: 'text',
                    required: false,
                    admin: {
                        description: 'z. B. "ca. 280 m²" (leer lassen, solange unbekannt).',
                    },
                },
                {
                    name: 'setups',
                    label: 'Mögliche Aufbauten',
                    labels: {
                        singular: 'Aufbau',
                        plural: 'Aufbauten',
                    },
                    type: 'array',
                    required: false,
                    admin: {
                        initCollapsed: true,
                    },
                    fields: [
                        {
                            name: 'label',
                            label: 'Aufbau',
                            type: 'text',
                            required: true,
                        },
                    ],
                },
                {
                    name: 'equipment',
                    label: 'Ausstattung',
                    type: 'textarea',
                    required: false,
                },
                {
                    name: 'accessibility',
                    label: 'Barrierefreiheit',
                    type: 'text',
                    required: false,
                },
                {
                    name: 'goodToKnow',
                    label: 'Gut zu wissen',
                    type: 'textarea',
                    required: false,
                },
                {
                    name: 'pricingRows',
                    label: 'Preistabelle (Detailansicht)',
                    labels: {
                        singular: 'Preiszeile',
                        plural: 'Preiszeilen',
                    },
                    type: 'array',
                    required: false,
                    admin: {
                        initCollapsed: true,
                    },
                    fields: [
                        {
                            type: 'row',
                            fields: [
                                {
                                    name: 'period',
                                    label: 'Zeitraum',
                                    type: 'text',
                                    required: true,
                                    admin: { width: '50%' },
                                },
                                {
                                    name: 'duration',
                                    label: 'Dauer',
                                    type: 'text',
                                    required: true,
                                    admin: { width: '50%' },
                                },
                            ],
                        },
                        {
                            type: 'row',
                            fields: [
                                {
                                    name: 'soli',
                                    label: 'Soli',
                                    type: 'text',
                                    required: true,
                                    admin: { width: '33%' },
                                },
                                {
                                    name: 'standard',
                                    label: 'Standard',
                                    type: 'text',
                                    required: true,
                                    admin: { width: '33%' },
                                },
                                {
                                    name: 'foerder',
                                    label: 'Förder',
                                    type: 'text',
                                    required: true,
                                    admin: { width: '33%' },
                                },
                            ],
                        },
                    ],
                },
                {
                    type: 'row',
                    fields: [
                        {
                            name: 'ctaLabel',
                            label: 'Button-Text (Detailansicht)',
                            type: 'text',
                            required: false,
                            admin: {
                                width: '50%',
                                description: 'Standard: "Diesen Raum anfragen"',
                            },
                        },
                        {
                            name: 'ctaHref',
                            label: 'Button-Link',
                            type: 'text',
                            required: false,
                            admin: {
                                width: '50%',
                                description: 'Standard: "/raumanfrage-test" (bei verknüpftem Raum mit ?raum=...)',
                            },
                        },
                    ],
                },
            ],
        },
    ],
};
