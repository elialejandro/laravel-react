import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command";
import { useState } from "react";
import { School } from "@/types";
import axios from "axios";
import { search } from "@/actions/App/Http/Controllers/SchoolsController";
import { useDebouncedCallback } from "use-debounce";


export default function ComboBox() {

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [data, setData] = useState<School[]>([]);

  const debounce = useDebouncedCallback((value: string) => {

    axios.get(search({query: { q: value }}).url)
      .then((response) => {
        setData(response.data.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, 500);

  const showSchool = () => {
    const school = data.find(item => item.code === value || item.name.includes(value));

    if (school === undefined) { '' };

    return `${school?.code} - ${school?.name}`;
  }

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>

            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-between">
                {value ? <>{ showSchool() }</>: <>Selecciona una Escuela</>}
                <ChevronsUpDown className="opacity-50" />
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-[330px] md:w-96 lg:w-[462px] p-0">

              <Command filter={(value, search, keywords) => {
                if (data.findIndex(item => item.code === search)
                  || data.findIndex(item => item.name.toLowerCase().includes(search.toLowerCase()))) {
                  return 1;
                }

                return 0;
              }}>
                <CommandInput placeholder="Buscar" className="h-9" onValueChange={(value) => debounce(value)}/>
                <CommandList>
                  <CommandEmpty>Escuela no existe</CommandEmpty>
                  <CommandGroup>
                    {data.map((item) => (
                      <CommandItem
                        key={item.code}
                        value={item.code}
                        onSelect={(currentValue) => {
                          setValue(currentValue === value ? "" : currentValue);
                          setOpen(false);
                        }}
                      >
                        {item.code} - {item.name}
                        <Check className={cn(
                          "ml-auto",
                          value === item.name ? "opacity-100": "opacity-0"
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
