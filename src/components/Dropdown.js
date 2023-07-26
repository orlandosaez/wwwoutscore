import React from "react";

const Dropdown = ({options,classnames , onChange,selected}) => {
	return <select 
        className={classnames}
        onChange={
            (e)=> {onChange(e.target.value)}
        }
        value={selected}
    >
		{
			options.map((option, index) => {
				return <option key={index} value={option.value}>{option.displayValue}</option>
			})
		}
	</select>
}

export default Dropdown;