import { search } from '@/actions/App/Http/Controllers/SchoolsController';
import ComboBox, { ItemProps } from '@/components/combobox';
import { School } from '@/types';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDebouncedCallback } from 'use-debounce';

type SchoolItem = School & ItemProps;

interface SelectSchoolProps {
  onSelectedItem: (item: School) => void
}

export default function SelectSchool({onSelectedItem}: SelectSchoolProps) {
  const [items, setItems] = useState<SchoolItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<SchoolItem | ItemProps>();

  const debounce = useDebouncedCallback((value: string) => {
    axios.get(search({query: { q: value }}).url)
      .then((response) => {
        setItems(response.data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, 500);

  const formatTitle = (item: ItemProps): string => {
    return `${item['code']} - ${item['name']}`;
  };

  useEffect(() => {
    onSelectedItem(selectedItem as School);
  }, [selectedItem]);

  useEffect(() => {
    axios
      .get(search().url)
      .then((response) => {
        setItems(response.data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      <ComboBox
        items={items}
        itemTitle="name"
        itemValue="code"
        onChange={setSelectedItem}
        formatTitle={formatTitle}
        onSearch={(value) => debounce(value)}
      ></ComboBox>
    </>
  );
}
