import AppLayout from "@/layouts/app-layout";
import { Head } from "@inertiajs/react";
import { columns } from './columns';
import DataTable from "@/components/data-table";
import SchoolModal from "./modal";
import { School } from "@/types";

export default function Index({ schools }: {schools: School[]})
{
  const action = () => {
    return '';
  }

  return (
    <AppLayout>
      <Head title="Schools"></Head>
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3>My Schools</h3>

          <SchoolModal />
        </div>

        <DataTable columns={columns} data={schools} action={action} />
      </div>
    </AppLayout>
  );
}

