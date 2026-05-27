import React from 'react';

export default function Checkbox({ name, value, handleChange }) {
    return (
        <input
            type="checkbox"
            name={name}
            value={value}
            className="rounded border-slate-300 text-orange-500 shadow-sm focus:border-orange-400 focus:ring focus:ring-orange-100"
            onChange={(e) => handleChange(e)}
        />
    );
}
