import ComboBox from "@/components/combobox";
import { School } from "@/types";
import axios from "axios";
import { useEffect, useState } from "react";
import { search } from "@/actions/App/Http/Controllers/SchoolsController";
import { ItemProps } from "@/components/combobox";

type SchoolItem = School & ItemProps;

export default function SelectSchool () {

  const [items, setItems] = useState<SchoolItem[]>([])

  useEffect(() => {
    axios.get(search().url)
      .then((response) => {
        setItems(response.data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);


  return (
    <>
      <ComboBox items={items} itemTitle="name" itemValue="code" onChange={() => {}}></ComboBox>
    </>
  )

}
