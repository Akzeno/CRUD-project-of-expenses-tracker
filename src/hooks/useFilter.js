import { useState } from "react";


export function useFilter(dataList, callback) {
    // console.log(callback)
    const [qurey, setQuery] = useState("");

    const filterdData = dataList.filter((data) =>
        callback(data).toLowerCase().includes(qurey)
    );


    return [filterdData, setQuery];

}
