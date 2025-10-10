import React from "react";

const TableRowIndex = ({ index, pageSize, page }) => {
    return (
        <th
            scope="row"
            className="py-2 px-4 border-r dark:border-[#ffffff38] font-medium text-gray900 text-text "
        >
            {index + 1 + pageSize * (page - 1)}
        </th>
    );
};

export default TableRowIndex;