import React, { useEffect, useState } from 'react';
import { FaRegEdit } from "react-icons/fa";
import { MdOutlineDelete } from "react-icons/md";
import { ImCheckboxChecked } from "react-icons/im";

const Item = () => {
    const [items, setItems] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [editItem, setEditItem] = useState(null);


    const addItem = () => {
        const newItem = { title, description, complected: false };
        const updatedList = [...items, newItem];
        setItems(updatedList);
        localStorage.setItem('list', JSON.stringify(updatedList));
        setTitle('');
        setDescription('');
    };

    useEffect(() => {
        const storedItem = localStorage.getItem('list');
        if (storedItem) {
            setItems(JSON.parse(storedItem));
        }
    }, []);

    const update = (id) => {
        setTitle(items[id].title);
        setDescription(items[id].description);
        setEditItem(id);
    };
    const toggleComplete = (id) => {
        const updatedList = [...items]
        updatedList[id].complected = !updatedList[id].complected
        setItems(updatedList)
        localStorage.setItem('list', JSON.stringify(updatedList))
    }

    const removeItem = (id) => {
        const updatedList = [...items];
        updatedList.splice(id, 1);
        localStorage.setItem('list', JSON.stringify(updatedList));
        setItems(updatedList);
    };

    const updateItem = () => {
        const updatedList = [...items];
        updatedList[editItem] = { title, description };
        setItems(updatedList);
        localStorage.setItem('list', JSON.stringify(updatedList));
        setTitle('');
        setDescription('');
        setEditItem(null);
    };


    return (
        <div className="container mx-auto p-6">
            <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">React CRUD App</h2>

            {/* Input Section */}
            <div className="flex justify-center mb-6 gap-3">
                <div className="flex flex-col gap-3 w-1/3">
                    <input
                        type="text"
                        value={title}
                        placeholder="Title"
                        onChange={(e) => setTitle(e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-md text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <input
                        type="text"
                        value={description}
                        placeholder="Description"
                        onChange={(e) => setDescription(e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded-md text-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Add / Update Button */}
                {editItem === null ? (
                    <button
                        disabled={title === "" || description === ""}
                        onClick={addItem}
                        className=" cursor-pointer px-5 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition disabled:bg-gray-400"
                    >
                        Add
                    </button>
                ) : (
                    <button
                        onClick={updateItem}
                        className=" cursor-pointer px-5 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition"
                    >
                        Update
                    </button>
                )}
            </div>

            {/* Items List */}
            <div className="space-y-4">
                {items.length === 0 && (
                    <p className="text-center text-gray-500">No items found. Add some!</p>
                )}

                {items.map((item, id) => (
                    <div
                        key={id}
                        className="border border-gray-300 rounded-lg p-4 flex justify-between items-center shadow-sm hover:shadow-md transition"
                    >
                        <div>
                            <h3 className={item.complected ? `font-bold text-lg line-through` : `font-bold text-lg`}>{item.title}</h3>
                            <p className={item.complected ? `text-gray-600 line-through` : `text-gray-600 `}>{item.description}</p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                disabled={item.complected === true}
                                onClick={() => update(id)}
                                className="text-blue-500 hover:text-blue-700 cursor-pointer"
                            >
                                <FaRegEdit size={20} />
                            </button>
                            <button
                                disabled={item.complected === true}
                                onClick={() => removeItem(id)}
                                className="text-red-500 hover:text-red-700 cursor-pointer"
                            >
                                <MdOutlineDelete size={20} />
                            </button>
                            <button className={item.complected ? `text-green-500 hover:text-green-700 linethrough` : 'text-red-500 hover:text-red-700'}
                                onClick={() => toggleComplete(id)}>
                                <ImCheckboxChecked />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Item;
