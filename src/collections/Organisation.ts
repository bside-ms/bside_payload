import type { CollectionConfig } from 'payload';
import { isAdmin, isAdminFieldLevel } from '@/access/isAdmin';
import { isEditor } from '@/access/isEditor';
import { isUserOrPublished } from '@/access/isUser';
import { CallToAction } from '@/blocks/CallToAction';
import { CircleOverviewBlock } from '@/blocks/CircleOverviewBlock';
import { Content } from '@/blocks/Content';
import { EventOverviewBlock } from '@/blocks/EventOverviewBlock';
import { HeadlineBlock } from '@/blocks/Headline';
import { ImageRow } from '@/blocks/ImageRow';
import { MediaBlock } from '@/blocks/MediaBlock';
import { MediaContent } from '@/blocks/MediaContent';
import { TeaserBlock } from '@/blocks/Teaser';
import { revalidateAfterChange, revalidateAfterDelete } from '@/utilities/revalidateWebsite';
import { authorFields, authorFieldsBeforeChangeHook } from '@/fields/authorFields';

const Organisation: CollectionConfig = {
    slug: 'organisations',

    labels: {
        singular: 'Körperschaft',
        plural: 'Körperschaften',
    },

    admin: {
        useAsTitle: 'name',
        defaultColumns: ['name', 'shortName'],
        group: 'B-Side',
    },

    versions: {
        drafts: true,
    },

    access: {
        create: isAdmin,
        read: isUserOrPublished,
        update: isEditor,
        delete: isAdmin,
    },

    hooks: {
        beforeChange: [authorFieldsBeforeChangeHook],
        afterChange: [revalidateAfterChange],
        afterDelete: [revalidateAfterDelete],
    },

    fields: [
        {
            type: 'tabs',
            tabs: [
                // Allgemeines
                {
                    label: 'Allgemeines',
                    fields: [
                        {
                            name: 'name',
                            type: 'text',
                            required: true,
                            access: {
                                update: isAdminFieldLevel,
                            },
                        },
                        {
                            name: 'shortName',
                            type: 'text',
                            required: true,
                            access: {
                                update: isAdminFieldLevel,
                            },
                        },
                    ],
                },

                // Layout
                {
                    label: 'Seiten-Layout',
                    fields: [
                        {
                            name: 'layout',
                            label: 'Inhalt',
                            type: 'blocks',
                            localized: true,
                            blocks: [
                                HeadlineBlock,
                                Content,
                                MediaBlock,
                                ImageRow,
                                MediaContent,
                                CallToAction,
                                TeaserBlock,
                                EventOverviewBlock,
                                CircleOverviewBlock,
                            ],
                            admin: {
                                initCollapsed: true,
                            },
                        },
                    ],
                },
            ],
        },

        {
            name: 'hiddenType',
            type: 'text',
            hidden: true,
            defaultValue: 'organisation',
        },

        ...authorFields,
    ],
};

export default Organisation;
