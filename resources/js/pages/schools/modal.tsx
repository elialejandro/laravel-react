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
import ComboBox from "@/components/combobox";
import SelectSchool from "./select-school";

export default function SchoolModal() {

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

          <SelectSchool />

        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">
              Close
            </Button>
          </DialogClose>

          <Button onClick={() => console.log('Hola mundo') }>
            Save
          </Button>

        </DialogFooter>
      </DialogContent>
    </Dialog>
    </div>
  );
}
