import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command";
import { useEffect, useState } from "react";
import { School } from "@/types";
import axios from "axios";
import { search } from "@/actions/App/Http/Controllers/SchoolsController";
import { useDebouncedCallback } from "use-debounce";

export interface ItemProps {
  [propName: string]: unknown;
}

interface ComboBoxProps {
  items: ItemProps[];
  itemTitle?: string;
  itemValue?: string;
  formatTitle?: (item: ItemProps) => string;
  onChange: (item: ItemProps) => void;
  onSearch: (value: string) => void;
}

export default function ComboBox({
    items,
    onChange,
    itemTitle = 'value',
    itemValue = 'key',
    formatTitle = (item: ItemProps): string => String(item[itemTitle]),
    onSearch = (value: string) => ({})
  }: ComboBoxProps
) {

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');

  const showTitle = () => {
    const item = items.find((item: ItemProps) => {
      const itemVal = String(item[itemValue]);
      const itemTit = String(item[itemTitle]);

      return itemVal === value || itemTit.includes(value)
    });

    if (item !== undefined) {
      return formatTitle(item);
    };

    return '';
  }

  useEffect(() => {
    const item = items.find(item => item[itemValue] === value);
    onChange(item);
  }, [value])

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>

            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-between">
                {value ? <>{ showTitle() }</>: <>Selecciona una Escuela</>}
                <ChevronsUpDown className="opacity-50" />
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-[330px] md:w-96 lg:w-[462px] p-0">

              <Command filter={(value, search, keywords) => {
                if (items.findIndex(item => item[itemValue] === search)
                  || items.findIndex(item => (item[itemTitle] as string).toLowerCase().includes(search.toLowerCase()))) {
                  return 1;
                }

                return 0;
              }}>
                <CommandInput placeholder="Buscar" className="h-9" onValueChange={onSearch}/>
                <CommandList>
                  <CommandEmpty>Escuela no existe</CommandEmpty>
                  <CommandGroup>
                    {items.map((item: ItemProps) => {
                      const itemVal = String(item[itemValue]);

                      return <CommandItem
                        key={itemVal}
                        value={itemVal}
                        onSelect={(currentValue) => {
                          setValue(currentValue === value ? "" : currentValue);
                          setOpen(false);
                        }}
                      >
                        { formatTitle(item) }
                        <Check className={cn(
                          "ml-auto",
                          value === itemVal ? "opacity-100": "opacity-0"
                        )} />
                      </CommandItem>
                    })}
                  </CommandGroup>
                </CommandList>
              </Command>

            </PopoverContent>

          </Popover>
    </>
  );

}
