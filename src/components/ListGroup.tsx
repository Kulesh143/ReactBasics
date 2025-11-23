// import type { MouseEvent } from "react";

import { useState } from "react";

// {items:[],heading:string}
interface Props {
  items: string[];
  heading: string;
  // (item:string)=> void
  onSelectItem: (item: string) => void; // onClick
}

function ListGroup({ items, heading, onSelectItem }: Props) {
  //   let selectedIndex=0;
  // useState is a Hook
  const [selectedIndex, setSelectedIndex] = useState(-1);
  //   arr[0] // variable  like selected Index
  //   arr[1] // updater function
  //   const [name,setName] = useState('');
  //   items = [];
  //   const getMessage=()=>{
  //     return items.length===0?<p>No item Found!</p>:null
  //   }
  //
  //Event Handler
  //   const handleClick= (event:MouseEvent) => console.log(event);
  return (
    <>
      <h1>{heading}</h1>
      {/* {getMessage()} */}
      {items.length === 0 && <p>No Item Found!</p>}
      <ul className="list-group">
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => {
              setSelectedIndex(index);
              onSelectItem(item);
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
