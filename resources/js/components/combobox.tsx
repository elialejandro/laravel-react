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
  key: string | number;
  value: string;
  [propName: string]: unknown;
}

interface ComboBoxProps {
  items: ItemProps[],
  onChange: (value: string) => void
  itemTitle?: string;
  itemValue?: string
}

export default function ComboBox({
    items,
    onChange,
    itemTitle = 'value',
    itemValue = 'key'
  }: ComboBoxProps
) {

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  // const [data, setData] = useState<School[]>([]);

  const debounce = useDebouncedCallback((value: string) => {

    // axios.get(search({query: { q: value }}).url)
    //   .then((response) => {
    //     setData(response.data.data);
    //   })
    //   .catch((err) => {
    //     console.log(err);
    //   });

  }, 500);

  const showTitle = () => {
    const item = items.find((item: ItemProps) => item[itemValue] === value || (item[itemTitle] as string).includes(value));

    if (item !== undefined) {
      return `${item[itemTitle]}`;
    };

    return '';
  }

  useEffect(() => {
    onChange(value);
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
                <CommandInput placeholder="Buscar" className="h-9" onValueChange={(value) => debounce(value)}/>
                <CommandList>
                  <CommandEmpty>Escuela no existe</CommandEmpty>
                  <CommandGroup>
                    {items.map((item: ItemProps) => (
                      <CommandItem
                        key={item[itemValue] as string}
                        value={item[itemValue] as string}
                        onSelect={(currentValue) => {
                          setValue(currentValue === value ? "" : currentValue);
                          setOpen(false);
                        }}
                      >
                        {(item[itemValue] as string)} - {(item[itemTitle] as string)}
                        <Check className={cn(
                          "ml-auto",
                          value === item[itemValue] ? "opacity-100": "opacity-0"
                        )} />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>

            </PopoverContent>

          </Popover>
    </>
  );

}
