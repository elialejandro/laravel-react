"use client";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogDescription } from "@radix-ui/react-dialog";
import SelectSchool from "./select-school";
import { useCallback, useState } from "react";
import { School } from "@/types";
import axios from "axios";
import { store } from "@/actions/App/Http/Controllers/SchoolsController";
import { Spinner } from "@/components/ui/spinner";

export default function SchoolModal() {

  const [open, setOpen] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [selectedItem, setSelectedItem] = useState<School>();

  const handleSubmit = useCallback(() => {
    setProcessing(true);
    axios.post(store().url, { school_id: selectedItem?.id })
      .then(() => {
        setProcessing(false);
        setOpen(false);
      });
  }, [selectedItem]);

  return (
    <div>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="default">
          Attach
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Hola mundo </DialogTitle>
          <DialogDescription>Hola mundo</DialogDescription>
        </DialogHeader>

        <div>

          <SelectSchool onSelectedItem={setSelectedItem} />

        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">
              Close
            </Button>
          </DialogClose>

          <Button
            onClick={() => { handleSubmit() }}
            disabled={processing}
          >
            {processing && <Spinner />}
            Save
          </Button>

        </DialogFooter>
      </DialogContent>
    </Dialog>
    </div>
  );
}
