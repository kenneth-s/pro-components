import { frFRIntl } from '@kenneth-s/pro-components/locale';
import { proComponentsLocales } from '@kenneth-s/pro-components/locale-plugin';
import {
  extractAllProStyle,
  extractProStyle,
} from '@kenneth-s/pro-components/static-style-extract';
import type { ProColumns } from '@kenneth-s/pro-components/table/core';
import ProTable from '@kenneth-s/pro-components/table/core';
import { DragSortTable } from '@kenneth-s/pro-components/table/drag-sort';
import { EditableProTable } from '@kenneth-s/pro-components/table/editable';

proComponentsLocales({ locale: false });
proComponentsLocales({ locale: ['zh-CN', 'en-US'] });
// @ts-expect-error Only supported locale names are accepted.
proComponentsLocales({ locale: 'not-a-locale' });

type Row = { id: number };

const columns: ProColumns<Row>[] = [{ dataIndex: 'id' }];

export {
  columns,
  DragSortTable,
  EditableProTable,
  extractAllProStyle,
  extractProStyle,
  frFRIntl,
  ProTable,
};
