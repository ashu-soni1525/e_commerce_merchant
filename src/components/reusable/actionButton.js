import React from "react";
import { AiFillEdit, AiFillEye } from "react-icons/ai";
import { v4 as uuidv4 } from 'uuid';

const ActionButtons = ({ user, manager, item, navigatTo }) => {


    //Define all the action buttons(icons) here
    const actions = [
        {
            icon: <AiFillEye className="w-5 h-5 text-slate-600" />,
            title: "View",
            onClick: () => navigatTo(item, "view"),
        },
        {
            icon: <AiFillEdit className="w-5 h-5 text-slate-600" />,
            title: "Edit",
            onClick: () => navigatTo(item, "edit"),
        },
    ];



    return (
        <td className="py-2 px-4 border-l">
            <div>
                <ul className="flex justify-center">
                    {actions.map((action, index) => {

                        if (manager?.add || user?.role === "admin") {

                            return (
                                <li
                                    key={uuidv4()}
                                    onClick={action.onClick}
                                    className="px-2 py-2 hover:text-gradientTo cursor-pointer"
                                >
                                    <a title={action.title}>
                                        {action.icon}
                                    </a>
                                </li>
                            )
                        }
                    })}
                </ul>
            </div>
        </td>
    );
};

export default ActionButtons;
