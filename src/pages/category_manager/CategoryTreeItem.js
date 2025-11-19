// // CategoryTreeItem.jsx
// import React, { useState } from "react";

// const CategoryTreeItem = ({ node, onView, onAddChild, onEdit, onDelete }) => {
//   const [expanded, setExpanded] = useState(true);

//   return (
//     <li>
//       <div className="flex items-center justify-between px-2 py-1 border rounded">
//         <div className="flex items-center gap-3">
//           <button
//             className="w-6 h-6 flex items-center justify-center text-sm"
//             onClick={() => setExpanded((s) => !s)}
//           >
//             {expanded ? "−" : "+"}
//           </button>
//           <div>
//             <div className="font-medium">{node.name}</div>
//             {node?.categoryType && <div className="text-xs text-gray-500">{node.categoryType}</div>}
//           </div>
//         </div>

//         <div className="flex gap-2">
//           <button
//             className="text-sm bg-gray-100 px-2 py-1 rounded"
//             onClick={() => onView(node)}
//             title="View"
//           >
//             View
//           </button>
//           <button
//             className="text-sm bg-blue-100 px-2 py-1 rounded"
//             onClick={() => onAddChild(node)}
//             title="Add subcategory"
//           >
//             Add
//           </button>
//           <button
//             className="text-sm bg-gray-200 px-2 py-1 rounded"
//             onClick={() => onEdit(node)}
//             title="Edit"
//           >
//             Edit
//           </button>
//           <button
//             className="text-sm bg-red-100 px-2 py-1 rounded"
//             onClick={() => onDelete(node._id)}
//             title="Delete"
//           >
//             Delete
//           </button>
//         </div>
//       </div>

//       {expanded && node.children && node.children.length > 0 && (
//         <ul className="pl-6 mt-2 space-y-2">
//           {node.children.map((child) => (
//             <CategoryTreeItem
//               key={child._id}
//               node={child}
//               onView={onView}
//               onAddChild={onAddChild}
//               onEdit={onEdit}
//               onDelete={onDelete}
//             />
//           ))}
//         </ul>
//       )}
//     </li>
//   );
// };

// export default CategoryTreeItem;
import React, { useState } from "react";
import { ChevronDown, ChevronRight, Eye, Plus, Pencil, Trash } from "lucide-react";

const CategoryTreeItem = ({ node, onView, onAddChild, onEdit, onDelete }) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <li>
      <div className="flex items-center justify-between p-3 bg-white border shadow-sm rounded-xl hover:shadow-md transition-all duration-200">
        <div className="flex items-center gap-3">
          <button
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100"
            onClick={() => setExpanded((s) => !s)}
          >
            {expanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
          </button>

          <div>
            <div className="font-semibold text-gray-800 text-sm">{node.name}</div>
            {node?.categoryType && (
              <div className="text-xs text-gray-500">{node.categoryType}</div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition"
            onClick={() => onView(node)}
            title="View"
          >
            <Eye size={16} />
          </button>
          <button
            className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg transition"
            onClick={() => onAddChild(node)}
            title="Add subcategory"
          >
            <Plus size={16} />
          </button>
          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition"
            onClick={() => onEdit(node)}
            title="Edit"
          >
            <Pencil size={16} />
          </button>
          <button
            className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition"
            onClick={() => onDelete(node._id)}
            title="Delete"
          >
            <Trash size={16} />
          </button>
        </div>
      </div>

      {expanded && node.children && node.children.length > 0 && (
        <ul className="pl-6 mt-2 space-y-2 border-l border-gray-200 ml-3">
          {node.children.map((child) => (
            <CategoryTreeItem
              key={child._id}
              node={child}
              onView={onView}
              onAddChild={onAddChild}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

export default CategoryTreeItem;