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

export default function SchoolModal() {

  const [selectedItem, setSelectedItem] = useState<School>();

  const handleSubmit = useCallback(() => {
    axios.post(store().url, { school_id: selectedItem?.id });
  }, [selectedItem]);

  return (
    <div>
    <Dialog>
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

          <Button onClick={() => { handleSubmit() }}>
            Save
          </Button>

        </DialogFooter>
      </DialogContent>
    </Dialog>
    </div>
  );
}
