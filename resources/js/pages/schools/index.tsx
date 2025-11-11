'use client';

import DataTable from '@/components/data-table';
import AppLayout from '@/layouts/app-layout';
import { Head, usePage } from '@inertiajs/react';
import { School, SharedData } from '@/types';
import { index } from '@/actions/App/Http/Controllers/Management/SchoolsController';
import { RouteQueryOptions } from '@/wayfinder';
import { columns } from './columns';

interface PageProps {
  schools: {
    data: School[],
    total: number;
    current_page: number;
    per_page: number;
  }
}

export default function Index() {
  const { schools } = usePage<SharedData & PageProps>().props;

  const options = {
    rowCount: schools.total,
    pageIndex: schools.current_page,
    pageSize: schools.per_page,
  }

  const action = (options?: RouteQueryOptions): string => {
    return index(options).url;
  }

  return (
    <AppLayout>
      <Head title="Schools"></Head>
      <div className="p-4">
        <DataTable columns={columns} data={schools.data} options={options} action={action} />
      </div>
    </AppLayout>
  );
}
