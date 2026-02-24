import React from 'react'

function InputNumber({label, value, onChange, labelid}) {
  return (
    <div>
          <label htmlFor={labelid}>{label}</label>
          <input value={value} id={labelid} type="number" onChange={onChange}/>
    </div>
  )
}

export default InputNumber