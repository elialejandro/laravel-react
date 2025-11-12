import AppLayout from "@/layouts/app-layout";
import { Head } from "@inertiajs/react";
import { columns } from './columns';
import DataTable from "@/components/data-table";
import { Button } from "@/components/ui/button";

export default function Index()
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

          <Button variant="default">
            Attach
          </Button>
        </div>

        <DataTable columns={columns} data={[]} action={action} />
      </div>
    </AppLayout>
  );
}

